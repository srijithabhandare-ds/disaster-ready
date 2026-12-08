import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import type { QualitativeEnvironmentTelemetry } from '../../../simulations/engine/telemetryHelpers';

interface SceneVisualProps {
  isOpening: boolean;
  sceneCue: string;
  calmMode: boolean;
  showEvacRoute: boolean;
  telemetry: QualitativeEnvironmentTelemetry;
}

export function UrbanFloodScene({
  isOpening,
  sceneCue,
  calmMode,
  showEvacRoute,
  telemetry,
}: SceneVisualProps) {
  const { worldFlags } = telemetry;

  // Map qualitative flood progression smoothly onto vertical SVG elevation
  const waterSurfaceY =
    sceneCue === 'upper-shelter'
      ? 258
      : sceneCue === 'ground-knee-water'
      ? 282
      : sceneCue === 'street-waterlogged'
      ? 316
      : sceneCue === 'drain-rising'
      ? 352
      : 386;

  const isSevere =
    sceneCue === 'ground-knee-water' || sceneCue === 'upper-shelter';
  const showUnderpassHazard =
    sceneCue === 'street-waterlogged' || isSevere;
  const leaningPole = sceneCue === 'upper-shelter';
  const evacuateVisible = showEvacRoute && !isOpening;
  const powerActive = !worldFlags.floodPowerIsolated && !leaningPole;

  const waterGroupRef = useRef<SVGGElement | null>(null);
  const evacDrawRef = useRef<SVGPathElement | null>(null);
  const prevEvacVisibleRef = useRef(false);

  // Smooth GSAP fluid waterline rise tied directly to real scenario stage
  useEffect(() => {
    const el = waterGroupRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      if (calmMode) {
        gsap.set(el, { y: waterSurfaceY });
      } else {
        gsap.to(el, {
          y: waterSurfaceY,
          duration: 0.95,
          ease: 'power2.out',
        });
      }
    });

    return () => ctx.revert();
  }, [waterSurfaceY, calmMode]);

  // Smooth GSAP route reveal when evacuation overlay turns on
  useEffect(() => {
    const pathEl = evacDrawRef.current;
    if (!pathEl || !evacuateVisible) {
      prevEvacVisibleRef.current = evacuateVisible;
      return;
    }

    if (calmMode || prevEvacVisibleRef.current) {
      prevEvacVisibleRef.current = true;
      return;
    }
    prevEvacVisibleRef.current = true;

    const totalLen = pathEl.getTotalLength?.() || 360;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        pathEl,
        { strokeDasharray: `${totalLen}`, strokeDashoffset: totalLen },
        {
          strokeDashoffset: 0,
          duration: 0.9,
          ease: 'power2.out',
          onComplete: () => {
            pathEl.style.strokeDasharray = '10 8';
            pathEl.style.strokeDashoffset = '';
          },
        }
      );
    });

    return () => ctx.revert();
  }, [evacuateVisible, calmMode]);

  return (
    <svg
      viewBox="0 0 960 540"
      className="w-full h-full select-none"
      aria-label="Animated monsoon urban flood scene showing two-storey apartment, electrical MCB, courtyard storm drain, flooded street underpass, and upper floor safe zone"
    >
      <defs>
        <linearGradient id="uf-sky-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isSevere ? '#0F172A' : '#1E293B'} />
          <stop offset="52%" stopColor={isSevere ? '#1E293B' : '#334155'} />
          <stop offset="100%" stopColor={isSevere ? '#334155' : '#64748B'} />
        </linearGradient>
        <radialGradient id="uf-ambient-storm-glow" cx="72%" cy="18%" r="48%">
          <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#1E293B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="uf-water-deep" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0284C7" stopOpacity="0.82" />
          <stop offset="45%" stopColor="#0369A1" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#082F49" stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id="uf-water-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#0369A1" stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id="uf-safe-glow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#059669" stopOpacity="0.06" />
        </linearGradient>
        <radialGradient id="uf-porch-light" cx="50%" cy="15%" r="65%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
        </radialGradient>
        <clipPath id="uf-water-clip">
          <rect x="0" y="0" width="960" height="540" />
        </clipPath>
        <marker
          id="uf-arrow-green"
          viewBox="0 0 10 10"
          refX="6"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#10B981" />
        </marker>
      </defs>

      {/* Atmospheric Monsoon Sky + Subtle Cloud Lightning Ambience */}
      <rect width="960" height="540" fill="url(#uf-sky-grad)" />
      {isSevere && !calmMode && (
        <rect
          width="960"
          height="320"
          fill="url(#uf-ambient-storm-glow)"
          className="animate-dr-sky-ambient"
        />
      )}

      {/* Drifting Monsoon Cloud Deck (Parallax Background Layer) */}
      <g className="dr-parallax-bg">
        <g opacity="0.58" className={!calmMode ? 'animate-dr-water' : ''}>
          <ellipse cx="160" cy="64" rx="145" ry="34" fill="#0F172A" />
          <ellipse cx="440" cy="48" rx="195" ry="42" fill="#0B1220" />
          <ellipse cx="760" cy="70" rx="170" ry="38" fill="#0F172A" />
        </g>

        {/* Distant City Skyline Silhouette with faint lit windows */}
        <g fill="#0F172A" opacity="0.52">
          <rect x="410" y="135" width="46" height="190" />
          <rect x="466" y="105" width="58" height="220" />
          <rect x="536" y="155" width="42" height="170" />
          <rect x="815" y="120" width="64" height="205" />
          <rect x="478" y="124" width="8" height="8" fill="#FDE047" opacity="0.45" />
          <rect x="498" y="146" width="8" height="8" fill="#FDE047" opacity="0.35" />
          <rect x="832" y="148" width="9" height="9" fill="#FDE047" opacity="0.4" />
        </g>
      </g>

      {/* Midground Architecture & Street Bed */}
      <g className="dr-parallax-mid">
        {/* Ground Base & Sub-surface Drain Sump Foundation */}
        <rect x="0" y="340" width="960" height="200" fill="#334155" />
        {/* Paved Street Roadbed dipping down into Right Underpass */}
        <path
          d="M 380 340 L 635 340 L 710 385 L 960 385 L 960 540 L 380 540 Z"
          fill="#1E293B"
        />
        {/* Wet Road Reflection Sheen */}
        <ellipse
          cx="515"
          cy="356"
          rx="110"
          ry="8"
          fill="#38BDF8"
          fillOpacity={sceneCue === 'opening' ? '0.12' : '0.26'}
        />
        {/* Road lane dashes */}
        <line
          x1="415"
          y1="358"
          x2="625"
          y2="358"
          stroke="#64748B"
          strokeWidth="2.5"
          strokeDasharray="16 14"
        />

        {/* Railway / Flyover Concrete Underpass Span (Right) */}
        <g>
          <rect x="655" y="185" width="305" height="44" fill="#475569" stroke="#1E293B" strokeWidth="2" />
          <rect x="655" y="229" width="24" height="156" fill="#334155" />
          <path d="M 679 229 Q 715 229 730 275 L 679 275 Z" fill="#334155" />
          <rect x="692" y="196" width="136" height="20" rx="3" fill="#0F172A" />
          <text x="760" y="210" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            RAIL UNDERPASS
          </text>
          {/* Stranded Hatchback silhouette in underpass dip + hazard blinker glow */}
          <g transform="translate(748, 336)">
            <rect x="0" y="12" width="96" height="24" rx="6" fill="#475569" stroke="#94A3B8" strokeWidth="1.5" />
            <path d="M 16 12 L 32 0 L 72 0 L 86 12 Z" fill="#64748B" />
            <circle cx="22" cy="36" r="9" fill="#0F172A" stroke="#CBD5E1" strokeWidth="2" />
            <circle cx="74" cy="36" r="9" fill="#0F172A" stroke="#CBD5E1" strokeWidth="2" />
            <circle
              cx="6"
              cy="20"
              r="3.2"
              fill="#F87171"
              className={showUnderpassHazard && !calmMode ? 'animate-dr-beacon' : ''}
            />
            <ellipse
              cx="94"
              cy="21"
              rx="14"
              ry="4"
              fill="#FEF08A"
              fillOpacity={showUnderpassHazard ? '0.35' : '0.15'}
            />
          </g>
        </g>

        {/* TWO-STOREY RESIDENTIAL BUILDING CROSS-SECTION (LEFT) */}
        <g>
          {/* Rooftop Overhead Water Tank & Rainwater Downspout */}
          <rect x="68" y="44" width="54" height="32" rx="3" fill="#475569" stroke="#1E293B" strokeWidth="1.5" />
          <rect x="64" y="40" width="62" height="6" rx="2" fill="#334155" />
          <line x1="378" y1="88" x2="378" y2="340" stroke="#475569" strokeWidth="4" />

          {/* Outer Building Shell & Roof Parapet */}
          <rect x="44" y="88" width="336" height="292" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2.5" />
          <rect x="38" y="76" width="348" height="14" rx="2" fill="#334155" />

          {/* 2nd Floor Safe Zone Backdrop + Guarded Highlight Ring when Active */}
          <rect
            x="48"
            y="92"
            width="328"
            height="114"
            fill="url(#uf-safe-glow)"
            stroke={evacuateVisible ? '#10B981' : 'none'}
            strokeWidth={evacuateVisible ? '2' : '0'}
          />

          {/* Warm Window Lights Upstairs */}
          <rect x="74" y="122" width="66" height="52" rx="3" fill="#FEF3C7" stroke="#475569" strokeWidth="2" />
          <line x1="107" y1="122" x2="107" y2="174" stroke="#94A3B8" strokeWidth="1.2" />
          <rect x="166" y="122" width="66" height="52" rx="3" fill="#FEF3C7" stroke="#475569" strokeWidth="2" />
          <line x1="199" y1="122" x2="199" y2="174" stroke="#94A3B8" strokeWidth="1.2" />

          {/* 2nd Floor Balcony / Corridor Railing */}
          <line x1="48" y1="194" x2="292" y2="194" stroke="#64748B" strokeWidth="2" />

          {/* 2F Safe Zone Badge inside Building */}
          <rect x="74" y="99" width="148" height="18" rx="3" fill="#065F46" />
          <text x="148" y="111" textAnchor="middle" fill="#ECFDF5" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            2F SAFE ZONE (DRY)
          </text>

          {/* Floor Slab Separator */}
          <rect x="44" y="206" width="248" height="10" fill="#334155" />

          {/* Internal Staircase Shaft connecting Ground -> 2nd Floor */}
          <rect x="292" y="92" width="84" height="248" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
          <path
            d="M 294 336 L 314 336 L 314 314 L 332 314 L 332 292 L 350 292 L 350 270 L 368 270 L 368 248 L 352 248 L 352 226 L 334 226 L 334 206 L 310 206"
            fill="none"
            stroke="#475569"
            strokeWidth="3"
          />

          {/* Ground Floor Living Space + Porch Overhang */}
          <rect x="48" y="216" width="244" height="124" fill="#FFFFFF" />
          <polygon points="380,236 420,248 380,248" fill="#334155" />
          {/* Porch Light Cone (Flickers only when powerActive, goes dark when MCB isolated!) */}
          {powerActive && (
            <ellipse
              cx="398"
              cy="280"
              rx="26"
              ry="34"
              fill="url(#uf-porch-light)"
              className={!calmMode ? 'animate-dr-beacon' : ''}
            />
          )}
          <circle
            cx="398"
            cy="251"
            r="4"
            fill={powerActive ? '#FDE047' : '#64748B'}
          />

          {/* Doorway & Low Threshold */}
          <rect x="234" y="248" width="44" height="92" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
          {/* Low Wall Sockets */}
          <rect
            x="150"
            y="302"
            width="16"
            height="14"
            rx="2"
            fill="#E2E8F0"
            stroke={worldFlags.floodPowerIsolated ? '#238B65' : '#D94343'}
            strokeWidth="1.5"
          />

          {/* MCB Electrical Main Distribution Board */}
          <g transform="translate(74, 240)">
            <rect
              x="0"
              y="0"
              width="48"
              height="54"
              rx="4"
              fill="#0F172A"
              stroke={worldFlags.floodPowerIsolated ? '#10B981' : '#F28C38'}
              strokeWidth="2"
            />
            <rect x="8" y="10" width="32" height="16" rx="2" fill="#1E293B" />
            <circle
              cx="24"
              cy="39"
              r="5"
              fill={worldFlags.floodPowerIsolated ? '#10B981' : '#EF4444'}
              className={!worldFlags.floodPowerIsolated && !calmMode ? 'animate-dr-beacon' : ''}
            />
            <text
              x="24"
              y="21"
              textAnchor="middle"
              fill={worldFlags.floodPowerIsolated ? '#6EE7B7' : '#FDE047'}
              fontSize="8.5"
              fontWeight="700"
              fontFamily="IBM Plex Mono, monospace"
            >
              {worldFlags.floodPowerIsolated ? 'MCB OFF' : 'LIVE'}
            </text>
          </g>

          {/* Sub-surface Basement Sump / Storm Drain Culvert beneath Courtyard */}
          <rect x="44" y="340" width="336" height="44" fill="#0F172A" stroke="#475569" strokeWidth="1.5" />
          <text x="60" y="366" fill="#E2E8F0" fontSize="9.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            BASEMENT &amp; DRAIN SUMP ZONE
          </text>
        </g>

        {/* COURTYARD STORM DRAIN GRATE (Matches Opening Hotspot at ~34%-40% X, ~70% Y) */}
        <g transform="translate(322, 378)">
          <rect x="0" y="0" width="76" height="28" rx="3" fill="#0F172A" stroke="#94A3B8" strokeWidth="2" />
          <line x1="15" y1="3" x2="15" y2="25" stroke="#CBD5E1" strokeWidth="3" />
          <line x1="30" y1="3" x2="30" y2="25" stroke="#CBD5E1" strokeWidth="3" />
          <line x1="45" y1="3" x2="45" y2="25" stroke="#CBD5E1" strokeWidth="3" />
          <line x1="60" y1="3" x2="60" y2="25" stroke="#CBD5E1" strokeWidth="3" />
          {/* Upward Drain Backflow Jets */}
          <path
            d="M 22 4 L 22 -12 M 38 4 L 38 -18 M 54 4 L 54 -12"
            stroke="#7DD3FC"
            strokeWidth="2.2"
            strokeLinecap="round"
            className={!calmMode ? 'animate-dr-beacon' : ''}
          />
          {/* Drain Backflow Expanding Ripples */}
          <ellipse
            cx="38"
            cy="14"
            rx="34"
            ry="11"
            fill="none"
            stroke="#7DD3FC"
            strokeWidth="2"
            className={!calmMode ? 'animate-dr-ripple' : ''}
          />
          <ellipse
            cx="38"
            cy="14"
            rx="22"
            ry="7"
            fill="none"
            stroke="#E0F2FE"
            strokeWidth="1.5"
            className={!calmMode ? 'animate-dr-ripple' : ''}
            style={{ animationDelay: '0.75s' }}
          />
        </g>

        {/* HUMAN SILHOUETTES (Resident & Mrs. Rao reacting to state) */}
        <g
          transform={
            sceneCue === 'upper-shelter'
              ? 'translate(245, 152)'
              : worldFlags.floodPowerIsolated
              ? 'translate(132, 286)'
              : 'translate(196, 286)'
          }
          className="transition-transform duration-700 ease-out"
        >
          <circle cx="0" cy="0" r="9" fill="#0F172A" />
          <path d="M -9 11 Q 0 8 9 11 L 7 34 L -7 34 Z" fill="#2563EB" />
        </g>

        <g
          transform={
            worldFlags.floodNeighbourRelocated || sceneCue === 'upper-shelter'
              ? 'translate(274, 152)'
              : 'translate(262, 286)'
          }
          className="transition-transform duration-700 ease-out"
        >
          <circle cx="0" cy="0" r="8.5" fill="#0F172A" />
          <path d="M -8 10 Q 0 7 8 10 L 6 33 L -6 33 Z" fill="#0D9488" />
          <text
            x="0"
            y="-14"
            textAnchor="middle"
            fill={worldFlags.floodNeighbourRelocated ? '#065F46' : '#0F172A'}
            fontSize="8.5"
            fontWeight="700"
            fontFamily="IBM Plex Mono, monospace"
          >
            MRS. RAO
          </text>
        </g>

        {/* STREETLIGHT POLE (Tilts in Peak Surge Stage) */}
        <g
          transform={leaningPole ? 'rotate(11 588 340)' : 'rotate(0 588 340)'}
          className="transition-transform duration-700 ease-out"
        >
          <line x1="588" y1="126" x2="588" y2="342" stroke="#1E293B" strokeWidth="6" />
          <line x1="540" y1="126" x2="590" y2="126" stroke="#1E293B" strokeWidth="5" />
          <ellipse
            cx="542"
            cy="134"
            rx="12"
            ry="5"
            fill={leaningPole ? '#64748B' : '#FDE047'}
            opacity={leaningPole ? 0.45 : 0.85}
          />
        </g>
      </g>

      {/* MULTI-LAYER ANIMATED FLOODWATER (4 Layers + GSAP Smooth Elevation) */}
      <g clipPath="url(#uf-water-clip)" className="dr-parallax-fg">
        <g ref={waterGroupRef} transform={`translate(0, ${waterSurfaceY})`}>
          {/* Layer 1: Deep Surge Current Wave */}
          <path
            d="M -60 8 Q 40 -8 140 8 T 340 8 T 540 8 T 740 8 T 940 8 T 1080 8 L 1080 340 L -60 340 Z"
            fill="url(#uf-water-deep)"
            className={!calmMode ? 'animate-dr-wave-slow' : ''}
          />
          {/* Layer 2: Mid Translucent Counter-Wave */}
          <path
            d="M -80 14 Q 20 0 120 14 T 320 14 T 520 14 T 720 14 T 920 14 T 1080 14 L 1080 340 L -80 340 Z"
            fill="url(#uf-water-mid)"
            className={!calmMode ? 'animate-dr-wave-mid' : ''}
          />
          {/* Layer 3: Subsurface Flowing Caustic Streaks */}
          <g className={!calmMode ? 'animate-dr-caustic' : ''} opacity="0.32">
            <line x1="120" y1="42" x2="215" y2="42" stroke="#BAE6FD" strokeWidth="2" strokeLinecap="round" />
            <line x1="430" y1="54" x2="565" y2="54" stroke="#BAE6FD" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="710" y1="46" x2="835" y2="46" stroke="#E0F2FE" strokeWidth="2" strokeLinecap="round" />
            <line x1="250" y1="84" x2="360" y2="84" stroke="#7DD3FC" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="590" y1="92" x2="720" y2="92" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" />
          </g>
          {/* Layer 4: Front Crest Highlight Wave */}
          <path
            d="M -40 19 Q 50 9 150 19 T 350 19 T 550 19 T 750 19 T 950 19 T 1080 19"
            fill="none"
            stroke="#E0F2FE"
            strokeWidth="2.5"
            strokeOpacity="0.72"
            className={!calmMode ? 'animate-dr-wave-fast' : ''}
          />
        </g>
      </g>

      {/* ANIMATED EVACUATION ROUTE TO 2ND FLOOR SAFE ZONE */}
      {evacuateVisible && (
        <g>
          {/* Soft Glowing Path Aura */}
          <path
            d="M 190 302 L 306 302 L 352 246 L 318 176 L 248 176"
            fill="none"
            stroke="#10B981"
            strokeWidth="8"
            strokeOpacity="0.22"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Animated Flowing Chevron Route + Directional Arrowhead */}
          <path
            ref={evacDrawRef}
            d="M 190 302 L 306 302 L 352 246 L 318 176 L 262 176"
            fill="none"
            stroke="#10B981"
            strokeWidth="3.2"
            strokeDasharray="10 8"
            strokeLinecap="round"
            strokeLinejoin="round"
            markerEnd="url(#uf-arrow-green)"
            className={!calmMode ? 'animate-dr-evac-flow' : ''}
          />
          {/* Pulsing Safe Zone Beacon on 2nd Floor */}
          <circle cx="242" cy="176" r="15" fill="#10B981" fillOpacity="0.22" stroke="#10B981" strokeWidth="2" />
          <circle
            cx="242"
            cy="176"
            r="24"
            fill="none"
            stroke="#34D399"
            strokeWidth="1.6"
            className={!calmMode ? 'animate-dr-radar' : ''}
          />
        </g>
      )}

      {/* HAZARD ZONE OVERLAYS */}
      {showUnderpassHazard && (
        <g>
          <rect
            x="668"
            y="286"
            width="235"
            height="92"
            rx="6"
            fill="#EF4444"
            fillOpacity="0.16"
            stroke="#F87171"
            strokeWidth="1.8"
            strokeDasharray="6 4"
            className={!calmMode ? 'animate-dr-hazard-soft' : ''}
          />
          <rect x="682" y="294" width="208" height="20" rx="3" fill="#991B1B" />
          <text x="786" y="308" textAnchor="middle" fill="#FEF2F2" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            {worldFlags.floodUnderpassAvoided ? 'UNDERPASS BLOCKED (AVOIDED)' : 'HAZARD: SUBMERGED UNDERPASS'}
          </text>
        </g>
      )}

      {leaningPole && (
        <g>
          <circle
            cx="575"
            cy="336"
            r="34"
            fill="#F97316"
            fillOpacity="0.18"
            stroke="#FB923C"
            strokeWidth="1.8"
            strokeDasharray="5 4"
            className={!calmMode ? 'animate-dr-hazard-soft' : ''}
          />
          <rect x="502" y="286" width="146" height="19" rx="3" fill="#9A3412" />
          <text x="575" y="299" textAnchor="middle" fill="#FFEDD5" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            HAZARD: LEANING POLE
          </text>
        </g>
      )}

      {/* QUALITATIVE FLOODWATER STAGE RULER */}
      <g transform="translate(894, 240)">
        <rect x="0" y="0" width="54" height="162" rx="6" fill="#0F172A" fillOpacity="0.86" stroke="#334155" strokeWidth="1.2" />
        <text x="27" y="16" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono, monospace">
          STAGE
        </text>
        {[
          { label: 'CRIT', y: 34, active: telemetry.primaryLevel === 'Critical', color: '#EF4444' },
          { label: 'HIGH', y: 68, active: telemetry.primaryLevel === 'High', color: '#F28C38' },
          { label: 'RISE', y: 102, active: telemetry.primaryLevel === 'Rising', color: '#38BDF8' },
          { label: 'LOW', y: 136, active: telemetry.primaryLevel === 'Low', color: '#94A3B8' },
        ].map((tick) => (
          <g key={tick.label}>
            <line x1="8" y1={tick.y} x2="18" y2={tick.y} stroke={tick.active ? tick.color : '#475569'} strokeWidth="2.5" />
            <text
              x="22"
              y={tick.y + 3}
              fill={tick.active ? '#FFFFFF' : '#64748B'}
              fontSize="8.5"
              fontWeight={tick.active ? '700' : '400'}
              fontFamily="IBM Plex Mono, monospace"
            >
              {tick.label}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
