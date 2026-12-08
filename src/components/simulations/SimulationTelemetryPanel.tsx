import React from 'react';
import {
  IconAlertTriangle,
  IconCheck,
  IconCloudRain,
  IconMapPin,
  IconRoute,
  IconShieldCheck,
  IconWaveSine,
} from '@tabler/icons-react';
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber';
import type {
  QualitativeEnvironmentTelemetry,
  QualitativeLevel,
} from '../../simulations/engine/telemetryHelpers';

interface SimulationTelemetryPanelProps {
  telemetry: QualitativeEnvironmentTelemetry;
  showEvacRoute: boolean;
  onToggleEvacRoute: () => void;
  isOpening: boolean;
  calmMode?: boolean;
  isPaused?: boolean;
}

const LEVELS: QualitativeLevel[] = ['Low', 'Rising', 'High', 'Critical'];

export function SimulationTelemetryPanel({
  telemetry,
  showEvacRoute,
  onToggleEvacRoute,
  isOpening,
  calmMode = false,
  isPaused = false,
}: SimulationTelemetryPanelProps) {
  const animatedFill = useAnimatedNumber(
    telemetry.primaryFillPct,
    calmMode || isPaused,
    550
  );

  const barColor =
    telemetry.primaryLevel === 'Critical'
      ? 'bg-[#E5484D]'
      : telemetry.primaryLevel === 'High'
      ? 'bg-[#F59E0B]'
      : telemetry.primaryLevel === 'Rising'
      ? 'bg-[#0284C7]'
      : 'bg-[#64748B]';

  const severityBadgeColor =
    telemetry.primaryLevel === 'Critical'
      ? 'text-[#FCA5A5]'
      : telemetry.primaryLevel === 'High'
      ? 'text-[#FCD34D]'
      : telemetry.primaryLevel === 'Rising'
      ? 'text-[#7DD3FC]'
      : 'text-[#CBD5E1]';

  const beaconColor =
    telemetry.primaryLevel === 'Critical'
      ? 'bg-[#E5484D]'
      : telemetry.primaryLevel === 'High'
      ? 'bg-[#F59E0B]'
      : telemetry.primaryLevel === 'Rising'
      ? 'bg-[#38BDF8]'
      : 'bg-[#64748B]';

  const activeLevelIdx = LEVELS.indexOf(telemetry.primaryLevel);

  return (
    <aside
      className="rounded-xl border border-[#CBD5E1] bg-white shadow-xs overflow-hidden flex flex-col"
      aria-label="Emergency Command Monitoring Panel"
      data-testid="simulation-telemetry-panel"
    >
      {/* Command Header */}
      <div className="bg-[#101B2D] text-white px-4 py-3.5 border-b border-[#23334D] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <IconWaveSine className="w-4 h-4 text-[#38BDF8] shrink-0" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider">
            Environment Monitor
          </span>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 font-mono text-[11px] whitespace-nowrap ${severityBadgeColor}`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${beaconColor} ${
              !calmMode && !isPaused ? 'animate-dr-beacon' : ''
            }`}
            aria-hidden="true"
          />
          {telemetry.disasterStatus}
        </span>
      </div>

      <div className="p-4 space-y-4">
        {/* Qualitative Hazard / Water Gauge + 4-Tier Severity Scale */}
        <div className="p-3.5 rounded-xl bg-[#F5F7FA] border border-[#E2E8F0]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#334155]">
              {telemetry.primaryMetricName}
            </span>
            <span
              className="font-mono text-xs font-bold uppercase text-[#0B1220] tabular-nums"
              data-testid="telemetry-primary-level"
            >
              {telemetry.primaryLevel}
            </span>
          </div>

          <div
            className="mt-2.5 w-full h-2.5 rounded-full bg-[#E2E7EE] overflow-hidden"
            role="progressbar"
            aria-valuenow={telemetry.primaryFillPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={telemetry.primaryMetricName}
          >
            <div
              className={`h-full transition-all duration-500 ${barColor}`}
              style={{ width: `${animatedFill}%` }}
            />
          </div>

          {/* 4-Step Qualitative Severity Track */}
          <div className="mt-2 grid grid-cols-4 gap-1" aria-hidden="true">
            {LEVELS.map((lvl, idx) => {
              const reached = idx <= activeLevelIdx;
              return (
                <div key={lvl} className="text-center">
                  <div
                    className={`h-1 rounded-full transition-colors duration-300 ${
                      reached ? barColor : 'bg-[#E2E7EE]'
                    }`}
                  />
                  <span
                    className={`mt-1 block font-mono text-[9px] uppercase ${
                      idx === activeLevelIdx
                        ? 'font-bold text-[#0B1220]'
                        : 'text-[#64748B]'
                    }`}
                  >
                    {lvl}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-2.5 pt-2 border-t border-[#E2E7EE] flex items-center justify-between gap-2 text-[11px] text-[#526075]">
            <span className="inline-flex items-center gap-1">
              <IconCloudRain className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
              {telemetry.environmentCondition}
            </span>
            <span className="font-medium text-[#0B1220] text-right">
              {telemetry.trendLabel}
            </span>
          </div>
        </div>

        {/* Spatial Evacuation Route & Safe Zone Card */}
        <div
          className={`p-3.5 rounded-lg border space-y-2.5 transition-colors ${
            showEvacRoute && !isOpening
              ? 'border-[#10B981]/60 bg-[#F0FDF4]/55'
              : 'border-[#CBD5E1] bg-white'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#065F46]">
              <IconShieldCheck className="w-4 h-4 shrink-0 text-[#059669]" />
              <span>Safe Zone: {telemetry.safeZoneLabel}</span>
            </div>
          </div>

          <p className="text-xs text-[#475569] leading-snug">
            <span className="font-semibold text-[#0B1220]">Primary Route:</span>{' '}
            {telemetry.evacuationRouteLabel}
          </p>

          {!isOpening && (
            <button
              type="button"
              onClick={onToggleEvacRoute}
              aria-pressed={showEvacRoute}
              data-testid="toggle-evac-route-btn"
              className={`w-full min-h-[40px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                showEvacRoute
                  ? 'border-[#10B981] bg-[#ECFDF5] text-[#065F46] hover:bg-[#D1FAE5]'
                  : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#334155] hover:bg-[#F1F5F9]'
              }`}
            >
              <IconRoute className="w-3.5 h-3.5" />
              <span>
                {showEvacRoute
                  ? 'Safe Evacuation Path: Shown'
                  : 'Safe Evacuation Path: Hidden'}
              </span>
            </button>
          )}
        </div>

        {/* Live Sector / Zone Status Breakdown */}
        <div>
          <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#526075] mb-2">
            Sector Conditions
          </p>
          <div className="space-y-2">
            {telemetry.zones.map((item) => {
              const toneStyle =
                item.tone === 'safe'
                  ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#14532D]'
                  : item.tone === 'hazard'
                  ? 'border-[#FECACA] bg-[#FEF2F2] text-[#7F1D1D]'
                  : item.tone === 'caution'
                  ? 'border-[#FDE68A] bg-[#FFFBEB] text-[#78350F]'
                  : 'border-[#E2E7EE] bg-[#F8FAFC] text-[#334155]';

              return (
                <div
                  key={item.zone}
                  className={`px-3 py-2 rounded-lg border text-xs flex items-center justify-between gap-2 transition-colors duration-300 ${toneStyle}`}
                >
                  <span className="font-medium inline-flex items-center gap-1.5">
                    <IconMapPin className="w-3.5 h-3.5 shrink-0 opacity-80" />
                    {item.zone}
                  </span>
                  <span className="font-semibold text-right inline-flex items-center gap-1">
                    {item.tone === 'safe' && <IconCheck className="w-3 h-3 shrink-0" />}
                    {item.tone === 'hazard' && (
                      <IconAlertTriangle className="w-3 h-3 shrink-0" />
                    )}
                    {item.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Hazard Boundaries */}
        <div className="pt-2 border-t border-[#E2E7EE]">
          <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#526075] mb-2">
            Observed Hazard Zones
          </p>
          <ul className="space-y-1.5 text-xs text-[#334155]">
            {telemetry.hazardBoundaries.map((hb) => (
              <li
                key={hb}
                className="flex items-start gap-2 px-2.5 py-1.5 rounded-md bg-[#FEF2F2]/60 border border-[#FECACA]/70 text-[#7F1D1D]"
              >
                <IconAlertTriangle className="w-3.5 h-3.5 text-[#D94343] shrink-0 mt-0.5" />
                <span className="font-medium">{hb}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
