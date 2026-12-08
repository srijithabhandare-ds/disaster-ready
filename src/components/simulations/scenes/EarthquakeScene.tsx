import React from 'react';
import type { QualitativeEnvironmentTelemetry } from '../../../simulations/engine/telemetryHelpers';

interface SceneVisualProps {
  isOpening: boolean;
  sceneCue: string;
  calmMode: boolean;
  showEvacRoute: boolean;
  telemetry: QualitativeEnvironmentTelemetry;
}

export function EarthquakeScene({
  isOpening,
  sceneCue,
  calmMode,
  showEvacRoute,
  telemetry,
}: SceneVisualProps) {
  const { worldFlags } = telemetry;
  const isShaking = !calmMode && sceneCue === 'tremor-onset';
  const showCrack = sceneCue === 'shaking-stopped' || sceneCue === 'courtyard-assembly';
  const outdoor = sceneCue === 'courtyard-assembly' || sceneCue === 'open-field';

  return (
    <svg
      viewBox="0 0 960 540"
      className={`w-full h-full select-none ${isShaking ? 'animate-dr-tremor' : ''}`}
      aria-label="Animated earthquake scene showing 3rd floor lecture hall, swaying projector, drop-cover-hold desk target, structural crack, and open campus field assembly"
    >
      <defs>
        <marker
          id="eq-arrow-green"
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
      <rect width="960" height="540" fill={outdoor ? '#DBEAFE' : '#F8FAFC'} />

      {!outdoor ? (
        <>
          {/* Ceiling Slab & Corridor Wall */}
          <rect x="0" y="0" width="960" height="74" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="0" y="405" width="960" height="135" fill="#CBD5E1" />

          {/* Swaying Ceiling Projector Mount (Matches Opening Hotspot ~46% X, ~12% Y) */}
          <g
            transform={isOpening || isShaking ? 'rotate(4 470 20)' : 'rotate(0 470 20)'}
            className="transition-transform duration-300"
          >
            <line x1="470" y1="16" x2="470" y2="86" stroke="#1E293B" strokeWidth="4" />
            <rect x="438" y="84" width="64" height="24" rx="4" fill="#0F172A" />
          </g>

          {/* Left Glass Window Wall (Marked Shatter Hazard Zone) */}
          <g transform="translate(52, 114)">
            <rect x="0" y="0" width="204" height="178" fill="#E0F2FE" stroke="#475569" strokeWidth="2.5" />
            <line x1="102" y1="0" x2="102" y2="178" stroke="#475569" strokeWidth="2" />
            <line x1="0" y1="89" x2="204" y2="89" stroke="#475569" strokeWidth="2" />
            {!isOpening && (
              <rect
                x="-6"
                y="-6"
                width="216"
                height="190"
                rx="4"
                fill="#EF4444"
                fillOpacity="0.12"
                stroke="#EF4444"
                strokeWidth="1.8"
                strokeDasharray="6 4"
              />
            )}
            <rect x="18" y="158" width="168" height="20" rx="3" fill="#991B1B" />
            <text x="102" y="172" textAnchor="middle" fill="#FEF2F2" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              SHATTER GLASS HAZARD
            </text>
          </g>

          {/* Tall Steel Almirah Right (Tipping Risk) */}
          <g
            transform={
              sceneCue === 'tremor-onset' || sceneCue === 'shaking-stopped'
                ? 'translate(744, 116) rotate(-3 65 289)'
                : 'translate(744, 116)'
            }
          >
            <rect x="0" y="0" width="130" height="289" fill="#94A3B8" stroke="#334155" strokeWidth="2.5" />
            <line x1="65" y1="0" x2="65" y2="289" stroke="#475569" strokeWidth="2" />
            <rect
              x="-8"
              y="-6"
              width="146"
              height="300"
              rx="4"
              fill="#F97316"
              fillOpacity="0.12"
              stroke="#F97316"
              strokeWidth="1.8"
              strokeDasharray="6 4"
            />
            <rect x="8" y="256" width="114" height="20" rx="3" fill="#9A3412" />
            <text x="65" y="270" textAnchor="middle" fill="#FFEDD5" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              ALMIRAH FALL ZONE
            </text>
          </g>

          {/* Sturdy Wooden Desks (Drop-Cover-Hold Safe Target) */}
          <g transform="translate(330, 294)">
            <rect x="0" y="0" width="276" height="18" rx="3" fill="#334155" />
            <line x1="22" y1="18" x2="22" y2="111" stroke="#1E293B" strokeWidth="7" />
            <line x1="254" y1="18" x2="254" y2="111" stroke="#1E293B" strokeWidth="7" />

            {/* Under-desk protective safe zone highlight */}
            <rect
              x="34"
              y="22"
              width="208"
              height="86"
              rx="6"
              fill="#10B981"
              fillOpacity="0.16"
              stroke="#10B981"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            <text x="138" y="96" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              DROP · COVER · HOLD ZONE
            </text>

            {/* Student silhouette taking cover under desk if eqTookCover or tremor */}
            {(worldFlags.eqTookCover || sceneCue === 'tremor-onset') && (
              <g transform="translate(138, 66)">
                <circle cx="-12" cy="-6" r="9" fill="#0F172A" />
                <rect x="-4" y="-4" width="26" height="14" rx="5" fill="#2563EB" />
              </g>
            )}
          </g>

          {/* Column Crack on shaking-stopped */}
          {showCrack && (
            <path
              d="M 678 88 L 656 154 L 682 204 L 660 278"
              stroke="#D94343"
              strokeWidth="3.5"
              fill="none"
            />
          )}

          {/* Seismic Waveform Monitor Overlay */}
          <g transform="translate(744, 14)">
            <rect x="0" y="0" width="200" height="46" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="1.2" />
            <text x="12" y="16" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono, monospace">
              SEISMIC SENSOR TRACE
            </text>
            <path
              d={
                sceneCue === 'tremor-onset'
                  ? 'M 12 32 L 32 32 L 42 18 L 52 42 L 62 14 L 72 43 L 84 18 L 96 40 L 108 22 L 124 38 L 144 26 L 188 32'
                  : isOpening
                  ? 'M 12 32 L 72 32 L 82 27 L 92 36 L 102 29 L 114 33 L 188 32'
                  : 'M 12 32 L 96 32 L 104 28 L 112 35 L 120 31 L 188 32'
              }
              fill="none"
              stroke={sceneCue === 'tremor-onset' ? '#EF4444' : '#38BDF8'}
              strokeWidth="2"
            />
          </g>
        </>
      ) : (
        <>
          {/* Exterior Campus Grounds & Open Sports Field */}
          <rect x="0" y="340" width="960" height="200" fill="#D1FAE5" />
          <rect x="0" y="340" width="320" height="200" fill="#CBD5E1" />
          {/* Campus Building Parapet & Facade Windows */}
          <rect x="46" y="76" width="234" height="264" fill="#64748B" stroke="#334155" strokeWidth="2.5" />
          <rect x="40" y="66" width="246" height="14" fill="#334155" />
          {[104, 174, 244].map((wy) => (
            <g key={wy}>
              <rect x="70" y={wy} width="44" height="36" rx="2" fill="#CBD5E1" stroke="#334155" strokeWidth="1.5" />
              <rect x="136" y={wy} width="44" height="36" rx="2" fill="#CBD5E1" stroke="#334155" strokeWidth="1.5" />
              <rect x="202" y={wy} width="44" height="36" rx="2" fill="#CBD5E1" stroke="#334155" strokeWidth="1.5" />
            </g>
          ))}
          <rect x="136" y="294" width="44" height="46" fill="#334155" />

          {/* Masonry Parapet & Overhead Cable Hazard */}
          <rect
            x="278"
            y="290"
            width="136"
            height="70"
            rx="4"
            fill="#EF4444"
            fillOpacity="0.16"
            stroke="#EF4444"
            strokeWidth="1.8"
            strokeDasharray="6 4"
          />
          <text x="346" y="348" textAnchor="middle" fill="#991B1B" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            PARAPET FALL ZONE
          </text>

          {/* Open Sports Field Safe Zone */}
          <g transform="translate(715, 420)">
            <circle cx="0" cy="0" r="64" fill="#10B981" fillOpacity="0.18" stroke="#10B981" strokeWidth="2.5" />
            <circle
              cx="0"
              cy="0"
              r="82"
              fill="none"
              stroke="#10B981"
              strokeWidth="1.5"
              className={!calmMode ? 'animate-dr-radar' : ''}
            />
            <text x="0" y="4" textAnchor="middle" fill="#064E3B" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              OPEN SPORTS FIELD
            </text>
          </g>

          {showEvacRoute && (
            <path
              d="M 330 356 L 635 420"
              fill="none"
              stroke="#10B981"
              strokeWidth="3.5"
              strokeDasharray="10 8"
              markerEnd="url(#eq-arrow-green)"
              className={!calmMode ? 'animate-dr-evac-flow' : ''}
            />
          )}

          {worldFlags.eqInOpenField && (
            <g transform="translate(715, 384)">
              <circle cx="0" cy="0" r="8" fill="#0F172A" />
              <path d="M -8 10 L 8 10 L 6 30 L -6 30 Z" fill="#059669" />
            </g>
          )}
        </>
      )}
    </svg>
  );
}
