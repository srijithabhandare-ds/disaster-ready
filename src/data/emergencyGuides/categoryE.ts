import type { EmergencyGuide } from './types';

export const categoryEGuides: EmergencyGuide[] = [
  {
    id: 36,
    slug: 'heart-attack-symptoms',
    title: 'Heart attack symptoms',
    category: 'medical',
    shortDescription: 'Recognising chest pressure, radiating discomfort, and urgent ambulance activation without self-driving.',
    keywords: ['heart attack', 'chest pain', 'cardiac', 'cpr', '108', 'angina'],
    iconKey: 'heart',
    whatIsHappening:
      'Blocked coronary blood flow starves heart muscle of oxygen, creating an immediate life-threatening emergency where every minute of delay worsens heart damage.',
    howToRecognise: [
      'Central chest pressure, squeezing, fullness, or heaviness lasting more than a few minutes.',
      'Pain or discomfort spreading to jaw, neck, back, shoulders, or one/both arms.',
      'Cold sweat, sudden breathlessness, nausea, or unexplained light-headedness (especially in women, elderly, or diabetic patients).',
    ],
    before: {
      preparednessTips: [
        'Keep family medical histories, current prescriptions, and nearest cardiac-capable hospital numbers saved.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Call 108 / 112 immediately—do not dismiss chest tightness as "simple acidity" when accompanied by sweating or breathlessness.',
        'Have the person sit calmly upright or half-reclined and loosen tight collars.',
        'If the person collapses, becomes unresponsive, and is not breathing normally, start hands-only CPR (hard and fast chest compressions in the centre of the chest) until ambulance arrives.',
      ],
      whatNotToDo: [
        'Do not allow the patient to walk up stairs or drive themselves to hospital.',
        'Do not give random medications if not prescribed or advised by a doctor/dispatcher.',
      ],
      helpingSomeoneElse: [
        'Assign someone specific to call 108 / 112, unlock entrance gates for paramedics, and bring a list of the person’s medications.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Follow emergency cardiology discharge, medication, and rehabilitation plans strictly.',
      ],
    },
    whenToContactEmergency:
      'Call 108 / 112 IMMEDIATELY at the onset of suspected heart attack symptoms—rapid emergency hospital transport saves heart muscle.',
    recommendedHelplines: ['108 / 102 (Medical Ambulance)', '112 (Unified Emergency)'],
    officialReferences: ['MoHFW / ICMR Acute Coronary Care Guidelines', 'Indian Red Cross First Aid'],
    expertReviewNote: 'Aspirin or nitroglycerin should only be taken if prescribed for the patient or explicitly advised by emergency medical personnel after ruling out allergies/contraindications.',
    relatedSlugs: ['stroke', 'choking'],
  },
  {
    id: 37,
    slug: 'stroke',
    title: 'Stroke',
    category: 'medical',
    shortDescription: 'Using the FAST test (Face, Arm, Speech, Time) to reach a stroke-ready hospital within the golden window.',
    keywords: ['stroke', 'fast', 'paralysis', 'slurred speech', 'brain attack'],
    iconKey: 'stroke',
    whatIsHappening:
      'A clot or burst blood vessel interrupts blood supply to part of the brain. Brain cells die rapidly without oxygen, making urgent hospital arrival critical.',
    howToRecognise: [
      'F — Face drooping: one side of the face droops or feels numb when smiling.',
      'A — Arm weakness: one arm drifts downward when both are raised.',
      'S — Speech difficulty: slurred speech, garbled words, or inability to repeat a simple sentence.',
      'T — Time: note the exact time symptoms started and call emergency services immediately.',
    ],
    before: {
      preparednessTips: [
        'Control high blood pressure and diabetes regularly and teach family members the FAST check.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Note the exact time symptoms were first noticed ("last known well" time—critical for hospital doctors).',
        'Call 108 / 112 immediately for transfer to a hospital with CT scan / stroke care.',
        'Keep the person lying calmly with head and shoulders slightly supported on one side if drowsy.',
      ],
      whatNotToDo: [
        'DO NOT give aspirin, food, water, or traditional remedies—if the stroke is a brain bleed, aspirin worsens bleeding, and impaired swallowing causes choking.',
        'Do not wait overnight to "see if the weakness improves".',
      ],
      helpingSomeoneElse: [
        'Stay beside the person, loosen tight clothing, and clearly tell paramedics the exact symptom start time.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Begin supervised physiotherapy, speech therapy, and prescribed prevention medicines as directed.',
      ],
    },
    whenToContactEmergency:
      'Call 108 / 112 IMMEDIATELY upon any sudden facial droop, limb weakness, slurred speech, or sudden severe vision loss.',
    recommendedHelplines: ['108 (Ambulance)', '112 (Unified Emergency)'],
    officialReferences: ['MoHFW National Stroke Guidelines', 'Indian Stroke Association'],
    relatedSlugs: ['heart-attack-symptoms', 'seizures'],
  },
  {
    id: 38,
    slug: 'choking',
    title: 'Choking',
    category: 'medical',
    shortDescription: 'Distinguishing partial coughing from complete airway blockage and safe emergency response.',
    keywords: ['choking', 'airway', 'heimlich', 'back blows', 'abdominal thrusts'],
    iconKey: 'choking',
    whatIsHappening:
      'Food or a small object lodges in the windpipe, blocking airflow completely and causing rapid oxygen deprivation within minutes.',
    howToRecognise: [
      'Universal choking sign (hands clutching throat), inability to speak, cough forcefully, or breathe; high-pitched noise or silent panic.',
    ],
    before: {
      preparednessTips: [
        'Cut grapes, nuts, and dense foods carefully for toddlers and avoid talking/laughing while chewing.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'If the person CAN cough forcefully: encourage them to keep coughing—do not slap their back while they are coughing effectively.',
        'If an adult/older child CANNOT cough, speak, or breathe: call 112/108, stand behind them, deliver up to 5 firm back blows between the shoulder blades (leaning them forward), followed by up to 5 inward-and-upward abdominal thrusts if trained, alternating until cleared.',
        'For an infant under 1 year: use 5 gentle-yet-firm back slaps face-down along your forearm (head lower than chest) alternating with 5 two-finger chest thrusts—never abdominal thrusts.',
      ],
      whatNotToDo: [
        'Do not reach blindly into the mouth with fingers (pushes objects deeper).',
        'Do not give water to a choking person.',
      ],
      helpingSomeoneElse: [
        'If the person becomes unconscious, lower them gently to the floor, call 108/112 immediately, and start CPR, checking the mouth briefly for visible objects before breaths.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Anyone who received abdominal thrusts should be medically checked afterwards for internal tenderness.',
      ],
    },
    whenToContactEmergency:
      'Call 112 / 108 immediately whenever airway blockage persists or the person loses consciousness.',
    recommendedHelplines: ['112 (Unified Emergency)', '108 (Ambulance)'],
    officialReferences: ['Indian Red Cross Society First Aid Manual', 'St. John Ambulance India'],
    relatedSlugs: ['heart-attack-symptoms', 'seizures'],
  },
  {
    id: 39,
    slug: 'severe-bleeding',
    title: 'Severe bleeding',
    category: 'medical',
    shortDescription: 'Applying firm direct wound pressure, keeping embedded objects in place, and shock prevention.',
    keywords: ['bleeding', 'haemorrhage', 'wound', 'direct pressure', 'trauma'],
    iconKey: 'bleeding',
    whatIsHappening:
      'Deep cuts or trauma sever blood vessels, causing rapid blood loss that can lead to life-threatening hypovolaemic shock within minutes.',
    howToRecognise: [
      'Continuous spurting or pooling blood soaking through cloth, pale clammy skin, rapid breathing, or dizziness.',
    ],
    before: {
      preparednessTips: [
        'Keep sterile gauze pads, clean bandages, and disposable gloves in home and car first-aid kits.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Protect yourself with gloves/clean barrier if available and apply FIRM, CONTINUOUS direct pressure onto the wound using a clean cloth or sterile pad.',
        'If blood soaks through the first cloth, DO NOT remove it—place additional clean pads firmly on top and keep pressing.',
        'Have the injured person lie flat and stay warm while waiting for medical help.',
      ],
      whatNotToDo: [
        'NEVER pull out an embedded knife, glass shard, or metal rod—pad carefully around it and apply pressure beside the object.',
        'Do not apply mud, coffee powder, turmeric, or unverified pastes onto deep bleeding wounds.',
      ],
      helpingSomeoneElse: [
        'Call 108 / 112 immediately while maintaining steady pressure on the bleeding site.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Ensure tetanus immunisation review and proper surgical wound cleaning at a hospital.',
      ],
    },
    whenToContactEmergency:
      'Call 108 / 112 immediately for spurting blood, bleeding that won’t slow after 10 minutes of firm pressure, or signs of shock.',
    recommendedHelplines: ['108 (Ambulance)', '112 (Unified Emergency)'],
    officialReferences: ['Indian Red Cross First Aid Guidelines', 'MoHFW Trauma Care'],
    relatedSlugs: ['road-accidents', 'building-collapse'],
  },
  {
    id: 40,
    slug: 'burns-scalds',
    title: 'Burns and scalds',
    category: 'medical',
    shortDescription: 'Cool running water for 20 minutes and avoiding toothpaste, butter, or ice on burned skin.',
    keywords: ['burns', 'scalds', 'fire burn', 'hot water', 'blister'],
    iconKey: 'burns',
    whatIsHappening:
      'Thermal heat, scalding liquids, chemicals, or electricity continue damaging deeper skin layers even after contact stops unless cooled properly.',
    howToRecognise: [
      'Redness, painful swelling, blisters, or white/charred painless areas (indicating deep full-thickness burn).',
    ],
    before: {
      preparednessTips: [
        'Turn pot handles inward on stoves and test bath water temperature for infants and elderly.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Cool the burn gently under COOL (not icy) clean running tap water for a full 20 minutes.',
        'Carefully remove rings, watches, or tight non-sticking clothing before swelling begins.',
        'Cover loosely with clean non-fluffy cling film or sterile non-stick dressing.',
      ],
      whatNotToDo: [
        'NEVER apply ice, toothpaste, ghee, butter, ink, turmeric, or oil—these trap heat and cause severe infection.',
        'Do not peel away fabric melted/stuck onto the skin, and do not pop blisters.',
      ],
      helpingSomeoneElse: [
        'Keep the person warm overall (cover unburned areas) so 20-minute local cooling does not chill children or elderly.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Seek hospital care for any burn larger than the victim’s palm, deep/charred burns, electrical/chemical burns, or burns on face, hands, joints, or groin.',
      ],
    },
    whenToContactEmergency:
      'Call 108 / 112 immediately for large burns, airway/facial smoke burns, electrical burns, or burns in infants/elderly.',
    recommendedHelplines: ['108 (Ambulance)', '112 (Unified Emergency)'],
    officialReferences: ['MoHFW National Programme for Prevention & Management of Burn Injuries', 'Indian Red Cross'],
    relatedSlugs: ['building-house-fires', 'lpg-gas-leaks', 'electrical-fires-shocks'],
  },
  {
    id: 41,
    slug: 'seizures',
    title: 'Seizures',
    category: 'medical',
    shortDescription: 'Protecting the head, timing the episode, and never forcing spoons or keys into the mouth.',
    keywords: ['seizure', 'epilepsy', 'fits', 'convulsion', 'recovery position'],
    iconKey: 'seizure',
    whatIsHappening:
      'Temporary abnormal electrical surges in the brain cause sudden jerking movements, stiffening, or loss of awareness.',
    howToRecognise: [
      'Sudden collapse, rigid limbs, rhythmic jerking, shallow breathing, or temporary staring/confusion.',
    ],
    before: {
      preparednessTips: [
        'Know if a family member or classmate has epilepsy and ensure prescribed medications are taken consistently.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Stay calm, note the exact start time, clear hard furniture/sharp objects away, and place something soft (folded jacket) under the head.',
        'Once jerking stops, gently roll the person onto their side (recovery position) to keep the airway clear.',
        'Stay with them calmly until full awareness returns.',
      ],
      whatNotToDo: [
        'NEVER put a spoon, cloth, metal key, water, or fingers inside the person’s mouth (you cannot swallow your tongue, and forcing objects breaks teeth or blocks breathing).',
        'NEVER hold the person down or restrain jerking limbs.',
        'Do not give shoes or onions to smell—this has zero medical value and delays safe airway care.',
      ],
      helpingSomeoneElse: [
        'Keep crowds back for air and dignity while protecting the person’s head.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Allow quiet rest after the post-seizure confusion passes and ensure medical follow-up.',
      ],
    },
    whenToContactEmergency:
      'Call 108 / 112 immediately if the seizure lasts longer than 5 minutes, repeats without full recovery, happens in water, occurs during pregnancy, or is the person’s first-ever seizure.',
    recommendedHelplines: ['108 (Ambulance)', '112 (Unified Emergency)'],
    officialReferences: ['Indian Epilepsy Society / MoHFW First Aid Guidance', 'WHO'],
    relatedSlugs: ['stroke', 'choking'],
  },
  {
    id: 42,
    slug: 'snakebites',
    title: 'Snakebites',
    category: 'medical',
    shortDescription: 'Immobilising the limb, avoiding cuts/tourniquets/sucking, and rushing to an anti-venom hospital.',
    keywords: ['snakebite', 'snake', 'venom', 'anti-venom', 'asv', 'rural'],
    iconKey: 'snake',
    whatIsHappening:
      'Venomous snakes common in India (cobra, common krait, Russell’s viper, saw-scaled viper) inject neurotoxic or haemotoxic venom requiring prompt Anti-Snake Venom (ASV) in hospital.',
    howToRecognise: [
      'Two puncture marks or scratch, burning local pain, progressive swelling, or drooping eyelids, double vision, and breathing trouble.',
    ],
    before: {
      preparednessTips: [
        'Use a torch and closed footwear when walking outside at night, sleep under tucked-in mosquito nets on raised cots, and keep yards clear of rubble.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Keep the person completely calm and STILL—panic and walking pump venom faster through lymphatics.',
        'Immobilise the bitten limb gently with a splint (like a fracture) below or at heart level, and remove rings/bangles before swelling.',
        'Transport immediately by vehicle/ambulance to the nearest government hospital or Primary Health Centre stocking Anti-Snake Venom (ASV).',
      ],
      whatNotToDo: [
        'NEVER cut the wound, suck out venom by mouth, apply tight rope tourniquets, apply ice/herbs, or waste hours visiting faith healers.',
        'Do not try to chase or kill the snake for identification (risks a second bite); remember general appearance only if safe.',
      ],
      helpingSomeoneElse: [
        'Carry the victim rather than letting them walk, monitor breathing continuously, and call 108 immediately.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Doctors determine ASV dosing based on clinical signs and blood clotting tests—complete hospital observation.',
      ],
    },
    whenToContactEmergency:
      'Call 108 / 112 IMMEDIATELY for every suspected snakebite—ASV is the only proven life-saving treatment.',
    recommendedHelplines: ['108 (Ambulance)', '112 (Unified Emergency)'],
    officialReferences: ['MoHFW Standard Treatment Guidelines — Management of Snakebite', 'WHO SEARO'],
    relatedSlugs: ['animal-bites', 'floods-urban-flash'],
  },
  {
    id: 43,
    slug: 'animal-bites',
    title: 'Animal bites',
    category: 'medical',
    shortDescription: 'Immediate 15-minute soap-and-water washing and urgent anti-rabies vaccination for dog/cat/monkey bites.',
    keywords: ['dog bite', 'animal bite', 'rabies', 'monkey bite', 'vaccination'],
    iconKey: 'animalbite',
    whatIsHappening:
      'Bites or deep scratches from dogs, cats, monkeys, or bats can transmit bacteria and the rabies virus, which is fatal once symptoms appear but 100% preventable with timely care.',
    howToRecognise: [
      'Any broken skin bite, scratch, or saliva lick over an open wound from a mammal.',
    ],
    before: {
      preparednessTips: [
        'Vaccinate pet dogs and cats annually and teach children never to disturb sleeping, eating, or nursing animals.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Wash the wound THOROUGHLY under running tap water with soap or detergent for a full 15 minutes immediately—this physically flushes out virus.',
        'Apply povidone-iodine or antiseptic after washing, leave deep puncture wounds unstitched unless directed by a doctor, and go promptly to a hospital for Anti-Rabies Vaccine (and Immunoglobulin if Category III bite).',
      ],
      whatNotToDo: [
        'NEVER apply red chilli paste, lime, soil, or bandage tightly over unwashed bites.',
        'Never skip rabies vaccination even if the animal looks healthy or is a pet.',
      ],
      helpingSomeoneElse: [
        'Help children wash the bite gently for the full 15 minutes and ensure same-day clinic visit.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Complete every scheduled dose of the anti-rabies vaccine course on exact dates.',
      ],
    },
    whenToContactEmergency:
      'Call 108 / 112 for severe bleeding, facial/neck bites, or bites on young children; otherwise visit a government hospital/clinic the same day.',
    recommendedHelplines: ['108 (Ambulance)', '104 (Health Helpline)', '112 (Emergency)'],
    officialReferences: ['MoHFW National Rabies Control Programme Guidelines', 'WHO'],
    relatedSlugs: ['snakebites', 'severe-bleeding'],
  },
  {
    id: 44,
    slug: 'drowning',
    title: 'Drowning',
    category: 'medical',
    shortDescription: 'Shared water-rescue and post-immersion resuscitation protocol linked with Boat capsizing and drowning.',
    keywords: ['drowning', 'water', 'swimming', 'cpr', 'rescue', 'reach throw row'],
    iconKey: 'drowning',
    whatIsHappening:
      'Submersion in water blocks oxygen intake silently within 20–60 seconds; drowning people rarely wave or shout.',
    howToRecognise: [
      'Head low in water, mouth at water level, glassy eyes, vertical bobbing without kicking forward, or motionless face-down floating.',
    ],
    before: {
      preparednessTips: [
        'Follow all safeguards in the shared Water Rescue protocol (Scenario 28): never swim in unfamiliar currents, canals, or monsoon quarries.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Follow the unified Reach–Throw–Row protocol: extend a pole or throw a buoyant object/rope from safe ground without jumping in untrained.',
        'Once safely ashore, check responsiveness and breathing immediately, call 108 / 112, and begin CPR if not breathing.',
      ],
      whatNotToDo: [
        'Do not waste time turning the victim upside down to "drain water from lungs"—start airway/CPR assessment immediately.',
        'Do not jump into treacherous currents without rescue flotation and training.',
      ],
      helpingSomeoneElse: [
        'Keep the rescued person warm with dry covers while paramedics arrive.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Mandatory hospital observation even after brief submersion to monitor lungs for secondary fluid inflammation.',
      ],
    },
    whenToContactEmergency:
      'Call 108 / 112 immediately for any submersion, unconsciousness, or persistent coughing after near-drowning.',
    recommendedHelplines: ['108 (Ambulance)', '112 (Unified Emergency)'],
    officialReferences: ['NDMA Water Safety & Drowning Guidelines', 'Indian Red Cross'],
    sharedGuidanceNote: 'Uses unified Reach–Throw–Row and resuscitation guidance shared with Scenario 28 (Boat capsizing and drowning).',
    sharedProtocolSlug: 'boat-capsizing-drowning',
    relatedSlugs: ['boat-capsizing-drowning', 'floods-urban-flash'],
  },
  {
    id: 45,
    slug: 'poisoning',
    title: 'Poisoning',
    category: 'medical',
    shortDescription: 'Preserving the container/label, avoiding forced vomiting, and calling medical emergency services.',
    keywords: ['poisoning', 'chemical', 'pesticide', 'medication', 'carbon monoxide', '108'],
    iconKey: 'poison',
    whatIsHappening:
      'Accidental or intentional swallowing, inhaling, or skin absorption of pesticides, household cleaners, medicines, or toxic gases disrupts organ systems rapidly.',
    howToRecognise: [
      'Open chemical/medicine bottles near an unwell child or adult, chemical burns around mouth, sudden drowsiness, vomiting, or strong fumes.',
    ],
    before: {
      preparednessTips: [
        'Store phenyl, bleach, mosquito liquids, agrochemicals, and medicines locked up in original labelled containers—never in soda/water bottles.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Move the person to fresh air immediately if gas/fumes are suspected.',
        'Check breathing, call 108 / 112 (and AIIMS National Poisons Information Centre where applicable), and keep the exact bottle/strip/plant sample to show doctors.',
        'If corrosive liquid splashed on skin or eyes, rinse thoroughly with clean running water for 15–20 minutes.',
      ],
      whatNotToDo: [
        'NEVER force the person to vomit (especially with acids, kerosene, phenyl, or bleach—vomiting burns the food pipe twice and can enter lungs).',
        'Do not give salt water, milk, or random antidotes without poison-centre/doctor instruction.',
      ],
      helpingSomeoneElse: [
        'Place an unconscious, breathing person in the side recovery position while awaiting the ambulance.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Follow emergency medical toxicology observation even if early symptoms seem mild.',
      ],
    },
    whenToContactEmergency:
      'Call 108 / 112 immediately; you can also reference the AIIMS National Poisons Information Centre (1800-116-117 / 011-26589391).',
    recommendedHelplines: ['108 (Ambulance)', '112 (Unified Emergency)', '1800-116-117 (AIIMS Poisons Info)'],
    officialReferences: ['AIIMS National Poisons Information Centre Guidelines', 'MoHFW'],
    relatedSlugs: ['food-poisoning', 'chemical-industrial-leaks', 'pest-attacks-agriculture'],
  },
  {
    id: 46,
    slug: 'serious-electric-shocks',
    title: 'Serious electric shocks',
    category: 'medical',
    shortDescription: 'Shared power-isolation and CPR protocol linked with Electrical fires and electric shocks.',
    keywords: ['electric shock', 'electrocution', 'cpr', 'power off', 'live wire'],
    iconKey: 'shock',
    whatIsHappening:
      'High- or low-voltage electrical current passing through the body can trigger sudden cardiac arrest, internal tissue burns, and severe muscle spasms.',
    howToRecognise: [
      'Unresponsive person collapsed near a faulty switchboard, wet appliance, immersion rod, or downed wire; entry/exit skin burn marks.',
    ],
    before: {
      preparednessTips: [
        'Follow all preventive wiring and RCCB guidelines in the shared Electrical Safety protocol (Scenario 15).',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Follow the unified electrical isolation protocol: NEVER touch the victim until power is confirmed OFF at the main MCB/switch.',
        'For high-voltage outdoor wires, keep 10+ metres clear and call 112 + electricity board immediately.',
        'Once current is safely isolated, check breathing, call 108 / 112, and begin CPR if unresponsive and not breathing.',
      ],
      whatNotToDo: [
        'Do not touch the victim with bare hands or wet objects while power remains live.',
        'Do not move the victim unnecessarily if they fell from height (possible spinal injury) unless danger persists.',
      ],
      helpingSomeoneElse: [
        'Cool minor superficial electrical burns gently once safe, and keep the victim lying down until hospital ECG assessment.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Even if a shock victim feels fine afterwards, medical ECG and internal monitoring are mandatory because hidden cardiac arrhythmias can occur.',
      ],
    },
    whenToContactEmergency:
      'Call 108 / 112 immediately for every significant electric shock or loss of consciousness.',
    recommendedHelplines: ['108 (Ambulance)', '112 (Unified Emergency)'],
    officialReferences: ['CEA Electrical Safety Norms', 'Indian Red Cross / MoHFW First Aid'],
    sharedGuidanceNote: 'Shares power-isolation and live-wire rescue rules with Scenario 15 (Electrical fires and electric shocks).',
    sharedProtocolSlug: 'electrical-fires-shocks',
    relatedSlugs: ['electrical-fires-shocks', 'thunderstorms-lightning', 'burns-scalds'],
  },
];
