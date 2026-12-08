import type {
  BehaviouralDimensionScore,
  DecisionRecord,
  DialogueEncounter,
  IncidentReport,
  SimulationEngineState,
  SimulationScenario,
} from './types';

export function createInitialSimulationState(
  scenario: SimulationScenario
): SimulationEngineState {
  return {
    scenarioId: scenario.id,
    phase: 'intro',
    elapsedSeconds: 0,
    remainingSeconds: scenario.durationSeconds,
    openingRemainingSeconds: scenario.openingSeconds,
    currentNodeId: scenario.firstNodeId,
    openingBehavior: null,
    decisions: [],
    dialogueEncounters: [],
    internalState: {
      elapsedSeconds: 0,
      cumulativeDelaySeconds: 0,
      awarenessScore: 0,
      riskExposure: 0,
      misinfoAcceptedCount: 0,
      safeAssistCount: 0,
    },
    dangerLevel: 8,
    timeExpired: false,
    completedNaturally: false,
  };
}

export function startSimulation(
  scenario: SimulationScenario
): SimulationEngineState {
  const initial = createInitialSimulationState(scenario);
  return {
    ...initial,
    phase: 'opening_15s',
  };
}

/**
 * Computes environmental danger along the scenario timeline.
 * Intentionally avoids sudden per-choice jumps so the UI never signals
 * whether the user's immediate decision was "right" or "wrong".
 */
export function computeAmbientDangerLevel(
  scenario: SimulationScenario,
  elapsedSeconds: number,
  riskExposure: number
): number {
  const timeRatio = Math.min(1, Math.max(0, elapsedSeconds / scenario.durationSeconds));
  const ambientCurve = 8 + Math.round(timeRatio * 68);
  const delayedDrift = Math.min(20, Math.round(riskExposure * 0.25 * timeRatio));
  return Math.min(98, Math.max(5, ambientCurve + delayedDrift));
}

export function getDangerTierLabel(dangerLevel: number): {
  label: string;
  tone: 'neutral' | 'elevated' | 'high' | 'severe';
} {
  if (dangerLevel < 25) return { label: 'Ambient', tone: 'neutral' };
  if (dangerLevel < 50) return { label: 'Developing', tone: 'elevated' };
  if (dangerLevel < 75) return { label: 'Elevated', tone: 'high' };
  return { label: 'Severe', tone: 'severe' };
}

export function triggerOpeningInitiative(
  scenario: SimulationScenario,
  state: SimulationEngineState
): SimulationEngineState {
  if (state.phase !== 'opening_15s' || state.openingBehavior) return state;

  return {
    ...state,
    // Record initiative, but keep the silent opening active until all 15 seconds elapse.
    phase: 'opening_15s',
    openingRemainingSeconds: state.openingRemainingSeconds,
    openingBehavior: {
      tookInitiative: true,
      actionLabel: scenario.openingHotspot.label,
      recordText: `Proactively inspected environmental cue (${scenario.openingHotspot.label}) at ${state.elapsedSeconds}s without waiting for external prompts.`,
      elapsedSeconds: state.elapsedSeconds,
    },
    internalState: {
      ...state.internalState,
      awarenessScore: state.internalState.awarenessScore + 2,
    },
  };
}

