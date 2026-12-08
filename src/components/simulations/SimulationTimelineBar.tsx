import React from 'react';
import { IconCheck, IconCircleDot } from '@tabler/icons-react';
import type { TimelineStepItem } from '../../simulations/engine/telemetryHelpers';

interface SimulationTimelineBarProps {
  steps: TimelineStepItem[];
  calmMode?: boolean;
  onInspectStage?: (step: TimelineStepItem) => void;
}

export function SimulationTimelineBar({
  steps,
  calmMode = false,
  onInspectStage,
}: SimulationTimelineBarProps) {
  const completedCount = steps.filter((s) => s.status === 'completed').length;
  const currentIdx = steps.findIndex((s) => s.status === 'current');
  const activeStepNumber = currentIdx >= 0 ? currentIdx + 1 : completedCount;
  const progressPct =
    steps.length > 1
      ? Math.round(((Math.max(0, activeStepNumber - 1)) / (steps.length - 1)) * 100)
      : 0;

  return (
    <div
      className="rounded-xl border border-[#CBD5E1] bg-white p-3.5 sm:px-4 sm:py-3.5 shadow-xs space-y-2.5"
      aria-label="Scenario progression timeline"
      data-testid="simulation-timeline"
    >
      {/* Real Scenario Progress Header & Smooth Track */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B]">
        <span className="font-mono font-semibold uppercase tracking-wider text-[#101B2D]">
          Scenario Stage Progression
        </span>
        <span className="font-mono tabular-nums whitespace-nowrap">
          Stage {activeStepNumber} of {steps.length} · {completedCount} completed
        </span>
      </div>

      <div className="w-full h-1.5 rounded-full bg-[#E2E8F0] overflow-hidden" aria-hidden="true">
        <div
          className={`h-full bg-[#101B2D] rounded-full ${
            calmMode ? '' : 'transition-all duration-500 ease-out'
          }`}
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <ol className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {steps.map((step, index) => {
          const isCompleted = step.status === 'completed';
          const isCurrent = step.status === 'current';
          const isInteractive = Boolean(onInspectStage) && (isCompleted || isCurrent);

          return (
            <li
              key={step.id}
              aria-current={isCurrent ? 'step' : undefined}
              className={`rounded-lg border transition-colors ${
                isCurrent
                  ? 'border-[#101B2D] bg-[#F5F7FA] shadow-2xs'
                  : isCompleted
                  ? 'border-[#BBF7D0] bg-[#F0FDF4]/60'
                  : 'border-[#E2E8F0] bg-white'
              }`}
            >
              {isInteractive ? (
                <button
                  type="button"
                  onClick={() => onInspectStage?.(step)}
                  aria-label={`Stage ${index + 1}: ${step.label} (${isCompleted ? 'completed' : 'current'})`}
                  className="w-full h-full flex items-center gap-2 px-2.5 py-2 text-left cursor-pointer hover:bg-black/[0.02] rounded-lg"
                  title={step.label}
                >
                  <StageNodeContent
                    step={step}
                    index={index}
                    isCompleted={isCompleted}
                    isCurrent={isCurrent}
                    calmMode={calmMode}
                  />
                </button>
              ) : (
                <div
                  className="w-full h-full flex items-center gap-2 px-2.5 py-2"
                  title={step.label}
                >
                  <StageNodeContent
                    step={step}
                    index={index}
                    isCompleted={isCompleted}
                    isCurrent={isCurrent}
                    calmMode={calmMode}
                  />
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function StageNodeContent({
  step,
  index,
  isCompleted,
  isCurrent,
  calmMode,
}: {
  step: TimelineStepItem;
  index: number;
  isCompleted: boolean;
  isCurrent: boolean;
  calmMode: boolean;
}) {
  return (
    <>
      <div
        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[10px] font-mono font-semibold transition-colors ${
          isCompleted
            ? 'bg-[#16A34A] text-white'
            : isCurrent
            ? `bg-[#101B2D] text-white ring-2 ring-[#101B2D]/20 ${
                !calmMode ? 'animate-dr-beacon' : ''
              }`
            : 'bg-[#E2E8F0] text-[#64748B]'
        }`}
      >
        {isCompleted ? (
          <IconCheck className="w-3 h-3" />
        ) : isCurrent ? (
          <IconCircleDot className="w-3 h-3" />
        ) : (
          index + 1
        )}
      </div>

      <p
        className={`text-[11px] leading-tight line-clamp-2 ${
          isCurrent
            ? 'font-semibold text-[#101B2D]'
            : isCompleted
            ? 'font-medium text-[#166534]'
            : 'text-[#64748B]'
        }`}
      >
        {step.label}
      </p>
    </>
  );
}
