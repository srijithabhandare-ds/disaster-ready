import React from 'react';
import {
  IconAlertTriangle,
  IconPlayerPause,
  IconRoute,
  IconShieldCheck,
} from '@tabler/icons-react';
import type { QualitativeEnvironmentTelemetry } from '../../simulations/engine/telemetryHelpers';
import type { SimulationId, SimulationPhase } from '../../simulations/engine/types';
import {
  WeatherParticleCanvas,
  type WeatherParticleMode,
} from '../simulations/WeatherParticleCanvas';
import { BuildingFireScene } from '../simulations/scenes/BuildingFireScene';
import { CrowdEmergencyScene } from '../simulations/scenes/CrowdEmergencyScene';
import { CycloneScene } from '../simulations/scenes/CycloneScene';
import { EarthquakeScene } from '../simulations/scenes/EarthquakeScene';
import { UrbanFloodScene } from '../simulations/scenes/UrbanFloodScene';

interface SceneProps {
  scenarioId: SimulationId;
  phase: SimulationPhase;
  sceneCue: string;
  openingHotspotLabel: string;
  onTriggerOpeningHotspot: () => void;
  calmMode: boolean;
  isPaused: boolean;
  showEvacRoute: boolean;
  telemetry: QualitativeEnvironmentTelemetry;
}

function resolveParticleMode(
  scenarioId: SimulationId,
  sceneCue: string,
  isOpening: boolean
): WeatherParticleMode {
  switch (scenarioId) {
    case 'urban-flood':
      return isOpening || sceneCue === 'drain-rising' ? 'rain-light' : 'rain-heavy';
    case 'building-fire':
      return sceneCue === 'assembly-exterior' ? 'crowd-haze' : 'embers-smoke';
    case 'earthquake':
      return sceneCue === 'tremor-onset' || sceneCue === 'shaking-stopped'
        ? 'dust-tremor'
        : 'calm';
    case 'cyclone':
      if (sceneCue === 'eye-calm') return 'calm';
      if (sceneCue === 'pre-landfall-wind' || sceneCue === 'squall-clouds') {
        return 'cyclone-gale';
      }
      return 'rain-light';
    case 'crowd-emergency':
      return 'crowd-haze';
  }
}

