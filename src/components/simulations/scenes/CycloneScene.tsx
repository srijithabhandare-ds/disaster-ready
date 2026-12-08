import React from 'react';
import type { QualitativeEnvironmentTelemetry } from '../../../simulations/engine/telemetryHelpers';

interface SceneVisualProps {
  isOpening: boolean;
  sceneCue: string;
  calmMode: boolean;
  showEvacRoute: boolean;
  telemetry: QualitativeEnvironmentTelemetry;
}

export function CycloneScene({
  isOpening,
  sceneCue,
  calmMode,
  showEvacRoute,
  telemetry,
}: SceneVisualProps) {
  const { worldFlags } = telemetry;
  const isEyeCalm = sceneCue === 'eye-calm';
  const highWind = sceneCue === 'squall-clouds' || sceneCue === 'pre-landfall-wind';
  const postStorm = sceneCue === 'post-storm';

  return (
    <svg
      viewBox="0 0 960 540"
      className="w-full h-full select-none"
      aria-label="Animated cyclone scene showing coastal tile-roof home, weather radio and barometer, storm surge waves, bending palm tree, coastal road hazard, and reinforced inland cyclone shelter"
    >
      <defs>
        <linearGradient id="cy-sky-grad" x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            stopColor={isEyeCalm ? '#7DD3FC' : highWind ? '#1E293B' : '#334155'}
          />
          <stop
            offset="100%"
            stopColor={isEyeCalm ? '#E0F2FE' : highWind ? '#475569' : '#94A3B8'}
          />
        </linearGradient>
        <marker
          id="cy-arrow-green"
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

      {/* Dynamic Cyclone Sky */}
      <rect width="960" height="540" fill="url(#cy-sky-grad)" />

      {/* Deceptive Eye-Calm Sunlight & Looming Reverse Eyewall Clouds */}
      {isEyeCalm ? (
        <>
          <circle cx="480" cy="115" r="42" fill="#FEF08A" fillOpacity="0.85" />
          <ellipse cx="140" cy="86" rx="180" ry="44" fill="#334155" opacity="0.7" />
          <ellipse cx="830" cy="86" rx="180" ry="44" fill="#334155" opacity="0.7" />
          <rect x="292" y="18" width="376" height="24" rx="4" fill="#991B1B" />
          <text x="480" y="34" textAnchor="middle" fill="#FEF2F2" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            CYCLONE EYE PASSING · REVERSE EYEWALL FOLLOWS
          </text>
        </>
      ) : (
        <g opacity={highWind ? 0.78 : 0.45} className={!calmMode ? 'animate-dr-water' : ''}>
          <ellipse cx="220" cy="70" rx="190" ry="40" fill="#1E293B" />
          <ellipse cx="590" cy="54" rx="220" ry="46" fill="#0F172A" />
        </g>
      )}

      {/* Coastal Sea Surge Horizon */}
      <rect x="0" y="325" width="960" height="65" fill="#0284C7" fillOpacity="0.52" />
      <path
        d="M -60 338 Q 40 326 140 338 T 340 338 T 540 338 T 740 338 T 940 338 T 1080 338 L 1080 390 L -60 390 Z"
        fill="#0369A1"
        fillOpacity="0.7"
        className={!calmMode && !isEyeCalm ? 'animate-dr-wave-mid' : ''}
      />

      {/* Coastal Road vs Inland Ground */}
      <rect x="0" y="388" width="960" height="152" fill="#CBD5E1" />
      <rect x="340" y="388" width="340" height="44" fill="#475569" />

      {/* Coastal Beach Surge Hazard Overlay */}
      <rect
        x="348"
        y="386"
        width="320"
        height="48"
        rx="4"
        fill="#EF4444"
        fillOpacity="0.18"
        stroke="#EF4444"
        strokeWidth="1.8"
        strokeDasharray="6 4"
      />
      <text x="508" y="415" textAnchor="middle" fill="#FEF2F2" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        COASTAL ROAD · STORM SURGE HAZARD
      </text>

      {/* Tile-Roof Coastal Home (Left) */}
      <g transform="translate(52, 182)">
        <rect x="0" y="48" width="286" height="160" fill="#F8FAFC" stroke="#334155" strokeWidth="2.5" />
        <polygon points="-20,48 143,-22 306,48" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />
        {/* Veranda Table with Barometer & Battery Radio (Matches Opening Hotspot ~22% X, ~52% Y) */}
        <rect x="130" y="106" width="76" height="48" rx="4" fill="#0F172A" stroke="#64748B" strokeWidth="1.5" />
        <circle cx="152" cy="130" r="12" fill="#F8FAFC" />
        <line x1="152" y1="130" x2="144" y2="122" stroke="#D94343" strokeWidth="2.5" />
        <line x1="184" y1="90" x2="184" y2="106" stroke="#CBD5E1" strokeWidth="2.5" />
        {!calmMode && (
          <path
            d="M 192 94 Q 202 88 192 80"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2"
            className="animate-dr-beacon"
          />
        )}
        <text x="168" y="168" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          {worldFlags.cyPreparedKit ? 'KIT PACKED · POWER OFF' : 'TILE-ROOF HOME'}
        </text>
      </g>

      {/* Bending Coastal Palm Tree */}
      <g className={!calmMode && highWind ? 'animate-dr-tree-gale' : ''}>
        <path
          d={highWind ? 'M 435 390 Q 478 265 538 195' : 'M 435 390 Q 452 265 468 190'}
          stroke="#475569"
          strokeWidth="10"
          fill="none"
        />
        <path
          d={
            highWind
              ? 'M 538 195 L 598 182 M 538 195 L 588 220 M 538 195 L 496 164'
              : 'M 468 190 L 520 176 M 468 190 L 510 214 M 468 190 L 420 170'
          }
          stroke="#059669"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </g>

      {/* Reinforced Multi-Purpose Cyclone Shelter (Inland Right) */}
      <g transform="translate(684, 210)">
        <rect
          x="0"
          y="0"
          width="232"
          height="182"
          rx="6"
          fill="#E2E8F0"
          stroke="#065F46"
          strokeWidth="3"
        />
        <rect x="0" y="0" width="232" height="28" rx="4" fill="#065F46" />
        <text x="116" y="18" textAnchor="middle" fill="#ECFDF5" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          MULTI-PURPOSE CYCLONE SHELTER
        </text>
        <rect x="30" y="54" width="52" height="44" rx="3" fill="#FEF3C7" stroke="#334155" strokeWidth="1.5" />
        <rect x="150" y="54" width="52" height="44" rx="3" fill="#FEF3C7" stroke="#334155" strokeWidth="1.5" />
        <rect x="92" y="114" width="48" height="68" fill="#10B981" fillOpacity="0.22" stroke="#065F46" strokeWidth="2" />
        <circle
          cx="116"
          cy="148"
          r="24"
          fill="none"
          stroke="#10B981"
          strokeWidth="1.5"
          className={!calmMode ? 'animate-dr-radar' : ''}
        />
      </g>

      {/* Post-Storm Downed Power Line Hazard */}
      {postStorm && (
        <g transform="translate(390, 440)">
          <path d="M 0 0 Q 45 26 95 8 T 165 24" fill="none" stroke="#1E293B" strokeWidth="3" />
          <rect
            x="16"
            y="-12"
            width="148"
            height="46"
            rx="4"
            fill="#F97316"
            fillOpacity="0.18"
            stroke="#F97316"
            strokeWidth="1.8"
            strokeDasharray="5 4"
          />
          <text x="90" y="14" textAnchor="middle" fill="#9A3412" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            SNAPPED LIVE WIRE ZONE
          </text>
        </g>
      )}

      {/* Inland Municipal Evacuation Route */}
      {showEvacRoute && !isOpening && (
        <g>
          <path
            d="M 275 352 Q 490 480 658 378 L 765 362"
            fill="none"
            stroke="#10B981"
            strokeWidth="6"
            strokeOpacity="0.22"
            strokeLinecap="round"
          />
          <path
            d="M 275 352 Q 490 480 658 378 L 765 362"
            fill="none"
            stroke="#10B981"
            strokeWidth="3.2"
            strokeDasharray="10 8"
            strokeLinecap="round"
            markerEnd="url(#cy-arrow-green)"
            className={!calmMode ? 'animate-dr-evac-flow' : ''}
          />
        </g>
      )}
    </svg>
  );
}
