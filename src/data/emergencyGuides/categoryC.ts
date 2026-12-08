import type { EmergencyGuide } from './types';

export const categoryCGuides: EmergencyGuide[] = [
  {
    id: 25,
    slug: 'road-accidents',
    title: 'Road accidents',
    category: 'transport',
    shortDescription: 'Securing the crash scene, Good Samaritan protections, and avoiding dangerous spinal movement.',
    keywords: ['road accident', 'highway', 'crash', 'ambulance', 'good samaritan', '1033'],
    iconKey: 'road',
    whatIsHappening:
      'Highway or urban vehicle collisions pose immediate secondary-crash danger from oncoming traffic, leaking fuel, and improper handling of injured passengers.',
    howToRecognise: [
      'Vehicle collision, spilled debris/fuel on carriageway, injured occupants, or traffic piling up rapidly behind a blind bend.',
    ],
    before: {
      preparednessTips: [
        'Wear seatbelts in all seats (front and rear), wear BIS-certified helmets, and keep a reflective warning triangle and first-aid kit in vehicles.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Ensure your own safety first: park clear, switch on hazard lights, and place a reflective triangle 50+ metres upstream to warn oncoming traffic.',
        'Turn off the crashed vehicle’s ignition if safe and check for leaking petrol/CNG.',
        'Call 112 / 108 (or 1033 on National Highways) immediately with exact milestone or landmark.',
      ],
      whatNotToDo: [
        'Do not pull an injured victim out of a car or remove a motorcyclist’s helmet unless there is immediate fire or drowning danger (risk of worsening spinal injury).',
        'Do not give water or food to a severely injured or semi-conscious victim.',
      ],
      helpingSomeoneElse: [
        'Apply firm direct pressure with clean cloth on severe bleeding and reassure conscious victims calmly while keeping crowds back.',
        'Under India’s Motor Vehicles (Amendment) Act Good Samaritan Law, bystanders helping accident victims in good faith are legally protected from harassment.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Hand over clear observations (time of crash, responsiveness) to arriving paramedics and police.',
      ],
    },
    whenToContactEmergency:
      'Call 112, 108 (Ambulance), or 1033 (NHAI Highway Helpline) immediately for any injury crash or highway blockage.',
    recommendedHelplines: ['112 (Unified Emergency)', '108 (Ambulance)', '1033 (NHAI Highway Helpline)'],
    officialReferences: ['Ministry of Road Transport & Highways (MoRTH) Good Samaritan Guidelines', 'NDMA'],
    relatedSlugs: ['severe-bleeding', 'oil-spills'],
  },
  {
    id: 26,
    slug: 'railway-accidents',
    title: 'Railway accidents',
    category: 'transport',
    shortDescription: 'Safe coach evacuation, overhead high-voltage wire caution, and Indian Railways 139 protocol.',
    keywords: ['railway', 'train', 'derailment', 'track', '139', 'overhead wire'],
    iconKey: 'rail',
    whatIsHappening:
      'Train derailments, level-crossing collisions, or coach fires involve heavy twisted steel, adjacent active railway tracks, and 25,000-volt overhead traction wires.',
    howToRecognise: [
      'Violent jolting, emergency braking, coach tilting, smoke inside compartments, or broken overhead catenary wires.',
    ],
    before: {
      preparednessTips: [
        'Never carry flammable cylinders, stoves, or fireworks inside passenger coaches, and note emergency window locations on boarding.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Brace low against seat backs during sudden derailment jolts; once stopped, evacuate calmly via doors or emergency hammer windows.',
        'Move well off ALL railway tracks onto the outer embankment—adjacent tracks may carry oncoming trains.',
        'Stay at least 10 metres away from snapped 25 kV overhead catenary wires.',
      ],
      whatNotToDo: [
        'Do not stand or walk along adjacent active railway tracks while checking on coaches.',
        'Do not climb onto coach roofs near overhead electrical lines.',
      ],
      helpingSomeoneElse: [
        'Assist children and elderly passengers out of tilted doors safely and report coach number and trapped passengers to RPF / 139 / 112.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Gather at clear ground well beside the track bed so railway Accident Relief Trains (ART) and medical vans have full access.',
      ],
    },
    whenToContactEmergency:
      'Call 139 (Indian Railways Helpline) and 112 immediately with train number, nearest station, or track mast kilometre number.',
    recommendedHelplines: ['139 (Indian Railways Helpline)', '112 (Unified Emergency)', '108 (Ambulance)'],
    officialReferences: ['Indian Railways Disaster Management Plan', 'NDMA'],
    relatedSlugs: ['crowd-crush-stampedes', 'serious-electric-shocks'],
  },
  {
    id: 27,
    slug: 'aircraft-emergencies',
    title: 'Aircraft emergencies',
    category: 'transport',
    shortDescription: 'Cabin brace positions, 90-second evacuation discipline, and leaving all cabin baggage behind.',
    keywords: ['aircraft', 'plane', 'flight', 'cabin', 'brace', 'evacuation', 'dgca'],
    iconKey: 'aircraft',
    whatIsHappening:
      'Runway excursions, cabin smoke, depressurisation, or emergency landings require rapid, unobstructed cabin evacuation within seconds.',
    howToRecognise: [
      'Cabin crew commands ("Brace! Brace!"), oxygen masks dropping, or smoke/fire outside fuselage windows.',
    ],
    before: {
      preparednessTips: [
        'Count the exact number of seat rows to both the nearest front and rear emergency exits every time you board, and keep shoes on during take-off and landing.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Adopt the brace position as instructed by crew and tighten your seatbelt low across your hips.',
        'If oxygen masks drop, secure YOUR OWN mask first before helping children or companions.',
        'On "Evacuate!", leave ALL bags behind, jump cleanly onto evacuation slides with arms crossed, and run well clear of the aircraft upwind.',
      ],
      whatNotToDo: [
        'NEVER open overhead bins or carry cabin luggage down an evacuation slide—it blocks exits and punctures slides.',
        'Do not open a cabin door if smoke or fire is visible outside that window.',
      ],
      helpingSomeoneElse: [
        'Help clear the bottom of slides quickly and guide fellow passengers well away from the runway and fuel smell.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Remain at the airport emergency assembly point for headcount and medical screening.',
      ],
    },
    whenToContactEmergency:
      'Follow Airport Rescue & Fire Fighting (ARFF) crew instructions; call 112 only if witnessing an off-airport crash outside perimeter.',
    recommendedHelplines: ['112 (Unified Emergency)', 'Airport Emergency Control'],
    officialReferences: ['DGCA Civil Aviation Requirements (Cabin Safety)', 'NDMA'],
    relatedSlugs: ['building-house-fires', 'burns-scalds'],
  },
  {
    id: 28,
    slug: 'boat-capsizing-drowning',
    title: 'Boat capsizing and drowning',
    category: 'transport',
    shortDescription: 'Safe Reach-Throw-Row rescue without becoming a second victim, and lifejacket survival.',
    keywords: ['boat', 'ferry', 'capsizing', 'drowning', 'water rescue', 'river', 'lake'],
    iconKey: 'boat',
    whatIsHappening:
      'Overloaded country boats, sudden squalls, or panicked passengers shifting to one side cause vessels to capsize rapidly in rivers, reservoirs, or coastal waters.',
    howToRecognise: [
      'Water shipping over gunwales, heavy listing to one side, panic aboard, or a person struggling silently upright in water (instinctive drowning response).',
    ],
    before: {
      preparednessTips: [
        'Refuse to board visibly overloaded ferries or boats lacking lifejackets, especially during monsoon currents or dusk.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'If a boat capsizes: stay calm, hold onto the overturned hull or any floating object (jerrycans, wooden planks) rather than swimming long distances in heavy clothes.',
        'From shore or safe boat, follow Reach–Throw–Row: reach with a long pole/stick, throw a lifebuoy, rope, or sealed empty plastic bottle/jerrycan.',
      ],
      whatNotToDo: [
        'NEVER jump into deep or fast-moving water to grab a panicked drowning person unless trained in water rescue—they instinctively pull rescuers under.',
        'Do not crowd onto one side of a boat.',
      ],
      helpingSomeoneElse: [
        'Once a victim is pulled ashore, check responsiveness and breathing, call 112 / 108 immediately, and begin CPR (with rescue breaths if trained, as drowning is hypoxic arrest).',
      ],
    },
    after: {
      whatToDoAfter: [
        'Even if a rescued person appears fine after coughing up water, seek hospital assessment for secondary aspiration complications.',
      ],
    },
    whenToContactEmergency:
      'Call 112 / 108 (and Coast Guard 1554 at sea) immediately for boat capsizing or near-drowning.',
    recommendedHelplines: ['112 (Unified Emergency)', '108 (Ambulance)', '1554 (Indian Coast Guard)'],
    officialReferences: ['NDMA Flood & Boat Safety Advisories', 'Indian Red Cross First Aid'],
    sharedGuidanceNote: 'Serves as the unified water-rescue and drowning protocol shared with Scenario 44 (Drowning).',
    sharedProtocolSlug: 'drowning',
    relatedSlugs: ['drowning', 'floods-urban-flash', 'cyclones-storm-surges'],
  },
  {
    id: 29,
    slug: 'crowd-crush-stampedes',
    title: 'Crowd crush and stampedes',
    category: 'transport',
    shortDescription: 'Surviving dense crowd waves, rib-cage protection posture, diagonal escape, and fall prevention.',
    keywords: ['stampede', 'crowd crush', 'railway bridge', 'bottleneck', 'compression'],
    iconKey: 'crowd',
    whatIsHappening:
      'When crowd density exceeds 4–5 persons per square metre at bottlenecks, shockwaves can lift or knock people off their feet, causing deadly compressive asphyxia.',
    howToRecognise: [
      'Forward movement stalls while inflow continues from behind; shoulder-to-shoulder contact leaves no room to raise arms easily.',
    ],
    before: {
      preparednessTips: [
        'Arrive early at major stations or venues, identify alternate exits upon entry, and avoid bottlenecks near narrow stairs or gates.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Keep hands raised in front of your chest (boxer posture) to preserve breathing space around your rib cage.',
        'Go with the flow momentum—do not fight head-on against a crowd surge; angle diagonally toward a safe side edge between lulls.',
        'Stay upright at all costs; abandon dropped shoes, phones, or bags immediately.',
      ],
      whatNotToDo: [
        'NEVER bend down to pick up dropped items.',
        'Do not push directly against oncoming waves or climb unstable barricades.',
      ],
      helpingSomeoneElse: [
        'If someone falls ahead, shout clearly to people behind to halt momentum, shield them briefly, and lift them upright together while alerting police/RPF.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Move to clear open dispersal space and check companions for chest pain, breathing trouble, or fractures.',
      ],
    },
    whenToContactEmergency:
      'Call 112 (or 139 at railway stations) immediately if crowd bottlenecks build dangerously or anyone is crushed/unconscious.',
    recommendedHelplines: ['112 (Unified Emergency)', '139 (Railways)', '108 (Ambulance)'],
    officialReferences: ['NDMA Managing Crowd at Events and Venues Guidelines'],
    relatedSlugs: ['festival-gathering-emergencies', 'railway-accidents'],
  },
  {
    id: 30,
    slug: 'festival-gathering-emergencies',
    title: 'Festival and public gathering emergencies',
    category: 'transport',
    shortDescription: 'Mela, procession, and pandal safety: fire exits, electrical clearances, and family rally points.',
    keywords: ['festival', 'pandal', 'mela', 'gathering', 'procession', 'firework'],
    iconKey: 'festival',
    whatIsHappening:
      'Temporary marquees (pandals), fireworks, dense religious queues, and improvised wiring heighten risks of fast tent fires, electrocution, and queue surges.',
    howToRecognise: [
      'Single narrow exit gates blocked by vendors, sparking decorative lighting on cloth canopies, or sudden rumour-driven queue surges.',
    ],
    before: {
      preparednessTips: [
        'Agree on a clear outside meeting landmark with family and write an emergency contact slip inside children’s pockets.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Note two clear exits upon entering any pandal or stadium; avoid dead-end barriers.',
        'If sparks or smoke appear in cloth canopies, move immediately away from tent fabric and supporting bamboo/metal poles toward open ground.',
      ],
      whatNotToDo: [
        'Do not spread unverified rumours ("wire snapped!", "gate closed!") loudly into dense queues.',
        'Do not lean against metal barricades wrapped with decorative wiring during rain.',
      ],
      helpingSomeoneElse: [
        'Take separated children directly to the uniformed police/volunteer Lost & Found booth rather than wandering into dense crowds.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Exit steadily along wide perimeter avenues after events conclude rather than rushing the first gate.',
      ],
    },
    whenToContactEmergency:
      'Alert on-site police/medical posts immediately or dial 112 / 101 / 108.',
    recommendedHelplines: ['112 (Unified Emergency)', '101 (Fire)', '1098 (Childline)'],
    officialReferences: ['NDMA Crowd Management Guidelines', 'State Fire Pandal Safety Norms'],
    relatedSlugs: ['crowd-crush-stampedes', 'building-house-fires'],
  },
  {
    id: 31,
    slug: 'explosions-bomb-threats',
    title: 'Explosions and suspected bomb threats',
    category: 'transport',
    shortDescription: 'Handling unattended suspicious objects safely, blast-zone clearing, and secondary-device awareness.',
    keywords: ['explosion', 'blast', 'bomb threat', 'suspicious bag', 'unattended'],
    iconKey: 'explosion',
    whatIsHappening:
      'Unattended suspicious packages or sudden blasts cause blast pressure waves, shattering glass hazards, structural collapse, and possible secondary devices.',
    howToRecognise: [
      'Unclaimed bag/package in a public transit zone with exposed wires/ticking/unusual odour, or a sudden blast followed by falling glass and dust.',
    ],
    before: {
      preparednessTips: [
        'Stay observant in transit hubs and report genuinely unclaimed packages to security rather than touching them.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'If you spot a suspicious unattended object: DO NOT touch, shake, or open it; move away calmly and inform police/station staff or call 112 from a safe distance.',
        'If an explosion occurs: drop flat behind solid cover immediately to avoid flying glass/shrapnel, then evacuate quickly away from windows and vehicles.',
        'Move well clear of the blast perimeter (watch for structural instability and secondary hazards).',
      ],
      whatNotToDo: [
        'Never crowd around a blast site or suspicious object to film videos.',
        'Do not use radios or phones right beside a suspected explosive device.',
      ],
      helpingSomeoneElse: [
        'Guide dazed bystanders away from shattered glass facades and apply firm direct pressure on severe bleeding once in cover.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Keep access lanes clear for Bomb Disposal Squads, fire tenders, and ambulances.',
      ],
    },
    whenToContactEmergency:
      'Call 112 immediately from a safe distance away from suspicious objects or blast zones.',
    recommendedHelplines: ['112 (Unified Emergency)', '100 (Police)', '108 (Ambulance)'],
    officialReferences: ['Ministry of Home Affairs / Police Public Vigilance Advisories', 'NDMA'],
    relatedSlugs: ['building-collapse', 'severe-bleeding', 'crowd-crush-stampedes'],
  },
];
