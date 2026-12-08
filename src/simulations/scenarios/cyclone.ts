import type { SimulationScenario } from '../engine/types';

export const cycloneScenario: SimulationScenario = {
  id: 'cyclone',
  title: 'Cyclone — Coastal Town Preparedness & Shelter Decision',
  shortTitle: 'Cyclone',
  location: 'Single-Storey & Tile-Roof Coastal Neighbourhood, Puri / Visakhapatnam Coast',
  setting:
    'Late afternoon before projected landfall. Gusty pre-squall winds are rising, tin sheets rattle across the lane, and the battery radio carries coastal bulletins.',
  summary:
    'Practise interpreting IMD cyclone warnings, preparing emergency kits, resisting complacency rumours, evacuating on time to designated shelters, and avoiding the eye-of-the-storm trap.',
  focusSkills: [
    'Barometer & Weather Bulletin Awareness',
    'Official IMD Red Warning Response',
    'Securing Loose Hazards & Kit Prep',
    'Eye-of-the-Storm Discipline',
  ],
  durationSeconds: 180,
  openingSeconds: 15,
  openingHotspot: {
    id: 'weather-radio-bulletin',
    label: 'Check battery weather radio bulletin and falling barometer needle',
    detailNote:
      'The barometer pressure has dropped sharply and the coastal station announces an upgraded IMD Red Warning for storm surge within hours.',
  },
  firstNodeId: 'cyc-node-1',
  nodes: {
    'cyc-node-1': {
      id: 'cyc-node-1',
      stageLabel: 'Interpreting Official Evacuation Advisory',
      sceneCue: 'pre-landfall-wind',
      narrative:
        'A municipal loudspeaker vehicle announces voluntary early movement to the concrete Multi-Purpose Cyclone Shelter 900m inland before dusk. Neighbours gather outside.',
      dialogue: {
        speaker: 'Ramesh',
        role: 'Local Hardware Shopkeeper',
        line: 'Every year they issue warnings and the storm turns north at the last minute. Stay home—if you leave now, your house will sit empty all night.',
        isMisleadingAuthority: true,
        evaluationNote:
          'Delaying evacuation until winds exceed 80 km/h traps families in flying roof debris, downed power lines, and rising coastal storm surge.',
      },
      choices: [
        {
          id: 'cy-1-wait-home',
          label: 'Agree with Ramesh and stay put to watch how strong the wind gets at night.',
          nextNodeId: 'cyc-node-2',
          delayAddedSeconds: 35,
          dangerDelta: 22,
          behaviouralTags: ['misinformation_trust', 'hesitation'],
          consequence:
            'Waiting until nightfall meant squall winds tore corrugated sheets along the lane, making travel on foot or scooter hazardous.',
          missedOpportunity:
            'Packing essential documents and evacuating calmly in daylight before winds peaked.',
          saferAlternative:
            'Follow official IMD/SDMA evacuation advisories early in daylight while roads are passable and visibility is clear.',
          isOptimal: false,
          outcomeImpact: 'critical_delay',
        },
        {
          id: 'cy-1-prep-evacuate',
          label: 'Check the official IMD/SDMA bulletin, assemble your 72-hour Go-Bag (documents, medicines, water, torch), secure loose yard items, and prepare to move before dark.',
          nextNodeId: 'cyc-node-2',
          delayAddedSeconds: 0,
          dangerDelta: 0,
          behaviouralTags: ['initiative', 'awareness', 'evacuation_judgement'],
          consequence:
            'Preparing your emergency kit and securing loose courtyard items in daylight prevented projectile hazards and allowed safe movement before peak squalls.',
          missedOpportunity: null,
          saferAlternative: null,
          isOptimal: true,
          outcomeImpact: 'positive',
        },
        {
          id: 'cy-1-tape-glass',
          label: 'Spend time taping giant X-marks across windows and stay inside the tile-roofed veranda.',
          nextNodeId: 'cyc-node-2',
          delayAddedSeconds: 20,
          dangerDelta: 15,
          behaviouralTags: ['hesitation', 'unsafe_risk'],
          consequence:
            'Taping glass does not stop shattering under cyclone pressure and delayed your preparation in a non-engineered tile-roof structure.',
          missedOpportunity:
            'Moving to an engineered concrete shelter or reinforced interior room early.',
          saferAlternative:
            'Skip ineffective window taping; relocate early to an engineered cyclone shelter when living in vulnerable roofing.',
          isOptimal: false,
          outcomeImpact: 'mixed',
        },
      ],
    },
    'cyc-node-2': {
      id: 'cyc-node-2',
      stageLabel: 'Pre-Departure Home & Family Responsibility',
      sceneCue: 'squall-clouds',
      narrative:
        'Before locking up for the cyclone shelter, your younger sister asks about the cooking gas cylinder, fridge, and the neighbour’s small dog tied in the side yard.',
      choices: [
        {
          id: 'cy-2-shutoff-utilities',
          label: 'Turn off the main electrical switch and LPG regulator, bring clean drinking water and torch, and help secure/bring the pet carrier rather than leaving animals tethered.',
          nextNodeId: 'cyc-node-3',
          delayAddedSeconds: 0,
          dangerDelta: 0,
          behaviouralTags: ['responsible_assistance', 'awareness'],
          consequence:
            'Shutting off gas and power prevented short-circuit fires during power surges, and untethering the animal prevented drowning in yard surge water.',
          missedOpportunity: null,
          saferAlternative: null,
          isOptimal: true,
          outcomeImpact: 'positive',
        },
        {
          id: 'cy-2-leave-on',
          label: 'Leave electricity and gas on so the house stays lit and leave right away without checking.',
          nextNodeId: 'cyc-node-3',
          delayAddedSeconds: 0,
          dangerDelta: 15,
          behaviouralTags: ['unsafe_risk'],
          consequence:
            'Leaving appliances energised during water ingress and grid fluctuations increased indoor electrical damage.',
          missedOpportunity:
            'Isolating mains electricity and closing the LPG valve prior to evacuation.',
          saferAlternative:
            'Always shut off main electrical switches and LPG cylinder valves before evacuating for a cyclone.',
          isOptimal: false,
          outcomeImpact: 'mixed',
        },
        {
          id: 'cy-2-drive-coastal',
          label: 'Take the coastal beach road shortcut to reach the shelter 3 minutes faster.',
          nextNodeId: 'cyc-node-3',
          delayAddedSeconds: 25,
          dangerDelta: 24,
          behaviouralTags: ['unsafe_risk', 'evacuation_judgement'],
          consequence:
            'Storm surge waves had already washed sand and fallen coconut fronds across the beach road, blocking passage.',
          missedOpportunity:
            'Using the designated inland evacuation route away from the shoreline.',
          saferAlternative:
            'Move inland using designated municipal evacuation routes; never take low coastal roads ahead of storm surge.',
          isOptimal: false,
          outcomeImpact: 'critical_delay',
        },
      ],
    },
    'cyc-node-3': {
      id: 'cyc-node-3',
      stageLabel: 'Deceptive Calm — Eye of the Cyclone',
      sceneCue: 'eye-calm',
      narrative:
        'Inside the reinforced cyclone shelter, howling winds suddenly drop to an eerie calm after two hours. Sunlight briefly filters through thin clouds.',
      dialogue: {
        speaker: 'Suresh',
        role: 'Shelter Occupant',
        line: 'It’s over! Look, the wind completely stopped. Let’s walk back to our lane right now to check our roofs.',
        isMisleadingAuthority: false,
        evaluationNote:
          'When the eye of a cyclone passes over, winds drop abruptly for 15–45 minutes before the opposite eyewall strikes fiercely from the reverse direction.',
      },
      choices: [
        {
          id: 'cy-3-stay-shelter',
          label: 'Warn Suresh that this is likely the eye of the cyclone; remain inside the shelter until IMD/local authorities issue the official all-clear.',
          nextNodeId: 'cyc-node-4',
          delayAddedSeconds: 0,
          dangerDelta: 0,
          behaviouralTags: ['awareness', 'communication'],
          consequence:
            'Within 18 minutes, violent reverse eyewall gusts struck the area. Remaining inside kept everyone protected from flying sheet metal.',
          missedOpportunity: null,
          saferAlternative: null,
          isOptimal: true,
          outcomeImpact: 'positive',
        },
        {
          id: 'cy-3-walk-out',
          label: 'Step outside into the lane to inspect your home while the sky looks calm.',
          nextNodeId: 'cyc-node-4',
          delayAddedSeconds: 20,
          dangerDelta: 26,
          behaviouralTags: ['unsafe_risk', 'misinformation_trust'],
          consequence:
            'The reverse eyewall arrived violently while you were exposed outdoors with no nearby reinforced cover.',
          missedOpportunity:
            'Waiting inside the shelter until official all-clear announcements.',
          saferAlternative:
            'Never leave shelter during the deceptive calm of a cyclone’s eye; wait for official clearance.',
          isOptimal: false,
          outcomeImpact: 'critical_delay',
        },
      ],
    },
    'cyc-node-4': {
      id: 'cyc-node-4',
      stageLabel: 'Post-Cyclone Return Precautions',
      sceneCue: 'post-storm',
      narrative:
        'After official clearance the next morning, you return to the neighbourhood. Broken branches and snapped overhead wires lie across puddles.',
      choices: [
        {
          id: 'cy-4-safe-return',
          label: 'Stay clear of downed wires and pools, report snapped lines to electricity authorities/112, boil drinking water, and inspect walls before switching power back on.',
          nextNodeId: null,
          delayAddedSeconds: 0,
          dangerDelta: 0,
          behaviouralTags: ['awareness', 'communication'],
          consequence:
            'Reporting downed wires and disinfecting/boiling water prevented post-storm electrocution and waterborne illness.',
          missedOpportunity: null,
          saferAlternative: null,
          isOptimal: true,
          outcomeImpact: 'positive',
        },
        {
          id: 'cy-4-touch-wire',
          label: 'Move a fallen cable aside with a wooden stick so scooters can pass, then immediately switch your house mains back on.',
          nextNodeId: null,
          delayAddedSeconds: 15,
          dangerDelta: 24,
          behaviouralTags: ['unsafe_risk'],
          consequence:
            'Touching wet downed conductors or energising damp household wiring poses lethal electrocution hazards.',
          missedOpportunity:
            'Isolating the area and waiting for qualified utility linemen.',
          saferAlternative:
            'Assume every downed wire is live. Keep clear, warn neighbours, and notify electricity authorities.',
          isOptimal: false,
          outcomeImpact: 'critical_delay',
        },
      ],
    },
  },
  verifiedLessons: [
    'Act on IMD Red Warnings early in daylight; delaying until squall winds peak creates extreme travel danger.',
    'Prepare a waterproof Go-Bag, shut off mains power and LPG valves, and never leave pets tethered in flood-prone yards.',
    'Never step outside during the sudden calm of the cyclone eye; violent reverse winds follow shortly.',
    'After clearance, treat all fallen wires as live, check structural integrity, and boil or chlorinate water.',
  ],
  officialSource: 'NDMA National Cyclone Management Guidelines & IMD Cyclone Warning Division',
};
