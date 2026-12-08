export interface SafetyModule {
  id: string;
  title: string;
  summary: string;
  keyPoints: string[];
  checklistItems?: Array<{ id: string; label: string }>;
  officialSource: string;
}

export interface EmergencyContactItem {
  number: string;
  service: string;
  whenToUse: string;
  dialHref?: string;
}

export const SAFETY_LIBRARY_MODULES: SafetyModule[] = [
  {
    id: 'emergency-kits',
    title: 'Emergency Preparedness Kits (72-Hour Go-Bag)',
    summary:
      'A ready-to-grab household emergency bag lets families evacuate calmly within minutes without searching drawers during smoke, floods, or tremors.',
    keyPoints: [
      'Pack at least 3 litres of clean drinking water per person for immediate transit plus dry, non-perishable rations (roasted chana, biscuits, ORS packets).',
      'Keep copies of Aadhaar, insurance, bank passbooks, property deeds, and prescriptions inside a sealed waterproof pouch.',
      'Include a hand-crank or battery torch, spare batteries, power bank, whistle (for signalling if trapped), N95/dust masks, and basic first-aid items.',
      'Rotate water, batteries, and essential daily medicines every 6 months so nothing expires.',
    ],
    checklistItems: [
      { id: 'kit-water', label: 'Bottled drinking water & ORS packets' },
      { id: 'kit-docs', label: 'Waterproof pouch with ID & medical prescriptions' },
      { id: 'kit-torch', label: 'LED torch, spare batteries & charged power bank' },
      { id: 'kit-whistle', label: 'Emergency whistle & dust masks' },
      { id: 'kit-firstaid', label: 'Sterile gauze, antiseptic, bandages & essential meds' },
      { id: 'kit-cash', label: 'Small denomination cash & spare house/vehicle keys' },
    ],
    officialSource: 'NDMA Family Emergency Kit Guidelines',
  },
  {
    id: 'family-plans',
    title: 'Family Emergency Plans',
    summary:
      'During local network outages or school/office separation, pre-agreed meeting points and out-of-city contacts prevent frantic backtracking into hazard zones.',
    keyPoints: [
      'Select two meeting spots: one immediately outside your home/building (for fire) and one open neighbourhood landmark (for earthquakes or floods).',
      'Designate one out-of-state relative as a single family check-in contact—SMS often goes through when local voice circuits jam.',
      'Assign clear roles: who shuts off the main MCB and LPG valve, who carries the Go-Bag, and who assists elderly parents, infants, or pets.',
      'Keep a physical card with family phone numbers and blood groups inside children’s schoolbags.',
    ],
    officialSource: 'NDMA & NIDM Household Resilience Handbook',
  },
  {
    id: 'evacuation-preparation',
    title: 'Evacuation Preparation',
    summary:
      'Early, orderly departure ahead of peak cyclone winds, dam releases, or rising floods saves lives and keeps emergency corridors unobstructed.',
    keyPoints: [
      'Leave early in daylight whenever IMD/SDMA evacuation advisories are issued rather than waiting to see peak conditions.',
      'Shut off the main electrical MCB, LPG cylinder regulator, and water inlet before locking doors.',
      'Wear sturdy closed shoes and full-coverage cotton clothing—never evacuate barefoot or in loose slippers.',
      'Follow marked municipal routes; never drive into flooded underpasses or narrow coastal roads.',
    ],
    officialSource: 'NDMA Evacuation & Shelter Guidelines',
  },
  {
    id: 'first-aid-awareness',
    title: 'Basic First-Aid Awareness',
    summary:
      'Safe bystander care stabilises breathing, bleeding, and burns while awaiting trained paramedics—without applying harmful home myths.',
    keyPoints: [
      'Check scene safety first (power off, traffic clear, fire clear) before approaching an injured person.',
      'Stop severe bleeding with firm direct pressure using clean cloth; never pull out embedded objects.',
      'Cool thermal burns under cool running tap water for 20 minutes—never apply toothpaste, ice, butter, or oil.',
      'Learn hands-only CPR and recovery position through certified Indian Red Cross or St. John Ambulance training.',
    ],
    officialSource: 'Indian Red Cross Society & St. John Ambulance India',
  },
  {
    id: 'fire-safety',
    title: 'Fire Safety Awareness',
    summary:
      'Modern synthetic furniture releases dense toxic smoke in minutes; early detection, closed fire doors, and clear stairwells save lives.',
    keyPoints: [
      'Keep apartment stairwells, refuge balconies, and fire exits completely clear of furniture, cycles, and storage.',
      'Know the location of manual fire alarm call points and ABC/CO2 extinguishers in your building.',
      'Always test a closed door with the back of your hand before opening, stay low below smoke, and never use passenger lifts.',
      'Turn off LPG regulators at night and never water-douse an energised electrical panel or cooking-oil pan fire.',
    ],
    officialSource: 'National Building Code (NBC) Part IV & State Fire Services',
  },
  {
    id: 'flood-preparedness',
    title: 'Flood Preparedness',
    summary:
      'Monsoon urban waterlogging and river swells demand early power isolation, safe drinking water planning, and strict avoidance of hidden drain hazards.',
    keyPoints: [
      'Clear roof gutters, balcony drains, and storm outlets before monsoon onset.',
      'Store drinking water in clean covered containers and keep chlorine tablets or boiling fuel ready.',
      'Never walk or drive through opaque floodwater—dislodged manhole covers and live street poles are invisible.',
    ],
    officialSource: 'NDMA Flood & Urban Flood Guidelines / CWC',
  },
  {
    id: 'earthquake-preparedness',
    title: 'Earthquake Preparedness',
    summary:
      'Buildings and heavy unanchored interiors—not the ground itself—cause most earthquake injuries. Preparation focuses on securing interiors and knowing Drop-Cover-Hold On.',
    keyPoints: [
      'Bolt heavy metal almirahs, tall bookcases, TVs, and water heaters directly to structural walls.',
      'Move heavy items and glass jars to bottom shelves and keep sturdy footwear and a torch beside every bed.',
      'Practise Drop, Cover, and Hold On under sturdy tables and avoid running onto staircases during shaking.',
    ],
    officialSource: 'NDMA Earthquake Preparedness & NIDM',
  },
  {
    id: 'travel-safety',
    title: 'Travel Safety',
    summary:
      'Long highway journeys, monsoon hill routes, crowded rail hubs, and coastal ferries require route awareness and basic vehicle readiness.',
    keyPoints: [
      'Check IMD district weather warnings and highway closure bulletins before driving into hill passes or coastal belts.',
      'Keep a reflective triangle, seatbelt cutter/window hammer, torch, drinking water, and first-aid pouch in vehicles.',
      'On trains and flights, note the nearest two exits immediately upon boarding and keep aisles clear.',
    ],
    officialSource: 'MoRTH, DGCA & Indian Railways Safety Advisories',
  },
  {
    id: 'emergency-contacts',
    title: 'Indian Emergency Contacts Directory',
    summary:
      'Save verified national helpline numbers offline on every family phone and write them beside landline or home noticeboards.',
    keyPoints: [
      '112 is India’s unified Emergency Response Support System (ERSS) connecting Police, Fire, Ambulance, and Disaster response.',
      'Always state your exact location, nearby landmark, nature of emergency, and number of affected people clearly.',
      'Clicking a telephone link on a website opens your phone dialler—it does not dispatch responders until you place the call.',
    ],
    officialSource: 'Ministry of Home Affairs (ERSS-112) & NDMA',
  },
  {
    id: 'disaster-recovery',
    title: 'Disaster Recovery Awareness',
    summary:
      'The hours and days after an emergency carry hidden secondary hazards from weakened structures, contaminated water, live cables, and acute emotional stress.',
    keyPoints: [
      'Wait for official inspection before re-entering flood-undercut or earthquake-cracked structures.',
      'Boil or treat drinking water until municipal quality is confirmed, and watch for displaced snakes or insects.',
      'Document structural or crop damage calmly for official relief verification and seek psychological first aid if distress persists.',
    ],
    officialSource: 'NDMA Post-Disaster Recovery & Psychosocial Care Guidelines',
  },
];