export function tickSimulationSecond(
  scenario: SimulationScenario,
  state: SimulationEngineState
): SimulationEngineState {
  if (state.phase !== 'opening_15s' && state.phase !== 'active') {
    return state;
  }

  const nextElapsed = state.elapsedSeconds + 1;
  const nextRemaining = Math.max(0, state.remainingSeconds - 1);
  const nextDanger = computeAmbientDangerLevel(
    scenario,
    nextElapsed,
    state.internalState.riskExposure
  );

  // Handle time expiration
  if (nextRemaining <= 0) {
    const finalizedOpening =
      state.openingBehavior ??
      (state.phase === 'opening_15s'
        ? {
            tookInitiative: false,
            actionLabel: 'No opening action',
            recordText: 'Waited for someone else to take the lead.',
            elapsedSeconds: scenario.openingSeconds,
          }
        : null);

    return {
      ...state,
      phase: 'report',
      elapsedSeconds: nextElapsed,
      remainingSeconds: 0,
      openingRemainingSeconds: 0,
      openingBehavior: finalizedOpening,
      dangerLevel: nextDanger,
      timeExpired: true,
      completedNaturally: false,
      internalState: {
        ...state.internalState,
        elapsedSeconds: nextElapsed,
      },
    };
  }

  // Handle opening 15-second silent phase countdown
  if (state.phase === 'opening_15s') {
    const nextOpeningRemaining = Math.max(0, state.openingRemainingSeconds - 1);
    if (nextOpeningRemaining === 0) {
      const openingBehavior = state.openingBehavior ?? {
        tookInitiative: false,
        actionLabel: 'No opening action',
        recordText: 'Waited for someone else to take the lead.',
        elapsedSeconds: scenario.openingSeconds,
      };
      const openingDelay = openingBehavior.tookInitiative ? 0 : scenario.openingSeconds;

      return {
        ...state,
        phase: 'active',
        elapsedSeconds: nextElapsed,
        remainingSeconds: nextRemaining,
        openingRemainingSeconds: 0,
        dangerLevel: nextDanger,
        openingBehavior,
        internalState: {
          ...state.internalState,
          elapsedSeconds: nextElapsed,
          cumulativeDelaySeconds:
            state.internalState.cumulativeDelaySeconds + openingDelay,
        },
      };
    }

    return {
      ...state,
      elapsedSeconds: nextElapsed,
      remainingSeconds: nextRemaining,
      openingRemainingSeconds: nextOpeningRemaining,
      dangerLevel: nextDanger,
      internalState: {
        ...state.internalState,
        elapsedSeconds: nextElapsed,
      },
    };
  }

  // Active phase tick
  return {
    ...state,
    elapsedSeconds: nextElapsed,
    remainingSeconds: nextRemaining,
    dangerLevel: nextDanger,
    internalState: {
      ...state.internalState,
      elapsedSeconds: nextElapsed,
    },
  };
}

export function submitSimulationDecision(
  scenario: SimulationScenario,
  state: SimulationEngineState,
  choiceId: string
): SimulationEngineState {
  if (state.phase !== 'active') return state;

  const currentNode = scenario.nodes[state.currentNodeId];
  if (!currentNode) return state;

  const choice = currentNode.choices.find((c) => c.id === choiceId);
  if (!choice) return state;

  const previousState = { ...state.internalState };

  const decisionRecord: DecisionRecord = {
    nodeId: currentNode.id,
    stageLabel: currentNode.stageLabel,
    selectedOptionId: choice.id,
    selectedOptionLabel: choice.label,
    timestampSeconds: state.elapsedSeconds,
    previousState,
    delayAddedSeconds: choice.delayAddedSeconds,
    consequence: choice.consequence,
    missedOpportunity: choice.missedOpportunity,
    saferAlternative: choice.saferAlternative,
    behaviouralTags: choice.behaviouralTags,
    isOptimal: choice.isOptimal,
    outcomeImpact: choice.outcomeImpact,
  };

  const nextDialogueEncounters: DialogueEncounter[] = [...state.dialogueEncounters];
  if (currentNode.dialogue) {
    const followedMisleading =
      Boolean(currentNode.dialogue.isMisleadingAuthority) &&
      choice.behaviouralTags.includes('misinformation_trust');

    nextDialogueEncounters.push({
      nodeId: currentNode.id,
      speaker: currentNode.dialogue.speaker,
      role: currentNode.dialogue.role,
      line: currentNode.dialogue.line,
      isMisleadingAuthority: Boolean(currentNode.dialogue.isMisleadingAuthority),
      evaluationNote: currentNode.dialogue.evaluationNote,
      userDecisionLabel: choice.label,
      followedMisleadingInstruction: followedMisleading,
    });
  }

  const nextInternalState = {
    elapsedSeconds: state.elapsedSeconds,
    cumulativeDelaySeconds:
      previousState.cumulativeDelaySeconds + choice.delayAddedSeconds,
    awarenessScore:
      previousState.awarenessScore +
      (choice.behaviouralTags.includes('awareness') ||
      choice.behaviouralTags.includes('initiative')
        ? 1
        : 0),
    riskExposure: Math.max(0, previousState.riskExposure + choice.dangerDelta),
    misinfoAcceptedCount:
      previousState.misinfoAcceptedCount +
      (choice.behaviouralTags.includes('misinformation_trust') ? 1 : 0),
    safeAssistCount:
      previousState.safeAssistCount +
      (choice.behaviouralTags.includes('responsible_assistance') ? 1 : 0),
  };

  const finishesScenario =
    choice.nextNodeId === null || !scenario.nodes[choice.nextNodeId];

  return {
    ...state,
    phase: finishesScenario ? 'report' : 'active',
    currentNodeId: choice.nextNodeId ?? state.currentNodeId,
    decisions: [...state.decisions, decisionRecord],
    dialogueEncounters: nextDialogueEncounters,
    internalState: nextInternalState,
    completedNaturally: finishesScenario,
  };
}

