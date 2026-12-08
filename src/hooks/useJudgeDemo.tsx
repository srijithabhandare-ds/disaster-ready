import React, { createContext, useCallback, useContext, useState } from 'react';

export interface DemoWalkthroughStep {
  id: string;
  title: string;
  sectionLabel: string;
  route: string;
  targetTestId?: string;
  summary: string;
  engineeringHighlight: string;
}

export const JUDGE_DEMO_STEPS: DemoWalkthroughStep[] = [
  {
    id: 'home-overview',
    title: 'Split Architecture & Readiness Metrics',
    sectionLabel: '01 · Platform Overview',
    route: '/',
    targetTestId: 'hero-overview-section',
    summary:
      'DISASTER READY pairs an authoritative editorial briefing layout with an animated architectural readiness diagram showing flood elevation, fire stairwell egress, and seismic cross-bracing.',
    engineeringHighlight:
      'Verified coverage across 46 Indian emergency protocols, 5 real-time command simulations, and 36 States & Union Territories—working completely offline.',
  },
  {
    id: 'emergency-directory',
    title: 'Instant Indian Helpline & Protocol Search',
    sectionLabel: '02 · Emergency Help Directory',
    route: '/emergency-help',
    targetTestId: 'emergency-urgent-banner',
    summary:
      'Citizens can dial verified national helplines (112, 101, 108, 1078) directly from mobile or desktop and search across five structured emergency categories.',
    engineeringHighlight:
      'Every protocol strictly separates Before, During, What NOT to do, and After guidance aligned with NDMA, IMD, and MoHFW materials.',
  },
  {
    id: 'simulation-command',
    title: 'Interactive Command-Centre Disaster Simulator',
    sectionLabel: '03 · Live Simulation Workspace',
    route: '/simulations/urban-flood?autostart=1',
    targetTestId: 'simulation-environment',
    summary:
      'Five realistic Indian emergency environments combine GSAP motion, HTML5 Canvas weather particles, state-linked SVG architecture, and qualitative command telemetry.',
    engineeringHighlight:
      'Opens with 15 seconds of unprompted silent observation before active decision dilemmas test judgement without premature spoilers.',
  },
  {
    id: 'telemetry-decisions',
    title: 'State-Linked Telemetry & Neutral Decision Deck',
    sectionLabel: '04 · Live Monitoring & Decisions',
    route: '/simulations/urban-flood?autostart=1',
    targetTestId: 'simulation-telemetry-panel',
    summary:
      'Monitoring panels update strictly from deterministic simulation engine flags—reflecting water levels, MCB isolation, underpass risks, and evacuation routes.',
    engineeringHighlight:
      'Right/wrong answers remain hidden during play and are reconstructed transparently inside the Post-Incident Report.',
  },
  {
    id: 'safety-library',
    title: 'Preparedness Modules & Persistent Go-Bag',
    sectionLabel: '05 · Safety & Preparedness Library',
    route: '/safety-library',
    targetTestId: 'gobag-checklist-card',
    summary:
      'Ten structured Indian household readiness modules cover family rally plans, electrical safety, fire awareness, and 72-hour emergency kits.',
    engineeringHighlight:
      'Interactive Go-Bag checklist updates progress in real time and persists directly in local browser storage with zero cloud tracking.',
  },
  {
    id: 'regional-safety',
    title: '36 States & Union Territories Hazard Map',
    sectionLabel: '06 · Regional Safety Explorer',
    route: '/regional-safety?region=kerala',
    targetTestId: 'selected-region-profile',
    summary:
      'Explore interactive zone filtering across India to view state-specific hazard profiles, seismic context, linked emergency guides, and official SDMA portals.',
    engineeringHighlight:
      'Fully responsive across desktop (1440px), tablet (768px), and mobile (390px) viewports with Calm Mode reduced-motion support.',
  },
];

type DemoStage = 'idle' | 'intro' | 'touring' | 'completed';

interface JudgeDemoContextValue {
  stage: DemoStage;
  stepIndex: number;
  currentStep: DemoWalkthroughStep;
  totalSteps: number;
  isOpen: boolean;
  openDemoIntro: () => void;
  startWalkthrough: () => void;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (idx: number) => void;
  closeDemo: () => void;
}

const JudgeDemoContext = createContext<JudgeDemoContextValue | null>(null);

export function JudgeDemoProvider({ children }: { children: React.ReactNode }) {
  const [stage, setStage] = useState<DemoStage>('idle');
  const [stepIndex, setStepIndex] = useState(0);

  const openDemoIntro = useCallback(() => {
    setStepIndex(0);
    setStage('intro');
  }, []);

  const startWalkthrough = useCallback(() => {
    setStepIndex(0);
    setStage('touring');
  }, []);

  const nextStep = useCallback(() => {
    setStepIndex((prev) => {
      if (prev >= JUDGE_DEMO_STEPS.length - 1) {
        setStage('completed');
        return prev;
      }
      return prev + 1;
    });
  }, []);

  const prevStep = useCallback(() => {
    setStepIndex((prev) => {
      if (stage === 'completed') {
        setStage('touring');
        return JUDGE_DEMO_STEPS.length - 1;
      }
      if (prev <= 0) {
        setStage('intro');
        return 0;
      }
      return prev - 1;
    });
  }, [stage]);

  const goToStep = useCallback((idx: number) => {
    const bounded = Math.max(0, Math.min(JUDGE_DEMO_STEPS.length - 1, idx));
    setStepIndex(bounded);
    setStage('touring');
  }, []);

  const closeDemo = useCallback(() => {
    setStage('idle');
    setStepIndex(0);
  }, []);

  return (
    <JudgeDemoContext.Provider
      value={{
        stage,
        stepIndex,
        currentStep: JUDGE_DEMO_STEPS[stepIndex],
        totalSteps: JUDGE_DEMO_STEPS.length,
        isOpen: stage !== 'idle',
        openDemoIntro,
        startWalkthrough,
        nextStep,
        prevStep,
        goToStep,
        closeDemo,
      }}
    >
      {children}
    </JudgeDemoContext.Provider>
  );
}

export function useJudgeDemo(): JudgeDemoContextValue {
  const ctx = useContext(JudgeDemoContext);
  if (!ctx) {
    throw new Error('useJudgeDemo must be used within JudgeDemoProvider');
  }
  return ctx;
}
