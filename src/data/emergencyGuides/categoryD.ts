import type { EmergencyGuide } from './types';

export const categoryDGuides: EmergencyGuide[] = [
  {
    id: 32,
    slug: 'epidemics-pandemics',
    title: 'Epidemics and pandemics',
    category: 'biological',
    shortDescription: 'Breaking transmission chains, verified MoHFW/WHO guidance, and safe home isolation.',
    keywords: ['epidemic', 'pandemic', 'outbreak', 'infection', 'quarantine', 'mohfw'],
    iconKey: 'epidemic',
    whatIsHappening:
      'Rapid human-to-human or vector-borne spread of infectious pathogens overwhelms healthcare facilities unless transmission chains are interrupted early.',
    howToRecognise: [
      'Clustered fever/respiratory/diarrhoeal cases in a locality accompanied by official MoHFW, ICMR, or State Health Department advisories.',
    ],
    before: {
      preparednessTips: [
        'Maintain routine immunisations, handwashing hygiene, mosquito source reduction, and reliable local pharmacy/telemedicine links.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Follow verified MoHFW / State Health isolation, masking, or safe-water protocols.',
        'Isolate symptomatic household members in a separate ventilated room and practice frequent soap-and-water hand hygiene.',
        'Seek timely medical testing rather than self-medicating with antibiotics or unverified remedies.',
      ],
      whatNotToDo: [
        'Do not forward unverified cures or panic-inducing health rumours on messaging groups.',
        'Do not hide symptoms when seeking medical care—inform clinic staff ahead so triage stays safe.',
      ],
      helpingSomeoneElse: [
        'Deliver groceries and medicines contactlessly to isolated neighbours and monitor warning signs (breathlessness, persistent chest pain, confusion).',
      ],
    },
    after: {
      whatToDoAfter: [
        'Disinfect shared surfaces safely and complete prescribed recovery or follow-up testing.',
      ],
    },
    whenToContactEmergency:
      'Call 108 / 112 or the National Health Helpline (104 / 1075) if a patient develops breathing difficulty, bluish lips, persistent high fever, or confusion.',
    recommendedHelplines: ['104 (State Health Helpline)', '108 (Ambulance)', '112 (Unified Emergency)'],
    officialReferences: ['Ministry of Health & Family Welfare (MoHFW)', 'NCDC / ICMR', 'NDMA Biological Disasters'],
    relatedSlugs: ['food-poisoning', 'animal-disease-outbreaks'],
  },
  {
    id: 33,
    slug: 'food-poisoning',
    title: 'Food poisoning',
    category: 'biological',
    shortDescription: 'Hydration with ORS, recognising severe dehydration or botulism, and preserving contaminated samples.',
    keywords: ['food poisoning', 'vomiting', 'diarrhoea', 'ors', 'contaminated food', 'fssai'],
    iconKey: 'food',
    whatIsHappening:
      'Eating food or water contaminated by bacteria, viruses, or bacterial toxins irritates the digestive tract, causing rapid fluid and electrolyte loss.',
    howToRecognise: [
      'Sudden nausea, repeated vomiting, abdominal cramps, watery diarrhoea, or fever hours after eating suspect food—especially in multiple people from one meal.',
    ],
    before: {
      preparednessTips: [
        'Keep ORS packets at home, refrigerate cooked perishables promptly, and separate raw meat/produce utensils.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Sip small frequent amounts of WHO-standard Oral Rehydration Solution (ORS) or clean water/coconut water after vomiting settles.',
        'Rest the stomach briefly from heavy, spicy, or dairy foods.',
        'If multiple guests fall ill at a school/function, preserve leftovers safely for public-health inspection.',
      ],
      whatNotToDo: [
        'Do not take leftover antibiotics or anti-diarrhoeal drugs blindly if high fever or bloody stools are present.',
        'Do not force large gulps of liquid into someone actively vomiting.',
      ],
      helpingSomeoneElse: [
        'Watch children and elderly closely for dehydration signs (dry tongue, sunken eyes, extreme lethargy, no urine for 6+ hours) and seek urgent IV fluids.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Reintroduce bland foods (khichdi, banana, toast) gradually and report mass outbreaks to local food safety / FSSAI officers.',
      ],
    },
    whenToContactEmergency:
      'Call 108 / 112 immediately for inability to keep fluids down, bloody stool, high fever, vision/swallowing trouble, or infant/elderly lethargy.',
    recommendedHelplines: ['108 (Ambulance)', '104 (Health Helpline)', '112 (Emergency)'],
    officialReferences: ['MoHFW Diarrhoeal Management Protocol', 'FSSAI Food Safety Guidelines'],
    relatedSlugs: ['poisoning', 'epidemics-pandemics'],
  },
  {
    id: 34,
    slug: 'animal-disease-outbreaks',
    title: 'Animal disease outbreaks',
    category: 'biological',
    shortDescription: 'Zoonotic precautions, reporting unusual poultry or livestock deaths, and biosecurity.',
    keywords: ['animal disease', 'avian flu', 'bird flu', 'anthrax', 'livestock', 'zoonotic'],
    iconKey: 'animaldisease',
    whatIsHappening:
      'Infectious outbreaks in poultry, cattle, or wildlife (such as avian influenza, anthrax, or lumpy skin disease) threaten livestock livelihoods and some can transmit to humans.',
    howToRecognise: [
      'Sudden unexplained deaths of multiple birds, poultry, or livestock in a farm or pond area, or official Animal Husbandry alerts.',
    ],
    before: {
      preparednessTips: [
        'Maintain regular veterinary vaccinations for livestock and isolate newly purchased animals briefly.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Do not touch dead wild birds or sick livestock with bare hands.',
        'Report unusual clusters immediately to local Veterinary Officers / State Animal Husbandry department.',
        'Follow quarantine cordons and safe cooking practices (cook poultry and eggs thoroughly).',
      ],
      whatNotToDo: [
        'NEVER butcher, sell, or consume animals that died of sudden unexplained illness.',
        'Do not dump dead animals into rivers, canals, or open fields.',
      ],
      helpingSomeoneElse: [
        'Alert neighbouring farms quickly so shared grazing or water troughs are separated.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Disinfect sheds and footwear under veterinary supervision before restocking.',
      ],
    },
    whenToContactEmergency:
      'Contact District Veterinary Control / 1962 (Pashu Chikitsa Helpline where active) / 104 if any handler develops fever or skin lesions.',
    recommendedHelplines: ['1962 (Veterinary Helpline in participating states)', '104 (Health)', '1077 (District Control)'],
    officialReferences: ['Department of Animal Husbandry & Dairying (DAHD) Action Plan', 'NDMA'],
    relatedSlugs: ['epidemics-pandemics', 'animal-bites'],
  },
  {
    id: 35,
    slug: 'pest-attacks-agriculture',
    title: 'Pest attacks affecting agriculture',
    category: 'biological',
    shortDescription: 'Reporting desert locust swarms or severe crop infestations and safe pesticide handling.',
    keywords: ['pest', 'locust', 'crop', 'agriculture', 'swarm', 'pesticide'],
    iconKey: 'pest',
    whatIsHappening:
      'Migratory swarms (such as desert locusts) or sudden pest surges strip standing crops rapidly and often trigger improper high-toxicity spraying.',
    howToRecognise: [
      'Dense incoming insect swarms, sudden defoliation across fields, or Locust Warning Organisation (LWO) alerts.',
    ],
    before: {
      preparednessTips: [
        'Subscribe to Kisan Call Centre / state agriculture advisories and store agrochemicals locked away from food and children.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Report locust roosting or swarm movement immediately to the local Agriculture Officer / Locust Warning Organisation so coordinated safe control happens at night/dawn.',
        'Wear full protective masks, gloves, and eye protection if applying approved sprays.',
      ],
      whatNotToDo: [
        'Do not mix unapproved lethal pesticides or spray near drinking-water wells or beehives.',
        'Never reuse empty pesticide containers for household water or grain.',
      ],
      helpingSomeoneElse: [
        'If anyone shows pesticide inhalation or skin poisoning (sweating, blurred vision, vomiting), move to fresh air, wash skin, and rush to hospital with the container label.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Document crop loss promptly through official state revenue/PMFBY channels.',
      ],
    },
    whenToContactEmergency:
      'Call 1800-180-1551 (Kisan Call Centre) for agricultural pest coordination, and 108 / 112 immediately for any pesticide poisoning.',
    recommendedHelplines: ['1800-180-1551 (Kisan Call Centre)', '108 (Medical)', '112 (Emergency)'],
    officialReferences: ['Directorate of Plant Protection, Quarantine & Storage (PPQS)', 'NDMA'],
    relatedSlugs: ['poisoning', 'drought-water-scarcity'],
  },
];
