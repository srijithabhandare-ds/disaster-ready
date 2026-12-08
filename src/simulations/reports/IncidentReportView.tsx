import React from 'react';
import { Link } from 'react-router-dom';
import {
  IconAlertCircle,
  IconArrowRight,
  IconCheck,
  IconClock,
  IconFileAnalytics,
  IconMessageReport,
  IconRefresh,
} from '@tabler/icons-react';
import type { IncidentReport } from '../engine/types';
import { Button, SurfaceCard } from '../../components/ui/Primitives';

export function IncidentReportView({
  report,
  onReplay,
}: {
  report: IncidentReport;
  onReplay: () => void;
}) {
  return (
    <div className="space-y-6 sm:space-y-8" data-testid="incident-report">
      {/* 1. Executive Incident Assessment Document Masthead */}
      <SurfaceCard className="overflow-hidden border-[#CBD5E1] shadow-xs">
        <div className="bg-[#101B2D] text-white px-6 sm:px-8 py-6 border-b border-[#23334D] flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono font-semibold uppercase tracking-wider">
              <span className="inline-flex items-center gap-1.5 text-[#4ADE80]">
                <IconCheck className="w-3.5 h-3.5" />
                Simulation Completed
              </span>
              <span className="text-[#64748B]" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 text-[#F59E0B]">
                <IconFileAnalytics className="w-4 h-4" />
                <span>Final Incident Report · {report.location}</span>
              </span>
            </div>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white text-balance">
              {report.overallOutcomeTitle}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              {report.overallOutcomeSummary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button
              variant="secondary"
              onClick={onReplay}
              data-testid="replay-simulation-btn"
              className="min-h-[44px]"
            >
              <IconRefresh className="w-4 h-4" />
              <span>Replay Simulation</span>
            </Button>
            <Link
              to="/simulations"
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#334155] bg-[#17243A] text-sm font-semibold text-white hover:bg-[#1F304D] whitespace-nowrap transition-colors"
            >
              <span>All Simulations</span>
            </Link>
          </div>
        </div>

        {/* Key quantitative timeline stats (tabular numerals) */}
        <div className="p-6 sm:px-8 bg-white grid grid-cols-2 sm:grid-cols-4 gap-5">
          <div className="p-4 rounded-xl bg-[#F5F7FA] border border-[#E2E8F0]">
            <p className="text-xs font-medium text-[#475569]">Decisions Recorded</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#101B2D] tabular-nums">
              {report.decisionTimeline.length}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#F5F7FA] border border-[#E2E8F0]">
            <p className="text-xs font-medium text-[#475569]">Time Used</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#101B2D] tabular-nums">
              {report.totalDurationUsedSeconds}s
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#F5F7FA] border border-[#E2E8F0]">
            <p className="text-xs font-medium text-[#475569]">Time Lost to Delays</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#101B2D] tabular-nums">
              {report.totalDelaySeconds}s
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#F5F7FA] border border-[#E2E8F0]">
            <p className="text-xs font-medium text-[#475569]">First 15 Seconds</p>
            <p className="mt-1 text-base sm:text-lg font-bold text-[#101B2D]">
              {report.openingBehavior.tookInitiative ? 'Early Initiative' : 'Waited'}
            </p>
          </div>
        </div>
      </SurfaceCard>

      {/* 2. Opening 15-Second Behaviour */}
      <SurfaceCard className="p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-[#F5F7FA] border border-[#E2E8F0] flex items-center justify-center shrink-0">
            <IconClock className="w-5 h-5 text-[#101B2D]" />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold text-[#101B2D]">
              Opening 15-Second Behaviour
            </h3>
            <p className="mt-1 text-sm font-semibold text-[#334155]">
              Recorded observation: &ldquo;{report.openingBehavior.recordText}&rdquo;
            </p>
            <p className="mt-2 text-sm text-[#475569] leading-relaxed">
              {report.openingAnalysis}
            </p>
          </div>
        </div>
      </SurfaceCard>

      {/* 3. Complete Decision Timeline & Delayed Consequences */}
      <SurfaceCard className="p-6 sm:p-8">
        <h3 className="font-display text-xl font-bold text-[#101B2D]">
          Decision Timeline &amp; Delayed Consequences
        </h3>
        <p className="mt-1 text-sm text-[#475569]">
          Each choice made during the simulation is listed below with its recorded state and
          resulting consequence.
        </p>

        {report.decisionTimeline.length === 0 ? (
          <p className="mt-4 text-sm text-[#475569]">
            Time expired before any formal decision choice was submitted.
          </p>
        ) : (
          <ol className="mt-6 space-y-6 divide-y divide-[#E2E8F0]">
            {report.decisionTimeline.map((item, index) => {
              const isSafe = item.isOptimal && item.delayAddedSeconds === 0;
              return (
                <li key={item.nodeId} className={index > 0 ? 'pt-6' : ''}>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-semibold text-[#101B2D]">
                        Step {index + 1} · {item.stageLabel}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 font-semibold ${
                          isSafe ? 'text-[#16A34A]' : 'text-[#E5484D]'
                        }`}
                      >
                        {isSafe ? (
                          <>
                            <IconCheck className="w-3.5 h-3.5" />
                            <span>Protective Action</span>
                          </>
                        ) : (
                          <>
                            <IconAlertCircle className="w-3.5 h-3.5" />
                            <span>Higher Risk / Delay</span>
                          </>
                        )}
                      </span>
                    </div>
                    <span className="font-mono tabular-nums">
                      Recorded at {item.timestampSeconds}s
                      {item.delayAddedSeconds > 0
                        ? ` · Added ${item.delayAddedSeconds}s delay`
                        : ' · No delay added'}
                    </span>
                  </div>

                  <p className="mt-2 text-base font-bold text-[#101B2D]">
                    Selected: {item.selectedOptionLabel}
                  </p>

                  <div
                    className={`mt-3 p-4 rounded-xl border ${
                      isSafe
                        ? 'bg-[#F5F7FA] border-[#E2E8F0]'
                        : 'bg-[#FEF2F2]/65 border-[#FECACA]'
                    }`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-1">
                      Delayed Consequence
                    </p>
                    <p className="text-sm text-[#334155] leading-relaxed">
                      {item.consequence}
                    </p>
                  </div>

                  {item.saferAlternative && (
                    <div className="mt-3 p-4 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0]">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#166534] mb-1">
                        Safer Alternative
                      </p>
                      <p className="text-sm text-[#14532D] leading-relaxed">
                        {item.saferAlternative}
                      </p>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        )}
      </SurfaceCard>

      {/* 4. Important Conversations & Misleading Authority Analysis */}
      {report.importantConversations.length > 0 && (
        <SurfaceCard className="p-6 sm:p-8">
          <div className="flex items-center gap-2.5 mb-4">
            <IconMessageReport className="w-5 h-5 text-[#101B2D]" />
            <h3 className="font-display text-xl font-bold text-[#101B2D]">
              Key Conversations Evaluated
            </h3>
          </div>
          <div className="space-y-4">
            {report.importantConversations.map((conv) => (
              <div
                key={conv.nodeId}
                className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F5F7FA]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
                  <span className="font-semibold text-[#101B2D]">
                    {conv.speaker} ({conv.role})
                  </span>
                  <span>
                    {conv.isMisleadingAuthority
                      ? conv.followedMisleadingInstruction
                        ? 'Followed unverified instruction'
                        : 'Evaluated & verified independently'
                      : 'Peer / bystander interaction'}
                  </span>
                </div>
                <p className="mt-2 text-sm italic text-[#101B2D]">
                  &ldquo;{conv.line}&rdquo;
                </p>
                <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                  {conv.evaluationNote}
                </p>
              </div>
            ))}
          </div>
        </SurfaceCard>
      )}

      {/* 5. Missed Opportunities & Decisions That Caused Delays */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SurfaceCard className="p-6">
          <h3 className="font-display text-lg font-bold text-[#101B2D]">
            Decisions That Caused Delays
          </h3>
          {report.delayCausingDecisions.length === 0 && report.openingBehavior.tookInitiative ? (
            <p className="mt-3 text-sm text-[#16A34A] font-medium">
              No avoidable response delays were recorded during this run.
            </p>
          ) : (
            <ul className="mt-3 space-y-3 text-sm text-[#334155]">
              {!report.openingBehavior.tookInitiative && (
                <li className="pb-2 border-b border-[#E2E8F0]">
                  <span className="font-semibold text-[#101B2D]">Opening 15s:</span> Waited for
                  external instruction while signs developed (+15s).
                </li>
              )}
              {report.delayCausingDecisions.map((d) => (
                <li key={d.nodeId} className="pb-2 border-b border-[#E2E8F0] last:border-0">
                  <span className="font-semibold text-[#101B2D]">{d.stageLabel}:</span>{' '}
                  {d.selectedOptionLabel}{' '}
                  <span className="font-mono text-xs font-semibold text-[#E5484D]">
                    (+{d.delayAddedSeconds}s)
                  </span>
                </li>
              ))}
            </ul>
          )}
        </SurfaceCard>

        <SurfaceCard className="p-6">
          <h3 className="font-display text-lg font-bold text-[#101B2D]">
            Missed Opportunities
          </h3>
          {report.missedOpportunities.length === 0 ? (
            <p className="mt-3 text-sm text-[#16A34A] font-medium">
              You acted on every critical safety opportunity presented in this scenario.
            </p>
          ) : (
            <ul className="mt-3 space-y-2.5 text-sm text-[#334155] list-disc pl-5">
              {report.missedOpportunities.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          )}
        </SurfaceCard>
      </div>

      {/* 6. Behavioural Assessment */}
      <SurfaceCard className="p-6 sm:p-8">
        <h3 className="font-display text-xl font-bold text-[#101B2D] mb-5">
          Behavioural Assessment
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {report.behaviouralAssessment.map((item) => {
            const isStrong = item.rating === 'Strong';
            const isDeveloping = item.rating === 'Developing';
            return (
              <div
                key={item.dimension}
                className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F5F7FA]"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-semibold text-sm text-[#101B2D]">{item.dimension}</h4>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold ${
                      isStrong
                        ? 'text-[#16A34A]'
                        : isDeveloping
                        ? 'text-[#D97706]'
                        : 'text-[#E5484D]'
                    }`}
                  >
                    {isStrong ? (
                      <IconCheck className="w-3.5 h-3.5" />
                    ) : (
                      <IconAlertCircle className="w-3.5 h-3.5" />
                    )}
                    {item.rating}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  {item.observation}
                </p>
              </div>
            );
          })}
        </div>
      </SurfaceCard>

      {/* 7. Verified Lessons Learned */}
      <SurfaceCard variant="dark" className="p-6 sm:p-8 border-[#23334D]">
        <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#F59E0B]">
          Verified Takeaways · {report.officialSource}
        </p>
        <h3 className="mt-2 font-display text-xl font-bold text-white">
          Lessons Learned
        </h3>
        <ul className="mt-4 space-y-3 text-sm text-[#E2E8F0]">
          {report.lessonsLearned.map((lesson, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="font-mono text-xs text-[#4ADE80] mt-0.5 tabular-nums font-semibold">
                0{idx + 1}.
              </span>
              <span className="leading-relaxed">{lesson}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 pt-6 border-t border-[#23334D] flex flex-wrap items-center justify-between gap-4">
          <Button variant="secondary" onClick={onReplay}>
            <IconRefresh className="w-4 h-4" />
            <span>Practise Again (Fresh Run)</span>
          </Button>
          <Link
            to="/emergency-help"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#4ADE80] transition-colors"
          >
            <span>Review Official Emergency Guides</span>
            <IconArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </SurfaceCard>
    </div>
  );
}
