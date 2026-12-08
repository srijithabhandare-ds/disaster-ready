import React from 'react';
import type { QualitativeEnvironmentTelemetry } from '../../../simulations/engine/telemetryHelpers';

interface SceneVisualProps {
  isOpening: boolean;
  sceneCue: string;
  calmMode: boolean;
  showEvacRoute: boolean;
  telemetry: QualitativeEnvironmentTelemetry;
}

export function CrowdEmergencyScene({
  isOpening,
  sceneCue,
  calmMode,
  showEvacRoute,
  telemetry,
}: SceneVisualProps) {
  const { worldFlags } = telemetry;
  const compressed =
    isOpening || sceneCue === 'fob-compression' || sceneCue === 'dense-surge';
  const denseSurge = sceneCue === 'dense-surge' || sceneCue === 'fob-compression';
  const openConcourse = sceneCue === 'open-concourse' || sceneCue === 'edge-recovery';

  // Generate commuter crowd silhouettes cleanly positioned by density stage
  const crowdCoords = compressed
    ? [
        [345, 215], [372, 238], [398, 210], [420, 245], [444, 218],
        [468, 242], [492, 212], [516, 236], [538, 214], [562, 240],
        [408, 272], [448, 276], [486, 274], [526, 272],
      ]
    : [
        [185, 224], [256, 256], [332, 226], [420, 260], [525, 228],
        [635, 262], [735, 236], [790, 274], [835, 230],
      ];

  return (
    <svg
      viewBox="0 0 960 540"
      className="w-full h-full select-none"
      aria-label="Animated crowd emergency scene showing railway foot-overbridge bottleneck, counter-flow compression, diagonal perimeter escape route, RPF responder, and outer open concourse"
    >
      <defs>
        <marker
          id="ce-arrow-green"
          viewBox="0 0 10 10"
          refX="6"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#10B981" />
        </marker>
        <marker
          id="ce-arrow-red"
          viewBox="0 0 10 10"
          refX="6"
          refY="5"
          markerWidth="4.5"
          markerHeight="4.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626" />
        </marker>
      </defs>
      <rect width="960" height="540" fill="#E2E8F0" />

      {/* Station Concourse Ground & Platform Tracks Zone */}
      <rect x="0" y="370" width="960" height="170" fill="#CBD5E1" />
      <rect x="680" y="135" width="248" height="270" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="2.5" />
      <text x="804" y="168" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        OUTER OPEN CONCOURSE
      </text>

      {/* Railway Foot-Overbridge Span */}
      <rect x="44" y="135" width="600" height="215" rx="6" fill="#FFFFFF" stroke="#334155" strokeWidth="2.5" />
      {/* Upper Guardrail */}
      <line x1="44" y1="185" x2="644" y2="185" stroke="#64748B" strokeWidth="2.5" />
      {/* Stairwell Chokepoint Bay (Matches Opening Hotspot ~54% X, ~42% Y) */}
      <rect x="462" y="135" width="136" height="215" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="2" />
      {[0, 1, 2, 3, 4, 5].map((step) => (
        <line
          key={step}
          x1="472"
          y1={165 + step * 26}
          x2="588"
          y2={165 + step * 26}
          stroke="#94A3B8"
          strokeWidth="2"
        />
      ))}

      {/* Platform Overhead Display Board */}
      <rect x="330" y="42" width="300" height="44" rx="6" fill="#0F172A" />
      <text x="480" y="69" textAnchor="middle" fill="#F8FAFC" fontSize="14" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        PLATFORMS 1 – 4 · JUNCTION FOB
      </text>

      {/* Compression Hazard Zone Boundary over Stair Choke */}
      {denseSurge && (
        <g>
          <rect
            x="332"
            y="188"
            width="268"
            height="122"
            rx="6"
            fill="#EF4444"
            fillOpacity="0.16"
            stroke="#EF4444"
            strokeWidth="2"
            strokeDasharray="6 4"
            className={!calmMode ? 'animate-dr-hazard-soft' : ''}
          />
          <rect x="366" y="156" width="204" height="22" rx="3" fill="#991B1B" />
          <text x="468" y="171" textAnchor="middle" fill="#FEF2F2" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            STAIR CHOKE COMPRESSION ZONE
          </text>
        </g>
      )}

      {/* Counter-Flow Opposition Arrows on Rumour */}
      {sceneCue === 'fob-compression' && (
        <g opacity="0.85">
          <path d="M 310 245 L 250 245" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" markerEnd="url(#ce-arrow-red)" />
          <path d="M 555 245 L 615 245" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" markerEnd="url(#ce-arrow-red)" />
        </g>
      )}

      {/* Animated Commuter Silhouettes */}
      <g className={!calmMode ? 'transition-all duration-700' : ''}>
        {crowdCoords.map(([cx, cy], idx) => (
          <g key={`${idx}-${cx}`} transform={`translate(${cx}, ${cy})`}>
            <circle
              cx="0"
              cy="0"
              r="7.5"
              fill={openConcourse ? '#065F46' : denseSurge ? '#1E293B' : '#334155'}
            />
            <path
              d="M -7 9 L 7 9 L 5.5 25 L -5.5 25 Z"
              fill={openConcourse ? '#10B981' : idx % 3 === 0 ? '#475569' : '#64748B'}
            />
          </g>
        ))}
      </g>

      {/* RPF Personnel Marker at Concourse Entrance */}
      <g transform="translate(742, 326)">
        <circle cx="0" cy="0" r="10" fill="#0F172A" stroke="#FDE047" strokeWidth="2" />
        <text x="0" y="4" textAnchor="middle" fill="#FDE047" fontSize="7" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          RPF
        </text>
        <text x="0" y="24" textAnchor="middle" fill="#065F46" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
          RESPONDER POST
        </text>
      </g>

      {/* Glowing Diagonal Edge Dispersal Route (Boxer Posture -> Outer Concourse) */}
      {showEvacRoute && !isOpening && (
        <g>
          <path
            d="M 420 264 L 540 318 L 656 318 L 760 278"
            fill="none"
            stroke="#10B981"
            strokeWidth="6"
            strokeOpacity="0.24"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 420 264 L 540 318 L 656 318 L 760 278"
            fill="none"
            stroke="#10B981"
            strokeWidth="3.2"
            strokeDasharray="10 8"
            strokeLinecap="round"
            strokeLinejoin="round"
            markerEnd="url(#ce-arrow-green)"
            className={!calmMode ? 'animate-dr-evac-flow' : ''}
          />
          <circle
            cx="804"
            cy="256"
            r="36"
            fill="none"
            stroke="#10B981"
            strokeWidth="1.5"
            className={!calmMode ? 'animate-dr-radar' : ''}
          />
        </g>
      )}

      {/* Status Banner Bottom */}
      <rect x="44" y="438" width="600" height="36" rx="6" fill="#0F172A" />
      <text x="344" y="460" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
        {worldFlags.crowdUsedDiagonalEdge
          ? 'BOXER POSTURE · DIAGONAL PERIMETER EGRESS ACTIVE'
          : openConcourse
          ? 'DISPERSING TO OUTER OPEN CONCOURSE WITH RPF GUIDANCE'
          : 'FOOT-OVERBRIDGE APPROACH · OBSERVE COMPRESSION AT STAIRS'}
      </text>
    </svg>
  );
}
