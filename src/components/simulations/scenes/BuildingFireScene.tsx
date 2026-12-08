import React from 'react';
import type { QualitativeEnvironmentTelemetry } from '../../../simulations/engine/telemetryHelpers';

interface SceneVisualProps {
  isOpening: boolean;
  sceneCue: string;
  calmMode: boolean;
  showEvacRoute: boolean;
  telemetry: QualitativeEnvironmentTelemetry;
}

export function BuildingFireScene({
  isOpening,
  sceneCue,
  calmMode,
  showEvacRoute,
  telemetry,
}: SceneVisualProps) {
  const { worldFlags } = telemetry;
  const exterior = sceneCue === 'assembly-exterior';
  const heavySmoke = sceneCue === 'corridor-smoke' || sceneCue === 'stairwell-landing';
  const hasHaze =
    isOpening ||
    sceneCue === 'haze-duct' ||
    sceneCue === 'corridor-smoke' ||
    sceneCue === 'stairwell-landing';

  return (
    <svg
      viewBox="0 0 960 540"
      className="w-full h-full select-none"
      aria-label="Animated building fire scene showing 4th floor corridor, ceiling AC duct smoke, passenger lift hazard, protected fire stairwell, and exterior assembly area"
    >
      <defs>
        <linearGradient id="bf-smoke-ceiling" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E293B" stopOpacity={heavySmoke ? '0.88' : '0.42'} />
          <stop offset="65%" stopColor="#334155" stopOpacity={heavySmoke ? '0.48' : '0.16'} />
          <stop offset="100%" stopColor="#475569" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="bf-pantry-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F97316" stopOpacity="0.82" />
          <stop offset="55%" stopColor="#DC2626" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#DC2626" stopOpacity="0" />
        </radialGradient>
        <marker
          id="bf-arrow-green"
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

      {!exterior ? (
        <>
          {/* Interior 4F / 3F Corridor Stage */}
          <rect width="960" height="540" fill="#E2E8F0" />
          {/* Ceiling Plenum & Corridor Perspective */}
          <polygon points="0,0 960,0 790,118 170,118" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.5" />
          <polygon points="0,540 960,540 790,404 170,404" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.5" />
          {/* Main Back Corridor Wall */}
          <rect x="170" y="118" width="620" height="286" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />

          {/* Left Glass Office Partitions & Desks */}
          <rect x="34" y="118" width="136" height="286" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
          <line x1="34" y1="242" x2="170" y2="242" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="58" y="316" width="84" height="52" rx="2" fill="#475569" />

          {/* Passenger Lifts (Left-Center Lobby — Marked Hazard) */}
          <g transform="translate(230, 165)">
            <rect x="0" y="0" width="128" height="239" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
            <line x1="64" y1="0" x2="64" y2="239" stroke="#475569" strokeWidth="2" />
            <rect x="14" y="14" width="100" height="24" rx="3" fill="#991B1B" />
            <text x="64" y="30" textAnchor="middle" fill="#FEF2F2" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              LIFTS · DO NOT USE
            </text>
            {!isOpening && (
              <rect
                x="-6"
                y="-6"
                width="140"
                height="250"
                rx="4"
                fill="#EF4444"
                fillOpacity="0.12"
                stroke="#EF4444"
                strokeWidth="2"
                strokeDasharray="6 4"
                className={!calmMode ? 'animate-dr-hazard-soft' : ''}
              />
            )}
          </g>

          {/* Manual Fire Alarm Call Point */}
          <g transform="translate(425, 240)">
            <rect
              x="0"
              y="0"
              width="32"
              height="40"
              rx="4"
              fill={worldFlags.fireAlarmTriggered ? '#DC2626' : '#991B1B'}
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            <circle
              cx="16"
              cy="14"
              r="5"
              fill={worldFlags.fireAlarmTriggered ? '#FEF08A' : '#FCA5A5'}
              className={worldFlags.fireAlarmTriggered && !calmMode ? 'animate-dr-beacon' : ''}
            />
            <text x="16" y="33" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              {worldFlags.fireAlarmTriggered ? 'ACTIVE' : 'ALARM'}
            </text>
          </g>

          {/* Protected Fire Stairwell Door */}
          <g transform="translate(510, 165)">
            <rect x="0" y="0" width="116" height="239" fill="#E2E8F0" stroke="#065F46" strokeWidth="2.5" />
            <rect x="20" y="18" width="76" height="24" rx="3" fill="#065F46" />
            <text x="58" y="34" textAnchor="middle" fill="#ECFDF5" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              FIRE STAIRS
            </text>
            <circle cx="96" cy="130" r="6" fill="#065F46" />
          </g>

          {/* Server Pantry Heat / Flame Origin (Right Office Bay) */}
          <g transform="translate(790, 118)">
            <rect x="0" y="0" width="136" height="286" fill="#334155" stroke="#475569" strokeWidth="1.8" />
            <rect x="20" y="45" width="96" height="190" fill="#1E293B" rx="3" />
            {!isOpening && (
              <>
                <circle cx="68" cy="165" r="76" fill="url(#bf-pantry-glow)" />
                <path
                  d="M 48 215 Q 52 150 68 128 Q 84 150 88 215 Z"
                  fill="#F97316"
                  className={!calmMode ? 'animate-dr-flame' : ''}
                />
                <path
                  d="M 56 215 Q 60 172 68 156 Q 76 172 80 215 Z"
                  fill="#FDE047"
                  className={!calmMode ? 'animate-dr-flame' : ''}
                />
              </>
            )}
            <text x="68" y="255" textAnchor="middle" fill="#FDBA74" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              PANTRY ORIGIN
            </text>
          </g>

          {/* Ceiling AC Return Grille (Matches Opening Hotspot ~68% X, ~14% Y) */}
          <g transform="translate(624, 58)">
            <rect x="0" y="0" width="112" height="38" rx="4" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
            <line x1="14" y1="12" x2="98" y2="12" stroke="#1E293B" strokeWidth="2.5" />
            <line x1="14" y1="20" x2="98" y2="20" stroke="#1E293B" strokeWidth="2.5" />
            <line x1="14" y1="28" x2="98" y2="28" stroke="#1E293B" strokeWidth="2.5" />
          </g>

          {/* Rolling Ceiling & Corridor Smoke Layers */}
          {hasHaze && (
            <>
              <rect x="0" y="0" width="960" height={heavySmoke ? '315' : '190'} fill="url(#bf-smoke-ceiling)" />
              <g className={!calmMode ? 'animate-dr-smoke' : ''}>
                <ellipse cx="660" cy="126" rx={heavySmoke ? '220' : '92'} ry={heavySmoke ? '52' : '22'} fill="#475569" fillOpacity={heavySmoke ? '0.62' : '0.32'} />
                {heavySmoke && (
                  <ellipse cx="420" cy="158" rx="280" ry="60" fill="#334155" fillOpacity="0.54" />
                )}
              </g>
            </>
          )}

          {/* Occupant Silhouettes */}
          {sceneCue === 'stairwell-landing' && (
            <g transform="translate(568, 344)">
              <circle cx="0" cy="0" r="8.5" fill="#0F172A" />
              <path d="M -8 10 L 8 10 L 6 32 L -6 32 Z" fill="#F28C38" />
              <text x="0" y="-14" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                VIVEK (3F)
              </text>
            </g>
          )}

          {/* Glowing Evacuation Route to Fire Stairwell */}
          {showEvacRoute && !isOpening && (
            <g>
              <path
                d="M 135 352 L 420 352 L 568 352 L 568 275"
                fill="none"
                stroke="#10B981"
                strokeWidth="6"
                strokeOpacity="0.22"
                strokeLinecap="round"
              />
              <path
                d="M 135 352 L 420 352 L 568 352 L 568 290"
                fill="none"
                stroke="#10B981"
                strokeWidth="3"
                strokeDasharray="10 8"
                strokeLinecap="round"
                markerEnd="url(#bf-arrow-green)"
                className={!calmMode ? 'animate-dr-evac-flow' : ''}
              />
              <circle cx="568" cy="272" r="14" fill="#10B981" fillOpacity="0.2" stroke="#10B981" strokeWidth="2" />
            </g>
          )}
        </>
      ) : (
        <>
          {/* Exterior Courtyard Assembly View */}
          <rect width="960" height="540" fill="#CBD5E1" />
          <rect x="0" y="370" width="960" height="170" fill="#94A3B8" />
          {/* Office Tower Facade */}
          <rect x="64" y="65" width="290" height="305" fill="#475569" stroke="#1E293B" strokeWidth="2" />
          <rect x="92" y="100" width="234" height="190" fill="#E2E8F0" stroke="#334155" strokeWidth="1.5" />
          {/* Upper Smoke Plume */}
          <g className={!calmMode ? 'animate-dr-smoke' : ''}>
            <ellipse cx="295" cy="96" rx="115" ry="38" fill="#334155" fillOpacity="0.65" />
          </g>
          {/* Glass Facade Exclusion Boundary */}
          <rect
            x="48"
            y="328"
            width="340"
            height="72"
            rx="4"
            fill="#EF4444"
            fillOpacity="0.16"
            stroke="#EF4444"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          <text x="218" y="390" textAnchor="middle" fill="#991B1B" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            GLASS FALL &amp; FIRE TENDER ZONE
          </text>

          {/* Assembly Safe Point Beacon */}
          <g transform="translate(740, 396)">
            <circle cx="0" cy="0" r="46" fill="#10B981" fillOpacity="0.18" stroke="#10B981" strokeWidth="2.5" />
            <circle
              cx="0"
              cy="0"
              r="62"
              fill="none"
              stroke="#10B981"
              strokeWidth="1.5"
              className={!calmMode ? 'animate-dr-radar' : ''}
            />
            <text x="0" y="4" textAnchor="middle" fill="#064E3B" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              ASSEMBLY POINT
            </text>
          </g>

          {showEvacRoute && (
            <path
              d="M 380 356 L 680 396"
              fill="none"
              stroke="#10B981"
              strokeWidth="3.5"
              strokeDasharray="10 8"
              markerEnd="url(#bf-arrow-green)"
              className={!calmMode ? 'animate-dr-evac-flow' : ''}
            />
          )}
        </>
      )}
    </svg>
  );
}