export function SimulationEnvironmentScene({
  scenarioId,
  phase,
  sceneCue,
  openingHotspotLabel,
  onTriggerOpeningHotspot,
  calmMode,
  isPaused,
  showEvacRoute,
  telemetry,
}: SceneProps) {
  const isOpening = phase === 'opening_15s';
  const particleMode = resolveParticleMode(scenarioId, sceneCue, isOpening);
  const viewportRef = React.useRef<HTMLDivElement | null>(null);
  const rafParallaxRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (rafParallaxRef.current !== null) {
        window.cancelAnimationFrame(rafParallaxRef.current);
      }
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (calmMode || isPaused || !viewportRef.current) return;
    const rect = viewportRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    const px = Math.max(-7, Math.min(7, nx * 7));
    const py = Math.max(-5, Math.min(5, ny * 5));

    if (rafParallaxRef.current !== null) {
      window.cancelAnimationFrame(rafParallaxRef.current);
    }
    rafParallaxRef.current = window.requestAnimationFrame(() => {
      if (!viewportRef.current) return;
      viewportRef.current.style.setProperty('--dr-px', `${px.toFixed(2)}px`);
      viewportRef.current.style.setProperty('--dr-py', `${py.toFixed(2)}px`);
    });
  };

  const handlePointerLeave = () => {
    if (!viewportRef.current) return;
    viewportRef.current.style.setProperty('--dr-px', '0px');
    viewportRef.current.style.setProperty('--dr-py', '0px');
  };

  const severityToneColor =
    telemetry.primaryLevel === 'Critical'
      ? 'bg-[#E5484D]'
      : telemetry.primaryLevel === 'High'
      ? 'bg-[#F59E0B]'
      : telemetry.primaryLevel === 'Rising'
      ? 'bg-[#38BDF8]'
      : 'bg-[#94A3B8]';

  return (
    <div
      className="relative w-full rounded-xl border border-[#CBD5E1] bg-[#101B2D] overflow-hidden shadow-sm"
      data-testid="simulation-environment"
    >
      {/* Top Command Viewport Strip */}
      <div className="px-4 py-2.5 bg-[#101B2D] text-white border-b border-[#23334D] flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${severityToneColor} ${
              !calmMode && !isPaused ? 'animate-dr-beacon' : ''
            }`}
            aria-hidden="true"
          />
          <span className="font-mono font-semibold text-[#F8FAFC] truncate">
            {telemetry.stageCode}
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-mono text-[#CBD5E1]">
          <span>{telemetry.environmentCondition}</span>
          <span className="text-[#38BDF8] font-semibold">
            {telemetry.primaryMetricName}: {telemetry.primaryLevel}
          </span>
        </div>
      </div>

      {/* Interactive Main 16:9 Architectural + Atmospheric Viewport */}
      <div
        ref={viewportRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative w-full aspect-[16/9] bg-[#17243A] overflow-hidden"
      >
        {scenarioId === 'urban-flood' && (
          <UrbanFloodScene
            isOpening={isOpening}
            sceneCue={sceneCue}
            calmMode={calmMode || isPaused}
            showEvacRoute={showEvacRoute}
            telemetry={telemetry}
          />
        )}
        {scenarioId === 'building-fire' && (
          <BuildingFireScene
            isOpening={isOpening}
            sceneCue={sceneCue}
            calmMode={calmMode || isPaused}
            showEvacRoute={showEvacRoute}
            telemetry={telemetry}
          />
        )}
        {scenarioId === 'earthquake' && (
          <EarthquakeScene
            isOpening={isOpening}
            sceneCue={sceneCue}
            calmMode={calmMode || isPaused}
            showEvacRoute={showEvacRoute}
            telemetry={telemetry}
          />
        )}
        {scenarioId === 'cyclone' && (
          <CycloneScene
            isOpening={isOpening}
            sceneCue={sceneCue}
            calmMode={calmMode || isPaused}
            showEvacRoute={showEvacRoute}
            telemetry={telemetry}
          />
        )}
        {scenarioId === 'crowd-emergency' && (
          <CrowdEmergencyScene
            isOpening={isOpening}
            sceneCue={sceneCue}
            calmMode={calmMode || isPaused}
            showEvacRoute={showEvacRoute}
            telemetry={telemetry}
          />
        )}

        {/* Canvas Atmospheric Particle Overlay (Rain, Splashes, Embers, Cyclone Gales, Dust) */}
        <WeatherParticleCanvas
          mode={particleMode}
          calmMode={calmMode}
          isPaused={isPaused}
        />

        {/* Paused Overlay Banner */}
        {isPaused && (
          <div className="absolute inset-0 z-20 bg-[#101B2D]/50 backdrop-blur-[1px] flex items-center justify-center">
            <div className="px-5 py-3 rounded-lg bg-[#101B2D] border border-[#273752] text-white flex items-center gap-2.5 shadow-lg">
              <IconPlayerPause className="w-4 h-4 text-[#F59E0B]" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                Simulation Paused — Resume to Continue
              </span>
            </div>
          </div>
        )}

        {/* Subtle interactive environmental hotspot ONLY during opening 15 seconds. */}
        {isOpening && !isPaused && (
          <button
            type="button"
            onClick={onTriggerOpeningHotspot}
            aria-label={openingHotspotLabel}
            title={openingHotspotLabel}
            data-testid="opening-hotspot"
            className="absolute z-20 cursor-pointer rounded-full border border-[#E2E8F0]/40 bg-transparent hover:bg-white/25 focus-visible:bg-white/60 focus-visible:ring-2 focus-visible:ring-[#FFFFFF] transition-colors"
            style={getHotspotPositionStyle(scenarioId)}
          >
            <span className="sr-only">{openingHotspotLabel}</span>
            <span className="block w-full h-full rounded-full border border-dashed border-[#F8FAFC]/45" />
          </button>
        )}
      </div>

      {/* Bottom Spatial Key Bar (Icon + Text Dual Coding) */}
      <div className="px-4 py-2.5 bg-[#F5F7FA] border-t border-[#CBD5E1] flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#334155]">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#065F46]">
            <IconShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
            Safe Zone: {telemetry.safeZoneLabel}
          </span>
          {!isOpening && showEvacRoute && (
            <span className="inline-flex items-center gap-1.5 font-medium text-[#047857]">
              <IconRoute className="w-3.5 h-3.5 text-[#16A34A]" />
              Evacuation Path Active
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 font-medium text-[#991B1B]">
            <IconAlertTriangle className="w-3.5 h-3.5 text-[#E5484D]" />
            Hazard Boundaries Marked
          </span>
        </div>
        <span className="font-mono text-[#64748B]">
          {isOpening ? 'Inspect environment directly' : 'Live spatial model'}
        </span>
      </div>
    </div>
  );
}

function getHotspotPositionStyle(scenarioId: SimulationId): React.CSSProperties {
  switch (scenarioId) {
    case 'building-fire':
      // Over the ceiling AC return grille
      return { top: '10%', left: '64%', width: '13%', height: '10%' };
    case 'urban-flood':
      // Over the courtyard storm drain grate
      return { top: '69%', left: '33%', width: '9%', height: '8%' };
    case 'earthquake':
      // Over the ceiling-mounted projector
      return { top: '12%', left: '45%', width: '8%', height: '10%' };
    case 'cyclone':
      // Over the weather radio / barometer on veranda table
      return { top: '52%', left: '18%', width: '9%', height: '11%' };
    case 'crowd-emergency':
      // Over the foot-overbridge stair bottleneck
      return { top: '32%', left: '47%', width: '14%', height: '24%' };
  }
}