export const INDIAN_HELPLINES: EmergencyContactItem[] = [
  {
    number: '112',
    service: 'National Unified Emergency (ERSS)',
    whenToUse: 'Police, Fire, Medical, and Life-Threatening Disasters across India',
    dialHref: 'tel:112',
  },
  {
    number: '101',
    service: 'Fire & Rescue Services',
    whenToUse: 'Building fires, gas leaks with ignition risk, structural entrapment',
    dialHref: 'tel:101',
  },
  {
    number: '108 / 102',
    service: 'Emergency Medical Ambulance',
    whenToUse: 'Heart attack, stroke, trauma, snakebite, burns, severe bleeding',
    dialHref: 'tel:108',
  },
  {
    number: '1078 / 1070',
    service: 'NDMA / State Disaster Control (SDMA)',
    whenToUse: 'Floods, cyclones, landslides, shelter & relief coordination',
    dialHref: 'tel:1078',
  },
  {
    number: '1906',
    service: 'LPG Gas Leakage Helpline',
    whenToUse: 'Domestic cylinder or regulator gas leaks (call from outside)',
    dialHref: 'tel:1906',
  },
  {
    number: '139',
    service: 'Indian Railways Helpline',
    whenToUse: 'Train accidents, station crowd emergencies, medical aid aboard trains',
    dialHref: 'tel:139',
  },
  {
    number: '1033',
    service: 'National Highway Helpline (NHAI)',
    whenToUse: 'Highway collisions, stalled vehicles, landslides blocking NH routes',
    dialHref: 'tel:1033',
  },
  {
    number: '1098 / 181',
    service: 'Childline (1098) & Women Helpline (181)',
    whenToUse: 'Lost/separated children in disasters, urgent safety assistance',
    dialHref: 'tel:1098',
  },
];
