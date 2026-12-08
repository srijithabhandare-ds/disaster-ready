import React, { useMemo, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  IconAlertTriangle,
  IconArrowRight,
  IconCloudStorm,
  IconCompass,
  IconExternalLink,
  IconMapPin,
  IconRipple,
  IconSearch,
} from '@tabler/icons-react';
import { IndiaRegionalMap } from '../../components/illustrations/IndiaRegionalMap';
import { Input, SectionHeader, SurfaceCard } from '../../components/ui/Primitives';
import { getGuideBySlug } from '../../data/emergencyGuides';
import {
  HAZARD_CATEGORIES,
  INDIA_REGIONS,
  type HazardTag,
  type IndiaGeographicZone,
} from '../../data/regions/indiaRegions';
import { useCalmMode } from '../../hooks/useCalmMode';
import { getSimulationById } from '../../simulations/scenarios';
import { cn } from '../../utils/cn';

function getHazardIcon(tag: HazardTag) {
  if (tag.includes('Flood')) return IconRipple;
  if (tag.includes('Cyclone')) return IconCloudStorm;
  if (tag.includes('Earthquake')) return IconCompass;
  return IconAlertTriangle;
}

export function RegionalSafetyPage() {
  const { isCalmMode } = useCalmMode();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialRegionId = searchParams.get('region') ?? 'maharashtra';

  const [selectedZone, setSelectedZone] = useState<IndiaGeographicZone | 'All'>('All');
  const [selectedHazard, setSelectedHazard] = useState<HazardTag | 'All'>('All');
  const [search, setSearch] = useState('');
  const [selectedRegionId, setSelectedRegionId] = useState(initialRegionId);

  useEffect(() => {
    const r = searchParams.get('region');
    if (r && INDIA_REGIONS.some((reg) => reg.id === r)) {
      setSelectedRegionId(r);
    }
  }, [searchParams]);

  const filteredRegions = useMemo(() => {
    const q = search.trim().toLowerCase();
    return INDIA_REGIONS.filter((region) => {
      if (selectedZone !== 'All' && region.zone !== selectedZone) return false;
      if (selectedHazard !== 'All' && !region.hazards.includes(selectedHazard)) return false;
      if (q && !region.name.toLowerCase().includes(q) && !region.zone.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [selectedZone, selectedHazard, search]);

  const activeRegion =
    INDIA_REGIONS.find((r) => r.id === selectedRegionId) ??
    filteredRegions[0] ??
    INDIA_REGIONS[0];

  const handleSelectRegion = (id: string) => {
    setSelectedRegionId(id);
    const next = new URLSearchParams(searchParams);
    next.set('region', id);
    setSearchParams(next, { replace: true });
  };

  const resetAllFilters = () => {
    setSelectedZone('All');
    setSelectedHazard('All');
    setSearch('');
  };

  const hasActiveFilter = selectedZone !== 'All' || selectedHazard !== 'All' || Boolean(search);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SectionHeader
        titleAs="h1"
        kicker="Regional Disaster Awareness · India"
        title="State & Union Territory Preparedness Directory"
        description="Explore general regional hazard profiles across all 28 States and 8 Union Territories. This directory supports advance planning—it does not issue live disaster predictions or request location access."
      />

      {/* General Hazard Awareness Categories */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {HAZARD_CATEGORIES.map((hz) => {
          const active = selectedHazard === hz.tag;
          const HzIcon = getHazardIcon(hz.tag);
          return (
            <button
              key={hz.tag}
              type="button"
              onClick={() => setSelectedHazard(active ? 'All' : hz.tag)}
              aria-pressed={active}
              className={cn(
                'card-interactive text-left p-4 rounded-xl border cursor-pointer',
                active
                  ? 'bg-[#101B2D] text-white border-[#101B2D]'
                  : 'bg-white text-[#101B2D] border-[#E2E8F0] hover:border-[#101B2D]'
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-display font-bold text-sm">{hz.tag}</p>
                <HzIcon
                  className={cn(
                    'w-4 h-4 shrink-0',
                    active ? 'text-[#F59E0B]' : 'text-[#475569]'
                  )}
                />
              </div>
              <p
                className={cn(
                  'mt-1.5 text-xs leading-relaxed',
                  active ? 'text-[#CBD5E1]' : 'text-[#475569]'
                )}
              >
                {hz.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Main Split: Zone Map & Region List (Left) + Region Detail Card (Right) */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-6">
          <IndiaRegionalMap selectedZone={selectedZone} onSelectZone={setSelectedZone} />

          <SurfaceCard className="p-5">
            {/* Direct Quick-Select State/UT Dropdown */}
            <div className="mb-4">
              <label
                htmlFor="region-quick-select"
                className="block text-xs font-semibold text-[#101B2D] mb-1.5"
              >
                Quick Select State or Union Territory
              </label>
              <select
                id="region-quick-select"
                value={activeRegion.id}
                onChange={(e) => handleSelectRegion(e.target.value)}
                className="w-full min-h-[42px] rounded-lg border border-[#CBD5E1] bg-[#F5F7FA] px-3 py-2 text-sm font-medium text-[#101B2D] focus:border-[#101B2D] focus:ring-2 focus:ring-[#101B2D]/10 focus:outline-none cursor-pointer"
              >
                {INDIA_REGIONS.map((reg) => (
                  <option key={reg.id} value={reg.id}>
                    {reg.name} ({reg.type === 'Union Territory' ? 'UT' : reg.zone})
                  </option>
                ))}
              </select>
            </div>

            <div className="relative mb-3">
              <label htmlFor="region-search-input" className="sr-only">
                Search Indian states or union territories
              </label>
              <IconSearch className="w-4 h-4 text-[#475569] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <Input
                id="region-search-input"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Or filter list by state / UT name..."
                className="pl-9 py-2 text-sm min-h-[40px]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569] mb-2">
              <span aria-live="polite">
                Showing{' '}
                <strong className="text-[#101B2D] font-mono tabular-nums">
                  {filteredRegions.length}
                </strong>{' '}
                of 36 regions
                {selectedZone !== 'All' ? ` · ${selectedZone}` : ''}
                {selectedHazard !== 'All' ? ` · ${selectedHazard}` : ''}
              </span>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="font-semibold text-[#101B2D] underline hover:text-[#E5484D] cursor-pointer"
                >
                  Clear filters
                </button>
              )}
            </div>

            <div className="max-h-72 overflow-y-auto divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
              {filteredRegions.length === 0 ? (
                <div className="py-6 text-center space-y-3">
                  <p className="text-sm text-[#475569]">
                    No states or union territories match your current filter.
                  </p>
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="min-h-[38px] px-4 py-1.5 rounded-lg bg-[#101B2D] text-white text-xs font-semibold hover:bg-[#17243A] cursor-pointer"
                  >
                    Show all 36 regions
                  </button>
                </div>
              ) : (
                filteredRegions.map((reg) => {
                  const isSelected = activeRegion.id === reg.id;
                  return (
                    <button
                      key={reg.id}
                      type="button"
                      onClick={() => handleSelectRegion(reg.id)}
                      aria-current={isSelected ? 'true' : undefined}
                      className={cn(
                        'w-full min-h-[44px] text-left px-3 py-2.5 flex items-center justify-between gap-2 text-sm cursor-pointer transition-colors',
                        isSelected
                          ? 'bg-[#101B2D] text-white font-semibold'
                          : 'hover:bg-[#F5F7FA] text-[#101B2D]'
                      )}
                    >
                      <span>{reg.name}</span>
                      <span
                        className={cn(
                          'text-xs shrink-0',
                          isSelected ? 'text-[#CBD5E1]' : 'text-[#475569]'
                        )}
                      >
                        {reg.type === 'Union Territory' ? 'UT' : reg.zone}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </SurfaceCard>
        </div>

        {/* Region Preparedness Profile */}
        <div className="lg:col-span-7">
          <motion.div
            key={activeRegion.id}
            initial={isCalmMode ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <SurfaceCard className="p-6 sm:p-8" data-testid="selected-region-profile">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#475569]">
                <IconMapPin className="w-4 h-4 text-[#E5484D]" />
                <span>
                  {activeRegion.type} · {activeRegion.zone}
                </span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#101B2D]">
                {activeRegion.name}
              </h2>

              <div className="mt-4 p-3.5 rounded-xl bg-[#F5F7FA] border border-[#E2E8F0] space-y-1">
                <p className="text-sm font-semibold text-[#101B2D]">
                  Key regional hazards: {activeRegion.hazards.join(' · ')}
                </p>
                <p className="text-xs text-[#475569]">{activeRegion.seismicContext}</p>
              </div>

              <p className="mt-5 text-base text-[#334155] leading-relaxed">
                {activeRegion.preparednessSummary}
              </p>

              {/* Recommended Emergency Scenarios */}
              <div className="mt-8 pt-6 border-t border-[#E2E8F0]">
                <h3 className="font-display text-lg font-bold text-[#101B2D] mb-3">
                  Recommended Emergency Guides
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeRegion.recommendedScenarioSlugs.map((slug) => {
                    const guide = getGuideBySlug(slug);
                    if (!guide) return null;
                    return (
                      <Link
                        key={slug}
                        to={`/emergency-help/${slug}`}
                        className="p-3.5 rounded-xl border border-[#E2E8F0] bg-[#F5F7FA] hover:bg-white hover:border-[#101B2D] transition-colors flex items-center justify-between gap-2"
                      >
                        <span className="text-sm font-semibold text-[#101B2D]">{guide.title}</span>
                        <IconArrowRight className="w-4 h-4 text-[#64748B] shrink-0" />
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Recommended Practice Simulations */}
              <div className="mt-8 pt-6 border-t border-[#E2E8F0]">
                <h3 className="font-display text-lg font-bold text-[#101B2D] mb-3">
                  Recommended Decision Simulations
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeRegion.recommendedSimulationIds.map((simId) => {
                    const sim = getSimulationById(simId);
                    if (!sim) return null;
                    return (
                      <Link
                        key={simId}
                        to={`/simulations/${simId}`}
                        className="p-4 rounded-xl bg-[#101B2D] text-white hover:bg-[#17243A] transition-colors flex items-center justify-between gap-2"
                      >
                        <div>
                          <p className="text-sm font-semibold">{sim.shortTitle}</p>
                          <p className="text-xs text-[#CBD5E1] mt-0.5">
                            Interactive 15s-opening drill
                          </p>
                        </div>
                        <IconArrowRight className="w-4 h-4 shrink-0" />
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Official Resource Link */}
              <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4 text-sm">
                <div>
                  <p className="text-xs text-[#64748B]">Official Disaster Authority Reference</p>
                  <p className="font-semibold text-[#101B2D]">{activeRegion.officialResourceName}</p>
                </div>
                <a
                  href={activeRegion.officialResourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#CBD5E1] text-xs font-semibold text-[#101B2D] hover:bg-[#F5F7FA] transition-colors"
                >
                  <span>Visit Official Portal</span>
                  <IconExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </SurfaceCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
