import type { EmergencyGuide } from './types';

export const categoryBGuides: EmergencyGuide[] = [
  {
    id: 14,
    slug: 'building-house-fires',
    title: 'Building and house fires',
    category: 'industrial',
    shortDescription: 'Immediate fire containment, smoke-layer crawling, door heat checks, and safe evacuation.',
    keywords: ['fire', 'smoke', 'building fire', 'house fire', 'stairwell', '101'],
    iconKey: 'fire',
    whatIsHappening:
      'Uncontrolled combustion inside homes, apartments, or workplaces produces lethal toxic smoke, carbon monoxide, and rapid heat buildup faster than visible flames.',
    howToRecognise: [
      'Smell of burning plastic, rubber, or wood, visible haze near ceilings, smoke alarm sounding, or warm door panels.',
    ],
    before: {
      preparednessTips: [
        'Keep staircases, fire exits, and apartment corridors completely unobstructed—never store cycles or gas cylinders on landings.',
        'Install photoelectric smoke alarms outside bedrooms and keep an ABC dry powder fire extinguisher accessible.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Alert occupants immediately, trigger the nearest fire alarm call point, and evacuate via stairs—never wait for unverified floor confirmation.',
        'Test closed doors with the back of your hand before opening; if hot, keep closed and seal gaps with damp cloth.',
        'Crawl low under smoke layers where air is cooler and cleaner, closing doors behind you to slow fire spread.',
      ],
      whatNotToDo: [
        'Never use passenger lifts or escalators during a fire.',
        'Never stop to collect bags, laptops, or valuables.',
        'Never re-enter a burning building once outside.',
      ],
      helpingSomeoneElse: [
        'Assist children, elderly residents, or injured colleagues down stairwells or to a protected refuge landing, and immediately report their exact floor to fire crews.',
        'If someone’s clothes catch fire: Stop, Drop to the ground, and Roll while covering the face.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Wait at the designated outdoor assembly point clear of glass facades until Fire Services declare the building safe.',
      ],
    },
    whenToContactEmergency:
      'Call 112 or 101 immediately from a safe location outside the smoke zone, giving exact building address, floor, and whether anyone remains inside.',
    recommendedHelplines: ['112 (Unified Emergency)', '101 (Fire Service)', '108 (Ambulance)'],
    officialReferences: ['NDMA Fire Safety Guidelines', 'National Building Code (NBC) Part IV', 'State Fire Services'],
    relatedSlugs: ['electrical-fires-shocks', 'lpg-gas-leaks', 'burns-scalds'],
  },
  {
    id: 15,
    slug: 'electrical-fires-shocks',
    title: 'Electrical fires and electric shocks',
    category: 'industrial',
    shortDescription: 'Safe power isolation, Class C/CO2 extinguishing principles, and shock rescue without touching live current.',
    keywords: ['electrical fire', 'short circuit', 'electric shock', 'mcb', 'electrocution'],
    iconKey: 'electric',
    whatIsHappening:
      'Overloaded circuits, frayed insulation, or water contact with live wiring causes arcing, equipment fires, or dangerous electric current passing through the human body.',
    howToRecognise: [
      'Crackling sounds inside switchboards, burning insulation smell, flickering lights, or a person frozen/collapsed near a live appliance or fallen wire.',
    ],
    before: {
      preparednessTips: [
        'Install RCCB/ELCB earth-leakage circuit breakers and label the main MCB clearly for all household members.',
        'Avoid daisy-chaining high-load appliances (heaters, irons, ACs) onto cheap multi-plugs.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'For an electrical fire or shock: FIRST switch off the main MCB / power supply before approaching.',
        'If flames are small and power is confirmed OFF, use a CO2 or dry chemical powder (ABC) extinguisher—or smother cautiously.',
        'If power cannot be shut off and someone is stuck to a low-voltage domestic wire, stand on dry non-conductive material (dry wooden board/rubber mat) and push the wire away using a completely dry wooden broom handle.',
      ],
      whatNotToDo: [
        'NEVER throw water on a live electrical fire or energised switchboard.',
        'NEVER touch an electrocuted person with bare hands while current is still live.',
        'NEVER approach fallen high-voltage overhead cables (stay at least 10 metres away; call utility and 112).',
      ],
      helpingSomeoneElse: [
        'Once the victim is safely disconnected from power, call 112 / 108 immediately, check breathing, and begin CPR if unresponsive and not breathing.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Have a licensed electrician inspect damaged wiring and replace tripped breakers before restoring mains power.',
      ],
    },
    whenToContactEmergency:
      'Call 112 / 101 / 108 immediately for any switchboard fire, high-voltage downed line, or electric shock causing burns or unconsciousness.',
    recommendedHelplines: ['112 (Unified Emergency)', '101 (Fire)', '108 (Medical)'],
    officialReferences: ['Central Electricity Authority (CEA) Safety Regulations', 'NDMA'],
    sharedGuidanceNote: 'Shares core electrical isolation and shock-rescue safety protocol with Scenario 46 (Serious electric shocks).',
    sharedProtocolSlug: 'serious-electric-shocks',
    relatedSlugs: ['serious-electric-shocks', 'building-house-fires', 'floods-urban-flash'],
  },
  {
    id: 16,
    slug: 'lpg-gas-leaks',
    title: 'LPG and cooking-gas leaks',
    category: 'industrial',
    shortDescription: 'Ventilation without sparks, regulator shut-off, and avoiding electrical switches during gas leaks.',
    keywords: ['lpg', 'gas leak', 'cylinder', 'cooking gas', '1906', 'png'],
    iconKey: 'gas',
    whatIsHappening:
      'Leaking LPG (heavier than air) accumulates near floors and can ignite explosively from the tiniest electrical switch spark, mobile ring/flash, or open flame.',
    howToRecognise: [
      'Distinct pungent ethyl-mercaptan odour (rotten cabbage smell) or hissing sound near cylinder regulator, rubber hose, or PNG pipeline.',
    ],
    before: {
      preparednessTips: [
        'Use ISI-marked Suraksha hoses, keep cylinders upright in ventilated kitchens, and turn off the regulator knob every night.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Turn off the cylinder regulator knob or PNG isolation valve immediately (clockwise to OFF).',
        'Open all doors and windows wide to disperse gas at floor level.',
        'Evacuate everyone calmly outdoors until the smell completely clears.',
      ],
      whatNotToDo: [
        'DO NOT turn ANY electrical switch, fan, exhaust fan, light, doorbell, or refrigerator ON or OFF—switching causes internal sparks.',
        'DO NOT light matches, lighters, incense, or use phones inside the gas-filled room.',
      ],
      helpingSomeoneElse: [
        'Keep children, elderly, and neighbours clear of the house and call the LPG emergency helpline (1906) from outside.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Do not reconnect appliances or switch on lights until an authorised gas technician replaces faulty washers/hoses and declares the kitchen safe.',
      ],
    },
    whenToContactEmergency:
      'Call 1906 (National LPG Emergency Helpline) from outside the building, or 112 / 101 if gas cannot be shut off or ignition occurs.',
    recommendedHelplines: ['1906 (LPG Emergency Helpline India)', '112 (Unified Emergency)', '101 (Fire)'],
    officialReferences: ['Ministry of Petroleum & Natural Gas / PESO LPG Safety Guidelines', 'NDMA'],
    relatedSlugs: ['building-house-fires', 'earthquakes', 'burns-scalds'],
  },
  {
    id: 17,
    slug: 'chemical-industrial-leaks',
    title: 'Chemical and industrial leaks',
    category: 'industrial',
    shortDescription: 'Crosswind evacuation, shelter-in-place sealing, and eye/skin decontamination basics.',
    keywords: ['chemical', 'gas leak', 'industrial', 'factory', 'toxic', 'hazmat', 'chlorine', 'ammonia'],
    iconKey: 'chemical',
    whatIsHappening:
      'Accidental release of toxic industrial gases or volatile chemicals (such as ammonia, chlorine, or solvent vapours) creates drifting toxic plumes that irritate airways, eyes, and skin.',
    howToRecognise: [
      'Pungent chemical odour, visible vapour cloud, sudden eye watering, coughing, or industrial facility siren alerts.',
    ],
    before: {
      preparednessTips: [
        'Know prevailing wind directions and emergency sirens if living near industrial corridors or highway chemical transport routes.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Check wind direction: if moving outdoors, evacuate CROSSWIND (perpendicular to the wind) and slightly uphill—never downwind.',
        'If authorities advise Shelter-in-Place: go inside an interior room, close all doors/windows, switch off ACs/exhaust fans, and seal door gaps with wet towels.',
        'Cover nose and mouth with a damp cloth (not a substitute for clean air, only a brief particle/vapour buffer while moving to clean air).',
      ],
      whatNotToDo: [
        'Do not walk toward an overturned chemical tanker or smoke plume to look or film.',
        'Do not run ACs or ventilation fans that draw outdoor fumes inside.',
      ],
      helpingSomeoneElse: [
        'If eyes or skin were splashed by chemicals, flush continuously with clean running water for at least 15–20 minutes while removing contaminated outer clothes.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Do not consume open food or water exposed to chemical fallout; await official clearance before returning.',
      ],
    },
    whenToContactEmergency:
      'Call 112 or District Emergency Control (1077) immediately with location, wind direction, and visible tanker placards if seen safely from afar.',
    recommendedHelplines: ['112 (Unified Emergency)', '1077 (District Emergency)', '108 (Medical)'],
    officialReferences: ['NDMA Chemical Disasters (Industrial) Guidelines', 'NDRF CBRN Protocols'],
    relatedSlugs: ['lpg-gas-leaks', 'poisoning', 'nuclear-radiological'],
  },
  {
    id: 18,
    slug: 'nuclear-radiological',
    title: 'Nuclear and radiological emergencies',
    category: 'industrial',
    shortDescription: 'Time-Distance-Shielding principles, indoor sheltering, and AERB/NDMA public instructions.',
    keywords: ['nuclear', 'radiation', 'radiological', 'aerb', 'fallout', 'shelter'],
    iconKey: 'radiation',
    whatIsHappening:
      'An accidental release of radioactive material from a facility or orphan medical/industrial source exposes nearby areas to radiation or airborne contamination.',
    howToRecognise: [
      'Official AERB / NDMA / District Administration alerts, or warning trefoil symbols on damaged industrial/medical containers.',
    ],
    before: {
      preparednessTips: [
        'Follow official district emergency preparedness plans if residing within emergency planning zones of nuclear installations.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Apply Time, Distance, and Shielding: move promptly inside a thick-walled concrete/brick building, away from windows, preferably to an interior ground-floor or basement room.',
        'Shut off all ACs, fans, and ventilation intakes; close and seal windows.',
        'If outdoors during fallout, gently remove outer clothing (seal in a plastic bag), shower with soap and lukewarm water (no conditioner), and put on clean clothes.',
      ],
      whatNotToDo: [
        'NEVER take potassium iodide tablets unless specifically instructed by public health authorities.',
        'Do not handle unmarked metallic cylinders or glowing/warm industrial capsules found in scrap yards.',
      ],
      helpingSomeoneElse: [
        'Guide outdoor workers indoors and tune to All India Radio / official SMS broadcasts for evacuation or shelter orders.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Consume only sealed bottled water and packaged foods until authorities certify local crops and water supplies.',
      ],
    },
    whenToContactEmergency:
      'Call 112 and report suspected orphan radioactive sources immediately to District Administration and AERB.',
    recommendedHelplines: ['112 (Unified Emergency)', '1078 (NDMA)', '022-25990655 (AERB Emergency Control — verify local listing)'],
    officialReferences: ['NDMA Management of Nuclear & Radiological Emergencies', 'Atomic Energy Regulatory Board (AERB)'],
    expertReviewNote: 'Medical countermeasures (e.g., iodine prophylaxis) must only be administered on explicit public-health authority instruction.',
    relatedSlugs: ['chemical-industrial-leaks', 'explosions-bomb-threats'],
  },
  {
    id: 19,
    slug: 'building-collapse',
    title: 'Building collapse',
    category: 'industrial',
    shortDescription: 'Surviving structural entrapment, signalling rescuers without shouting continuously, and avoiding unstable ruins.',
    keywords: ['building collapse', 'rubble', 'trapped', 'ndrf', 'structural'],
    iconKey: 'collapse',
    whatIsHappening:
      'Structural failure from foundation settlement, monsoon waterlogging, unsafe renovation, or tremors causes slabs and masonry walls to pancake rapidly.',
    howToRecognise: [
      'Sudden loud cracking sounds, widening diagonal wall cracks, plaster flaking heavily, jammed doors, or visible column tilting.',
    ],
    before: {
      preparednessTips: [
        'Report severe structural cracks or water seepage in old buildings immediately to municipal engineers.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'If warning cracks appear and exit is clear, evacuate immediately without stopping for belongings.',
        'If trapped under debris: cover mouth and nose with cloth against dust, protect head, and stay calm.',
        'Tap rhythmically on pipes or walls (or blow a whistle) so NDRF acoustic/canine teams can locate you rather than shouting continuously and inhaling dust.',
      ],
      whatNotToDo: [
        'Do not light matches or lighters inside rubble (gas lines may be ruptured).',
        'Do not pull out structural beams or shift large slabs randomly.',
      ],
      helpingSomeoneElse: [
        'Keep onlookers well back from unstable ruins, shut off exterior gas/power mains if safe, and brief arriving NDRF/fire crews on occupant counts.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Do not enter partially collapsed structures; wait for professional structural shoring and urban search-and-rescue teams.',
      ],
    },
    whenToContactEmergency:
      'Call 112 / 101 immediately with exact building location and estimated occupants inside.',
    recommendedHelplines: ['112 (Unified Emergency)', '101 (Fire)', '1078 (NDMA)'],
    officialReferences: ['NDRF Collapsed Structure Search & Rescue (CSSR)', 'NDMA'],
    relatedSlugs: ['earthquakes', 'severe-bleeding'],
  },
  {
    id: 20,
    slug: 'dam-failure-water-release',
    title: 'Dam failure and sudden water release',
    category: 'industrial',
    shortDescription: 'Responding to spillway sirens, downstream surge warnings, and rapid high-ground movement.',
    keywords: ['dam', 'spillway', 'reservoir', 'cwc', 'water release', 'surge'],
    iconKey: 'dam',
    whatIsHappening:
      'Emergency spillway gate openings or structural embankment breaches unleash fast-moving walls of water down downstream river valleys.',
    howToRecognise: [
      'Dam warning sirens, loudspeaker announcements along riverbanks, or sudden roaring water carrying mud and timber downstream.',
    ],
    before: {
      preparednessTips: [
        'Know your village or ward elevation relative to local river floodplains and pre-identified high-ground shelters.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Move immediately perpendicular away from the river channel toward high ground—do not wait to see the water wall.',
        'Abandon vehicles if water blocks downstream bridges.',
      ],
      whatNotToDo: [
        'Never stay on river sandbars, check dams, or low bridges when spillway sirens sound.',
      ],
      helpingSomeoneElse: [
        'Alert upstream/downstream farmers, herders, and riverside camps immediately.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Remain on elevated terrain until CWC and district officials confirm river levels have receded safely.',
      ],
    },
    whenToContactEmergency:
      'Call 112 or 1077 immediately if communities are cut off along river channels.',
    recommendedHelplines: ['112 (Unified Emergency)', '1077 (District Emergency)', '1070 (SDMA)'],
    officialReferences: ['Central Water Commission (CWC) Dam Safety Protocol', 'NDMA'],
    relatedSlugs: ['floods-urban-flash', 'cloudbursts'],
  },
  {
    id: 21,
    slug: 'forest-fires',
    title: 'Forest fires',
    category: 'industrial',
    shortDescription: 'Moving downhill/upwind away from pine-belt fires and avoiding smoke-trapped roads.',
    keywords: ['forest fire', 'wildfire', 'jungle', 'chir pine', 'smoke', 'fsi'],
    iconKey: 'forestfire',
    whatIsHappening:
      'Dry leaf litter, pine needles, and summer winds accelerate surface and crown fires across hillsides and forest fringes.',
    howToRecognise: [
      'Thick woodsmoke smell, drifting ash, orange glow on ridges, and sudden wildlife movement toward roads.',
    ],
    before: {
      preparednessTips: [
        'Maintain a cleared firebreak free of dry pine needles and brush around forest-edge cottages.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Evacuate early away from the fire front—move downhill or into cleared/burned ground, keeping upwind of smoke.',
        'If in a vehicle on a smoke-choked forest road, close windows, switch AC to recirculate, turn headlights on, and drive cautiously away from the fire.',
      ],
      whatNotToDo: [
        'Never run uphill ahead of an upslope forest fire (fires race steeply uphill).',
        'Do not stop along roadside ridge crests to film flames.',
      ],
      helpingSomeoneElse: [
        'Report forest smoke plumes promptly to Forest Department controls or 112 with nearest landmark.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Watch for smouldering roots, weakened burnt trees, and rolling stones on burnt slopes.',
      ],
    },
    whenToContactEmergency:
      'Call 112 or State Forest Fire Helpline (e.g., 1926 in several states) immediately if fire approaches habitations or highways.',
    recommendedHelplines: ['112 (Unified Emergency)', '101 (Fire)', '1077 (District Control)'],
    officialReferences: ['NDMA Forest Fire Management Guidelines', 'Forest Survey of India (FSI)'],
    relatedSlugs: ['village-agricultural-fires', 'building-house-fires'],
  },
  {
    id: 22,
    slug: 'village-agricultural-fires',
    title: 'Village and agricultural fires',
    category: 'industrial',
    shortDescription: 'Protecting thatched roofs, haystacks, and standing crops from summer sparks and wind-driven fire.',
    keywords: ['village fire', 'crop fire', 'haystack', 'thatch', 'rural', 'wheat'],
    iconKey: 'villagefire',
    whatIsHappening:
      'Harvest-season sparks from transformers, threshers, or unattended embers ignite dry crop stalks, haystacks, and thatched roofs rapidly under hot summer winds.',
    howToRecognise: [
      'Sudden crackling smoke from field boundaries, sparking overhead farm lines, or burning embers carried downwind.',
    ],
    before: {
      preparednessTips: [
        'Store haystacks and dry fodder well away from cooking hearths and overhead electrical lines, and keep sand buckets and water drums ready during harvest.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Evacuate people and untether livestock immediately to upwind open ground.',
        'Have electricity supply to the feeder isolated if arcing lines sparked the crop fire.',
        'Create a cleared dirt firebreak ahead of low grass fires only if safe and upwind.',
      ],
      whatNotToDo: [
        'Do not dash into burning huts to rescue grain sacks or fodder.',
        'Do not throw water near fallen farm transformer wires.',
      ],
      helpingSomeoneElse: [
        'Organise neighbours to form clear access paths for rural fire tenders and care for children and livestock upwind.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Douse smouldering ash piles thoroughly with water or soil so gusts do not re-ignite fires at night.',
      ],
    },
    whenToContactEmergency:
      'Call 112 or 101 immediately with village name, panchayat landmark, and nearest approach road.',
    recommendedHelplines: ['112 (Unified Emergency)', '101 (Fire Service)'],
    officialReferences: ['State Fire & Emergency Services Rural Guidelines', 'NDMA'],
    relatedSlugs: ['forest-fires', 'drought-water-scarcity'],
  },
  {
    id: 23,
    slug: 'mine-fires-flooding',
    title: 'Mine fires and mine flooding',
    category: 'industrial',
    shortDescription: 'Underground toxic gas awareness, self-rescuer use, and DGMS-aligned surface evacuation.',
    keywords: ['mine fire', 'mine flooding', 'coal', 'carbon monoxide', 'dgms', 'underground'],
    iconKey: 'mine',
    whatIsHappening:
      'Spontaneous coal heating, methane ignition, or sudden water inrush from adjacent flooded workings threatens underground miners and subsidence-prone surface colonies.',
    howToRecognise: [
      'Mine siren/stink-agent (ethyl mercaptan) warning, sudden change in ventilation airflow, CO detector alarm, or surface ground subsidence cracks.',
    ],
    before: {
      preparednessTips: [
        'Workers must carry inspected self-contained self-rescuers (SCSR) and know secondary escapeways per DGMS protocols.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Underground personnel: don self-rescuer immediately on gas/smoke warning, follow marked intake-air escapeways per Mines Rescue rules, and report to shaft/incline.',
        'Surface residents near subsidence zones: evacuate cracked houses immediately and stay clear of steaming vents.',
      ],
      whatNotToDo: [
        'Never enter unventilated underground headings or abandoned mine openings to attempt unequipped rescues.',
      ],
      helpingSomeoneElse: [
        'Alert Mines Rescue Station and 112 immediately; maintain strict headcount at the mine portal.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Follow Directorate General of Mines Safety (DGMS) and Mines Rescue Team clearance before re-entering surface structures.',
      ],
    },
    whenToContactEmergency:
      'Call 112 and the statutory Mines Rescue Station immediately upon any underground smoke, gas alarm, or water inrush.',
    recommendedHelplines: ['112 (Unified Emergency)', '101 (Fire)', 'Mine Rescue Control Room'],
    officialReferences: ['Directorate General of Mines Safety (DGMS) Guidelines', 'NDMA'],
    relatedSlugs: ['chemical-industrial-leaks', 'building-collapse'],
  },
  {
    id: 24,
    slug: 'oil-spills',
    title: 'Oil spills',
    category: 'industrial',
    shortDescription: 'Preventing ignition, avoiding toxic hydrocarbon fumes, and reporting coastal or road tanker spills.',
    keywords: ['oil spill', 'fuel', 'diesel', 'petrol', 'tanker', 'coast guard', 'marine'],
    iconKey: 'oil',
    whatIsHappening:
      'Ruptured highway fuel tankers, pipeline leaks, or coastal vessel spills release flammable hydrocarbons and toxic vapours onto roads, drains, or beaches.',
    howToRecognise: [
      'Strong petrol/diesel odour, iridescent sheen on water or roads, overturned fuel tanker, or dark slick washing ashore.',
    ],
    before: {
      preparednessTips: [
        'Keep emergency distances clear around fuel depots and highways carrying hazardous cargo.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Move upwind at least 100+ metres away from spilled petrol/diesel tankers immediately.',
        'Eliminate all ignition sources—stop vehicles, shut off engines, and keep onlookers clear.',
      ],
      whatNotToDo: [
        'NEVER collect leaking petrol/diesel in buckets from overturned road tankers—static sparks cause catastrophic fireballs.',
        'Do not smoke, light matches, or use bare camera flashes near fuel vapours.',
        'Do not wade into coastal oil slicks or handle oiled wildlife without protective equipment.',
      ],
      helpingSomeoneElse: [
        'Keep traffic and curious bystanders far back upwind and call 112 / 101 / Indian Coast Guard (for marine spills).',
      ],
    },
    after: {
      whatToDoAfter: [
        'Wash accidental skin contact thoroughly with soap and water and allow hazmat/municipal teams to remediate drains.',
      ],
    },
    whenToContactEmergency:
      'Call 112 / 101 for highway or pipeline fuel spills, and 1554 (Indian Coast Guard) for coastal marine oil slicks.',
    recommendedHelplines: ['112 (Unified Emergency)', '101 (Fire)', '1554 (Coast Guard Marine)'],
    officialReferences: ['National Oil Spill Disaster Contingency Plan (NOS-DCP)', 'NDMA'],
    relatedSlugs: ['chemical-industrial-leaks', 'road-accidents'],
  },
];
