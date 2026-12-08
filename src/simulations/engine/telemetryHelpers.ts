import type {
  SimulationEngineState,
  SimulationId,
  SimulationNode,
  SimulationScenario,
} from './types';

export type QualitativeLevel = 'Low' | 'Rising' | 'High' | 'Critical';

export interface ZoneTelemetryItem {
  zone: string;
  status: string;
  tone: 'safe' | 'caution' | 'hazard' | 'neutral';
}

export interface TimelineStepItem {
  id: string;
  label: string;
  status: 'completed' | 'current' | 'upcoming';
}

export interface QualitativeEnvironmentTelemetry {
  scenarioId: SimulationId;
  stageCode: string;
  disasterStatus: string;
  primaryMetricName: string;
  primaryLevel: QualitativeLevel;
  primaryFillPct: number;
  trendLabel: string;
  safeZoneLabel: string;
  safeZoneActive: boolean;
  evacuationRouteLabel: string;
  evacuationRouteActive: boolean;
  environmentCondition: string;
  hazardBoundaries: string[];
  zones: ZoneTelemetryItem[];
  timeline: TimelineStepItem[];
  /** Scenario-specific factual world flags derived ONLY from chosen decisions (no right/wrong judgement revealed) */
  worldFlags: {
    floodPowerIsolated: boolean;
    floodUnderpassAvoided: boolean;
    floodNeighbourRelocated: boolean;
    fireAlarmTriggered: boolean;
    fireUsedStairs: boolean;
    fireMovedToAssembly: boolean;
    eqTookCover: boolean;
    eqInOpenField: boolean;
    cyPreparedKit: boolean;
    cyInsideShelter: boolean;
    crowdUsedDiagonalEdge: boolean;
    crowdReachedConcourse: boolean;
  };
}

function getSelectedIds(state: SimulationEngineState): Set<string> {
  return new Set(state.decisions.map((d) => d.selectedOptionId));
}

function getOrderedScenarioNodes(scenario: SimulationScenario) {
  const ordered: Array<{ id: string; stageLabel: string }> = [];
  const visited = new Set<string>();
  let currentId: string | null = scenario.firstNodeId;

  while (currentId && !visited.has(currentId)) {
    visited.add(currentId);
    const node: SimulationNode | undefined = scenario.nodes[currentId];
    if (!node) break;
    ordered.push({ id: node.id, stageLabel: node.stageLabel });
    currentId = node.choices[0]?.nextNodeId ?? null;
  }

  return ordered;
}