export function generateIncidentReport(
  scenario: SimulationScenario,
  state: SimulationEngineState
): IncidentReport {
  const openingBehavior = state.openingBehavior ?? {
    tookInitiative: false,
    actionLabel: 'No opening action',
    recordText: 'Waited for someone else to take the lead.',
    elapsedSeconds: scenario.openingSeconds,
  };

  const openingAnalysis = openingBehavior.tookInitiative
    ? `During the opening ${scenario.openingSeconds} seconds, you noticed and checked "${openingBehavior.actionLabel}" at ${openingBehavior.elapsedSeconds}s without waiting for an announcement. Early situational awareness reduces reaction lag before hazards escalate.`
    : `You waited for further instructions while the situation was developing. This delayed your opportunity to assess the emergency and alert responsible personnel.`;

  const delayCausingDecisions = state.decisions.filter(
    (d) => d.delayAddedSeconds > 0
  );

  const totalDelaySeconds =
    (openingBehavior.tookInitiative ? 0 : scenario.openingSeconds) +
    delayCausingDecisions.reduce((sum, d) => sum + d.delayAddedSeconds, 0);

  const delayedConsequences = state.decisions.map((d) => d.consequence);

  const missedOpportunities = state.decisions
    .map((d) => d.missedOpportunity)
    .filter((item): item is string => Boolean(item));

  const saferAlternatives = state.decisions
    .filter((d) => !d.isOptimal && Boolean(d.saferAlternative))
    .map((d) => ({
      stageLabel: d.stageLabel,
      chosen: d.selectedOptionLabel,
      safer: d.saferAlternative as string,
    }));

  // Compute deterministic behavioural assessment
  const allTags = state.decisions.flatMap((d) => d.behaviouralTags);
  const optimalCount = state.decisions.filter((d) => d.isOptimal).length;
  const totalDecisions = state.decisions.length;

  const initiativeRating: BehaviouralDimensionScore = openingBehavior.tookInitiative
    ? {
        dimension: 'Early Initiative',
        rating: 'Strong',
        observation:
          'Acted on subtle environmental cues during the unprompted opening phase.',
      }
    : {
        dimension: 'Early Initiative',
        rating: 'Needs Attention',
        observation:
          'Relied on external confirmation during the first 15 seconds while conditions shifted.',
      };

  const misinfoCount = allTags.filter((t) => t === 'misinformation_trust').length;
  const verificationRating: BehaviouralDimensionScore =
    misinfoCount === 0
      ? {
          dimension: 'Instruction Verification',
          rating: 'Strong',
          observation:
            'Evaluated calm-sounding instructions against physical evidence and verified safety procedures.',
        }
      : {
          dimension: 'Instruction Verification',
          rating: 'Needs Attention',
          observation:
            'Accepted reassuring or unverified instructions despite developing physical warning signs.',
        };

  const unsafeCount = allTags.filter((t) => t === 'unsafe_risk').length;
  const riskRating: BehaviouralDimensionScore =
    unsafeCount === 0
      ? {
          dimension: 'Hazard Avoidance',
          rating: 'Strong',
          observation:
            'Avoided high-risk shortcuts and secondary hazards throughout the scenario.',
        }
      : unsafeCount === 1
      ? {
          dimension: 'Hazard Avoidance',
          rating: 'Developing',
          observation:
            'Made one decision that increased physical exposure; reviewing safer alternatives is recommended.',
        }
      : {
          dimension: 'Hazard Avoidance',
          rating: 'Needs Attention',
          observation:
            'Multiple choices increased exposure to structural, electrical, or environmental hazards.',
        };

  const assistCount = allTags.filter((t) => t === 'responsible_assistance').length;
  const commCount = allTags.filter((t) => t === 'communication').length;
  const assistanceRating: BehaviouralDimensionScore =
    assistCount > 0 || commCount > 0
      ? {
          dimension: 'Responsible Assistance & Communication',
          rating: 'Strong',
          observation:
            'Balanced helping vulnerable individuals or alerting responders without creating secondary risk.',
        }
      : {
          dimension: 'Responsible Assistance & Communication',
          rating: 'Developing',
          observation:
            'Limited proactive communication or structured assistance recorded during the sequence.',
        };

  let overallOutcomeTitle = 'Completed Scenario with Preventable Delays';
  let overallOutcomeSummary =
    'You navigated the scenario to its conclusion, though earlier verification and faster protective decisions would have reduced exposure.';

  if (!openingBehavior.tookInitiative) {
    overallOutcomeTitle = 'Simulation Failed — No Opening Initiative';
    overallOutcomeSummary = state.timeExpired
      ? 'The opening 15 seconds passed without you taking initiative, and the simulation time limit was also reached before completion. Later decisions cannot erase the initial failure to respond when the situation first needed attention.'
      : 'The opening 15 seconds passed without you taking initiative. Later decisions cannot erase the initial failure to respond when the situation first needed attention. Review the timeline to understand what changed and how to act earlier next time.';
  } else if (state.timeExpired) {
    overallOutcomeTitle = 'Simulation Time Limit Reached Before Completion';
    overallOutcomeSummary =
      'Time expired before all protective actions were completed. Cumulative hesitation and delayed decisions narrowed the available response window.';
  } else if (
    totalDecisions > 0 &&
    optimalCount === totalDecisions &&
    openingBehavior.tookInitiative
  ) {
    overallOutcomeTitle = 'Verified Protective Response Achieved';
    overallOutcomeSummary =
      'You recognised early signs, questioned unverified instructions, prioritised safe evacuation or shelter protocols, and communicated responsibly.';
  } else if (
    totalDecisions > 0 &&
    optimalCount >= Math.ceil(totalDecisions * 0.7) &&
    unsafeCount === 0
  ) {
    overallOutcomeTitle = 'Sound Protective Judgement with Minor Delays';
    overallOutcomeSummary =
      'Most of your decisions aligned with established emergency protocols, keeping secondary risks low even under social pressure.';
  } else if (unsafeCount > 0 || misinfoCount > 0) {
    overallOutcomeTitle = 'High-Risk Exposure Driven by Delayed Verification';
    overallOutcomeSummary =
      'Unverified assurances or risky shortcuts compounded delays during a developing emergency. Reviewing the timeline below shows where safer alternatives existed.';
  }

  return {
    scenarioId: scenario.id,
    scenarioTitle: scenario.title,
    location: scenario.location,
    overallOutcomeTitle,
    overallOutcomeSummary,
    totalDurationUsedSeconds: state.elapsedSeconds,
    timeExpired: state.timeExpired,
    openingBehavior,
    openingAnalysis,
    decisionTimeline: state.decisions,
    importantConversations: state.dialogueEncounters,
    delayCausingDecisions,
    totalDelaySeconds,
    delayedConsequences,
    missedOpportunities,
    saferAlternatives,
    behaviouralAssessment: [
      initiativeRating,
      verificationRating,
      riskRating,
      assistanceRating,
    ],
    lessonsLearned: scenario.verifiedLessons,
    officialSource: scenario.officialSource,
  };
}
