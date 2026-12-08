export type SimulationPhase = 'intro' | 'opening_15s' | 'active' | 'report';

export type SimulationId =
  | 'building-fire'
  | 'urban-flood'
  | 'earthquake'
  | 'cyclone'
  | 'crowd-emergency';

export type BehaviouralTag =
  | 'initiative'
  | 'hesitation'
  | 'awareness'
  | 'misinformation_trust'
  | 'responsible_assistance'
  | 'unsafe_risk'
  | 'evacuation_judgement'
  | 'communication';

export interface OpeningBehaviorRecord {
  tookInitiative: boolean;
  actionLabel: string;
  recordText: string;
  elapsedSeconds: number;
}

export interface SimulationDialogue {
  speaker: string;
  role: string;
  line: string;
  isMisleadingAuthority?: boolean;
  evaluationNote: string;
}

export interface SimulationChoice {
  id: string;
  label: string;
  nextNodeId: string | null;
  delayAddedSeconds: number;
  dangerDelta: number;
  behaviouralTags: BehaviouralTag[];
  consequence: string;
  missedOpportunity: string | null;
  saferAlternative: string | null;
  isOptimal: boolean;
  outcomeImpact: 'positive' | 'mixed' | 'critical_delay';
}

export interface SimulationNode {
  id: string;
  stageLabel: string;
  sceneCue: string;
  narrative: string;
  dialogue?: SimulationDialogue;
  choices: SimulationChoice[];
}

export interface SimulationScenario {
  id: SimulationId;
  title: string;
  shortTitle: string;
  location: string;
  setting: string;
  summary: string;
  focusSkills: string[];
  durationSeconds: number;
  openingSeconds: number;
  openingHotspot: {
    id: string;
    label: string;
    detailNote: string;
  };
  firstNodeId: string;
  nodes: Record<string, SimulationNode>;
  verifiedLessons: string[];
  officialSource: string;
}

export interface InternalScenarioSnapshot {
  elapsedSeconds: number;
  cumulativeDelaySeconds: number;
  awarenessScore: number;
  riskExposure: number;
  misinfoAcceptedCount: number;
  safeAssistCount: number;
}

export interface DecisionRecord {
  nodeId: string;
  stageLabel: string;
  selectedOptionId: string;
  selectedOptionLabel: string;
  timestampSeconds: number;
  previousState: InternalScenarioSnapshot;
  delayAddedSeconds: number;
  consequence: string;
  missedOpportunity: string | null;
  saferAlternative: string | null;
  behaviouralTags: BehaviouralTag[];
  isOptimal: boolean;
  outcomeImpact: 'positive' | 'mixed' | 'critical_delay';
}

export interface DialogueEncounter {
  nodeId: string;
  speaker: string;
  role: string;
  line: string;
  isMisleadingAuthority: boolean;
  evaluationNote: string;
  userDecisionLabel: string;
  followedMisleadingInstruction: boolean;
}

export interface SimulationEngineState {
  scenarioId: SimulationId;
  phase: SimulationPhase;
  elapsedSeconds: number;
  remainingSeconds: number;
  openingRemainingSeconds: number;
  currentNodeId: string;
  openingBehavior: OpeningBehaviorRecord | null;
  decisions: DecisionRecord[];
  dialogueEncounters: DialogueEncounter[];
  internalState: InternalScenarioSnapshot;
  dangerLevel: number;
  timeExpired: boolean;
  completedNaturally: boolean;
}

export interface BehaviouralDimensionScore {
  dimension: string;
  rating: 'Strong' | 'Developing' | 'Needs Attention';
  observation: string;
}

export interface IncidentReport {
  scenarioId: SimulationId;
  scenarioTitle: string;
  location: string;
  overallOutcomeTitle: string;
  overallOutcomeSummary: string;
  totalDurationUsedSeconds: number;
  timeExpired: boolean;
  openingBehavior: OpeningBehaviorRecord;
  openingAnalysis: string;
  decisionTimeline: DecisionRecord[];
  importantConversations: DialogueEncounter[];
  delayCausingDecisions: DecisionRecord[];
  totalDelaySeconds: number;
  delayedConsequences: string[];
  missedOpportunities: string[];
  saferAlternatives: Array<{
    stageLabel: string;
    chosen: string;
    safer: string;
  }>;
  behaviouralAssessment: BehaviouralDimensionScore[];
  lessonsLearned: string[];
  officialSource: string;
}
