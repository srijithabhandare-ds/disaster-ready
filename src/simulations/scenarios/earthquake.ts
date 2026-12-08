import type { SimulationScenario } from '../engine/types';

export const earthquakeScenario: SimulationScenario = {
  id: 'earthquake',
  title: 'Earthquake — 3rd Floor Lecture Hall & Campus Block',
  shortTitle: 'Earthquake',
  location: '3rd Floor Lecture Hall, Engineering Campus, Delhi-NCR / Seismic Zone IV',
  setting:
    'Mid-morning seminar. Ceiling-mounted projector, tall metal storage almirah near the side aisle, wide glass windows overlooking the courtyard.',
  summary:
    'Practise recognising pre-shaking P-wave cues, executing Drop-Cover-Hold On instead of stairwell stampedes, avoiding glass/heavy shelves, and post-quake structural judgement.',
  focusSkills: [
    'P-Wave Cue Recognition',
    'Drop, Cover & Hold On',
    'Resisting Stairwell Panic',
    'Post-Shaking Utility & Aftershock Safety',
  ],
  durationSeconds: 165,
  openingSeconds: 15,
  openingHotspot: {
    id: 'projector-sway',
    label: 'Notice ceiling projector mount swaying and desk bottle rippling',
    detailNote:
      'Before the main jolt arrives, the suspended projector bracket begins ticking lightly and water inside a desk bottle ripples.',
  },
  firstNodeId: 'eq-node-1',
  nodes: {
    'eq-node-1': {
      id: 'eq-node-1',
      stageLabel: 'Strong Horizontal Shaking Begins',
      sceneCue: 'tremor-onset',
      narrative:
        'A deep rumble builds and strong horizontal shaking hits the 3rd floor. Books slide off shelves and the ceiling lights swing.',
      dialogue: {
        speaker: 'Karan',
        role: 'Senior Lab Coordinator',
        line: 'Earthquake! Everybody run down the main staircase to the ground right now—don’t stay inside the building!',
        isMisleadingAuthority: true,
        evaluationNote:
          'Running down staircases or crowding exits while violent shaking is underway is a leading cause of falls, glass lacerations, and crush injuries.',
      },
      choices: [
        {
          id: 'eq-1-drop-cover',
          label: 'Stay away from windows and tall almirahs; Drop under a sturdy bench/desk, Cover your head and neck, and Hold On.',
          nextNodeId: 'eq-node-2',
          delayAddedSeconds: 0,
          dangerDelta: 0,
          behaviouralTags: ['awareness', 'initiative'],
          consequence:
            'Dropping beneath the sturdy bench protected your head and torso when ceiling acoustic tiles and loose books fell during peak shaking.',
          missedOpportunity: null,
          saferAlternative: null,
          isOptimal: true,
          outcomeImpact: 'positive',
        },
        {
          id: 'eq-1-run-stairs',
          label: 'Follow Karan’s instruction and sprint toward the crowded 3rd-floor staircase while shaking continues.',
          nextNodeId: 'eq-node-2',
          delayAddedSeconds: 20,
          dangerDelta: 24,
          behaviouralTags: ['misinformation_trust', 'unsafe_risk', 'evacuation_judgement'],
          consequence:
            'Strong lateral lurches threw runners against glass corridor panels and caused a bottleneck on the upper stair landing.',
          missedOpportunity:
            'Taking immediate protective cover under a sturdy desk until shaking stopped.',
          saferAlternative:
            'During active shaking indoors: Drop, Cover under sturdy furniture, and Hold On until shaking stops.',
          isOptimal: false,
          outcomeImpact: 'critical_delay',
        },
        {
          id: 'eq-1-doorway-glass',
          label: 'Stand upright in the glass-panelled hallway doorway to brace yourself.',
          nextNodeId: 'eq-node-2',
          delayAddedSeconds: 10,
          dangerDelta: 18,
          behaviouralTags: ['unsafe_risk'],
          consequence:
            'Modern partition doorways offer no structural advantage and expose you to shattering transom glass and swinging doors.',
          missedOpportunity:
            'Getting low under a sturdy desk away from glass partitions.',
          saferAlternative:
            'Drop, Cover, and Hold On under a sturdy table rather than standing in modern doorways.',
          isOptimal: false,
          outcomeImpact: 'mixed',
        },
      ],
    },
    'eq-node-2': {
      id: 'eq-node-2',
      stageLabel: 'Immediate Post-Shaking Assessment',
      sceneCue: 'shaking-stopped',
      narrative:
        'After 35 seconds, the main shaking subsides. Plaster dust hangs in the air and a hairline diagonal crack has appeared near the corridor column. An aftershock could occur at any moment.',
      choices: [
        {
          id: 'eq-2-orderly-stairs',
          label: 'Wait a few breaths for falling debris to settle, watch for overhead hazards, and evacuate calmly via the stairs (not the lift) to open ground.',
          nextNodeId: 'eq-node-3',
          delayAddedSeconds: 0,
          dangerDelta: 0,
          behaviouralTags: ['evacuation_judgement', 'awareness'],
          consequence:
            'Evacuating calmly via the staircase after shaking stopped avoided falling debris and lift entrapment.',
          missedOpportunity: null,
          saferAlternative: null,
          isOptimal: true,
          outcomeImpact: 'positive',
        },
        {
          id: 'eq-2-elevator',
          label: 'Press the lift button so the group can descend three floors without tripping on debris.',
          nextNodeId: 'eq-node-3',
          delayAddedSeconds: 25,
          dangerDelta: 25,
          behaviouralTags: ['unsafe_risk', 'evacuation_judgement'],
          consequence:
            'An aftershock triggered the seismic safety interlock and power cut, stalling the lift cabin mid-shaft.',
          missedOpportunity:
            'Using the staircase after shaking stopped.',
          saferAlternative:
            'Never use elevators after an earthquake; aftershocks and structural shifts frequently disable lifts.',
          isOptimal: false,
          outcomeImpact: 'critical_delay',
        },
        {
          id: 'eq-2-light-flame',
          label: 'Strike a lighter near the lab pantry to see clearly in the dusty corridor.',
          nextNodeId: 'eq-node-3',
          delayAddedSeconds: 15,
          dangerDelta: 25,
          behaviouralTags: ['unsafe_risk'],
          consequence:
            'Using an open flame before gas lines are verified risked igniting leaking LPG from jarred lab or pantry fittings.',
          missedOpportunity:
            'Using a phone torch instead of open flames.',
          saferAlternative:
            'Never light matches or lighters after an earthquake; use a battery torch only.',
          isOptimal: false,
          outcomeImpact: 'critical_delay',
        },
      ],
    },
    'eq-node-3': {
      id: 'eq-node-3',
      stageLabel: 'Courtyard Positioning & Lab Gas Check',
      sceneCue: 'courtyard-assembly',
      narrative:
        'Downstairs, students are gathering on the paved walkway directly beneath the building’s exterior masonry parapet and overhead power cable.',
      dialogue: {
        speaker: 'Meera',
        role: 'Class Representative',
        line: 'Wait here right next to the porch—everyone can see us, and I left my bag in the 3rd floor lab so I’m going back up quickly.',
        isMisleadingAuthority: false,
        evaluationNote:
          'Exterior parapets, glass facades, and overhead cables often collapse during aftershocks, and re-entering cracked buildings is dangerous.',
      },
      choices: [
        {
          id: 'eq-3-open-ground',
          label: 'Stop Meera from re-entering, guide the group into the centre of the open sports field clear of walls and cables, and report cracked columns to campus security.',
          nextNodeId: 'eq-node-4',
          delayAddedSeconds: 0,
          dangerDelta: 0,
          behaviouralTags: ['responsible_assistance', 'communication', 'awareness'],
          consequence:
            'Moving to the open ground kept everyone clear when a 12-second aftershock dislodged loose parapet tiles near the porch.',
          missedOpportunity: null,
          saferAlternative: null,
          isOptimal: true,
          outcomeImpact: 'positive',
        },
        {
          id: 'eq-3-stay-porch',
          label: 'Remain on the paved porch beside the building wall so you stay in the shade.',
          nextNodeId: 'eq-node-4',
          delayAddedSeconds: 15,
          dangerDelta: 20,
          behaviouralTags: ['unsafe_risk'],
          consequence:
            'A moderate aftershock shook loose exterior plaster and window glass onto the narrow porch walkway.',
          missedOpportunity:
            'Moving to an open area away from building facades, trees, and overhead wires.',
          saferAlternative:
            'Move to clear open ground well away from buildings, boundary walls, glass facades, and power lines.',
          isOptimal: false,
          outcomeImpact: 'critical_delay',
        },
        {
          id: 'eq-3-reenter-bag',
          label: 'Accompany Meera back up to the 3rd floor to grab bags quickly.',
          nextNodeId: 'eq-node-4',
          delayAddedSeconds: 25,
          dangerDelta: 25,
          behaviouralTags: ['unsafe_risk'],
          consequence:
            'Being inside a cracked structure during an aftershock risked entrapment in weakened stairwells.',
          missedOpportunity:
            'Waiting outside until qualified engineers inspect structural safety.',
          saferAlternative:
            'Never re-enter an earthquake-affected building until authorities inspect and declare it structurally safe.',
          isOptimal: false,
          outcomeImpact: 'critical_delay',
        },
      ],
    },
    'eq-node-4': {
      id: 'eq-node-4',
      stageLabel: 'Communication & Aftershock Readiness',
      sceneCue: 'open-field',
      narrative:
        'Mobile networks are congested as everyone tries calling home simultaneously. A small fire smell is reported near the transformer.',
      choices: [
        {
          id: 'eq-4-sms-112',
          label: 'Use SMS/text messages to keep phone networks clear, alert campus maintenance/112 about the transformer, and remain in the open area.',
          nextNodeId: null,
          delayAddedSeconds: 0,
          dangerDelta: 0,
          behaviouralTags: ['communication', 'awareness'],
          consequence:
            'Text messaging preserved bandwidth for emergency coordination while campus responders isolated the transformer safely.',
          missedOpportunity: null,
          saferAlternative: null,
          isOptimal: true,
          outcomeImpact: 'positive',
        },
        {
          id: 'eq-4-crowd-transformer',
          label: 'Walk over toward the transformer to look closely while repeatedly redialling voice calls.',
          nextNodeId: null,
          delayAddedSeconds: 10,
          dangerDelta: 15,
          behaviouralTags: ['unsafe_risk'],
          consequence:
            'Approaching damaged electrical equipment during aftershocks increased exposure to arcing and falling lines.',
          missedOpportunity:
            'Reporting the hazard from a safe distance and using brief text messages.',
          saferAlternative:
            'Keep clear of damaged electrical transformers and use short text messages so emergency voice lines stay open.',
          isOptimal: false,
          outcomeImpact: 'mixed',
        },
      ],
    },
  },
  verifiedLessons: [
    'During shaking indoors, Drop, Cover under sturdy furniture, and Hold On—never run down stairs mid-tremor.',
    'Keep clear of tall almirahs, windows, glass partitions, and never use elevators after an earthquake.',
    'Do not light matches or lighters; check for gas leaks and move to clear open ground away from buildings and power lines.',
    'Expect aftershocks, keep voice networks clear by using SMS, and do not re-enter cracked buildings until inspected.',
  ],
  officialSource: 'NDMA National Earthquake Preparedness Guidelines & NIDM School/Campus Safety',
};
