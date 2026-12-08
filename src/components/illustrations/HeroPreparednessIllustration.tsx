import React from 'react';

export function HeroPreparednessIllustration({ calmMode }: { calmMode: boolean }) {
  return (
    <div
      className="relative w-full h-full min-h-[380px] lg:min-h-[470px] rounded-2xl bg-[#101B2D] border border-[#23334D] overflow-hidden flex items-center justify-center p-6 sm:p-8 shadow-[0_18px_40px_-18px_rgba(16,27,45,0.45)]"
      aria-label="Architectural emergency preparedness diagram showing safe building egress, flood elevation, seismic anchoring, and coastal warning awareness"
      role="img"
    >
      <div className="absolute inset-0 bg-architectural-grid-dark opacity-75 pointer-events-none" />
      <div
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#38BDF8]/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#16A34A]/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 640 480"
        className="relative z-10 w-full h-full max-w-[600px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Horizon & Ground Strata */}
        <line x1="36" y1="392" x2="604" y2="392" stroke="#334155" strokeWidth="1.5" />
        <line x1="36" y1="414" x2="604" y2="414" stroke="#1E293B" strokeWidth="1" strokeDasharray="4 6" />

        {/* Left Zone: Flood Elevation & Drainage Contour */}
        <g className={calmMode ? '' : 'animate-dr-water'}>
          <path
            d="M44 392 C88 372, 134 374, 178 392"
            stroke="#38BDF8"
            strokeWidth="1.5"
            strokeOpacity="0.65"
          />
          <path
            d="M52 404 C98 388, 142 390, 188 404"
            stroke="#38BDF8"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
        </g>
        <rect x="64" y="318" width="84" height="74" rx="4" fill="#101827" stroke="#334155" strokeWidth="1.5" />
        <rect x="76" y="330" width="24" height="22" rx="2" stroke="#475569" strokeWidth="1.2" />
        <rect x="112" y="330" width="24" height="22" rx="2" stroke="#475569" strokeWidth="1.2" />
        <path d="M60 318 L106 286 L152 318" stroke="#64748B" strokeWidth="1.5" />
        <line x1="106" y1="286" x2="106" y2="254" stroke="#475569" strokeWidth="1.2" />
        <circle cx="106" cy="248" r="5" fill="#F28C38" />

        {/* Centre Architectural Building Cross-Section (Stairwell + Safe Egress + Seismic Brace) */}
        <rect x="206" y="102" width="228" height="290" rx="6" fill="#101827" stroke="#475569" strokeWidth="1.75" />
        {/* Floor slabs */}
        <line x1="206" y1="174" x2="434" y2="174" stroke="#334155" strokeWidth="1.5" />
        <line x1="206" y1="246" x2="434" y2="246" stroke="#334155" strokeWidth="1.5" />
        <line x1="206" y1="318" x2="434" y2="318" stroke="#334155" strokeWidth="1.5" />

        {/* Protected Fire Stairwell Shaft (Right column of building) */}
        <rect x="356" y="102" width="78" height="290" fill="#0D192B" stroke="#238B65" strokeWidth="1.5" />
        {/* Stair flights */}
        <path
          d="M366 164 L394 164 L394 136 L422 136"
          stroke="#238B65"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M366 236 L394 236 L394 208 L422 208"
          stroke="#238B65"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M366 308 L394 308 L394 280 L422 280"
          stroke="#238B65"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M366 382 L394 382 L394 352 L422 352"
          stroke="#238B65"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Safe Egress Flow Vector */}
        <path
          d="M250 156 L338 156 L338 370 L468 370"
          stroke="#238B65"
          strokeOpacity="0.25"
          strokeWidth="2"
        />
        <path
          d="M250 156 L338 156 L338 370 L468 370"
          stroke="#34D399"
          strokeWidth="2"
          strokeDasharray={calmMode ? undefined : '6 5'}
          className={calmMode ? '' : 'animate-dr-route'}
        />
        <polygon points="468,365 478,370 468,375" fill="#34D399" />

        {/* Seismic Diagonal Cross-Bracing Bay */}
        <line x1="216" y1="184" x2="344" y2="236" stroke="#334155" strokeWidth="1" />
        <line x1="344" y1="184" x2="216" y2="236" stroke="#334155" strokeWidth="1" />

        {/* Room Windows & Hazard Focus Marker (4th floor) */}
        <rect x="224" y="122" width="42" height="34" rx="2" stroke="#64748B" strokeWidth="1.2" />
        <rect x="282" y="122" width="42" height="34" rx="2" stroke="#64748B" strokeWidth="1.2" />
        <circle cx="245" cy="139" r="6" fill="#D94343" fillOpacity="0.88" />
        <circle
          cx="245"
          cy="139"
          r="14"
          stroke="#D94343"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          className={calmMode ? '' : 'animate-dr-radar'}
        />

        {/* Desk & Drop-Cover Silhouette (3rd floor) */}
        <rect x="232" y="216" width="52" height="6" rx="1" fill="#64748B" />
        <line x1="238" y1="222" x2="238" y2="244" stroke="#64748B" strokeWidth="2" />
        <line x1="278" y1="222" x2="278" y2="244" stroke="#64748B" strokeWidth="2" />

        {/* Assembly Point Marker with Beacon & Check */}
        <circle
          cx="516"
          cy="360"
          r="30"
          stroke="#238B65"
          strokeOpacity="0.35"
          strokeWidth="1.2"
          className={calmMode ? '' : 'animate-dr-beacon'}
        />
        <circle cx="516" cy="360" r="24" fill="#101827" stroke="#238B65" strokeWidth="1.75" />
        <path
          d="M506 361 L513 368 L527 352"
          stroke="#34D399"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Upper Right: Weather / Cyclone Trajectory Arc & Radar Signal Waves */}
        <circle cx="516" cy="144" r="46" stroke="#334155" strokeWidth="1.2" strokeDasharray="4 4" />
        <circle
          cx="516"
          cy="144"
          r="36"
          stroke="#F28C38"
          strokeWidth="1.2"
          strokeOpacity="0.45"
          className={calmMode ? '' : 'animate-dr-radar'}
        />
        <circle cx="516" cy="144" r="26" stroke="#F28C38" strokeWidth="1.5" strokeOpacity="0.7" />
        <circle cx="516" cy="144" r="7" fill="#F28C38" />
        <path d="M472 184 Q516 144 568 106" stroke="#F28C38" strokeWidth="1.2" strokeDasharray="3 4" />

        {/* Architectural Callout Labels (Clean Monospace SVG Captions) */}
        <text x="64" y="232" fill="#94A3B8" fontSize="10" fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace">
          01 FLOOD ELEVATION
        </text>
        <text x="206" y="84" fill="#E2E8F0" fontSize="10" fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace">
          02 STRUCTURAL EGRESS &amp; COVER
        </text>
        <text x="466" y="84" fill="#94A3B8" fontSize="10" fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace">
          03 IMD CYCLONE ARC
        </text>
        <text x="478" y="408" fill="#6EE7B7" fontSize="10" fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace">
          ASSEMBLY POINT
        </text>
      </svg>
    </div>
  );
}
