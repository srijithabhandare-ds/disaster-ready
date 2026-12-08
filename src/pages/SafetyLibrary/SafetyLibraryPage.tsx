import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  IconBackpack,
  IconBolt,
  IconBuildingSkyscraper,
  IconCheck,
  IconCloudStorm,
  IconCompass,
  IconFirstAidKit,
  IconFlame,
  IconHomeShield,
  IconPhoneCall,
  IconRefresh,
  IconRipple,
  IconShieldCheck,
} from '@tabler/icons-react';
import { ScrollReveal } from '../../components/common/MotionPrimitives';
import { SectionHeader, SurfaceCard } from '../../components/ui/Primitives';
import { INDIAN_HELPLINES, SAFETY_LIBRARY_MODULES } from '../../data/safetyLibrary';
import { useCalmMode } from '../../hooks/useCalmMode';
import { cn } from '../../utils/cn';

const KIT_STORAGE_KEY = 'disaster_ready_gobag_checklist';

function getModuleIcon(idx: number) {
  const icons = [
    IconBackpack,
    IconHomeShield,
    IconCompass,
    IconFirstAidKit,
    IconFlame,
    IconRipple,
    IconBuildingSkyscraper,
    IconCloudStorm,
    IconBolt,
    IconShieldCheck,
  ];
  return icons[idx % icons.length];
}

