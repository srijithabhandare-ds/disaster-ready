import React from 'react';
import { Link } from 'react-router-dom';
import {
  IconArrowRight,
  IconClock,
  IconCloudStorm,
  IconCompass,
  IconFlame,
  IconPlayerPlay,
  IconPresentation,
  IconRipple,
  IconShieldCheck,
  IconUsersGroup,
} from '@tabler/icons-react';
import { Button, SectionHeader, SurfaceCard } from '../../components/ui/Primitives';
import { useJudgeDemo } from '../../hooks/useJudgeDemo';
import type { SimulationId } from '../../simulations/engine/types';
import { ALL_SIMULATIONS } from '../../simulations/scenarios';

function getScenarioIcon(id: SimulationId) {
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

export function SimulationsCentrePage() {
  const { openDemoIntro } = useJudgeDemo();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <SectionHeader
          titleAs="h1"
          kicker="Interactive Training Environment"
          title="Disaster Simulation Centre"
          description="Practise decision-making under uncertainty. Each simulation begins with 15 seconds of unprompted observation and records delayed consequences without spoiling answers mid-run."
        />
        <Button
          variant="outline"
          onClick={openDemoIntro}
          className="shrink-0 self-start lg:self-auto"
        >
          <IconPresentation className="w-4 h-4 text-[#F59E0B]" />
          <span>Launch Guided Judge Tour</span>
        </Button>
      </div>

      {/* Key Rules Command Briefing Bar */}
      <SurfaceCard
        variant="dark"
        className="relative mt-8 p-6 border-[#23334D] overflow-hidden"
      >
        <div className="absolute inset-0 bg-architectural-grid-dark opacity-45 pointer-events-none" />
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div className="p-4 rounded-xl bg-[#17243A] border border-[#273752]">
            <p className="font-mono text-xs font-semibold text-[#F59E0B] mb-1.5">
              01. FICTIONAL TRAINING
            </p>
            <p className="text-[#CBD5E1] leading-relaxed">
              These are simulated training exercises—not a live emergency service. For real
              emergencies in India, call 112.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#17243A] border border-[#273752]">
            <p className="font-mono text-xs font-semibold text-[#F59E0B] mb-1.5">
              02. FIRST 15 SECONDS
            </p>
            <p className="text-[#CBD5E1] leading-relaxed">
              Scenarios start calmly with no instructions. Observe the environment carefully—waiting
              passively is logged in your report.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#17243A] border border-[#273752]">
            <p className="font-mono text-xs font-semibold text-[#4ADE80] mb-1.5">
              03. DELAYED CONSEQUENCES
            </p>
            <p className="text-[#CBD5E1] leading-relaxed">
              Correctness is never revealed during active play. Consequences, delays, and safer
              alternatives appear in your Final Incident Report.
            </p>
          </div>
        </div>
      </SurfaceCard>

      {/* Featured Demonstration Scenario Banner */}
      <SurfaceCard className="mt-8 p-6 sm:p-8 bg-white border-[#CBD5E1]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
              Featured Interactive Scenario · Monsoon Preparedness
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#101B2D]">
              Urban Flood — Interactive Command Simulation
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#475569] leading-relaxed">
              Experience the animated two-storey residence, rising floodwater waves, monsoon
              rainfall &amp; splashes, storm-drain backflow, electrical MCB shutoff, underpass
              hazards, and live safety status updates.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/simulations/urban-flood?autostart=1"
              data-testid="launch-featured-flood-btn"
              className="inline-flex items-center gap-2 rounded-lg bg-[#101B2D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#17243A] active:scale-[0.985] transition-all whitespace-nowrap shadow-xs min-h-[44px]"
            >
              <IconPlayerPlay className="w-4 h-4" />
              <span>Start Flood Simulation Now</span>
            </Link>
            <Link
              to="/simulations/urban-flood"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-4 py-3 text-sm font-semibold text-[#101B2D] hover:bg-[#F5F7FA] whitespace-nowrap transition-colors min-h-[44px]"
            >
              <span>Read Rules First</span>
              <IconArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </SurfaceCard>

      {/* Five Distinct Simulations */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {ALL_SIMULATIONS.map((sim, idx) => {
          const SimIcon = getScenarioIcon(sim.id);
          const mins = Math.round(sim.durationSeconds / 60);
          return (
            <SurfaceCard
              key={sim.id}
              className="card-interactive p-6 sm:p-8 flex flex-col justify-between hover:border-[#101B2D]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#101B2D] text-white flex items-center justify-center shrink-0">
                      <SimIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#475569]">
                        Simulation 0{idx + 1}
                      </p>
                      <p className="text-xs font-mono text-[#475569] tabular-nums inline-flex items-center gap-1">
                        <IconClock className="w-3.5 h-3.5" />
                        <span>{mins} min time limit ({sim.durationSeconds}s)</span>
                      </p>
                    </div>
                  </div>
                </div>

                <h2 className="mt-4 font-display text-2xl font-bold text-[#101B2D]">
                  {sim.shortTitle}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#475569]">{sim.location}</p>
                <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                  {sim.summary}
                </p>

                <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#475569] mb-2.5">
                    What You Will Practise
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#334155]">
                    {sim.focusSkills.map((skill) => (
                      <li key={skill} className="flex items-center gap-1.5">
                        <IconShieldCheck className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E2E8F0] flex items-center justify-between gap-4">
                <span className="text-xs text-[#475569]">{sim.officialSource}</span>
                <Link
                  to={`/simulations/${sim.id}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#101B2D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#17243A] active:scale-[0.985] transition-all shrink-0 whitespace-nowrap min-h-[44px]"
                >
                  <IconPlayerPlay className="w-4 h-4" />
                  <span>Preview &amp; Start</span>
                  <IconArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </SurfaceCard>
          );
        })}
      </div>
    </div>
  );
}
