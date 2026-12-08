import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  IconActivityHeartbeat,
  IconArrowRight,
  IconBook,
  IconBuildingFactory2,
  IconBus,
  IconClock,
  IconCloudStorm,
  IconCompass,
  IconFlame,
  IconMapPin,
  IconPhoneCall,
  IconPlayerPlay,
  IconPresentation,
  IconRipple,
  IconSearch,
  IconShieldCheck,
  IconUsersGroup,
  IconVirus,
} from '@tabler/icons-react';
import { AnimatedCounter, ScrollReveal } from '../../components/common/MotionPrimitives';
import { HeroPreparednessIllustration } from '../../components/illustrations/HeroPreparednessIllustration';
import { Button, Input, SectionHeader, SurfaceCard } from '../../components/ui/Primitives';
import {
  ALL_EMERGENCY_GUIDES,
  EMERGENCY_CATEGORIES,
  QUICK_SEARCH_SUGGESTIONS,
} from '../../data/emergencyGuides';
import type { EmergencyCategoryId } from '../../data/emergencyGuides/types';
import { INDIA_REGIONS } from '../../data/regions/indiaRegions';
import { INDIAN_HELPLINES, SAFETY_LIBRARY_MODULES } from '../../data/safetyLibrary';
import { useCalmMode } from '../../hooks/useCalmMode';
import { useJudgeDemo } from '../../hooks/useJudgeDemo';
import { ALL_SIMULATIONS } from '../../simulations/scenarios';
import type { SimulationId } from '../../simulations/engine/types';

gsap.registerPlugin(ScrollTrigger);

function getCategoryIcon(id: EmergencyCategoryId) {
  switch (id) {
    case 'natural':
      return IconCloudStorm;
    case 'industrial':
      return IconBuildingFactory2;
    case 'transport':
      return IconBus;
    case 'biological':
      return IconVirus;
    case 'medical':
      return IconActivityHeartbeat;
  }
}

function getSimulationIcon(id: SimulationId) {
  switch (id) {
    case 'building-fire':
      return IconFlame;
    case 'urban-flood':
      return IconRipple;
    case 'earthquake':
      return IconCompass;
    case 'cyclone':
      return IconCloudStorm;
    case 'crowd-emergency':
      return IconUsersGroup;
  }
}

