import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  IconAccessible,
  IconAlertCircle,
  IconArrowLeft,
  IconBolt,
  IconCheck,
  IconClock,
  IconCompass,
  IconGauge,
  IconMessageCircle,
  IconPlayerPause,
  IconPlayerPlay,
  IconRefresh,
  IconShield,
  IconUsers,
} from '@tabler/icons-react';
import { SimulationEnvironmentScene } from '../../components/illustrations/SimulationEnvironmentScene';
import { SimulationTelemetryPanel } from '../../components/simulations/SimulationTelemetryPanel';
import { SimulationTimelineBar } from '../../components/simulations/SimulationTimelineBar';
import { Button, SurfaceCard } from '../../components/ui/Primitives';
import { useCalmMode } from '../../hooks/useCalmMode';
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber';
import {
  createInitialSimulationState,
  generateIncidentReport,
  getDangerTierLabel,
  startSimulation,
  submitSimulationDecision,
  tickSimulationSecond,
  triggerOpeningInitiative,
} from '../../simulations/engine/simulationEngine';
import { deriveQualitativeTelemetry } from '../../simulations/engine/telemetryHelpers';
import type {
  BehaviouralTag,
  SimulationEngineState,
} from '../../simulations/engine/types';
import { IncidentReportView } from '../../simulations/reports/IncidentReportView';
import { getSimulationById } from '../../simulations/scenarios';

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getChoiceIcon(tags: BehaviouralTag[]) {
  if (tags.includes('responsible_assistance')) return IconUsers;
  if (tags.includes('communication')) return IconMessageCircle;
  if (tags.includes('evacuation_judgement')) return IconCompass;
  if (tags.includes('initiative')) return IconBolt;
  return IconShield;
}

