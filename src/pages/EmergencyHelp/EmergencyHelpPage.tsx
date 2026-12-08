import React, { useMemo, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { IconArrowRight, IconPhoneCall, IconSearch, IconX } from '@tabler/icons-react';
import { ScenarioIcon } from '../../components/common/ScenarioIcon';
import { Input, SectionHeader, SurfaceCard } from '../../components/ui/Primitives';
import {
  ALL_EMERGENCY_GUIDES,
  EMERGENCY_CATEGORIES,
  getCategoryMeta,
  QUICK_SEARCH_SUGGESTIONS,
  searchEmergencyGuides,
} from '../../data/emergencyGuides';
import type { EmergencyCategoryId } from '../../data/emergencyGuides/types';
import { INDIAN_HELPLINES } from '../../data/safetyLibrary';
import { cn } from '../../utils/cn';

export function EmergencyHelpPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const initialCat = (searchParams.get('category') as EmergencyCategoryId | 'all') || 'all';

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<EmergencyCategoryId | 'all'>(
    EMERGENCY_CATEGORIES.some((c) => c.id === initialCat) ? initialCat : 'all'
  );

  useEffect(() => {
    const qParam = searchParams.get('q');
    const cParam = searchParams.get('category') as EmergencyCategoryId | null;
    if (qParam !== null) setQuery(qParam);
    if (cParam && EMERGENCY_CATEGORIES.some((c) => c.id === cParam)) {
      setSelectedCategory(cParam);
    }
  }, [searchParams]);

  const filteredGuides = useMemo(
    () => searchEmergencyGuides(query, selectedCategory),
    [query, selectedCategory]
  );

  const handleCategoryChange = (cat: EmergencyCategoryId | 'all') => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') {
      next.delete('category');
    } else {
      next.set('category', cat);
    }
    setSearchParams(next, { replace: true });
  };

  const handleQueryChange = (val: string) => {
    setQuery(val);
    const next = new URLSearchParams(searchParams);
    if (val.trim()) {
      next.set('q', val);
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Urgent 112 Contact Banner & Quick Helplines */}
      <SurfaceCard
        variant="emergency"
        className="overflow-hidden mb-10"
        data-testid="emergency-urgent-banner"
      >
        <div className="p-6 sm:p-8 bg-white flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-[#E2E8F0]">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E5484D]">
              Live Emergency Access · India ERSS
            </p>
            <p className="mt-1.5 text-sm sm:text-base text-[#101B2D] font-medium leading-relaxed">
              If someone is in immediate danger, unconscious, severely bleeding, or trapped, call{' '}
              <span className="font-mono font-bold text-[#E5484D]">112</span> right away. Calling
              opens your device dialler; this platform does not dispatch responders automatically.
            </p>
          </div>
          <a
            href="tel:112"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E5484D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#C9373C] transition-colors shrink-0 whitespace-nowrap shadow-xs"
          >
            <IconPhoneCall className="w-4 h-4" />
            <span>Call 112 Now</span>
          </a>
        </div>

        {/* Verified Indian Quick Helplines Strip */}
        <div className="px-4 sm:px-6 py-4 bg-[#F5F7FA] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 text-xs">
          {INDIAN_HELPLINES.slice(0, 4).map((line) => (
            <div
              key={line.number}
              className="flex items-center justify-between gap-3 py-1 sm:py-0 border-b border-[#E2E8F0]/70 last:border-b-0 sm:border-b-0"
            >
              <div className="min-w-0">
                <p className="font-semibold text-[#101B2D]">{line.service}</p>
                <p className="text-[#475569] mt-0.5 line-clamp-1">{line.whenToUse}</p>
              </div>
              {line.dialHref ? (
                <a
                  href={line.dialHref}
                  className="inline-flex items-center min-h-[36px] px-1.5 font-mono text-sm font-bold text-[#101B2D] hover:text-[#E5484D] underline underline-offset-4 shrink-0 tabular-nums"
                >
                  {line.number}
                </a>
              ) : (
                <span className="font-mono text-sm font-bold text-[#101B2D] shrink-0 tabular-nums px-1.5">
                  {line.number}
                </span>
              )}
            </div>
          ))}
        </div>
      </SurfaceCard>

      {/* Main Heading & Search Interface */}
      <SectionHeader
        titleAs="h1"
        kicker="Indian Emergency Directory"
        title="What do you need help with?"
        description={`Browse and search safety procedures across all ${ALL_EMERGENCY_GUIDES.length} verified Indian natural, industrial, public, biological, and medical scenarios.`}
      />

      {/* Search Input + Quick Suggestions */}
      <div className="mt-7">
        <div className="relative max-w-2xl">
          <label htmlFor="emergency-search-input" className="sr-only">
            Search 46 emergency scenarios
          </label>
          <IconSearch className="w-5 h-5 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <Input
            id="emergency-search-input"
            type="text"
            role="searchbox"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Type an emergency, symptom, or number (e.g. Earthquake, 1906, Snakebite, Flood)..."
            className="pl-11 pr-10 h-12 text-base"
          />
          {query && (
            <button
              type="button"
              onClick={() => handleQueryChange('')}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-md flex items-center justify-center text-[#475569] hover:text-[#101B2D] hover:bg-[#F5F7FA] cursor-pointer"
            >
              <IconX className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#475569]">
          <span className="font-semibold text-[#101B2D]">Quick searches:</span>
          {QUICK_SEARCH_SUGGESTIONS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => handleQueryChange(term)}
              className={cn(
                'min-h-[36px] px-3 py-1.5 rounded-md border cursor-pointer transition-colors font-medium',
                query.trim().toLowerCase() === term.toLowerCase()
                  ? 'border-[#101B2D] bg-[#101B2D] text-white'
                  : 'border-[#CBD5E1] bg-white hover:border-[#101B2D] hover:text-[#101B2D] text-[#334155]'
              )}
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        className="mt-8 flex flex-wrap items-center gap-1.5 p-1.5 bg-[#E2E8F0]/80 rounded-xl w-fit max-w-full"
        role="group"
        aria-label="Filter emergencies by category"
      >
        <button
          type="button"
          onClick={() => handleCategoryChange('all')}
          aria-pressed={selectedCategory === 'all'}
          className={cn(
            'min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap',
            selectedCategory === 'all'
              ? 'bg-[#101B2D] text-white shadow-xs font-semibold'
              : 'text-[#334155] hover:bg-white/70 hover:text-[#101B2D]'
          )}
        >
          All ({ALL_EMERGENCY_GUIDES.length})
        </button>
        {EMERGENCY_CATEGORIES.map((cat) => {
          const shortLabels: Record<EmergencyCategoryId, string> = {
            natural: 'Natural (13)',
            industrial: 'Industrial & Fire (11)',
            transport: 'Transport & Public (7)',
            biological: 'Biological & Health (4)',
            medical: 'Medical & First Aid (11)',
          };
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              aria-pressed={active}
              className={cn(
                'min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap',
                active
                  ? 'bg-[#101B2D] text-white shadow-xs font-semibold'
                  : 'text-[#334155] hover:bg-white/70 hover:text-[#101B2D]'
              )}
            >
              {shortLabels[cat.id]}
            </button>
          );
        })}
      </div>

      {/* Results Count */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-sm text-[#475569]">
        <p data-testid="emergency-results-count" aria-live="polite">
          Showing{' '}
          <span className="font-mono font-bold text-[#101B2D] tabular-nums">
            {filteredGuides.length}
          </span>{' '}
          {filteredGuides.length === 1 ? 'emergency guide' : 'emergency guides'}
          {query.trim() ? ` matching "${query.trim()}"` : ''}
        </p>
        {(query || selectedCategory !== 'all') && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('all');
              setSearchParams({}, { replace: true });
            }}
            className="min-h-[36px] px-2 text-xs font-semibold text-[#101B2D] underline underline-offset-4 hover:text-[#E5484D] cursor-pointer"
          >
            Reset search &amp; filters
          </button>
        )}
      </div>

      {/* Scenario Cards Grid or Empty State */}
      {filteredGuides.length === 0 ? (
        <SurfaceCard className="mt-6 p-10 text-center">
          <h2 className="font-display text-xl font-bold text-[#101B2D]">
            No matching emergency guides found
          </h2>
          <p className="mt-2 text-sm text-[#475569] max-w-md mx-auto">
            Try a simpler word like &ldquo;fire&rdquo;, &ldquo;flood&rdquo;, &ldquo;bleeding&rdquo;,
            or reset your category filter to view all 46 emergency guides.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('all');
              setSearchParams({}, { replace: true });
            }}
            className="mt-5 min-h-[44px] inline-flex items-center px-5 py-2.5 rounded-lg bg-[#101B2D] text-white text-sm font-semibold hover:bg-[#17243A] cursor-pointer"
          >
            Show all 46 guides
          </button>
        </SurfaceCard>
      ) : (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredGuides.map((guide) => {
            const catMeta = getCategoryMeta(guide.category);
            return (
              <Link
                key={guide.slug}
                to={`/emergency-help/${guide.slug}`}
                className="card-interactive group rounded-xl border border-[#E2E8F0] bg-white p-6 hover:border-[#101B2D] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="text-xs font-medium text-[#475569]">
                      #{String(guide.id).padStart(2, '0')} · {catMeta.code}
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-[#F5F7FA] border border-[#E2E8F0] flex items-center justify-center text-[#101B2D] group-hover:bg-[#101B2D] group-hover:text-white transition-colors">
                      <ScenarioIcon iconKey={guide.iconKey} className="w-4.5 h-4.5" />
                    </div>
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#101B2D]">
                    {guide.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {guide.shortDescription}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-semibold text-[#101B2D]">
                  <span>Before · During · After Guide</span>
                  <IconArrowRight className="w-4 h-4 text-[#475569] group-hover:text-[#101B2D] group-hover:translate-x-0.5 transition-all" />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
