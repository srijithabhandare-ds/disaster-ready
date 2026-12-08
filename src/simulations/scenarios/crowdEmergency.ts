import type { SimulationScenario } from '../engine/types';

export const crowdEmergencyScenario: SimulationScenario = {
  id: 'crowd-emergency',
  title: 'Crowd Emergency — Railway Foot-Overbridge & Public Gathering',
  shortTitle: 'Crowd Emergency',
  location: 'Foot-Overbridge & Platform Approach, Busy Indian Railway Junction',
  setting:
    'Evening peak travel coinciding with a regional festival. Travellers carrying luggage are converging onto a single foot-overbridge.',
  summary:
    'Practise detecting early crowd density compression, resisting platform-change panic rumours, using protective chest posture, exiting diagonally, and preventing pile-ups.',
  focusSkills: [
    'Early Density Recognition',
    'Resisting Rumour-Driven Counter-Flow',
    'Boxer Posture & Diagonal Exit',
    'Fall Prevention & RPF Alerting',
  ],
  durationSeconds: 165,
  openingSeconds: 15,
  openingHotspot: {
    id: 'bridge-compression-flow',
    label: 'Observe foot-overbridge bottleneck slowing and shoulder-to-shoulder compression',
    detailNote:
      'Forward movement near the stair head has stalled while more commuters continue climbing up from behind.',
  },
  firstNodeId: 'crowd-node-1',
  nodes: {
    'crowd-node-1': {
      id: 'crowd-node-1',
      stageLabel: 'Rumour & Sudden Counter-Flow',
      sceneCue: 'fob-compression',
      narrative:
        'Movement on the foot-overbridge stalls completely. Suddenly, people at the far end shout that a train platform has been switched, creating a surge back up the steps.',
      dialogue: {
        speaker: 'Arjun',
        role: 'Travelling Friend',
        line: 'Platform 4 changed to Platform 1! Come on, push straight through the centre before the doors close—everyone else is running!',
        isMisleadingAuthority: true,
        evaluationNote:
          'Pushing directly against an oncoming crowd surge or forcing through a dense centre triggers progressive crowd collapse.',
      },
      choices: [
        {
          id: 'ce-1-push-centre',
          label: 'Lock arms with Arjun and push straight into the middle of the oncoming flow toward Platform 1.',
          nextNodeId: 'crowd-node-2',
          delayAddedSeconds: 25,
          dangerDelta: 24,
          behaviouralTags: ['misinformation_trust', 'unsafe_risk'],
          consequence:
            'Forcing against counter-flow trapped both of you in peak torso compression where breathing became difficult and footing was unstable.',
          missedOpportunity:
            'Pausing at the side railing and waiting for official PA confirmation instead of reacting to shouts.',
          saferAlternative:
            'Never push directly against crowd waves. Step toward a side boundary or open alcove and verify official station announcements.',
          isOptimal: false,
          outcomeImpact: 'critical_delay',
        },
        {
          id: 'ce-1-hold-side-verify',
          label: 'Do not enter the dense stair choke; stay near the outer open concourse edge, listen for official PA announcements, and warn Arjun to wait.',
          nextNodeId: 'crowd-node-2',
          delayAddedSeconds: 0,
          dangerDelta: 0,
          behaviouralTags: ['initiative', 'awareness', 'communication'],
          consequence:
            'Holding back from the stair bottleneck kept breathing space intact and confirmed via official PA that no platform change had occurred.',
          missedOpportunity: null,
          saferAlternative: null,
          isOptimal: true,
          outcomeImpact: 'positive',
        },
        {
          id: 'ce-1-turn-back-stairs',
          label: 'Turn around abruptly on the narrow stairwell and try climbing back down against incoming commuters.',
          nextNodeId: 'crowd-node-2',
          delayAddedSeconds: 20,
          dangerDelta: 20,
          behaviouralTags: ['unsafe_risk', 'evacuation_judgement'],
          consequence:
            'Reversing abruptly against people climbing upward created a dangerous opposing pressure point on the steps.',
          missedOpportunity:
            'Moving diagonally with the flow toward a side wall or flat landing rather than fighting straight against incoming steps.',
          saferAlternative:
            'Avoid reversing head-on against stair climbers; move steadily with flow momentum while angling diagonally toward an edge.',
          isOptimal: false,
          outcomeImpact: 'critical_delay',
        },
      ],
    },
    'crowd-node-2': {
      id: 'crowd-node-2',
      stageLabel: 'Managing Lateral Crowd Pressure',
      sceneCue: 'dense-surge',
      narrative:
        'A wave of commuters compresses the walkway around you. Your backpack strap catches slightly and your phone slips toward your feet.',
      choices: [
        {
          id: 'ce-2-boxer-diagonal',
          label: 'Keep your hands raised in front of your chest (boxer posture) to protect breathing space, stay upright on balanced feet, and angle diagonally toward the edge.',
          nextNodeId: 'crowd-node-3',
          delayAddedSeconds: 0,
          dangerDelta: 0,
          behaviouralTags: ['awareness', 'evacuation_judgement'],
          consequence:
            'Maintaining chest protection and moving diagonally with the crowd’s momentum allowed you to reach a wider side bay safely without losing balance.',
          missedOpportunity: null,
          saferAlternative: null,
          isOptimal: true,
          outcomeImpact: 'positive',
        },
        {
          id: 'ce-2-bend-pick',
          label: 'Bend down quickly between people’s legs to pick up your dropped phone or bag.',
          nextNodeId: 'crowd-node-3',
          delayAddedSeconds: 20,
          dangerDelta: 26,
          behaviouralTags: ['unsafe_risk'],
          consequence:
            'Bending down in moving crowd density risks being knocked over and unable to stand back up under forward pressure.',
          missedOpportunity:
            'Abandoning dropped objects immediately to keep upright and protect your chest space.',
          saferAlternative:
            'Never bend down in a dense moving crowd for shoes, phones, or bags—stay upright at all costs.',
          isOptimal: false,
          outcomeImpact: 'critical_delay',
        },
        {
          id: 'ce-2-arms-sides',
          label: 'Keep your arms pinned straight down at your sides and shout loudly to stop everyone.',
          nextNodeId: 'crowd-node-3',
          delayAddedSeconds: 15,
          dangerDelta: 16,
          behaviouralTags: ['unsafe_risk'],
          consequence:
            'Arms pinned at your sides leave your rib cage vulnerable to compressive asphyxia, and shouting escalates panic among nearby passengers.',
          missedOpportunity:
            'Keeping forearms up to maintain chest room and moving calmly toward the perimeter.',
          saferAlternative:
            'Hold arms up like a boxer to preserve chest expansion room and communicate calmly.',
          isOptimal: false,
          outcomeImpact: 'mixed',
        },
      ],
    },
    'crowd-node-3': {
      id: 'crowd-node-3',
      stageLabel: 'Preventing a Crowd Pile-Up',
      sceneCue: 'edge-recovery',
      narrative:
        'Near the platform exit gate, an elderly passenger ahead stumbles over a loose suitcase. More commuters behind cannot see the fall.',
      choices: [
        {
          id: 'ce-3-shield-assist',
          label: 'Immediately call out clearly to people behind to "Hold back, someone fell!", plant your stance to shield them, help them upright quickly, and alert RPF personnel.',
          nextNodeId: 'crowd-node-4',
          delayAddedSeconds: 0,
          dangerDelta: 0,
          behaviouralTags: ['responsible_assistance', 'communication'],
          consequence:
            'Early verbal warning stopped oncoming momentum before a cascade fall developed, and station RPF officers opened the side barrier immediately.',
          missedOpportunity: null,
          saferAlternative: null,
          isOptimal: true,
          outcomeImpact: 'positive',
        },
        {
          id: 'ce-3-ignore-step',
          label: 'Step around without warning anyone behind you so you don’t get caught up.',
          nextNodeId: 'crowd-node-4',
          delayAddedSeconds: 15,
          dangerDelta: 18,
          behaviouralTags: ['hesitation'],
          consequence:
            'Without warning those behind, two trailing passengers tripped over the same suitcase, widening the blockage.',
          missedOpportunity:
            'Signalling those directly behind to pause and alerting nearby RPF staff.',
          saferAlternative:
            'Warn people immediately behind a fallen person with clear hand signals and voice so momentum pauses safely.',
          isOptimal: false,
          outcomeImpact: 'critical_delay',
        },
      ],
    },
    'crowd-node-4': {
      id: 'crowd-node-4',
      stageLabel: 'Safe Dispersion & Reporting',
      sceneCue: 'open-concourse',
      narrative:
        'You reach the open outer concourse where RPF personnel are directing travellers to alternate exits. One exit lane has a temporary barricade.',
      choices: [
        {
          id: 'ce-4-follow-rpf',
          label: 'Follow uniformed RPF / railway staff directions to the open outer dispersal zone, report the congested foot-overbridge, and wait until flow clears.',
          nextNodeId: null,
          delayAddedSeconds: 0,
          dangerDelta: 0,
          behaviouralTags: ['communication', 'awareness'],
          consequence:
            'Station staff halted inflow onto the foot-overbridge from the ticket hall and cleared the bottleneck safely.',
          missedOpportunity: null,
          saferAlternative: null,
          isOptimal: true,
          outcomeImpact: 'positive',
        },
        {
          id: 'ce-4-climb-barricade',
          label: 'Climb over the temporary side railing to shortcut out toward the parking lane.',
          nextNodeId: null,
          delayAddedSeconds: 10,
          dangerDelta: 16,
          behaviouralTags: ['unsafe_risk'],
          consequence:
            'Climbing barricades invites others to follow into unmonitored drop-offs and vehicle lanes.',
          missedOpportunity:
            'Using official staff-guided dispersal routes and reporting the choke point.',
          saferAlternative:
            'Follow uniformed crowd-management staff to clear dispersal areas; never climb railings or push past barriers.',
          isOptimal: false,
          outcomeImpact: 'mixed',
        },
      ],
    },
  },
  verifiedLessons: [
    'Recognise early crowd slowing at stairs and bottlenecks before compression locks movement; pause at open margins.',
    'Do not react blindly to unverified shouts of platform changes; wait for official station announcements.',
    'If caught in crowd pressure, keep arms raised in front of your chest to protect breathing, never bend down for dropped items, and angle diagonally toward edges.',
    'Alert trailing commuters immediately if someone stumbles and report dangerous choke points to RPF/police or dial 112 / 139.',
  ],
  officialSource: 'NDMA Crowd Management Guidelines for Events & Mass Gatherings / Indian Railways Safety Protocol',
};
