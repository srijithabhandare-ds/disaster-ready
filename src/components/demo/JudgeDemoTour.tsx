import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
  IconCompass,
  IconPlayerPlay,
  IconPresentation,
  IconShieldCheck,
  IconX,
} from '@tabler/icons-react';
import { useCalmMode } from '../../hooks/useCalmMode';
import { JUDGE_DEMO_STEPS, useJudgeDemo } from '../../hooks/useJudgeDemo';
import { Button } from '../ui/Primitives';

export function JudgeDemoTour() {
  const {
    stage,
    stepIndex,
    currentStep,
    totalSteps,
    startWalkthrough,
    nextStep,
    prevStep,
    goToStep,
    closeDemo,
  } = useJudgeDemo();
  const { isCalmMode } = useCalmMode();
  const navigate = useNavigate();
  const location = useLocation();

  // Navigate cleanly and highlight target DOM element when touring
  useEffect(() => {
    if (stage !== 'touring') {
      document.querySelectorAll('.dr-demo-highlight').forEach((el) => {
        el.classList.remove('dr-demo-highlight');
      });
      return;
    }

    const currentFull = `${location.pathname}${location.search}`;
    if (currentFull !== currentStep.route) {
      navigate(currentStep.route);
    }

    const highlightTimer = window.setTimeout(() => {
      document.querySelectorAll('.dr-demo-highlight').forEach((el) => {
        el.classList.remove('dr-demo-highlight');
      });
      if (!currentStep.targetTestId) return;
      const target = document.querySelector(`[data-testid="${currentStep.targetTestId}"]`);
      if (target instanceof HTMLElement) {
        target.classList.add('dr-demo-highlight');
        target.scrollIntoView({
          behavior: isCalmMode ? 'auto' : 'smooth',
          block: 'center',
        });
      }
    }, 240);

    return () => {
      window.clearTimeout(highlightTimer);
      document.querySelectorAll('.dr-demo-highlight').forEach((el) => {
        el.classList.remove('dr-demo-highlight');
      });
    };
  }, [stage, currentStep, location.pathname, location.search, navigate, isCalmMode]);

  useEffect(() => {
    if (stage === 'idle') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeDemo();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [stage, closeDemo]);

  if (stage === 'idle') return null;

  const progressPct = Math.round(((stepIndex + 1) / totalSteps) * 100);

  return (
    <>
      {/* INTRO OR COMPLETION MODAL */}
      <AnimatePresence>
        {(stage === 'intro' || stage === 'completed') && (
          <motion.div
            initial={isCalmMode ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={isCalmMode ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#101B2D]/65 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="judge-demo-modal-title"
            data-testid="judge-demo-modal"
          >
            <motion.div
              initial={isCalmMode ? false : { opacity: 0, y: 12, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={isCalmMode ? undefined : { opacity: 0, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-xl rounded-2xl bg-white border border-[#CBD5E1] shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="bg-[#101B2D] text-white px-6 py-5 border-b border-[#1E293B] flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F59E0B] flex items-center gap-1.5">
                    <IconPresentation className="w-3.5 h-3.5" />
                    <span>
                      {stage === 'intro'
                        ? 'Guided Product Walkthrough · Judge Mode'
                        : 'Walkthrough Complete'}
                    </span>
                  </p>
                  <h2
                    id="judge-demo-modal-title"
                    className="mt-1.5 font-display text-2xl font-bold text-white"
                  >
                    {stage === 'intro'
                      ? 'DISASTER READY — Interactive Platform Tour'
                      : 'Ready for Live Exploration'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeDemo}
                  aria-label="Close Judge Demonstration Mode"
                  className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#17243A] transition-colors cursor-pointer"
                >
                  <IconX className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              {stage === 'intro' ? (
                <div className="p-6 space-y-5">
                  <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                    This 6-step guided tour walks evaluators through DISASTER READY&rsquo;s real
                    running features across all routes—highlighting live components without altering
                    simulation mechanics.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {JUDGE_DEMO_STEPS.map((step, idx) => (
                      <div
                        key={step.id}
                        className="p-3 rounded-lg bg-[#F5F7FA] border border-[#E2E8F0] flex items-start gap-2.5"
                      >
                        <span className="w-5 h-5 rounded-md bg-[#101B2D] text-white font-mono text-[11px] font-semibold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <div>
                          <p className="font-semibold text-[#101B2D]">{step.title}</p>
                          <p className="text-[#64748B] mt-0.5">{step.sectionLabel}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                    <Button variant="ghost" onClick={closeDemo}>
                      Exit Tour
                    </Button>
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={startWalkthrough}
                      data-testid="judge-demo-begin-btn"
                    >
                      <IconPlayerPlay className="w-4 h-4" />
                      <span>Begin Guided Walkthrough</span>
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="p-6 space-y-5">
                  <div className="p-4 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#16A34A] text-white flex items-center justify-center shrink-0">
                      <IconCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#14532D]">
                        All 6 platform pillars demonstrated
                      </p>
                      <p className="mt-1 text-xs text-[#166534] leading-relaxed">
                        You can now test any of the five disaster scenarios, inspect the 46 verified
                        India emergency protocols, toggle Calm Mode, or run a fresh Incident Report.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <Button variant="secondary" onClick={prevStep}>
                      <IconArrowLeft className="w-4 h-4" />
                      <span>Previous Step</span>
                    </Button>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <Button
                        variant="outline"
                        onClick={() => {
                          closeDemo();
                          navigate('/simulations');
                        }}
                      >
                        <IconCompass className="w-4 h-4" />
                        <span>Open Simulations</span>
                      </Button>
                      <Button
                        variant="primary"
                        onClick={closeDemo}
                        data-testid="judge-demo-finish-btn"
                      >
                        <IconShieldCheck className="w-4 h-4" />
                        <span>Finish Walkthrough</span>
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING TOUR EXPLANATION PANEL (During Live Touring) */}
      {stage === 'touring' && (
        <aside
          aria-label="Judge Demonstration Walkthrough Panel"
          data-testid="judge-demo-panel"
          className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[430px] z-50 rounded-2xl bg-white border border-[#CBD5E1] shadow-2xl overflow-hidden"
        >
          <div className="bg-[#101B2D] text-white px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <IconPresentation className="w-4 h-4 text-[#F59E0B] shrink-0" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider truncate">
                {currentStep.sectionLabel}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="font-mono text-[11px] text-[#CBD5E1] tabular-nums">
                {stepIndex + 1} / {totalSteps}
              </span>
              <button
                type="button"
                onClick={closeDemo}
                aria-label="Close Walkthrough"
                className="p-1 rounded-md text-[#94A3B8] hover:text-white hover:bg-[#17243A] cursor-pointer"
              >
                <IconX className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1 bg-[#E2E8F0]">
            <div
              className="h-full bg-[#F59E0B] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="p-4 sm:p-5 space-y-3">
            <div>
              <h3 className="font-display text-lg font-bold text-[#101B2D]">
                {currentStep.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                {currentStep.summary}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-[#F5F7FA] border border-[#E2E8F0] text-xs text-[#101B2D] leading-relaxed">
              <span className="font-semibold text-[#101B2D]">Key Highlight: </span>
              {currentStep.engineeringHighlight}
            </div>

            {/* Interactive step dots */}
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E2E8F0]">
              <div className="flex items-center gap-1.5">
                {JUDGE_DEMO_STEPS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goToStep(idx)}
                    aria-label={`Jump to step ${idx + 1}: ${s.title}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === stepIndex
                        ? 'w-5 bg-[#101B2D]'
                        : idx < stepIndex
                        ? 'w-2 bg-[#16A34A]'
                        : 'w-2 bg-[#CBD5E1] hover:bg-[#94A3B8]'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <Button size="sm" variant="secondary" onClick={prevStep} data-testid="demo-prev-btn">
                  <IconArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </Button>
                <Button size="sm" variant="primary" onClick={nextStep} data-testid="demo-next-btn">
                  <span>{stepIndex === totalSteps - 1 ? 'Complete' : 'Next'}</span>
                  <IconArrowRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </aside>
      )}
    </>
  );
}
