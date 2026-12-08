import test from 'node:test';
import assert from 'node:assert/strict';
import { deriveQualitativeTelemetry } from './telemetryHelpers';
import {
  createInitialSimulationState,
  startSimulation,
  submitSimulationDecision,
  tickSimulationSecond,
  triggerOpeningInitiative,
} from './simulationEngine';
import {
  ALL_SIMULATIONS,
  urbanFloodScenario,
  buildingFireScenario,
} from '../scenarios';

function finishOpening(
  scenario: (typeof ALL_SIMULATIONS)[number],
  initialState: ReturnType<typeof startSimulation>
) {
  let state = initialState;
  for (let second = 0; second < scenario.openingSeconds; second += 1) {
    state = tickSimulationSecond(scenario, state);
  }
  return state;
}

test('deriveQualitativeTelemetry tracks urban flood progression and qualitative water stages', () => {
  const initial = createInitialSimulationState(urbanFloodScenario);
  const introTel = deriveQualitativeTelemetry(urbanFloodScenario, initial);
  assert.equal(introTel.primaryLevel, 'Low');
  assert.equal(introTel.safeZoneLabel, '2nd Floor Residence');

  let state = startSimulation(urbanFloodScenario);
  state = triggerOpeningInitiative(urbanFloodScenario, state);

  // Initiative is recorded, but the full silent 15-second window remains active.
  const openingTel = deriveQualitativeTelemetry(urbanFloodScenario, state);
  assert.equal(state.phase, 'opening_15s');
  assert.equal(openingTel.primaryLevel, 'Low');
  assert.equal(openingTel.worldFlags.floodPowerIsolated, false);

  state = finishOpening(urbanFloodScenario, state);
  const drainTel = deriveQualitativeTelemetry(urbanFloodScenario, state);
  assert.equal(state.phase, 'active');
  assert.equal(drainTel.primaryLevel, 'Rising');
  assert.equal(drainTel.worldFlags.floodPowerIsolated, false);

  state = submitSimulationDecision(urbanFloodScenario, state, 'uf-1-shutoff-mcb');
  const streetTel = deriveQualitativeTelemetry(urbanFloodScenario, state);
  assert.equal(streetTel.primaryLevel, 'High');
  assert.equal(streetTel.worldFlags.floodPowerIsolated, true);

  state = submitSimulationDecision(urbanFloodScenario, state, 'uf-2-stop-verify');
  const kneeTel = deriveQualitativeTelemetry(urbanFloodScenario, state);
  assert.equal(kneeTel.primaryLevel, 'Critical');
  assert.equal(kneeTel.worldFlags.floodUnderpassAvoided, true);

  state = submitSimulationDecision(urbanFloodScenario, state, 'uf-3-assist-upstairs');
  const upperTel = deriveQualitativeTelemetry(urbanFloodScenario, state);
  assert.equal(upperTel.worldFlags.floodNeighbourRelocated, true);
  assert.equal(upperTel.safeZoneActive, true);
});

test('deriveQualitativeTelemetry builds accurate ordered timeline for all 5 scenarios', () => {
  for (const scenario of ALL_SIMULATIONS) {
    const state = startSimulation(scenario);
    const tel = deriveQualitativeTelemetry(scenario, state);
    assert.equal(tel.timeline.length, 6, `Expected 6 timeline stages for ${scenario.id}`);
    assert.equal(tel.timeline[0].status, 'current');
    assert.ok(tel.zones.length >= 3);
    assert.ok(tel.hazardBoundaries.length >= 2);
  }

  let fireState = startSimulation(buildingFireScenario);
  fireState = triggerOpeningInitiative(buildingFireScenario, fireState);
  fireState = finishOpening(buildingFireScenario, fireState);
  fireState = submitSimulationDecision(buildingFireScenario, fireState, 'bf-1-alarm-check');

  const fireTel = deriveQualitativeTelemetry(buildingFireScenario, fireState);
  assert.equal(fireTel.worldFlags.fireAlarmTriggered, true);
  assert.equal(fireTel.timeline[0].status, 'completed');
  assert.equal(fireTel.timeline[1].status, 'completed');
  assert.equal(fireTel.timeline[2].status, 'current');
});
