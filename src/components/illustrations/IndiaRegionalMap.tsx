import React from 'react';
import type { IndiaGeographicZone } from '../../data/regions/indiaRegions';
import { cn } from '../../utils/cn';

const ZONES: Array<{
  zone: IndiaGeographicZone;
  label: string;
  x: number;
  y: number;
  path: string;
}> = [
  {
    zone: 'North & Himalayan',
    label: 'North & Himalayan',
    x: 195,
    y: 92,
    path: 'M135 28 L250 32 L278 96 L248 156 L142 152 L118 92 Z',
  },
  {
    zone: 'West & Arid',
    label: 'West & Arid',
    x: 118,
    y: 204,
    path: 'M62 152 L142 152 L162 246 L94 276 L46 210 Z',
  },
  {
    zone: 'Central',
    label: 'Central',
    x: 208,
    y: 206,
    path: 'M142 152 L248 156 L262 238 L162 246 Z',
  },
  {
    zone: 'East & Delta',
    label: 'East & Delta',
    x: 300,
    y: 196,
    path: 'M248 156 L332 146 L348 232 L262 238 Z',
  },
  {
    zone: 'North-East',
    label: 'North-East',
    x: 390,
    y: 138,
    path: 'M338 102 L434 94 L444 176 L354 174 Z',
  },
  {
    zone: 'South & Peninsula',
    label: 'South & Peninsula',
    x: 196,
    y: 320,
    path: 'M132 252 L262 238 L240 356 L186 410 L146 346 Z',
  },
  {
    zone: 'Islands',
    label: 'Islands',
    x: 374,
    y: 368,
    path: 'M348 334 L402 334 L402 402 L348 402 Z',
  },
];

export function IndiaRegionalMap({
  selectedZone,
  onSelectZone,
}: {
  selectedZone: IndiaGeographicZone | 'All';
  onSelectZone: (zone: IndiaGeographicZone | 'All') => void;
}) {
  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-2xs">
      <div className="flex items-center justify-between gap-4 mb-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
            Geographic Zone Selector
          </p>
          <p className="text-sm text-[#475569]">
            Select a zone on the schematic map to filter States &amp; Union Territories
          </p>
        </div>
        {selectedZone !== 'All' && (
          <button
            type="button"
            onClick={() => onSelectZone('All')}
            className="text-xs font-semibold text-[#101B2D] underline underline-offset-4 hover:text-[#E5484D] cursor-pointer whitespace-nowrap"
          >
            Show all 36
          </button>
        )}
      </div>

      <svg
        viewBox="0 0 470 435"
        className="w-full max-h-[340px] mx-auto"
        role="group"
        aria-label="Interactive regional hazard zones of India"
      >
        <rect width="470" height="435" rx="8" fill="#F5F7FA" />
        {/* Coastal water subtle arcs */}
        <path
          d="M40 280 Q100 380 186 426 Q290 380 330 265"
          stroke="#CBD5E1"
          strokeWidth="1"
          fill="none"
          strokeDasharray="4 4"
        />

        {ZONES.map((item) => {
          const isActive = selectedZone === item.zone;
          return (
            <g key={item.zone}>
              <path
                d={item.path}
                onClick={() => onSelectZone(isActive ? 'All' : item.zone)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectZone(isActive ? 'All' : item.zone);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                aria-label={`Filter region by ${item.label}`}
                className={cn(
                  'cursor-pointer transition-colors duration-150 focus:outline-none',
                  isActive
                    ? 'fill-[#101B2D] stroke-[#101B2D]'
                    : 'fill-[#E2E8F0] hover:fill-[#CBD5E1] stroke-[#94A3B8]'
                )}
                strokeWidth="1.5"
              />
              <text
                x={item.x}
                y={item.y}
                textAnchor="middle"
                pointerEvents="none"
                fontSize="10"
                fontWeight="600"
                fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
                fill={isActive ? '#FFFFFF' : '#101B2D'}
              >
                {item.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