export function deriveQualitativeTelemetry(
  scenario: SimulationScenario,
  state: SimulationEngineState
): QualitativeEnvironmentTelemetry {
  const selected = getSelectedIds(state);
  const currentNode = scenario.nodes[state.currentNodeId];
  const sceneCue =
    state.phase === 'opening_15s'
      ? 'opening'
      : state.phase === 'intro'
      ? 'intro'
      : currentNode?.sceneCue ?? 'opening';

  const worldFlags = {
    floodPowerIsolated: selected.has('uf-1-shutoff-mcb'),
    floodUnderpassAvoided: selected.has('uf-2-stop-verify'),
    floodNeighbourRelocated: selected.has('uf-3-assist-upstairs'),
    fireAlarmTriggered: selected.has('bf-1-alarm-check'),
    fireUsedStairs: selected.has('bf-2-door-check') || selected.has('bf-2-yank-open'),
    fireMovedToAssembly: selected.has('bf-4-call-112'),
    eqTookCover: selected.has('eq-1-drop-cover'),
    eqInOpenField: selected.has('eq-3-open-ground'),
    cyPreparedKit: selected.has('cy-1-prep-evacuate') || selected.has('cy-2-shutoff-utilities'),
    cyInsideShelter: sceneCue === 'eye-calm' || selected.has('cy-1-prep-evacuate'),
    crowdUsedDiagonalEdge:
      selected.has('ce-1-hold-side-verify') || selected.has('ce-2-boxer-diagonal'),
    crowdReachedConcourse: sceneCue === 'open-concourse' || selected.has('ce-4-follow-rpf'),
  };

  // Build ordered timeline strictly from scenario structure
  const orderedNodes = getOrderedScenarioNodes(scenario);
  const currentNodeIndex = orderedNodes.findIndex((n) => n.id === state.currentNodeId);

  const timeline: TimelineStepItem[] = [
    {
      id: 'opening',
      label: 'Initial Observation (15s)',
      status:
        state.phase === 'intro'
          ? 'upcoming'
          : state.phase === 'opening_15s'
          ? 'current'
          : 'completed',
    },
    ...orderedNodes.map((n, idx) => {
      let status: TimelineStepItem['status'] = 'upcoming';
      if (state.phase === 'report') {
        status = idx < state.decisions.length ? 'completed' : 'upcoming';
      } else if (state.phase === 'active') {
        if (idx < currentNodeIndex) status = 'completed';
        else if (idx === currentNodeIndex) status = 'current';
      }
      return {
        id: n.id,
        label: n.stageLabel,
        status,
      };
    }),
    {
      id: 'report',
      label: 'Incident Debrief',
      status: state.phase === 'report' ? 'current' : 'upcoming',
    },
  ];

  // Scenario-specific qualitative environmental mapping
  switch (scenario.id) {
    case 'urban-flood': {
      const levelByCue: Record<string, { level: QualitativeLevel; pct: number; trend: string; cond: string; status: string }> = {
        intro: {
          level: 'Low',
          pct: 16,
          trend: 'Steady Rainfall',
          cond: 'Heavy Monsoon Downpour',
          status: 'Pre-Simulation Standby',
        },
        opening: {
          level: 'Low',
          pct: 22,
          trend: 'Drain Grate Bubbling',
          cond: 'Heavy Rain · Courtyard Pooling',
          status: 'Unprompted Observation',
        },
        'drain-rising': {
          level: 'Rising',
          pct: 42,
          trend: 'Backing Up Across Threshold',
          cond: 'Threshold Seepage · Wet Porch',
          status: 'Active Flood Progression',
        },
        'street-waterlogged': {
          level: 'High',
          pct: 66,
          trend: 'Submerging Street & Underpass',
          cond: 'Wheel-Depth Street Runoff',
          status: 'Escalating Urban Surge',
        },
        'ground-knee-water': {
          level: 'Critical',
          pct: 82,
          trend: 'Mid-Calf Courtyard Flow',
          cond: 'Ground-Level Inundation',
          status: 'Vertical Relocation Stage',
        },
        'upper-shelter': {
          level: 'Critical',
          pct: 92,
          trend: 'Peak Street Depth · Utilities Out',
          cond: 'Elevated Water · Leaning Pole',
          status: 'Upper-Level Refuge Active',
        },
      };

      const cfg = levelByCue[sceneCue] ?? levelByCue.opening;
      const underpassRisk =
        sceneCue === 'street-waterlogged' ||
        sceneCue === 'ground-knee-water' ||
        sceneCue === 'upper-shelter';

      return {
        scenarioId: scenario.id,
        stageCode:
          state.phase === 'opening_15s' || state.phase === 'intro'
            ? 'Initial Environmental Observation'
            : currentNode?.stageLabel ?? 'Initial Monsoon Observation',
        disasterStatus: cfg.status,
        primaryMetricName: 'Floodwater Stage',
        primaryLevel: cfg.level,
        primaryFillPct: cfg.pct,
        trendLabel: cfg.trend,
        safeZoneLabel: '2nd Floor Residence',
        safeZoneActive: sceneCue === 'ground-knee-water' || sceneCue === 'upper-shelter',
        evacuationRouteLabel: 'Internal Staircase -> 2nd Floor Safe Zone',
        evacuationRouteActive: state.phase === 'active',
        environmentCondition: cfg.cond,
        hazardBoundaries: [
          'Courtyard Storm Drain Backflow',
          'Ground-Floor Electrical Outlets',
          ...(underpassRisk ? ['Submerged Underpass Approach'] : []),
          ...(sceneCue === 'upper-shelter' ? ['Leaning Streetlight Conductor'] : []),
        ],
        zones: [
          {
            zone: 'Ground Floor & MCB',
            status: worldFlags.floodPowerIsolated
              ? 'MCB Switched Off'
              : sceneCue === 'opening'
              ? 'Dry · Porch Flickering'
              : 'Seepage / Power Active',
            tone: worldFlags.floodPowerIsolated ? 'safe' : sceneCue === 'opening' ? 'caution' : 'hazard',
          },
          {
            zone: 'Drain & Street Underpass',
            status: underpassRisk
              ? worldFlags.floodUnderpassAvoided
                ? 'Submerged · Travel Halted'
                : 'Deep Runoff Hazard'
              : 'Drain Backing Up',
            tone: underpassRisk ? 'hazard' : 'caution',
          },
          {
            zone: 'Elderly Resident (Mrs. Rao)',
            status: worldFlags.floodNeighbourRelocated ? 'Moved to 2nd Floor' : 'Ground Floor Flat',
            tone: worldFlags.floodNeighbourRelocated ? 'safe' : 'caution',
          },
          {
            zone: '2nd Floor Safe Zone',
            status: 'Dry · Elevated Access',
            tone: 'safe',
          },
        ],
        timeline,
        worldFlags,
      };
    }

    case 'building-fire': {
      const cfgMap: Record<string, { level: QualitativeLevel; pct: number; trend: string; cond: string; status: string }> = {
        intro: {
          level: 'Low',
          pct: 14,
          trend: 'Normal HVAC Airflow',
          cond: '4th Floor Indoor Office',
          status: 'Pre-Simulation Standby',
        },
        opening: {
          level: 'Low',
          pct: 20,
          trend: 'Faint Vent Haze',
          cond: 'Warm Air at AC Return Grille',
          status: 'Unprompted Observation',
        },
        'haze-duct': {
          level: 'Rising',
          pct: 42,
          trend: 'Pantry Odour Spreading',
          cond: 'Ceiling Plenum Haze',
          status: 'Early Ignition Stage',
        },
        'corridor-smoke': {
          level: 'High',
          pct: 68,
          trend: 'Thickening Upper Smoke',
          cond: 'Lobby Smoke Layering',
          status: 'Egress Route Selection',
        },
        'stairwell-landing': {
          level: 'Critical',
          pct: 84,
          trend: '3rd Floor Door Seepage',
          cond: 'Low-Visibility Landing',
          status: 'Assisted Stairwell Descent',
        },
        'assembly-exterior': {
          level: 'High',
          pct: 58,
          trend: 'Exterior Courtyard Clear',
          cond: 'Smoke Venting Upper Facade',
          status: 'Exterior Assembly Stage',
        },
      };
      const cfg = cfgMap[sceneCue] ?? cfgMap.opening;

      return {
        scenarioId: scenario.id,
        stageCode:
          state.phase === 'opening_15s' || state.phase === 'intro'
            ? 'Initial Corridor Observation'
            : currentNode?.stageLabel ?? 'Initial Corridor Observation',
        disasterStatus: cfg.status,
        primaryMetricName: 'Smoke & Visibility Load',
        primaryLevel: cfg.level,
        primaryFillPct: cfg.pct,
        trendLabel: cfg.trend,
        safeZoneLabel:
          sceneCue === 'assembly-exterior' ? 'Open Courtyard Assembly' : 'Protected Fire Stairwell',
        safeZoneActive: state.phase === 'active',
        evacuationRouteLabel: 'Protected Fire Stairwell -> Open Assembly Zone',
        evacuationRouteActive: state.phase === 'active',
        environmentCondition: cfg.cond,
        hazardBoundaries: [
          'Passenger Lift Shafts (Do Not Use)',
          ...(sceneCue === 'assembly-exterior'
            ? ['Glass Facade & Fire Tender Lane']
            : ['Server Pantry AC Duct Origin']),
        ],
        zones: [
          {
            zone: '4F Corridor & Call Point',
            status: worldFlags.fireAlarmTriggered ? 'Manual Alarm Activated' : 'Haze Spreading',
            tone: worldFlags.fireAlarmTriggered ? 'safe' : 'hazard',
          },
          {
            zone: 'Passenger Lifts',
            status: 'Power-Cut / Shaft Smoke Risk',
            tone: 'hazard',
          },
          {
            zone: 'Fire-Rated Stairwell',
            status: worldFlags.fireUsedStairs ? 'Door Checked · Active Egress' : 'Closed Exit Access',
            tone: 'safe',
          },
          {
            zone: 'Exterior Assembly Point',
            status: worldFlags.fireMovedToAssembly ? 'Responders Alerted' : 'Clear of Glass Facade',
            tone: 'safe',
          },
        ],
        timeline,
        worldFlags,
      };
    }

    case 'earthquake': {
      const cfgMap: Record<string, { level: QualitativeLevel; pct: number; trend: string; cond: string; status: string }> = {
        intro: {
          level: 'Low',
          pct: 12,
          trend: 'Quiescent Structure',
          cond: '3rd Floor Lecture Hall',
          status: 'Pre-Simulation Standby',
        },
        opening: {
          level: 'Low',
          pct: 24,
          trend: 'Subtle P-Wave Sway',
          cond: 'Projector & Bottle Ripples',
          status: 'Unprompted Observation',
        },
        'tremor-onset': {
          level: 'Critical',
          pct: 88,
          trend: 'Strong Lateral Shaking',
          cond: 'Peak Horizontal S-Wave',
          status: 'Active Seismic Shaking',
        },
        'shaking-stopped': {
          level: 'High',
          pct: 64,
          trend: 'Column Crack · Aftershocks',
          cond: 'Dust Suspended · Settling',
          status: 'Post-Shaking Egress',
        },
        'courtyard-assembly': {
          level: 'High',
          pct: 56,
          trend: 'Parapet & Cable Hazard',
          cond: 'Exterior Walkway Risk',
          status: 'Courtyard Relocation',
        },
        'open-field': {
          level: 'Rising',
          pct: 42,
          trend: 'Network Congested · Aftershocks',
          cond: 'Open Sports Ground Clear',
          status: 'Open Ground Safety',
        },
      };
      const cfg = cfgMap[sceneCue] ?? cfgMap.opening;

      return {
        scenarioId: scenario.id,
        stageCode:
          state.phase === 'opening_15s' || state.phase === 'intro'
            ? 'Initial Classroom Observation'
            : currentNode?.stageLabel ?? 'Initial Classroom Observation',
        disasterStatus: cfg.status,
        primaryMetricName: 'Seismic & Structural Risk',
        primaryLevel: cfg.level,
        primaryFillPct: cfg.pct,
        trendLabel: cfg.trend,
        safeZoneLabel:
          sceneCue === 'tremor-onset' ? 'Under Sturdy Desk' : 'Open Campus Sports Field',
        safeZoneActive: state.phase === 'active',
        evacuationRouteLabel:
          sceneCue === 'tremor-onset'
            ? 'Drop, Cover & Hold Until Shaking Stops'
            : 'Clear Stairs -> Open Sports Field',
        evacuationRouteActive: state.phase === 'active',
        environmentCondition: cfg.cond,
        hazardBoundaries:
          sceneCue === 'tremor-onset' || sceneCue === 'opening'
            ? ['Glass Window Wall', 'Tall Steel Almirah', 'Unprotected Stairwells Mid-Tremor']
            : ['Cracked Corridor Column', 'Exterior Masonry Parapet', 'Damaged Transformer'],
        zones: [
          {
            zone: 'Lecture Hall Desks',
            status: worldFlags.eqTookCover ? 'Drop-Cover-Hold Executed' : 'Sturdy Cover Available',
            tone: 'safe',
          },
          {
            zone: 'Glass & Tall Almirah',
            status: 'Falling / Shatter Zone',
            tone: 'hazard',
          },
          {
            zone: 'Stairwell & Lifts',
            status:
              sceneCue === 'tremor-onset'
                ? 'Avoid Running During Tremor'
                : 'Stairs Open · Lifts Locked',
            tone: sceneCue === 'tremor-onset' ? 'hazard' : 'caution',
          },
          {
            zone: 'Open Sports Field',
            status: worldFlags.eqInOpenField ? 'Group Positioned Safely' : 'Clear Open Assembly',
            tone: 'safe',
          },
        ],
        timeline,
        worldFlags,
      };
    }

    case 'cyclone': {
      const cfgMap: Record<string, { level: QualitativeLevel; pct: number; trend: string; cond: string; status: string }> = {
        intro: {
          level: 'Low',
          pct: 18,
          trend: 'Falling Barometer',
          cond: 'Coastal Gusty Afternoon',
          status: 'Pre-Simulation Standby',
        },
        opening: {
          level: 'Low',
          pct: 28,
          trend: 'Rapid Pressure Drop',
          cond: 'IMD Bulletin on Radio',
          status: 'Unprompted Observation',
        },
        'pre-landfall-wind': {
          level: 'Rising',
          pct: 50,
          trend: 'Pre-Squall Gales Strengthening',
          cond: 'Daylight Evacuation Window',
          status: 'Pre-Landfall Advisory',
        },
        'squall-clouds': {
          level: 'Critical',
          pct: 84,
          trend: 'Surge & Flying Sheet Gusts',
          cond: 'Coastal Road Flooding',
          status: 'Severe Squall Approach',
        },
        'eye-calm': {
          level: 'Critical',
          pct: 78,
          trend: 'Deceptive Eye · Reverse Eyewall Next',
          cond: 'Temporary Sudden Calm',
          status: 'Cyclone Eye Discipline',
        },
        'post-storm': {
          level: 'High',
          pct: 60,
          trend: 'Downed Wires & Runoff Pools',
          cond: 'Post-Clearance Hazards',
          status: 'Return Hazard Inspection',
        },
      };
      const cfg = cfgMap[sceneCue] ?? cfgMap.opening;

      return {
        scenarioId: scenario.id,
        stageCode:
          state.phase === 'opening_15s' || state.phase === 'intro'
            ? 'Initial Coastal Observation'
            : currentNode?.stageLabel ?? 'Initial Weather Observation',
        disasterStatus: cfg.status,
        primaryMetricName: 'Cyclone Gale & Surge Risk',
        primaryLevel: cfg.level,
        primaryFillPct: cfg.pct,
        trendLabel: cfg.trend,
        safeZoneLabel: 'Concrete Cyclone Shelter (900m Inland)',
        safeZoneActive: state.phase === 'active',
        evacuationRouteLabel: 'Inland Municipal Route -> Multi-Purpose Cyclone Shelter',
        evacuationRouteActive: state.phase === 'active',
        environmentCondition: cfg.cond,
        hazardBoundaries: [
          'Coastal Beach Surge Road',
          'Loose Tin Sheets & Tile Roofs',
          ...(sceneCue === 'post-storm' ? ['Snapped Overhead Conductors'] : []),
        ],
        zones: [
          {
            zone: 'Home Power & LPG',
            status: worldFlags.cyPreparedKit ? 'Kit Packed · Isolated' : 'Check Switches & Gas',
            tone: worldFlags.cyPreparedKit ? 'safe' : 'caution',
          },
          {
            zone: 'Coastal Beach Road',
            status: 'Storm Surge Washover Risk',
            tone: 'hazard',
          },
          {
            zone: 'Inland Shelter Route',
            status: 'Elevated Municipal Corridor',
            tone: 'safe',
          },
          {
            zone: 'Multi-Purpose Shelter',
            status:
              sceneCue === 'eye-calm'
                ? 'Hold Inside · Reverse Winds Due'
                : 'Reinforced Concrete Cover',
            tone: 'safe',
          },
        ],
        timeline,
        worldFlags,
      };
    }

    case 'crowd-emergency': {
      const cfgMap: Record<string, { level: QualitativeLevel; pct: number; trend: string; cond: string; status: string }> = {
        intro: {
          level: 'Low',
          pct: 20,
          trend: 'Steady Peak Footfall',
          cond: 'Platform 1-4 Overbridge',
          status: 'Pre-Simulation Standby',
        },
        opening: {
          level: 'Rising',
          pct: 36,
          trend: 'Stair Head Slowing',
          cond: 'Shoulder-to-Shoulder Build',
          status: 'Unprompted Observation',
        },
        'fob-compression': {
          level: 'High',
          pct: 72,
          trend: 'Rumour Counter-Flow Wave',
          cond: 'Stairwell Bottleneck Stalled',
          status: 'Compression Alert',
        },
        'dense-surge': {
          level: 'Critical',
          pct: 90,
          trend: 'Peak Lateral Torso Pressure',
          cond: 'High-Density Movement Wave',
          status: 'Crush Prevention Posture',
        },
        'edge-recovery': {
          level: 'High',
          pct: 64,
          trend: 'Fall Hazard at Exit Gate',
          cond: 'Side Edge Dispersion',
          status: 'Fall Shielding & Alert',
        },
        'open-concourse': {
          level: 'Rising',
          pct: 38,
          trend: 'RPF Halting Inflow',
          cond: 'Wide Outer Concourse',
          status: 'Safe Dispersion Zone',
        },
      };
      const cfg = cfgMap[sceneCue] ?? cfgMap.opening;

      return {
        scenarioId: scenario.id,
        stageCode:
          state.phase === 'opening_15s' || state.phase === 'intro'
            ? 'Initial Overbridge Observation'
            : currentNode?.stageLabel ?? 'Initial Overbridge Observation',
        disasterStatus: cfg.status,
        primaryMetricName: 'Crowd Compression Risk',
        primaryLevel: cfg.level,
        primaryFillPct: cfg.pct,
        trendLabel: cfg.trend,
        safeZoneLabel: 'Outer Open Concourse & RPF Post',
        safeZoneActive: state.phase === 'active',
        evacuationRouteLabel: 'Diagonal Perimeter Angle -> Outer Open Concourse',
        evacuationRouteActive: state.phase === 'active',
        environmentCondition: cfg.cond,
        hazardBoundaries: [
          'FOB Staircase Chokepoint',
          'Central Counter-Flow Axis',
          ...(sceneCue === 'open-concourse' ? ['Temporary Side Barricade'] : []),
        ],
        zones: [
          {
            zone: 'FOB Stair Choke',
            status: 'Peak Density Bottleneck',
            tone: 'hazard',
          },
          {
            zone: 'Diagonal Perimeter Edge',
            status: worldFlags.crowdUsedDiagonalEdge
              ? 'Perimeter & Boxer Stance Held'
              : 'Lateral Escape Path',
            tone: 'safe',
          },
          {
            zone: 'Official Station PA / RPF',
            status: worldFlags.crowdReachedConcourse ? 'RPF Directing Alternate Exits' : 'Active Monitoring',
            tone: 'safe',
          },
          {
            zone: 'Outer Concourse',
            status: worldFlags.crowdReachedConcourse ? 'Reached Clear Area' : 'Wide Dispersal Target',
            tone: 'safe',
          },
        ],
        timeline,
        worldFlags,
      };
    }
  }
}
