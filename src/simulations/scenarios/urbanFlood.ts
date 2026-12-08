import type { SimulationScenario } from '../engine/types';

export const urbanFloodScenario: SimulationScenario = {
  id: 'urban-flood',
  title: 'Urban Flood — Monsoon Street & Ground-Floor Residence',
  shortTitle: 'Urban Flood',
  location: 'Ground-Floor Apartment & Sub-Arterial Underpass Road, Mumbai / Chennai Monsoon Belt',
  setting:
    'Heavy continuous downpour for three hours. Cars are passing outside, the porch light is flickering slightly, and neighbours are discussing commuting plans.',
  summary:
    'Practise recognising early drain backflow, isolating household electricity before water enters, rejecting overconfident road-crossing advice, and assisting elderly neighbours safely.',
  focusSkills: [
    'Drain Backflow Recognition',
    'Electrical Main Isolation',
    'Resisting Flooded Underpass Pressure',
    'Vertical Evacuation & Document Care',
  ],
  durationSeconds: 180,
  openingSeconds: 15,
  openingHotspot: {
    id: 'storm-drain-backflow',
    label: 'Inspect bubbling courtyard storm drain grate',
    detailNote:
      'Dark rainwater is backing up steadily through the courtyard grate instead of draining away, reaching the outer step.',
  },
  firstNodeId: 'flood-node-1',
  nodes: {
    'flood-node-1': {
      id: 'flood-node-1',
      stageLabel: 'Rising Water at Ground Threshold',
      sceneCue: 'drain-rising',
      narrative:
        'Muddy rainwater has now covered the front driveway and is seeping under the main door seal near the low wall sockets.',
      dialogue: {
        speaker: 'Mr. Deshmukh',
        role: 'Society Committee Member',
        line: 'Don’t worry, the municipal pump always clears this lane in 20 minutes. Keep the inverter and fridge running—no need to touch the main board.',
        isMisleadingAuthority: true,
        evaluationNote:
          'Leaving mains power and low wall sockets energised while floodwater crosses the floor creates severe electrocution and short-circuit risk.',
      },
      choices: [
        {
          id: 'uf-1-leave-power',
          label: 'Leave the main MCB and inverter on as Mr. Deshmukh suggested so lights and Wi-Fi stay active.',
          nextNodeId: 'flood-node-2',
          delayAddedSeconds: 25,
          dangerDelta: 22,
          behaviouralTags: ['misinformation_trust', 'unsafe_risk'],
          consequence:
            'Water reached the lower extension strip and inverter base while still energised, tripping the transformer with sparks and plunging the flat into sudden darkness.',
          missedOpportunity:
            'Switching off the main MCB and battery inverter safely while the floor around the panel was still dry.',
          saferAlternative:
            'Immediately switch off the main electrical MCB and disconnect the inverter when water threatens to enter a ground-floor home.',
          isOptimal: false,
          outcomeImpact: 'critical_delay',
        },
        {
          id: 'uf-1-shutoff-mcb',
          label: 'Stand on dry footwear, switch off the main MCB and inverter, and raise essential medicines and documents.',
          nextNodeId: 'flood-node-2',
          delayAddedSeconds: 0,
          dangerDelta: 0,
          behaviouralTags: ['awareness', 'initiative'],
          consequence:
            'Isolating power before water reached the wall outlets eliminated indoor electrocution hazards and preserved emergency phone battery and vital documents.',
          missedOpportunity: null,
          saferAlternative: null,
          isOptimal: true,
          outcomeImpact: 'positive',
        },
        {
          id: 'uf-1-mop-door',
          label: 'Spend time mopping the doorway and placing towels while leaving all appliances plugged in.',
          nextNodeId: 'flood-node-2',
          delayAddedSeconds: 20,
          dangerDelta: 12,
          behaviouralTags: ['hesitation'],
          consequence:
            'Mopping against rising outdoor drain water cost 20 critical seconds while water rapidly filled the living room.',
          missedOpportunity:
            'Cutting main electrical supply and moving essentials upward first.',
          saferAlternative:
            'Prioritise electrical shut-off and moving essentials above flood height rather than trying to mop back street surge water.',
          isOptimal: false,
          outcomeImpact: 'mixed',
        },
      ],
    },
    'flood-node-2': {
      id: 'flood-node-2',
      stageLabel: 'Underpass Commute & Alert Verification',
      sceneCue: 'street-waterlogged',
      narrative:
        'A cousin needs to reach the railway station and asks whether to drive the hatchback through the nearby railway underpass, where water reaches wheel-hub height.',
      dialogue: {
        speaker: 'Rohan',
        role: 'Cousin',
        line: 'A WhatsApp forward says the main highway is closed, so everyone is taking the underpass. I saw an SUV go through—our car will make it easily.',
        isMisleadingAuthority: false,
        evaluationNote:
          'Just 30–60 cm of moving water can stall or float a car, and submerged underpasses hide open manholes and sudden depth drops.',
      },
      choices: [
        {
          id: 'uf-2-drive-underpass',
          label: 'Encourage Rohan to drive quickly through the underpass before water rises further.',
          nextNodeId: 'flood-node-3',
          delayAddedSeconds: 30,
          dangerDelta: 25,
          behaviouralTags: ['unsafe_risk', 'misinformation_trust'],
          consequence:
            'Water entered the engine intake mid-underpass, stalling the vehicle in deepening runoff and requiring an urgent rooftop/window exit.',
          missedOpportunity:
            'Checking official IMD/municipal traffic advisories and halting travel until safe.',
          saferAlternative:
            'Never drive or wade into flooded underpasses or fast-flowing street water ("Turn Around, Don’t Drown").',
          isOptimal: false,
          outcomeImpact: 'critical_delay',
        },
        {
          id: 'uf-2-stop-verify',
          label: 'Advise against entering the underpass, check official IMD/municipal advisories, and postpone non-urgent travel.',
          nextNodeId: 'flood-node-3',
          delayAddedSeconds: 0,
          dangerDelta: 0,
          behaviouralTags: ['awareness', 'communication'],
          consequence:
            'Stopping travel kept everyone dry and safe indoors, avoiding a stalled vehicle in rapidly deepening underpass water.',
          missedOpportunity: null,
          saferAlternative: null,
          isOptimal: true,
          outcomeImpact: 'positive',
        },
        {
          id: 'uf-2-walk-ahead',
          label: 'Tell Rohan to walk ahead barefoot through the murky street water to check how deep the underpass is.',
          nextNodeId: 'flood-node-3',
          delayAddedSeconds: 15,
          dangerDelta: 20,
          behaviouralTags: ['unsafe_risk'],
          consequence:
            'Wading through murky urban floodwater risks stepping into dislodged open manholes, sharp debris, or energised streetlight poles.',
          missedOpportunity:
            'Remaining on safe high ground and verifying advisories from official channels.',
          saferAlternative:
            'Never wade through opaque urban floodwater; open drains and live electrical leaks are invisible beneath the surface.',
          isOptimal: false,
          outcomeImpact: 'critical_delay',
        },
      ],
    },
    'flood-node-3': {
      id: 'flood-node-3',
      stageLabel: 'Assisting Elderly Neighbour',
      sceneCue: 'ground-knee-water',
      narrative:
        'Water in the ground courtyard is now mid-calf deep. Mrs. Rao (74), who lives alone in the adjacent ground flat, calls out from her doorway.',
      dialogue: {
        speaker: 'Mrs. Rao',
        role: 'Elderly Neighbour',
        line: 'My knees hurt on stairs, and I don’t want to leave my ground-floor cupboards unattended. Can someone just bring sandbags?',
        isMisleadingAuthority: false,
        evaluationNote:
          'Remaining on the ground floor during rising urban flooding risks entrapment if water rises rapidly or blocks doors.',
      },
      choices: [
        {
          id: 'uf-3-assist-upstairs',
          label: 'Check the path for downed wires, pack her daily medication and ID in a waterproof pouch, and calmly guide her up to the 2nd floor flat.',
          nextNodeId: 'flood-node-4',
          delayAddedSeconds: 5,
          dangerDelta: 0,
          behaviouralTags: ['responsible_assistance', 'awareness'],
          consequence:
            'Moving Mrs. Rao upstairs early with her medications prevented cold exposure and kept her safely above peak ground-floor water levels.',
          missedOpportunity: null,
          saferAlternative: null,
          isOptimal: true,
          outcomeImpact: 'positive',
        },
        {
          id: 'uf-3-leave-ground',
          label: 'Agree to let her stay in her ground-floor bedroom and promise to check back in two hours.',
          nextNodeId: 'flood-node-4',
          delayAddedSeconds: 25,
          dangerDelta: 20,
          behaviouralTags: ['hesitation'],
          consequence:
            'Water rose waist-high inside the ground flat within 40 minutes, leaving Mrs. Rao stranded on her bed without dry access to stairs.',
          missedOpportunity:
            'Persuading and assisting a mobility-limited neighbour to upper-floor shelter while stairs were easily passable.',
          saferAlternative:
            'Help elderly or mobility-impaired residents relocate to upper floors before water deepens.',
          isOptimal: false,
          outcomeImpact: 'critical_delay',
        },
        {
          id: 'uf-3-carry-heavy',
          label: 'Try to move her heavy wooden wardrobe and television upstairs first before helping her.',
          nextNodeId: 'flood-node-4',
          delayAddedSeconds: 20,
          dangerDelta: 12,
          behaviouralTags: ['unsafe_risk', 'hesitation'],
          consequence:
            'Lifting heavy furniture in wet corridors caused strain and delayed moving Mrs. Rao while courtyard water deepened.',
          missedOpportunity:
            'Prioritising people, essential medication, and drinking water over heavy furniture.',
          saferAlternative:
            'Move people, medicines, documents, and clean water upward first; never risk injury over furniture.',
          isOptimal: false,
          outcomeImpact: 'mixed',
        },
      ],
    },
    'flood-node-4': {
      id: 'flood-node-4',
      stageLabel: 'Shelter, Water Safety & Emergency Contact',
      sceneCue: 'upper-shelter',
      narrative:
        'From the 2nd floor, street water now covers parked vehicle tyres and a nearby streetlight pole is leaning. Municipal power is out.',
      choices: [
        {
          id: 'uf-4-safe-shelter',
          label: 'Stay clear of flooded streets, use stored/boiled drinking water, conserve phone battery, and contact 112 / municipal disaster helpline if anyone is stranded.',
          nextNodeId: null,
          delayAddedSeconds: 0,
          dangerDelta: 0,
          behaviouralTags: ['awareness', 'communication'],
          consequence:
            'Remaining indoors on an upper level with safe water and reserved phone charge kept the household safe until drainage subsided and officials cleared electrical lines.',
          missedOpportunity: null,
          saferAlternative: null,
          isOptimal: true,
          outcomeImpact: 'positive',
        },
        {
          id: 'uf-4-check-car',
          label: 'Walk back down into the thigh-deep water near the leaning streetlight pole to check if your car doors are locked.',
          nextNodeId: null,
          delayAddedSeconds: 15,
          dangerDelta: 25,
          behaviouralTags: ['unsafe_risk'],
          consequence:
            'Approaching a leaning streetlight pole in standing water exposed you to severe stray-voltage and open-drain risks.',
          missedOpportunity:
            'Waiting for official clearance before stepping into flood-affected areas.',
          saferAlternative:
            'Stay away from leaning poles, hanging wires, and standing water until electricity boards verify lines are isolated.',
          isOptimal: false,
          outcomeImpact: 'critical_delay',
        },
      ],
    },
  },
  verifiedLessons: [
    'Switch off the main electrical MCB and inverter before floodwater reaches floor outlets or appliances.',
    'Never drive or wade through flooded underpasses or opaque street water where open manholes and live wires are hidden.',
    'Move elderly residents, children, medicines, drinking water, and critical documents to upper floors early.',
    'Follow IMD and local municipal/SDMA advisories rather than unverified social-media forwards, and dial 112 for rescue needs.',
  ],
  officialSource: 'NDMA Urban Flood Management Guidelines & IMD Weather Warning Protocols',
};