export function SafetyLibraryPage() {
  const { isCalmMode } = useCalmMode();
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem(KIT_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });
  const [statusFeedback, setStatusFeedback] = useState<string>('Saved automatically on this device.');

  const toggleChecklistItem = (id: string, label: string) => {
    setCheckedItems((prev) => {
      const nextDone = !prev[id];
      const next = { ...prev, [id]: nextDone };
      try {
        window.localStorage.setItem(KIT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      setStatusFeedback(
        nextDone
          ? `Marked "${label}" as packed and saved locally.`
          : `Moved "${label}" back to remaining items.`
      );
      return next;
    });
  };

  const resetChecklist = () => {
    setCheckedItems({});
    try {
      window.localStorage.removeItem(KIT_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
    setStatusFeedback('Checklist reset. Tap any item to start packing.');
  };

  const kitModule = SAFETY_LIBRARY_MODULES[0];
  const completedCount = (kitModule?.checklistItems ?? []).filter(
    (item) => checkedItems[item.id]
  ).length;
  const totalKitCount = kitModule?.checklistItems?.length ?? 0;
  const remainingCount = Math.max(0, totalKitCount - completedCount);
  const completionPct =
    totalKitCount > 0 ? Math.round((completedCount / totalKitCount) * 100) : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SectionHeader
        titleAs="h1"
        kicker="Preparedness Knowledge Base"
        title="Safety & Preparedness Library"
        description="Practical household readiness guides grounded in official Indian disaster-management standards—focused on what ordinary families can prepare before an emergency begins."
      />

      {/* Quick Anchor Index */}
      <nav aria-label="Jump to preparedness module" className="mt-8 flex flex-wrap gap-2">
        {SAFETY_LIBRARY_MODULES.map((mod, idx) => (
          <a
            key={mod.id}
            href={`#${mod.id}`}
            className="min-h-[36px] inline-flex items-center px-3 py-1.5 rounded-lg border border-[#CBD5E1] bg-white text-xs font-medium text-[#334155] hover:border-[#101B2D] hover:text-[#101B2D] hover:-translate-y-0.5 transition-all"
          >
            {String(idx + 1).padStart(2, '0')}. {mod.title}
          </a>
        ))}
      </nav>

      {/* 10 Core Modules */}
      <div className="mt-10 space-y-6">
        {SAFETY_LIBRARY_MODULES.map((mod, idx) => {
          const ModIcon = getModuleIcon(idx);
          return (
            <ScrollReveal key={mod.id}>
              <SurfaceCard
                id={mod.id}
                className="card-interactive p-6 sm:p-8 scroll-mt-24 hover:border-[#CBD5E1]"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
                  <div className="flex-1 max-w-3xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#101B2D] text-white flex items-center justify-center shrink-0">
                        <ModIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-[#475569]">
                          Module {String(idx + 1).padStart(2, '0')} · Source: {mod.officialSource}
                        </p>
                        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#101B2D]">
                          {mod.title}
                        </h2>
                      </div>
                    </div>

                    <p className="mt-4 text-sm sm:text-base text-[#475569] leading-relaxed">
                      {mod.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 text-sm text-[#334155]">
                      {mod.keyPoints.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2.5">
                          <IconShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Interactive Go-Bag Checklist for Module 1 */}
                  {mod.checklistItems && (
                    <div
                      className="lg:w-[410px] shrink-0 rounded-xl border border-[#CBD5E1] bg-[#F5F7FA] p-5"
                      data-testid="gobag-checklist-card"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3 className="font-display text-base font-bold text-[#101B2D]">
                          Interactive Go-Bag Checklist
                        </h3>
                        <span
                          className="font-mono text-xs font-bold text-[#16A34A] tabular-nums"
                          data-testid="gobag-progress-text"
                        >
                          {completedCount}/{totalKitCount} packed ({completionPct}%)
                        </span>
                      </div>

                      <p className="text-xs text-[#475569] mb-3">
                        {remainingCount === 0
                          ? 'All essential items are packed and saved on this device.'
                          : `${remainingCount} ${remainingCount === 1 ? 'item' : 'items'} left — tap each item to mark packed.`}
                      </p>

                      {/* Animated Progress Bar */}
                      <div
                        className="w-full h-2.5 rounded-full bg-[#E2E8F0] overflow-hidden mb-4"
                        role="progressbar"
                        aria-valuenow={completionPct}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label="Go-Bag checklist completion percentage"
                      >
                        <div
                          className="h-full bg-[#16A34A] rounded-full transition-all duration-300 ease-out"
                          style={{ width: `${completionPct}%` }}
                        />
                      </div>

                      <div className="space-y-2">
                        {mod.checklistItems.map((item) => {
                          const isDone = Boolean(checkedItems[item.id]);
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => toggleChecklistItem(item.id, item.label)}
                              aria-pressed={isDone}
                              className={cn(
                                'w-full min-h-[44px] text-left px-3 py-2.5 rounded-lg border text-xs flex items-center justify-between gap-3 transition-all duration-150 active:scale-[0.99] cursor-pointer',
                                isDone
                                  ? 'bg-[#F0FDF4] border-[#86EFAC] text-[#14532D]'
                                  : 'bg-white border-[#CBD5E1] text-[#101B2D] hover:border-[#101B2D]'
                              )}
                            >
                              <span className="flex items-center gap-3 min-w-0">
                                <span
                                  className={cn(
                                    'w-5 h-5 rounded-md flex items-center justify-center border shrink-0 transition-colors',
                                    isDone
                                      ? 'bg-[#16A34A] border-[#16A34A] text-white'
                                      : 'border-[#64748B] bg-white'
                                  )}
                                >
                                  {isDone && (
                                    isCalmMode ? (
                                      <IconCheck className="w-3.5 h-3.5" />
                                    ) : (
                                      <motion.span
                                        initial={{ scale: 0.4, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ type: 'spring', stiffness: 480, damping: 24 }}
                                        className="inline-flex"
                                      >
                                        <IconCheck className="w-3.5 h-3.5" />
                                      </motion.span>
                                    )
                                  )}
                                </span>
                                <span className={cn('font-medium', isDone ? 'line-through opacity-85' : '')}>
                                  {item.label}
                                </span>
                              </span>

                              <span
                                className={cn(
                                  'shrink-0 text-[10px] font-mono font-semibold uppercase px-2 py-0.5 rounded',
                                  isDone
                                    ? 'bg-[#DCFCE7] text-[#166534]'
                                    : 'bg-[#F5F7FA] text-[#475569]'
                                )}
                              >
                                {isDone ? 'Packed' : 'To pack'}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-3.5 pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-2 text-[11px] text-[#475569]">
                        <span aria-live="polite" className="leading-snug">
                          {statusFeedback}
                        </span>
                        {completedCount > 0 && (
                          <button
                            type="button"
                            onClick={resetChecklist}
                            className="min-h-[32px] px-2 inline-flex items-center gap-1 font-semibold text-[#101B2D] hover:text-[#E5484D] cursor-pointer shrink-0"
                          >
                            <IconRefresh className="w-3.5 h-3.5" />
                            <span>Reset</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </SurfaceCard>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Verified Indian Emergency Contacts Table */}
      <SurfaceCard className="mt-10 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#101B2D]">
              National Emergency Contacts (India)
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Tap any number on a mobile device to open your phone dialler. Clicking does not
              auto-dispatch responders.
            </p>
          </div>
          <a
            href="tel:112"
            className="inline-flex items-center gap-2 rounded-lg bg-[#E5484D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#C9373C] shrink-0 whitespace-nowrap shadow-xs"
          >
            <IconPhoneCall className="w-4 h-4" />
            <span>Call 112</span>
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] text-xs uppercase tracking-wider text-[#64748B]">
                <th className="py-3 pr-4 font-semibold">Number</th>
                <th className="py-3 pr-4 font-semibold">Service</th>
                <th className="py-3 font-semibold">When to Contact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {INDIAN_HELPLINES.map((item) => (
                <tr key={item.number} className="hover:bg-[#F5F7FA]/60 transition-colors">
                  <td className="py-3.5 pr-4 font-mono font-bold text-[#101B2D] tabular-nums whitespace-nowrap">
                    {item.dialHref ? (
                      <a
                        href={item.dialHref}
                        className="hover:text-[#E5484D] underline underline-offset-4"
                      >
                        {item.number}
                      </a>
                    ) : (
                      item.number
                    )}
                  </td>
                  <td className="py-3.5 pr-4 font-semibold text-[#101B2D]">{item.service}</td>
                  <td className="py-3.5 text-[#475569]">{item.whenToUse}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SurfaceCard>
    </div>
  );
}
