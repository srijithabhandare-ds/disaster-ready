import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialSimulationState,
  generateIncidentReport,
  startSimulation,
  submitSimulationDecision,
  tickSimulationSecond,
  triggerOpeningInitiative,
} from './simulationEngine';
import { ALL_SIMULATIONS, buildingFireScenario } from '../scenarios';

test('all 5 simulation scenarios are valid and have 15-second openings', () => {
  assert.equal(ALL_SIMULATIONS.length, 5);
  for (const scenario of ALL_SIMULATIONS) {
    assert.equal(scenario.openingSeconds, 15);
    assert.ok(scenario.durationSeconds >= 120);
    assert.ok(scenario.nodes[scenario.firstNodeId], `Missing first node for ${scenario.id}`);
    const hasMisleadingDialogue = Object.values(scenario.nodes).some(
      (n) => Boolean(n.dialogue?.isMisleadingAuthority)
    );
    assert.equal(
      hasMisleadingDialogue,
      true,
      `Expected misleading authority dialogue in ${scenario.id}`
    );
  }
});

test('15-second inaction records "Waited for someone else to take the lead."', () => {
  let state = startSimulation(buildingFireScenario);
  assert.equal(state.phase, 'opening_15s');

  for (let i = 0; i < 15; i += 1) {
    state = tickSimulationSecond(buildingFireScenario, state);
  }

  assert.equal(state.phase, 'active');
  assert.equal(state.openingBehavior?.tookInitiative, false);
  assert.equal(
    state.openingBehavior?.recordText,
    'Waited for someone else to take the lead.'
  );
  assert.equal(state.internalState.cumulativeDelaySeconds, 15);
});

test('opening initiative is recorded but the full 15-second silent window remains intact', () => {
  let state = startSimulation(buildingFireScenario);
  for (let i = 0; i < 6; i += 1) {
    state = tickSimulationSecond(buildingFireScenario, state);
  }
  state = triggerOpeningInitiative(buildingFireScenario, state);

  assert.equal(state.phase, 'opening_15s');
  assert.equal(state.openingRemainingSeconds, 9);
  assert.equal(state.openingBehavior?.tookInitiative, true);
  assert.equal(state.openingBehavior?.elapsedSeconds, 6);
  assert.equal(state.internalState.cumulativeDelaySeconds, 0);

  for (let i = 0; i < 9; i += 1) {
    state = tickSimulationSecond(buildingFireScenario, state);
  }

  assert.equal(state.phase, 'active');
  assert.equal(state.elapsedSeconds, 15);
  assert.equal(state.openingBehavior?.tookInitiative, true);
  assert.equal(state.internalState.cumulativeDelaySeconds, 0);
});

test('opening inaction remains a failed run even when all later decisions are optimal', () => {
  let state = startSimulation(buildingFireScenario);
  for (let i = 0; i < 15; i += 1) {
    state = tickSimulationSecond(buildingFireScenario, state);
  }

  state = submitSimulationDecision(buildingFireScenario, state, 'bf-1-alarm-check');
  state = submitSimulationDecision(buildingFireScenario, state, 'bf-2-door-check');
  state = submitSimulationDecision(buildingFireScenario, state, 'bf-3-assist-stair');
  state = submitSimulationDecision(buildingFireScenario, state, 'bf-4-call-112');

  const report = generateIncidentReport(buildingFireScenario, state);
  assert.equal(report.openingBehavior.tookInitiative, false);
  assert.match(report.overallOutcomeTitle, /Simulation Failed/);
});

test('opening inaction remains the primary failure reason when the overall timer expires', () => {
  let state = startSimulation(buildingFireScenario);
  for (let i = 0; i < buildingFireScenario.durationSeconds; i += 1) {
    state = tickSimulationSecond(buildingFireScenario, state);
  }

  const report = generateIncidentReport(buildingFireScenario, state);
  assert.equal(report.timeExpired, true);
  assert.equal(report.openingBehavior.tookInitiative, false);
  assert.match(report.overallOutcomeTitle, /Simulation Failed/);
});

test('decisions drive delayed consequences into Incident Report and replay resets cleanly', () => {
  let state = startSimulation(buildingFireScenario);
  for (let i = 0; i < 15; i += 1) {
    state = tickSimulationSecond(buildingFireScenario, state);
  }

  // Choose suboptimal stay-put option at node 1
  state = submitSimulationDecision(buildingFireScenario, state, 'bf-1-stay');
  assert.equal(state.phase, 'active');
  assert.equal(state.decisions.length, 1);
  assert.equal(state.dialogueEncounters[0]?.followedMisleadingInstruction, true);

  // Finish remaining nodes with optimal choices
  state = submitSimulationDecision(buildingFireScenario, state, 'bf-2-door-check');
  state = submitSimulationDecision(buildingFireScenario, state, 'bf-3-assist-stair');
  state = submitSimulationDecision(buildingFireScenario, state, 'bf-4-call-112');

  assert.equal(state.phase, 'report');
  assert.equal(state.completedNaturally, true);

  const report = generateIncidentReport(buildingFireScenario, state);
  assert.equal(report.decisionTimeline.length, 4);
  assert.equal(report.delayCausingDecisions.length, 2); // bf-1-stay (30s) + bf-3-assist-stair (5s)
  assert.equal(report.totalDelaySeconds, 15 + 30 + 5);
  assert.equal(report.saferAlternatives.length, 1);
  assert.equal(
    report.openingBehavior.recordText,
    'Waited for someone else to take the lead.'
  );

  // Replay reset check
  const resetState = startSimulation(buildingFireScenario);
  assert.equal(resetState.phase, 'opening_15s');
  assert.equal(resetState.decisions.length, 0);
  assert.equal(resetState.elapsedSeconds, 0);
  assert.equal(resetState.remainingSeconds, buildingFireScenario.durationSeconds);

  const introReset = createInitialSimulationState(buildingFireScenario);
  assert.equal(introReset.phase, 'intro');
});

test('countdown expiration naturally concludes simulation in report phase', () => {
  let state = startSimulation(buildingFireScenario);
  for (let i = 0; i < buildingFireScenario.durationSeconds; i += 1) {
    state = tickSimulationSecond(buildingFireScenario, state);
  }

  assert.equal(state.phase, 'report');
  assert.equal(state.timeExpired, true);
  assert.equal(state.remainingSeconds, 0);
});
