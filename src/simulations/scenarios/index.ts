import { buildingFireScenario } from './buildingFire';
import { crowdEmergencyScenario } from './crowdEmergency';
import { cycloneScenario } from './cyclone';
import { earthquakeScenario } from './earthquake';
import { urbanFloodScenario } from './urbanFlood';
import type { SimulationId, SimulationScenario } from '../engine/types';

export {
  buildingFireScenario,
  urbanFloodScenario,
  earthquakeScenario,
  cycloneScenario,
  crowdEmergencyScenario,
};

export const ALL_SIMULATIONS: SimulationScenario[] = [
  buildingFireScenario,
  urbanFloodScenario,
  earthquakeScenario,
  cycloneScenario,
  crowdEmergencyScenario,
];

export const SIMULATION_MAP: Record<SimulationId, SimulationScenario> = {
  'building-fire': buildingFireScenario,
  'urban-flood': urbanFloodScenario,
  earthquake: earthquakeScenario,
  cyclone: cycloneScenario,
  'crowd-emergency': crowdEmergencyScenario,
};

export function getSimulationById(id: string | undefined): SimulationScenario | undefined {
  if (!id) return undefined;
  return SIMULATION_MAP[id as SimulationId];
}