export function HomePage() {
  const { isCalmMode } = useCalmMode();
  const { openDemoIntro } = useJudgeDemo();
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const pageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isCalmMode || !pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.gsap-hero-item', {
        y: 10,
        duration: 0.42,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform',
      });

      gsap.from('.gsap-hero-visual', {
        y: 10,
        duration: 0.5,
        delay: 0.08,
        ease: 'power2.out',
        clearProps: 'transform',
      });

      gsap.from('.gsap-reveal', {
        y: 12,
        duration: 0.42,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.gsap-section',
          start: 'top 95%',
          once: true,
        },
      });

      gsap.from('.gsap-sim-card', {
        y: 12,
        duration: 0.42,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.gsap-sims-section',
          start: 'top 95%',
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, [isCalmMode]);

  const handleHomeSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/emergency-help?q=${encodeURIComponent(q)}` : '/emergency-help');
  };

  const featuredRegions = INDIA_REGIONS.filter((r) =>
    ['maharashtra', 'kerala', 'assam', 'odisha', 'uttarakhand', 'delhi'].includes(r.id)
  );

  return (
    <div ref={pageRef} className="bg-[#F5F7FA]">
      {/* 1. SPLIT HERO EXPERIENCE */}
      <section
        className="relative bg-white border-b border-[#E2E8F0] overflow-hidden"
        data-testid="hero-overview-section"
      >
        <div
          className="absolute inset-0 bg-architectural-grid opacity-50 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="gsap-hero-item text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-3">
                DISASTER READY · India Emergency Preparedness &amp; Training
              </p>
              <h1
                className="gsap-hero-item font-display font-bold tracking-tight text-[#101B2D] leading-[1.12] text-balance"
                style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.35rem)' }}
              >
                When every second matters, your decisions matter more.
              </h1>
              <p className="gsap-hero-item mt-5 text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl">
                Prepare for the unexpected. Learn how to respond with verified Indian emergency
                protocols, and practise calm judgement inside realistic disaster simulations.
              </p>

              <div className="gsap-hero-item mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/emergency-help"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#101B2D] px-6 py-3 text-sm sm:text-base font-semibold text-white hover:bg-[#17243A] active:scale-[0.985] transition-all whitespace-nowrap shadow-sm min-h-[44px]"
                >
                  <span>Explore Emergency Help</span>
                  <IconArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/simulations"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-6 py-3 text-sm sm:text-base font-semibold text-[#101B2D] hover:bg-[#F5F7FA] hover:border-[#101B2D] active:scale-[0.985] transition-all whitespace-nowrap min-h-[44px]"
                >
                  <IconPlayerPlay className="w-4 h-4" />
                  <span>Try a Simulation</span>
                </Link>
              </div>

              <div className="gsap-hero-item mt-7 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm">
                <a
                  href="tel:112"
                  className="inline-flex items-center gap-2 font-semibold text-[#E5484D] hover:text-[#C9373C] hover:underline whitespace-nowrap"
                >
                  <IconPhoneCall className="w-4 h-4" />
                  <span>Real emergency in India? Dial 112 immediately</span>
                </a>

                <button
                  type="button"
                  onClick={openDemoIntro}
                  data-testid="hero-judge-demo-btn"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#101B2D] hover:text-[#F59E0B] cursor-pointer whitespace-nowrap transition-colors"
                >
                  <IconPresentation className="w-4 h-4 text-[#F59E0B]" />
                  <span>Launch Judge Walkthrough</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 gsap-hero-visual flex">
              <HeroPreparednessIllustration calmMode={isCalmMode} />
            </div>
          </div>

          {/* 2. FULL-WIDTH STATISTICS STRIP */}
          <div className="gsap-hero-item mt-10 lg:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            <SurfaceCard className="p-5 flex items-start gap-4 bg-[#F5F7FA]/75 border-[#E2E8F0]">
              <div className="w-10 h-10 rounded-lg bg-[#101B2D] text-white flex items-center justify-center shrink-0">
                <IconBook className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-bold text-[#101B2D] tabular-nums">
                  <AnimatedCounter value={ALL_EMERGENCY_GUIDES.length} />
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#475569] mt-0.5">
                  Verified Emergency Guides
                </p>
              </div>
            </SurfaceCard>

            <SurfaceCard className="p-5 flex items-start gap-4 bg-[#F5F7FA]/75 border-[#E2E8F0]">
              <div className="w-10 h-10 rounded-lg bg-[#17243A] text-[#F59E0B] flex items-center justify-center shrink-0">
                <IconPlayerPlay className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-bold text-[#101B2D] tabular-nums">
                  <AnimatedCounter value={ALL_SIMULATIONS.length} />
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#475569] mt-0.5">
                  Interactive Disaster Scenarios
                </p>
              </div>
            </SurfaceCard>

            <SurfaceCard className="p-5 flex items-start gap-4 bg-[#F5F7FA]/75 border-[#E2E8F0]">
              <div className="w-10 h-10 rounded-lg bg-[#101B2D] text-[#38BDF8] flex items-center justify-center shrink-0">
                <IconMapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-bold text-[#101B2D] tabular-nums">
                  <AnimatedCounter value={INDIA_REGIONS.length} />
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#475569] mt-0.5">
                  Indian States &amp; UTs Covered
                </p>
              </div>
            </SurfaceCard>

            <SurfaceCard className="p-5 flex items-start gap-4 bg-[#F5F7FA]/75 border-[#E2E8F0]">
              <div className="w-10 h-10 rounded-lg bg-[#16A34A]/10 text-[#16A34A] border border-[#16A34A]/20 flex items-center justify-center shrink-0">
                <IconShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-bold text-[#101B2D] tabular-nums">
                  <AnimatedCounter value={SAFETY_LIBRARY_MODULES.length} />
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#475569] mt-0.5">
                  Household Readiness Guides
                </p>
              </div>
            </SurfaceCard>
          </div>
        </div>
      </section>

      {/* 3. EMERGENCY HELP QUICK DIRECTORY SEARCH */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <SurfaceCard className="p-6 sm:p-10 shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E5484D] mb-1.5">
                Immediate Safety Reference
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101B2D]">
                What do you need help with?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#475569]">
                Search across 46 verified Indian natural, industrial, public, biological, and
                medical emergency guides.
              </p>
            </div>
            <a
              href="tel:112"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#E5484D] hover:underline whitespace-nowrap"
            >
              <IconPhoneCall className="w-4 h-4" />
              <span>Need urgent dispatch? Dial 112 directly</span>
            </a>
          </div>

          <form onSubmit={handleHomeSearchSubmit} className="mt-6 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <label htmlFor="home-emergency-search" className="sr-only">
                Search emergency scenarios
              </label>
              <IconSearch className="w-5 h-5 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <Input
                id="home-emergency-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search e.g. Earthquake, Building fire, LPG leak, Snakebite, Flood..."
                className="pl-11 h-12 text-base"
              />
            </div>
            <Button type="submit" size="lg" className="h-12 px-7">
              Search Guides
            </Button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#475569]">
            <span className="font-semibold text-[#101B2D]">Common searches:</span>
            {QUICK_SEARCH_SUGGESTIONS.slice(0, 7).map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => navigate(`/emergency-help?q=${encodeURIComponent(term)}`)}
                className="min-h-[34px] px-3 py-1.5 rounded-md border border-[#CBD5E1] bg-[#F5F7FA] hover:border-[#101B2D] hover:text-[#101B2D] cursor-pointer transition-colors font-medium"
              >
                {term}
              </button>
            ))}
          </div>
        </SurfaceCard>
      </section>

      {/* 4. FIVE EMERGENCY PROTOCOL CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 gsap-section">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <SectionHeader
            kicker="46 Emergency Guides"
            title="Five structured emergency categories"
            description="Every guide separates actions into Before, During, and After—with clear warnings on what not to do."
          />
          <Link
            to="/emergency-help"
            className="text-sm font-semibold text-[#101B2D] hover:text-[#E5484D] transition-colors whitespace-nowrap"
          >
            View all 46 guides →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {EMERGENCY_CATEGORIES.map((cat) => {
            const CatIcon = getCategoryIcon(cat.id);
            return (
              <Link
                key={cat.id}
                to={`/emergency-help?category=${cat.id}`}
                className="gsap-reveal card-interactive group rounded-xl border border-[#E2E8F0] bg-white p-6 hover:border-[#101B2D] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#475569]">
                      {cat.code} · {cat.subtitle}
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-[#F5F7FA] border border-[#E2E8F0] flex items-center justify-center text-[#101B2D] group-hover:bg-[#101B2D] group-hover:text-white transition-colors">
                      <CatIcon className="w-4.5 h-4.5" />
                    </div>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#101B2D] group-hover:text-[#17243A]">
                    {cat.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-semibold text-[#101B2D]">
                  <span>Open category guides</span>
                  <IconArrowRight className="w-4 h-4 text-[#475569] group-hover:text-[#101B2D] group-hover:translate-x-0.5 transition-all" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. INTERACTIVE SIMULATION COMMAND PHILOSOPHY */}
      <section className="relative bg-[#101B2D] text-white py-16 lg:py-20 border-y border-[#1E293B] overflow-hidden">
        <div className="absolute inset-0 bg-architectural-grid-dark opacity-50 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <SectionHeader
                dark
                kicker="Decision-Making Under Uncertainty"
                title="Why simulations begin in 15 seconds of ordinary silence"
                description="Real emergencies rarely start with flashing red alerts. Hesitation, reassuring but unverified instructions, and routine habits shape what happens next."
              />
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/simulations"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#101B2D] hover:bg-[#F5F7FA] active:scale-[0.985] transition-all min-h-[44px]"
                >
                  <span>Open Simulation Centre</span>
                  <IconArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={openDemoIntro}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#334155] bg-[#17243A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1F304D] transition-colors cursor-pointer min-h-[44px]"
                >
                  <IconPresentation className="w-4 h-4 text-[#F59E0B]" />
                  <span>Judge Guided Tour</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-5 rounded-xl bg-[#17243A] border border-[#273752]">
                <p className="font-mono text-xs font-semibold text-[#F59E0B] mb-2">
                  01. FIRST 15 SECONDS
                </p>
                <h3 className="font-display text-base font-bold text-white">
                  Notice cues without prompts
                </h3>
                <p className="mt-2 text-sm text-[#CBD5E1] leading-relaxed">
                  No tutorials or pop-ups interrupt you. Waiting passively is recorded silently and
                  affects your timeline.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-[#17243A] border border-[#273752]">
                <p className="font-mono text-xs font-semibold text-[#F59E0B] mb-2">
                  02. SOCIAL PRESSURE
                </p>
                <h3 className="font-display text-base font-bold text-white">
                  Evaluate calm instructions
                </h3>
                <p className="mt-2 text-sm text-[#CBD5E1] leading-relaxed">
                  Colleagues or floor supervisors may calmly tell you to wait or take shortcuts.
                  Verify against physical risk.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-[#17243A] border border-[#273752]">
                <p className="font-mono text-xs font-semibold text-[#F59E0B] mb-2">
                  03. DELAYED CONSEQUENCES
                </p>
                <h3 className="font-display text-base font-bold text-white">
                  No immediate right/wrong popups
                </h3>
                <p className="mt-2 text-sm text-[#CBD5E1] leading-relaxed">
                  Just like real life, the simulation stays calm and ordinary until your Final
                  Incident Report explains every outcome.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-[#17243A] border border-[#273752]">
                <p className="font-mono text-xs font-semibold text-[#4ADE80] mb-2">
                  04. CALM MODE
                </p>
                <h3 className="font-display text-base font-bold text-white">
                  Accessible, distraction-free practice
                </h3>
                <p className="mt-2 text-sm text-[#CBD5E1] leading-relaxed">
                  Stop background motion anytime without pausing the simulation timer or altering
                  scenario logic.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FIVE INTERACTIVE TRAINING SCENARIOS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 gsap-sims-section">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <SectionHeader
            kicker="Interactive Training Scenarios"
            title="Five Indian emergency simulations"
            description="Each scenario features its own animated environment, realistic conversations, live safety status updates, and a Final Incident Report."
          />
          <Link
            to="/simulations"
            className="text-sm font-semibold text-[#101B2D] hover:text-[#E5484D] transition-colors whitespace-nowrap"
          >
            View all 5 simulations →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALL_SIMULATIONS.map((sim, idx) => {
            const SimIcon = getSimulationIcon(sim.id);
            return (
              <SurfaceCard
                key={sim.id}
                className="gsap-sim-card card-interactive p-6 flex flex-col justify-between hover:border-[#101B2D]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#475569]">
                      Simulation 0{idx + 1} · {Math.round(sim.durationSeconds / 60)} min limit
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-[#101B2D] text-white flex items-center justify-center shrink-0">
                      <SimIcon className="w-4.5 h-4.5" />
                    </div>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#101B2D]">
                    {sim.shortTitle}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#475569]">{sim.location}</p>
                  <p className="mt-3 text-sm text-[#475569] leading-relaxed">{sim.summary}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#475569]">
                    <IconClock className="w-3.5 h-3.5" />
                    15s silent opening
                  </span>
                  <Link
                    to={`/simulations/${sim.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101B2D] hover:text-[#E5484D] transition-colors py-1"
                  >
                    <span>Preview &amp; Start</span>
                    <IconArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </SurfaceCard>
            );
          })}
        </div>
      </section>

      {/* 7. SAFETY LIBRARY & REGIONAL SAFETY SHOWCASE */}
      <section className="bg-white border-y border-[#E2E8F0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Safety & Preparedness Resources */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2">
              <IconBook className="w-4 h-4 text-[#101B2D]" />
              <span>Safety &amp; Preparedness Library</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-[#101B2D]">
              Household readiness &amp; Go-Bag essentials
            </h2>
            <p className="mt-2 text-sm text-[#475569] leading-relaxed">
              Practical checklists for Indian families: 72-hour kits, family rally plans,
              verified first-aid limits, and recovery guidance.
            </p>
            <ul className="mt-6 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
              {SAFETY_LIBRARY_MODULES.slice(0, 5).map((mod) => (
                <li key={mod.id} className="py-3.5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#101B2D]">{mod.title}</p>
                    <p className="text-xs text-[#64748B] mt-0.5">{mod.officialSource}</p>
                  </div>
                  <Link
                    to="/safety-library"
                    className="text-xs font-semibold text-[#101B2D] hover:text-[#E5484D] shrink-0 whitespace-nowrap"
                  >
                    Read guide →
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link
                to="/safety-library"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101B2D] hover:underline"
              >
                <span>Open all 10 preparedness modules</span>
                <IconArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Regional Disaster Awareness */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2">
              <IconMapPin className="w-4 h-4 text-[#101B2D]" />
              <span>Regional Safety — India</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-[#101B2D]">
              State &amp; Union Territory hazard profiles
            </h2>
            <p className="mt-2 text-sm text-[#475569] leading-relaxed">
              Explore regional hazard awareness across all 28 States and 8 Union Territories—with
              linked scenarios and state SDMA references.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {featuredRegions.map((reg) => (
                <Link
                  key={reg.id}
                  to={`/regional-safety?region=${reg.id}`}
                  className="card-interactive p-4 rounded-xl border border-[#E2E8F0] bg-[#F5F7FA] hover:bg-white hover:border-[#101B2D] flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-semibold text-sm text-[#101B2D]">{reg.name}</p>
                    <p className="text-xs text-[#64748B] mt-1">
                      {reg.hazards.slice(0, 2).join(' · ')}
                    </p>
                  </div>
                  <IconArrowRight className="w-4 h-4 text-[#64748B] shrink-0" />
                </Link>
              ))}
            </div>

            <div className="mt-6">
              <Link
                to="/regional-safety"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101B2D] hover:underline"
              >
                <span>Browse all 36 States &amp; UTs</span>
                <IconArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. HOW DISASTER READY WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <ScrollReveal>
          <SectionHeader
            kicker="Methodology"
            title="How Disaster Ready works"
            description="Built around real human behaviour under stress rather than passive checklists."
          />
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <SurfaceCard className="card-interactive p-6">
              <div className="w-10 h-10 rounded-lg bg-[#F5F7FA] border border-[#E2E8F0] flex items-center justify-center text-[#101B2D]">
                <IconCompass className="w-5 h-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#101B2D]">
                01. Know the Danger
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                Look up clear Before, During, and After actions for 46 scenarios aligned with NDMA,
                IMD, CWC, and MoHFW guidance.
              </p>
            </SurfaceCard>
            <SurfaceCard className="card-interactive p-6">
              <div className="w-10 h-10 rounded-lg bg-[#F5F7FA] border border-[#E2E8F0] flex items-center justify-center text-[#101B2D]">
                <IconPlayerPlay className="w-5 h-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#101B2D]">
                02. Make the Decision
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                Enter calm, unscripted scenarios where hesitation, peer pressure, and misleading
                assurances test your judgement without immediate hints.
              </p>
            </SurfaceCard>
            <SurfaceCard className="card-interactive p-6">
              <div className="w-10 h-10 rounded-lg bg-[#F0FDF4] border border-[#BBF7D0] flex items-center justify-center text-[#16A34A]">
                <IconShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#101B2D]">
                03. Be Prepared
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                Review your full Incident Report to see delayed consequences, missed opportunities,
                and safer alternatives—then replay fresh anytime.
              </p>
            </SurfaceCard>
          </div>
        </ScrollReveal>
      </section>

      {/* 9. EMERGENCY CONTACT SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <SurfaceCard variant="emergency" className="p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E5484D]">
                Live Emergency Services in India
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#101B2D]">
                In a real emergency, call 112 immediately
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#475569] leading-relaxed">
                112 connects Police, Fire, Medical Ambulance, and Disaster Rescue across India.
                Clicking a call link opens your device dialler—Disaster Ready does not dispatch
                help automatically.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="tel:112"
                className="inline-flex items-center gap-2 rounded-lg bg-[#E5484D] px-6 py-3.5 text-base font-semibold text-white hover:bg-[#C9373C] transition-colors shadow-xs"
              >
                <IconPhoneCall className="w-5 h-5" />
                <span>Call 112</span>
              </a>
              <Link
                to="/emergency-help"
                className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-5 py-3.5 text-sm font-semibold text-[#101B2D] hover:bg-[#F5F7FA] transition-colors"
              >
                <span>View Emergency Guides</span>
              </Link>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDIAN_HELPLINES.slice(0, 4).map((line) => (
              <div key={line.number} className="p-4 rounded-lg bg-[#F5F7FA] border border-[#E2E8F0]">
                <a
                  href={line.dialHref}
                  className="font-mono text-xl font-bold text-[#101B2D] hover:text-[#E5484D] tabular-nums"
                >
                  {line.number}
                </a>
                <p className="font-semibold text-sm text-[#101B2D] mt-1">{line.service}</p>
                <p className="text-xs text-[#64748B] mt-1 leading-relaxed">{line.whenToUse}</p>
              </div>
            ))}
          </div>
        </SurfaceCard>
      </section>
    </div>
  );
}