export function SimulationRunnerPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const autostart = searchParams.get('autostart') === '1';
  const scenario = getSimulationById(id);
  const { isCalmMode, toggleCalmMode } = useCalmMode();

  const [simState, setSimState] = useState<SimulationEngineState | null>(() => {
    if (!scenario) return null;
    return autostart ? startSimulation(scenario) : createInitialSimulationState(scenario);
  });
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [showEvacRoute, setShowEvacRoute] = useState(true);
  const choiceTimeoutRef = useRef<number | null>(null);

  // Reset cleanly when route scenario ID changes
  useEffect(() => {
    if (choiceTimeoutRef.current !== null) {
      window.clearTimeout(choiceTimeoutRef.current);
      choiceTimeoutRef.current = null;
    }
    setSelectedChoiceId(null);
    setIsPaused(false);
    setShowEvacRoute(true);
    if (!scenario) {
      setSimState(null);
      return;
    }
    setSimState(
      autostart ? startSimulation(scenario) : createInitialSimulationState(scenario)
    );
  }, [scenario, autostart]);

  // Clear pending timeout & pause class on unmount
  useEffect(() => {
    return () => {
      if (choiceTimeoutRef.current !== null) {
        window.clearTimeout(choiceTimeoutRef.current);
      }
      document.documentElement.classList.remove('sim-paused');
    };
  }, []);

  // Sync CSS animation pause class ONLY when explicit simulation Pause is active
  useEffect(() => {
    document.documentElement.classList.toggle('sim-paused', isPaused);
  }, [isPaused]);

  // Clear temporary choice highlight whenever node advances
  useEffect(() => {
    setSelectedChoiceId(null);
  }, [simState?.currentNodeId, simState?.phase]);

  // Auto-unpause if simulation concludes
  useEffect(() => {
    if (simState?.phase === 'report' || simState?.phase === 'intro') {
      setIsPaused(false);
    }
  }, [simState?.phase]);

  // Independent 1-second simulation engine ticker — NEVER paused by Calm Mode; ONLY paused by explicit user Pause button!
  useEffect(() => {
    if (!scenario || !simState || isPaused) return;
    if (simState.phase !== 'opening_15s' && simState.phase !== 'active') return;

    const timer = window.setInterval(() => {
      setSimState((prev) => {
        if (!prev) return prev;
        return tickSimulationSecond(scenario, prev);
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [scenario, simState?.phase, isPaused]);

  // Scroll to top cleanly when transitioning phases (e.g. entering Final Incident Report)
  useEffect(() => {
    if (simState?.phase) {
      window.scrollTo(0, 0);
    }
  }, [simState?.phase]);

  const report = useMemo(() => {
    if (!scenario || !simState || simState.phase !== 'report') return null;
    return generateIncidentReport(scenario, simState);
  }, [scenario, simState]);

  const telemetry = useMemo(() => {
    if (!scenario || !simState) return null;
    return deriveQualitativeTelemetry(scenario, simState);
  }, [scenario, simState]);

  const animatedDanger = useAnimatedNumber(
    simState?.dangerLevel ?? 8,
    isCalmMode || isPaused,
    450
  );

  const stageViewportRef = useRef<HTMLDivElement | null>(null);

  if (!scenario || !simState || !telemetry) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <SurfaceCard className="p-8 text-center">
          <h1 className="font-display text-2xl font-semibold text-[#0B1220]">
            Simulation not found
          </h1>
          <p className="mt-2 text-sm text-[#475569]">
            Select one of the five available disaster scenarios in the Simulation Centre.
          </p>
          <Link
            to="/simulations"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0B1220] px-5 py-2.5 text-sm font-medium text-white"
          >
            <IconArrowLeft className="w-4 h-4" />
            <span>Return to Simulation Centre</span>
          </Link>
        </SurfaceCard>
      </div>
    );
  }

  const handleStart = () => {
    setIsPaused(false);
    setSimState(startSimulation(scenario));
  };

  const handleReplay = () => {
    setIsPaused(false);
    setSelectedChoiceId(null);
    setSimState(startSimulation(scenario));
    window.scrollTo(0, 0);
  };

  const handleOpeningHotspot = () => {
    if (isPaused) return;
    setSimState((prev) => (prev ? triggerOpeningInitiative(scenario, prev) : prev));
  };

  const handleChoiceSelect = (choiceId: string) => {
    if (selectedChoiceId || isPaused) return;
    if (isCalmMode) {
      setSimState((prev) => (prev ? submitSimulationDecision(scenario, prev, choiceId) : prev));
      return;
    }
    setSelectedChoiceId(choiceId);
    choiceTimeoutRef.current = window.setTimeout(() => {
      choiceTimeoutRef.current = null;
      setSimState((prev) => (prev ? submitSimulationDecision(scenario, prev, choiceId) : prev));
    }, 160);
  };

  const currentNode = scenario.nodes[simState.currentNodeId];
  const dangerInfo = getDangerTierLabel(simState.dangerLevel);

  return (
    <div
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      data-simulation-phase={simState.phase}
    >
      {/* Top Breadcrumb + Command Controls */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#475569]">
            <Link to="/" className="hover:text-[#101B2D] hover:underline">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/simulations" className="hover:text-[#101B2D] hover:underline">
              Simulations
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#101B2D] truncate max-w-[200px] sm:max-w-xs">
              {scenario.shortTitle}
            </span>
          </nav>
          <Link
            to="/simulations"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#475569] hover:text-[#101B2D] transition-colors w-fit"
          >
            <IconArrowLeft className="w-4 h-4" />
            <span>Back to Simulation Centre</span>
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {(simState.phase === 'opening_15s' || simState.phase === 'active') && (
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-pressed={isPaused}
              data-testid="pause-simulation-btn"
              className={`min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                isPaused
                  ? 'border-[#101B2D] bg-[#101B2D] text-white'
                  : 'border-[#CBD5E1] bg-white text-[#101B2D] hover:bg-[#F5F7FA]'
              }`}
            >
              {isPaused ? (
                <>
                  <IconPlayerPlay className="w-4 h-4" />
                  <span>Resume Simulation</span>
                </>
              ) : (
                <>
                  <IconPlayerPause className="w-4 h-4" />
                  <span>Pause</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={toggleCalmMode}
            aria-pressed={isCalmMode}
            title="Freeze background animations without stopping the timer"
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#CBD5E1] bg-white text-xs font-medium text-[#101B2D] hover:bg-[#F5F7FA] transition-colors cursor-pointer"
          >
            <IconAccessible className="w-4 h-4" />
            <span>Calm Mode: {isCalmMode ? 'On' : 'Off'}</span>
          </button>

          {simState.phase !== 'intro' && (
            <button
              type="button"
              onClick={handleReplay}
              data-testid="restart-simulation-btn"
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#CBD5E1] bg-white text-xs font-medium text-[#101B2D] hover:bg-[#F5F7FA] transition-colors cursor-pointer"
            >
              <IconRefresh className="w-4 h-4" />
              <span>Restart</span>
            </button>
          )}
        </div>
      </div>

      {/* PHASE 1: INTRODUCTION BRIEFING */}
      {simState.phase === 'intro' && (
        <SurfaceCard className="p-6 sm:p-10 max-w-4xl mx-auto shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
            Simulation Briefing · {scenario.location}
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#101B2D]">
            {scenario.title}
          </h1>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">{scenario.summary}</p>

          <div className="mt-6 p-5 rounded-xl bg-[#F5F7FA] border border-[#E2E8F0] space-y-4 text-sm text-[#334155]">
            <div>
              <p className="font-semibold text-[#101B2D]">How controls work:</p>
              <ol className="mt-1.5 list-decimal pl-5 space-y-1">
                <li>
                  <strong>Observe first (15s):</strong> The scene starts calmly with no hints. Watch
                  the environment closely—or tap an early hazard cue if you notice one.
                </li>
                <li>
                  <strong>Choose your action:</strong> Read nearby dialogue and select one response
                  option below the scene.
                </li>
                <li>
                  <strong>Control anytime:</strong> Use <strong>Pause</strong>,{' '}
                  <strong>Calm Mode</strong> (stops visual motion only), or <strong>Restart</strong>{' '}
                  at the top right.
                </li>
              </ol>
            </div>

            <div className="pt-3 border-t border-[#E2E8F0]">
              <p className="font-semibold text-[#101B2D]">Before you begin:</p>
              <ul className="mt-1.5 list-disc pl-5 space-y-1.5">
                <li>
                  This is a <strong>fictional training simulation</strong> designed to practise
                  emergency decision-making—not a live emergency service. For real emergencies in
                  India, dial{' '}
                  <a href="tel:112" className="font-mono font-semibold text-[#E5484D] underline">
                    112
                  </a>
                  .
                </li>
                <li>
                  Immediate right or wrong pop-ups are withheld during play so you can review full
                  consequences and safer alternatives in your Final Incident Report.
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#E2E8F0]">
            <div className="flex flex-wrap items-center gap-3 text-sm text-[#475569]">
              <span className="font-mono tabular-nums font-medium text-[#101B2D]">
                Time limit: {formatTimer(scenario.durationSeconds)}
              </span>
              <span aria-hidden="true">·</span>
              <span>Timer starts when you press Start Simulation</span>
            </div>

            <Button
              size="lg"
              variant="primary"
              onClick={handleStart}
              data-testid="start-simulation-btn"
              className="w-full sm:w-auto min-h-[48px] px-7"
            >
              <IconPlayerPlay className="w-4 h-4" />
              <span>Start Simulation</span>
            </Button>
          </div>
        </SurfaceCard>
      )}

      {/* PHASE 2 & 3: OPENING 15 SECONDS OR ACTIVE COMMAND-CENTRE SIMULATION */}
      {(simState.phase === 'opening_15s' || simState.phase === 'active') && (
        <div className="space-y-5">
          {/* Command Header Strip */}
          <SurfaceCard variant="dark" className="p-4 sm:p-5 border-[#23334D] shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-wider">
                  <span className="text-[#F59E0B] font-semibold">
                    {simState.phase === 'opening_15s'
                      ? 'Phase 01 · Initial Observation (15s)'
                      : `Phase 02 · Active Response (${simState.decisions.length} chosen)`}
                  </span>
                  <span className="text-[#64748B]">·</span>
                  <span
                    className={`inline-flex items-center gap-1.5 font-semibold ${
                      isPaused ? 'text-[#F59E0B]' : 'text-[#4ADE80]'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isPaused ? 'bg-[#F59E0B]' : 'bg-[#4ADE80]'
                      }`}
                      aria-hidden="true"
                    />
                    {isPaused ? 'Paused' : 'Running'}
                  </span>
                </div>
                <h1 className="mt-1 font-display text-lg sm:text-2xl font-bold text-white">
                  {scenario.shortTitle}
                </h1>
                <p className="text-xs text-[#CBD5E1] mt-0.5">{scenario.location}</p>
              </div>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                {/* Visible Countdown */}
                <div className="px-3.5 py-2 rounded-lg bg-[#17243A] border border-[#273752] flex items-center gap-2.5">
                  <IconClock className="w-5 h-5 text-[#38BDF8]" />
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[#CBD5E1]">
                      Remaining Time
                    </p>
                    <p
                      className="font-mono text-lg font-bold text-white tabular-nums"
                      data-testid="simulation-countdown"
                    >
                      {formatTimer(simState.remainingSeconds)}
                    </p>
                  </div>
                </div>

                {/* Live Environmental Danger Meter (never hints right/wrong) */}
                <div className="min-w-[230px] sm:min-w-[270px] flex-1 sm:flex-initial px-3.5 py-2 rounded-lg bg-[#17243A] border border-[#273752]">
                  <div className="flex items-center justify-between gap-4 text-[10px] font-mono uppercase tracking-wider text-[#CBD5E1] mb-1.5">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <IconGauge className="w-3.5 h-3.5 text-[#F59E0B]" />
                      Environmental Danger
                    </span>
                    <span className="font-semibold text-white tabular-nums whitespace-nowrap">
                      {dangerInfo.label} ({animatedDanger}%)
                    </span>
                  </div>
                  <div
                    className="w-full h-2 rounded-full bg-[#101B2D] overflow-hidden"
                    role="progressbar"
                    aria-valuenow={simState.dangerLevel}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Environmental danger level"
                  >
                    <div
                      className={`h-full transition-all duration-500 ${
                        dangerInfo.tone === 'severe'
                          ? 'bg-[#E5484D]'
                          : dangerInfo.tone === 'high'
                          ? 'bg-[#F59E0B]'
                          : dangerInfo.tone === 'elevated'
                          ? 'bg-[#38BDF8]'
                          : 'bg-[#64748B]'
                      }`}
                      style={{ width: `${animatedDanger}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </SurfaceCard>

          {/* Animated Stage Timeline */}
          <SimulationTimelineBar
            steps={telemetry.timeline}
            calmMode={isCalmMode || isPaused}
            onInspectStage={() => {
              stageViewportRef.current?.scrollIntoView({
                behavior: isCalmMode ? 'auto' : 'smooth',
                block: 'nearest',
              });
            }}
          />

          {/* Dominant Command-Centre Workspace Grid */}
          <div
            ref={stageViewportRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* LEFT HERO COLUMN (8/12): Large Animated Environment + Active Situation & Decisions */}
            <div className="lg:col-span-8 space-y-5">
              <SimulationEnvironmentScene
                scenarioId={scenario.id}
                phase={simState.phase}
                sceneCue={simState.phase === 'opening_15s' ? 'opening' : currentNode.sceneCue}
                openingHotspotLabel={scenario.openingHotspot.label}
                onTriggerOpeningHotspot={handleOpeningHotspot}
                calmMode={isCalmMode}
                isPaused={isPaused}
                showEvacRoute={showEvacRoute}
                telemetry={telemetry}
              />

              {/* OPENING 15 SECONDS: Strictly silent, ordinary description, NO tutorials, NO prompts, NO decision questions */}
              {simState.phase === 'opening_15s' && (
                <SurfaceCard className="p-6" data-testid="opening-silence-panel">
                  <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                    {scenario.setting}
                  </p>
                </SurfaceCard>
              )}

              {/* ACTIVE PHASE: Narrative + Nearby Dialogue + Large Interactive Decision Deck */}
              {simState.phase === 'active' && currentNode && (
                <motion.div
                  key={currentNode.id}
                  initial={isCalmMode ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5"
                >
                  {/* Narrative & Dialogue Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <SurfaceCard className="p-5 sm:p-6">
                      <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#475569]">
                        {currentNode.stageLabel}
                      </p>
                      <p className="mt-2.5 text-sm sm:text-base text-[#101B2D] leading-relaxed">
                        {currentNode.narrative}
                      </p>
                    </SurfaceCard>

                    {currentNode.dialogue && (
                      <SurfaceCard
                        variant="subtle"
                        className="p-5 sm:p-6 border-[#CBD5E1]"
                        data-testid="simulation-dialogue"
                      >
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#475569] mb-2">
                          <IconMessageCircle className="w-4 h-4 text-[#101B2D]" />
                          <span>
                            {currentNode.dialogue.speaker} · {currentNode.dialogue.role}
                          </span>
                        </div>
                        <blockquote className="text-sm sm:text-base text-[#101B2D] leading-relaxed">
                          &ldquo;{currentNode.dialogue.line}&rdquo;
                        </blockquote>
                      </SurfaceCard>
                    )}
                  </div>

                  {/* Interactive Decision Deck (Strictly neutral — zero right/wrong spoilers) */}
                  <SurfaceCard className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E2E8F0]">
                      <div>
                        <h2 className="font-display text-lg font-bold text-[#101B2D]">
                          Select your action
                        </h2>
                        <p className="mt-0.5 text-xs text-[#475569]">
                          Your choice updates the situation silently and is explained later in your
                          Final Incident Report.
                        </p>
                      </div>
                      <span className="font-mono text-xs font-medium text-[#475569] tabular-nums">
                        Choices logged: {simState.decisions.length}
                      </span>
                    </div>

                    {isPaused && (
                      <div
                        role="status"
                        className="mt-4 p-3 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] text-xs font-medium text-[#78350F] flex items-center justify-between gap-3"
                      >
                        <span>
                          Simulation is paused. Press <strong>Resume Simulation</strong> to choose an
                          action.
                        </span>
                        <button
                          type="button"
                          onClick={() => setIsPaused(false)}
                          className="font-semibold text-[#101B2D] underline underline-offset-2 hover:text-[#E5484D] cursor-pointer shrink-0"
                        >
                          Resume now
                        </button>
                      </div>
                    )}

                    <div
                      className="mt-4 grid grid-cols-1 gap-3"
                      role="group"
                      aria-label="Scenario response choices"
                    >
                      {currentNode.choices.map((choice, idx) => {
                        const isSelected = selectedChoiceId === choice.id;
                        const ChoiceIcon = getChoiceIcon(choice.behaviouralTags);
                        return (
                          <button
                            key={choice.id}
                            type="button"
                            onClick={() => handleChoiceSelect(choice.id)}
                            disabled={Boolean(selectedChoiceId) || isPaused}
                            data-testid={`choice-${choice.id}`}
                            className={`group w-full min-h-[54px] text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer flex items-start justify-between gap-4 disabled:opacity-65 disabled:cursor-not-allowed ${
                              isSelected
                                ? 'border-[#101B2D] bg-[#101B2D] text-white shadow-md scale-[0.998]'
                                : 'border-[#CBD5E1] bg-white text-[#101B2D] hover:border-[#101B2D] hover:bg-[#F5F7FA] hover:-translate-y-0.5 hover:shadow-xs'
                            }`}
                          >
                            <div className="flex items-start gap-3.5">
                              <div
                                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border transition-colors ${
                                  isSelected
                                    ? 'bg-[#17243A] border-[#273752] text-[#4ADE80]'
                                    : 'bg-[#F5F7FA] border-[#E2E8F0] text-[#334155] group-hover:bg-[#101B2D] group-hover:border-[#101B2D] group-hover:text-white'
                                }`}
                              >
                                <ChoiceIcon className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="flex items-center gap-2 mb-0.5">
                                  <span
                                    className={`font-mono text-[11px] font-semibold uppercase ${
                                      isSelected ? 'text-[#CBD5E1]' : 'text-[#475569]'
                                    }`}
                                  >
                                    Option {String.fromCharCode(65 + idx)}
                                  </span>
                                  {isSelected && (
                                    <span className="font-mono text-[10px] text-[#4ADE80]">
                                      · Choice logged
                                    </span>
                                  )}
                                </div>
                                <span className="text-sm sm:text-base font-medium leading-snug block">
                                  {choice.label}
                                </span>
                              </div>
                            </div>
                            {isSelected && (
                              <IconCheck className="w-5 h-5 text-[#4ADE80] shrink-0 mt-1" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </SurfaceCard>
                </motion.div>
              )}
            </div>

            {/* RIGHT COMMAND COLUMN (4/12): Live Monitoring & Telemetry Panel */}
            <div className="lg:col-span-4">
              <SimulationTelemetryPanel
                telemetry={telemetry}
                showEvacRoute={showEvacRoute}
                onToggleEvacRoute={() => setShowEvacRoute((prev) => !prev)}
                isOpening={simState.phase === 'opening_15s'}
                calmMode={isCalmMode}
                isPaused={isPaused}
              />
            </div>
          </div>

          {/* Subtle Training Notice Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#64748B] px-1 pt-3 border-t border-[#E2E8F0]">
            <span className="inline-flex items-center gap-1.5">
              <IconAlertCircle className="w-3.5 h-3.5" />
              Training Simulation — Real Emergency? Dial{' '}
              <a href="tel:112" className="font-mono font-semibold text-[#E5484D] underline">
                112
              </a>
            </span>
            <span className="font-mono tabular-nums">
              Elapsed: {simState.elapsedSeconds}s · {scenario.officialSource}
            </span>
          </div>
        </div>
      )}

      {/* PHASE 4: FINAL INCIDENT REPORT */}
      {simState.phase === 'report' && report && (
        <IncidentReportView report={report} onReplay={handleReplay} />
      )}
    </div>
  );
}
