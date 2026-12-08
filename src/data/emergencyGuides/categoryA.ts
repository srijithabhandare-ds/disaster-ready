import type { EmergencyGuide } from './types';

export const categoryAGuides: EmergencyGuide[] = [
  {
    id: 1,
    slug: 'floods-urban-flash',
    title: 'River flooding, urban flooding and flash floods',
    category: 'natural',
    shortDescription: 'Safety actions for overflowing rivers, waterlogged city streets, and sudden flash-flood surges.',
    keywords: ['flood', 'monsoon', 'waterlogging', 'drain', 'flash flood', 'river', 'cwc'],
    iconKey: 'flood',
    whatIsHappening:
      'Heavy rainfall, blocked urban drainage, river embankment breaches, or sudden upstream releases cause water to submerge streets, basements, and low-lying homes rapidly.',
    howToRecognise: [
      'Continuous intense downpour accompanied by storm drains backing up instead of draining.',
      'IMD Red/Orange rainfall alerts or Central Water Commission (CWC) river warning level bulletins.',
      'Rapidly rising muddy water in streets, underpasses, or ground-floor entrances.',
    ],
    before: {
      preparednessTips: [
        'Keep essential identity documents, medicines, and a torch in waterproof pouches on an upper shelf.',
        'Know the location of the main electrical MCB switch and LPG cylinder valve in your home.',
        'Identify elevated community shelters or upper-floor safe spaces before monsoon onset.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Switch off the main electrical MCB and gas supply before floodwater enters ground-floor rooms.',
        'Move family members, elderly dependents, drinking water, and medicines to upper floors or designated high ground.',
        'Avoid entering flooded underpasses, basements, or fast-moving water on foot or by vehicle.',
      ],
      whatNotToDo: [
        'Do not walk, swim, or drive through moving floodwater or submerged underpasses.',
        'Do not touch electrical switches, wet appliances, or leaning street poles.',
        'Do not rely on unverified social media rumours regarding dam gates or road status.',
      ],
      helpingSomeoneElse: [
        'Assist elderly neighbours or children to upper floors early before water deepens.',
        'Never enter fast-flowing water to rescue someone without proper flotation and tether; throw a buoyant object and call 112.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Return only after local authorities declare areas and electrical lines safe.',
        'Boil or chlorinate drinking water and discard food contaminated by floodwater.',
        'Watch for snakes or displaced insects in damp corners and inspect walls before restoring power.',
      ],
    },
    whenToContactEmergency:
      'Call 112 or the State Disaster Helpline (1070 / 1077) immediately if individuals are stranded by rising water, an electrical hazard exists, or evacuation assistance is needed.',
    recommendedHelplines: ['112 (Unified Emergency)', '1078 (NDMA)', '1070 / 1077 (SDMA / District)'],
    officialReferences: ['NDMA Flood Guidelines', 'Central Water Commission (CWC)', 'India Meteorological Department (IMD)'],
    relatedSlugs: ['dam-failure', 'cloudbursts', 'electrical-fires-shocks'],
  },
  {
    id: 2,
    slug: 'cyclones-storm-surges',
    title: 'Cyclones and storm surges',
    category: 'natural',
    shortDescription: 'Responding to IMD cyclone warnings, destructive coastal winds, and seawater inundation.',
    keywords: ['cyclone', 'storm surge', 'coastal', 'imd', 'hurricane', 'gale', 'wind'],
    iconKey: 'cyclone',
    whatIsHappening:
      'Intense low-pressure tropical systems over the Bay of Bengal or Arabian Sea generate destructive winds, torrential rain, and coastal sea surges pushing inland.',
    howToRecognise: [
      'IMD Cyclone Watch, Alert (Yellow/Orange), or Landfall Warning (Red) bulletins.',
      'Sharp drop in barometric pressure, rising coastal swells, and accelerating squall gusts.',
      'Sudden eerie calm mid-storm when the cyclone eye passes overhead.',
    ],
    before: {
      preparednessTips: [
        'Prepare a 72-hour Go-Bag with dry rations, clean water, torch, spare batteries, and medicines.',
        'Trim overhanging dead tree branches and secure loose tin sheets, signage, or courtyard items.',
        'Know your nearest Multi-Purpose Cyclone Shelter and inland evacuation route.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Evacuate early in daylight to a designated concrete cyclone shelter if advised by authorities or living in kachcha/tin-roof homes.',
        'Turn off the main electrical switch and LPG regulator before leaving or sheltering inside an interior reinforced room.',
        'Stay inside throughout the deceptive calm of the eye until official all-clear is announced.',
      ],
      whatNotToDo: [
        'Do not go near beaches or coastal roads to watch high waves.',
        'Do not leave shelter during the temporary calm of the cyclone eye.',
        'Do not leave pets tethered outdoors where storm surge can trap them.',
      ],
      helpingSomeoneElse: [
        'Help elderly or pregnant neighbours move to concrete cyclone shelters ahead of landfall.',
        'Share verified IMD and SDMA advisories clearly with households lacking mobile access.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Assume all downed cables are energised and stay well clear until utility crews isolate them.',
        'Drink boiled or chlorinated water and avoid driving through flooded coastal bridges.',
      ],
    },
    whenToContactEmergency:
      'Call 112 or 1070 if trapped by storm surge, injured by structural debris, or witnessing fallen live electrical lines.',
    recommendedHelplines: ['112 (Unified Emergency)', '1070 / 1077 (State/District Control)', '1078 (NDMA)'],
    officialReferences: ['NDMA National Cyclone Guidelines', 'IMD Cyclone Warning Division', 'NDRF'],
    relatedSlugs: ['floods-urban-flash', 'tsunamis', 'coastal-erosion'],
  },
  {
    id: 3,
    slug: 'earthquakes',
    title: 'Earthquakes',
    category: 'natural',
    shortDescription: 'Immediate Drop-Cover-Hold On protection and post-tremor structural safety across India’s seismic zones.',
    keywords: ['earthquake', 'tremor', 'seismic', 'aftershock', 'drop cover hold'],
    iconKey: 'earthquake',
    whatIsHappening:
      'Sudden release of tectonic stress along fault lines shakes the ground in primary and secondary waves, risking falling fixtures, shattered glass, and structural damage.',
    howToRecognise: [
      'Sudden rumbling sound, swaying ceiling lights, rattling windows, or sharp horizontal jolts.',
      'Items sliding off desks and tall cupboards tilting.',
    ],
    before: {
      preparednessTips: [
        'Anchor heavy almirahs, bookshelves, geysers, and wall units securely to masonry walls.',
        'Store heavy or breakable objects on lower shelves rather than above beds or study desks.',
        'Identify safe shelter spots in every room (under sturdy desks) and open outdoor assembly spaces.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'If indoors: Drop to hands and knees, Cover your head and neck under a sturdy desk or against an interior load-bearing wall away from glass, and Hold On.',
        'If outdoors: Move quickly to a clear open area away from buildings, trees, streetlights, and power cables.',
        'If driving: Pull over safely clear of bridges, flyovers, and overhead lines, and stay inside the vehicle.',
      ],
      whatNotToDo: [
        'Do not run down staircases or crowd exit doors while shaking is actively occurring.',
        'Do not use elevators during or immediately after an earthquake.',
        'Do not light matches, candles, or lighters after shaking until gas leaks are ruled out.',
      ],
      helpingSomeoneElse: [
        'Call out calmly for others to Drop, Cover, and Hold On rather than running.',
        'After shaking stops, assist children or injured persons down stairs calmly and move to open ground; do not move someone with suspected spinal injury unless in immediate collapse danger.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Expect aftershocks and stay out of buildings showing visible diagonal cracks or tilted columns until inspected.',
        'Check for LPG leaks by smell only and turn off the cylinder valve if suspected.',
        'Use SMS/text messages rather than voice calls so emergency networks remain clear.',
      ],
    },
    whenToContactEmergency:
      'Call 112 if anyone is trapped under debris, severely injured, or if a gas leak/structural fire develops.',
    recommendedHelplines: ['112 (Unified Emergency)', '1078 (NDMA)', '108 (Ambulance)'],
    officialReferences: ['NDMA Earthquake Guidelines', 'National Centre for Seismology (NCS)', 'NIDM'],
    relatedSlugs: ['building-collapse', 'landslides-mudflows', 'lpg-gas-leaks'],
  },
  {
    id: 4,
    slug: 'landslides-mudflows',
    title: 'Landslides and mudflows',
    category: 'natural',
    shortDescription: 'Hill-slope warning signs, evacuation during monsoon saturation, and safe mountain travel.',
    keywords: ['landslide', 'mudslide', 'hill', 'himalaya', 'ghats', 'debris flow', 'slope'],
    iconKey: 'landslide',
    whatIsHappening:
      'Saturated soil, fractured rock, or slope undercutting causes rockfalls, earth slips, or fast-moving mudflows down hillsides, especially during heavy monsoon or earthquakes.',
    howToRecognise: [
      'New cracks appearing in plaster, retaining walls, paved hill roads, or hillside soil.',
      'Doors or windows jamming suddenly, leaning utility poles, or muddy trickle turning clear stream water brown.',
      'Deep rumbling noise from upslope or small pebbles bouncing onto roads continuously.',
    ],
    before: {
      preparednessTips: [
        'Keep hillside retaining-wall weep holes clear so water drains freely rather than building pressure.',
        'Avoid building or camping directly beneath steep cut slopes or inside dry mountain drainage gullies.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Move immediately away from the path of sliding debris—run laterally across the slope to higher stable ground, not downhill in front of it.',
        'If trapped indoors with no escape time, curl into a tight ball under sturdy furniture and protect your head.',
        'On hill highways, stop vehicles well clear of active rockfall chutes and watch upslope.',
      ],
      whatNotToDo: [
        'Do not stop under steep overhangs or cross freshly blocked debris fans.',
        'Do not assume a single rockfall means the slope has stabilised—secondary slides follow rapidly.',
      ],
      helpingSomeoneElse: [
        'Alert nearby households and drivers immediately if slope cracks or rumbling begin.',
        'Do not walk onto unstable mudslides to search alone; mark the location and call 112 / SDRF / BRO.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Stay clear of slide zones as water-logged slopes often collapse again hours later.',
        'Watch for flooding caused by landslide-dammed streams upstream.',
      ],
    },
    whenToContactEmergency:
      'Call 112 or district control (1077) immediately if homes or vehicles are buried, roads are severed, or a river appears blocked by slide debris.',
    recommendedHelplines: ['112 (Unified Emergency)', '1077 (District Emergency)', '1078 (NDMA)'],
    officialReferences: ['NDMA Landslide & Snow Avalanche Guidelines', 'Geological Survey of India (GSI)'],
    relatedSlugs: ['cloudbursts', 'earthquakes', 'floods-urban-flash'],
  },
  {
    id: 5,
    slug: 'heatwaves',
    title: 'Heatwaves',
    category: 'natural',
    shortDescription: 'Preventing heat exhaustion and life-threatening heatstroke during extreme summer temperatures.',
    keywords: ['heatwave', 'loo', 'heatstroke', 'dehydration', 'sunstroke', 'summer'],
    iconKey: 'heatwave',
    whatIsHappening:
      'Prolonged abnormally high daytime and night-time temperatures overwhelm the body’s ability to cool through sweating, risking heat exhaustion and fatal heatstroke.',
    howToRecognise: [
      'Heat exhaustion: heavy sweating, dizziness, headache, nausea, muscle cramps, fast weak pulse.',
      'Heatstroke (medical emergency): body temperature above 40°C, confusion, slurred speech, seizures, or hot dry/flushed skin.',
    ],
    before: {
      preparednessTips: [
        'Monitor IMD Heatwave alerts and schedule heavy outdoor work before 11:00 AM or after 4:00 PM.',
        'Keep ORS packets, clean drinking water, light cotton clothing, and wet cooling towels accessible.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Stay indoors in shaded, ventilated spaces during peak afternoon hours (12:00 PM–4:00 PM).',
        'Drink water regularly even if not thirsty, along with ORS, buttermilk (chaas), or lemon water.',
        'Cover head with a damp cotton cloth or wide-brim hat if travel is unavoidable.',
      ],
      whatNotToDo: [
        'Never leave children, elderly persons, or pets inside parked vehicles even for a few minutes.',
        'Avoid alcohol, excessive caffeine, and high-protein heavy meals during extreme peak heat.',
        'Do not force fluids into an unconscious or confused heatstroke patient.',
      ],
      helpingSomeoneElse: [
        'Move an overheated person to shade immediately, loosen tight clothing, and cool rapidly with wet cloths, fanning, and cold packs on neck, armpits, and groin.',
        'If confused, vomiting, or unconscious (suspected heatstroke), call 112 / 108 urgently while cooling them.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Continue rest and oral rehydration over the next 24 hours; seek medical follow-up if symptoms persist.',
      ],
    },
    whenToContactEmergency:
      'Call 112 or 108 immediately if someone shows confusion, slurred speech, fainting, seizures, or stops sweating in extreme heat.',
    recommendedHelplines: ['112 (Unified Emergency)', '108 / 102 (Medical Ambulance)'],
    officialReferences: ['NDMA Heatwave Action Plan Guidelines', 'IMD Heat Advisories', 'MoHFW'],
    relatedSlugs: ['drought-water-scarcity', 'cold-waves'],
  },
  {
    id: 6,
    slug: 'thunderstorms-lightning',
    title: 'Thunderstorms and lightning',
    category: 'natural',
    shortDescription: 'Using the 30-30 lightning safety rule and avoiding open fields, trees, and water during squalls.',
    keywords: ['lightning', 'thunderstorm', 'squall', 'thunder', 'damini'],
    iconKey: 'lightning',
    whatIsHappening:
      'Convective storm clouds build powerful electrical charges, producing fatal cloud-to-ground lightning strikes, sudden downdraft gusts, and falling branches.',
    howToRecognise: [
      'Dark towering cumulonimbus clouds, sudden cool wind gusts, and distant thunder.',
      'Using the Damini Lightning Alert app or hearing thunder within 30 seconds of seeing lightning.',
    ],
    before: {
      preparednessTips: [
        'Check IMD Nowcast warnings and install official lightning alert tools (such as Damini) before outdoor farm or field work.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Move immediately inside a fully enclosed sturdy building or hard-topped metal-roof vehicle with windows closed.',
        'Indoors, stay away from corded phones, plumbing pipes, window grilles, and plugged-in appliances.',
        'If caught in an open field with zero shelter, crouch low on the balls of your feet, heels together, head tucked, away from tall isolated trees.',
      ],
      whatNotToDo: [
        'Never shelter under isolated tall trees, open tin sheds, or metallic towers.',
        'Do not stay in ponds, rivers, flooded paddy fields, or hold metal umbrellas/farming tools.',
        'Do not lie flat on wet ground.',
      ],
      helpingSomeoneElse: [
        'A lightning strike victim does not carry an electrical charge—it is safe to touch them immediately.',
        'Move them to safety if needed, check breathing, call 112 / 108, and begin CPR if trained and they are unresponsive/not breathing.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Wait at least 30 minutes after the last thunderclap before resuming outdoor work.',
        'Check for fallen power lines before walking outdoors.',
      ],
    },
    whenToContactEmergency:
      'Call 112 or 108 immediately if someone is struck by lightning, suffers burns, or loses consciousness.',
    recommendedHelplines: ['112 (Unified Emergency)', '108 (Ambulance)'],
    officialReferences: ['NDMA Guidelines on Thunderstorm & Lightning', 'IMD / IITM Damini Protocol'],
    relatedSlugs: ['hailstorms-severe-winds', 'serious-electric-shocks'],
  },
  {
    id: 7,
    slug: 'cloudbursts',
    title: 'Cloudbursts',
    category: 'natural',
    shortDescription: 'Surviving sudden extreme rainfall (>100 mm/hr) and valley flash torrents in hilly regions.',
    keywords: ['cloudburst', 'flash flood', 'mountain', 'uttarakhand', 'himachal', 'ladakh'],
    iconKey: 'cloudburst',
    whatIsHappening:
      'Extremely concentrated, violent rainfall over a small mountain catchment unleashes sudden walls of water, boulders, and mud down narrow valleys and nalas.',
    howToRecognise: [
      'Sudden blinding downpour in hills accompanied by loud roaring from dry stream beds or gorges.',
      'IMD heavy-rain warnings in Himalayan or Western Ghats terrain.',
    ],
    before: {
      preparednessTips: [
        'Never camp or park along dry riverbeds (nalas) in mountain valleys during monsoon months.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Climb immediately straight up onto higher valley slopes well above stream channels and bridges.',
        'Abandon vehicles immediately if water and debris threaten the mountain road.',
      ],
      whatNotToDo: [
        'Do not try to cross swollen mountain streams or temporary bridges.',
        'Do not return to riverside tents or hotels to retrieve luggage.',
      ],
      helpingSomeoneElse: [
        'Shout upstream/downstream warnings to travellers along riverbanks and guide children up-slope first.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Remain on high stable ground away from undercut riverbanks and follow SDRF/ITBP/NDRF evacuation routes.',
      ],
    },
    whenToContactEmergency:
      'Call 112 or state disaster helpline 1070 if pilgrims, travellers, or villages are cut off by valley torrents.',
    recommendedHelplines: ['112 (Unified Emergency)', '1070 / 1077 (SDMA)'],
    officialReferences: ['NDMA & NIDM Himalayan Flash Flood Advisories', 'IMD'],
    relatedSlugs: ['landslides-mudflows', 'floods-urban-flash'],
  },
  {
    id: 8,
    slug: 'snow-avalanches',
    title: 'Snow avalanches',
    category: 'natural',
    shortDescription: 'High-altitude snowpack safety, escape angles, and breathing-pocket survival.',
    keywords: ['avalanche', 'snow', 'mountain', 'himalaya', 'winter', 'sase'],
    iconKey: 'avalanche',
    whatIsHappening:
      'Unstable layered snowpacks break loose on steep mountain slopes, accelerating into dense, fast-moving snow and debris slides.',
    howToRecognise: [
      'Recent heavy snowfall followed by sudden warming, cracking ("whoomphing") sounds underfoot, or SASE/DGRE avalanche bulletins.',
    ],
    before: {
      preparednessTips: [
        'Check Defence Geoinformatics Research Establishment (DGRE/SASE) and local administration winter road advisories before high-altitude travel.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Move diagonally sideways off the avalanche path toward ridge flanks rather than straight downhill.',
        'If caught, discard heavy rucksacks/poles, use swimming motions to stay near the surface, and cup one hand over mouth/nose to form an air pocket before snow settles.',
      ],
      whatNotToDo: [
        'Do not travel across steep snow slopes in single tight groups or ignore closed pass barriers.',
      ],
      helpingSomeoneElse: [
        'Keep visual track of the last-seen point of anyone swept away, call 112 / Army / ITBP rescue immediately, and probe carefully only if slope stability allows.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Watch for secondary avalanches on adjacent slopes and treat rescued individuals gently for hypothermia.',
      ],
    },
    whenToContactEmergency:
      'Call 112 or local police/mountain rescue posts immediately with exact pass or milestone location.',
    recommendedHelplines: ['112 (Unified Emergency)', '1077 (District Control Room)'],
    officialReferences: ['NDMA Guidelines on Management of Snow Avalanches', 'DGRE / SASE'],
    relatedSlugs: ['landslides-mudflows', 'cold-waves'],
  },
  {
    id: 9,
    slug: 'tsunamis',
    title: 'Tsunamis',
    category: 'natural',
    shortDescription: 'Recognising natural coastal drawdown signs and INCOIS warnings for immediate inland elevation.',
    keywords: ['tsunami', 'sea', 'coast', 'incois', 'ocean', 'wave', 'drawdown'],
    iconKey: 'tsunami',
    whatIsHappening:
      'Undersea earthquakes or seabed landslides displace vast ocean volumes, generating successive high-energy sea waves that surge kilometres inland across low coasts.',
    howToRecognise: [
      'Strong or long-lasting earthquake felt near the coast (natural warning—do not wait for sirens).',
      'Sudden abnormal ocean recession exposing the seafloor, or an unusual ocean roar.',
      'Official INCOIS Tsunami Warning / Alert messages.',
    ],
    before: {
      preparednessTips: [
        'Know your nearest elevated ground (at least 30 metres above sea level or 2+ km inland) when staying in coastal districts or islands.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Move immediately on foot inland or to higher ground—or upper floors of a strong reinforced concrete building if inland travel is blocked.',
        'Remain on high ground for hours; the first wave is rarely the largest.',
      ],
      whatNotToDo: [
        'Never go down to the shoreline to watch receding water or collect stranded fish.',
        'Do not return to coastal homes until INCOIS and district officials issue an official cancellation.',
      ],
      helpingSomeoneElse: [
        'Assist children, elderly, and tourists away from beaches immediately after strong coastal tremors.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Stay clear of flooded coastal debris and damaged bridges until official clearance.',
      ],
    },
    whenToContactEmergency:
      'Call 112 or Indian Coast Guard / State Emergency centres once safely on elevated ground if people require rescue.',
    recommendedHelplines: ['112 (Unified Emergency)', '1554 (Indian Coast Guard)', '1070 (SDMA)'],
    officialReferences: ['INCOIS Indian Tsunami Early Warning Centre', 'NDMA Tsunami Guidelines'],
    relatedSlugs: ['earthquakes', 'cyclones-storm-surges'],
  },
  {
    id: 10,
    slug: 'drought-water-scarcity',
    title: 'Drought and water scarcity',
    category: 'natural',
    shortDescription: 'Managing prolonged water shortages, safe water storage, and livestock/health protection.',
    keywords: ['drought', 'water scarcity', 'dry', 'tanker', 'crop', 'famine'],
    iconKey: 'drought',
    whatIsHappening:
      'Extended rainfall deficits deplete groundwater, reservoirs, and soil moisture, threatening household drinking water, sanitation, and agricultural livelihoods.',
    howToRecognise: [
      'Delayed or failed monsoon rains, falling borewell levels, and official state drought declarations.',
    ],
    before: {
      preparednessTips: [
        'Maintain clean covered household water storage and repair leaking taps and pipes early.',
        'Adopt rooftop rainwater harvesting and greywater reuse where feasible.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Prioritise clean water strictly for drinking, cooking, and basic hygiene; reuse wash-water for sanitation.',
        'Keep stored tanker water tightly covered and treat uncertain water by boiling or safe chlorination.',
      ],
      whatNotToDo: [
        'Do not drink stagnant or contaminated surface water without purification.',
        'Do not burn dry scrub or crop residue during drought conditions due to extreme wildfire risk.',
      ],
      helpingSomeoneElse: [
        'Check on elderly, infants, and vulnerable households for water access and heat-related dehydration.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Flush pipes carefully when normal supply resumes and continue community water conservation practices.',
      ],
    },
    whenToContactEmergency:
      'Contact municipal water helplines, Gram Panchayat relief centres, or 1077 for emergency tanker support, and 108 for severe dehydration.',
    recommendedHelplines: ['1077 (District Control)', '108 (Medical)', '112 (Emergency)'],
    officialReferences: ['NDMA Drought Management Guidelines', 'Ministry of Jal Shakti'],
    relatedSlugs: ['heatwaves', 'village-agricultural-fires'],
  },
  {
    id: 11,
    slug: 'cold-waves',
    title: 'Cold waves',
    category: 'natural',
    shortDescription: 'Preventing hypothermia, frostbite, and indoor carbon-monoxide poisoning during winter cold spells.',
    keywords: ['cold wave', 'winter', 'hypothermia', 'fog', 'angithi', 'carbon monoxide'],
    iconKey: 'coldwave',
    whatIsHappening:
      'Severe drops in minimum temperatures across northern, central, or hill regions expose vulnerable groups to hypothermia and create indoor asphyxiation risks from unventilated coal/wood fires.',
    howToRecognise: [
      'IMD Cold Wave / Severe Cold Wave advisories and dense winter fog.',
      'Hypothermia warning signs: uncontrollable shivering, slurred speech, drowsiness, fumbling hands.',
    ],
    before: {
      preparednessTips: [
        'Seal window drafts safely while maintaining adequate ventilation for heating devices.',
        'Stock layered woollen clothing, blankets, and warm dry food.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Wear multiple loose layers of warm clothing, covering head, ears, hands, and feet.',
        'Keep indoor rooms ventilated if using room heaters; extinguish coal braziers (angithi) outside before sleeping.',
      ],
      whatNotToDo: [
        'NEVER sleep in a closed room with a burning coal angithi, charcoal stove, or unvented gas heater (high risk of fatal carbon monoxide poisoning).',
        'Do not rub frostbitten skin vigorously or apply direct scorching heat.',
      ],
      helpingSomeoneElse: [
        'Move a hypothermic person into a warm dry room, replace wet clothes gently, wrap in dry blankets, and give warm non-alcoholic drinks only if fully alert.',
        'Direct unhoused individuals to municipal night shelters (Rain Basera).',
      ],
    },
    after: {
      whatToDoAfter: [
        'Check elderly neighbours daily during prolonged fog and freeze periods.',
      ],
    },
    whenToContactEmergency:
      'Call 112 or 108 immediately if someone becomes confused, stops shivering while dangerously cold, or is found drowsy/unresponsive in a heated closed room.',
    recommendedHelplines: ['112 (Unified Emergency)', '108 (Ambulance)'],
    officialReferences: ['NDMA Cold Wave & Frost Guidelines', 'IMD'],
    relatedSlugs: ['snow-avalanches', 'poisoning'],
  },
  {
    id: 12,
    slug: 'coastal-erosion',
    title: 'Coastal erosion',
    category: 'natural',
    shortDescription: 'Recognising sea-wall undercutting, high-tide cliff slumping, and coastal buffer safety.',
    keywords: ['coastal erosion', 'sea wall', 'shoreline', 'high tide', 'cliff'],
    iconKey: 'coastal',
    whatIsHappening:
      'High monsoon swells, storm surges, and shifting currents undercut coastal embankments, sea walls, and sandy bluffs, destabilising nearby roads and homes.',
    howToRecognise: [
      'Deepening sand scouring at sea-wall foundations, slumping coastal paths, and cracks parallel to the shoreline.',
    ],
    before: {
      preparednessTips: [
        'Observe Coastal Regulation Zone setbacks and respect local port/panchayat shoreline warning markers.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Move people and valuables inland away from actively eroding embankments during spring high tides or swells.',
        'Keep clear of cracked sea walls and overhanging coastal paths.',
      ],
      whatNotToDo: [
        'Do not stand near eroded cliff edges or sea walls during crashing high tides to take photos.',
      ],
      helpingSomeoneElse: [
        'Warn fishermen, tourists, and coastal families early when embankment slumping begins.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Report damaged sea walls and coastal road undercutting to district disaster authorities before traffic resumes.',
      ],
    },
    whenToContactEmergency:
      'Call 112 or 1077 if coastal homes are threatened by imminent collapse or sea inundation.',
    recommendedHelplines: ['112 (Unified Emergency)', '1077 (District Control)'],
    officialReferences: ['NDMA Coastal Zone Guidelines', 'NCSCM / INCOIS'],
    relatedSlugs: ['cyclones-storm-surges', 'tsunamis'],
  },
  {
    id: 13,
    slug: 'hailstorms-severe-winds',
    title: 'Hailstorms, tornadoes and severe winds',
    category: 'natural',
    shortDescription: 'Protecting against sudden Kalbaisakhi / Nor’wester squalls, damaging hail, and flying debris.',
    keywords: ['hailstorm', 'tornado', 'wind', 'kalbaisakhi', 'norwester', 'dust storm', 'andhi'],
    iconKey: 'wind',
    whatIsHappening:
      'Severe local convective storms (such as Kalbaisakhi/Nor’westers or dust storms) produce intense wind gusts, large hailstones, and sudden localised vortices capable of tearing roofs and uprooting trees.',
    howToRecognise: [
      'Rapid darkening sky, sudden cold downdrafts, swirling dust walls, or greenish hail clouds.',
    ],
    before: {
      preparednessTips: [
        'Secure terrace flowerpots, water tank lids, and solar/antenna brackets ahead of pre-monsoon storm season.',
      ],
    },
    during: {
      whatToDoImmediately: [
        'Move indoors immediately to a lower-floor interior room or hallway away from large glass windows and skylights.',
        'Protect head and neck with cushions or sturdy furniture if roof damage begins.',
        'If driving, pull over away from large trees, hoardings, and overhead lines, and crouch below window level during heavy hail.',
      ],
      whatNotToDo: [
        'Do not shelter under roadside hoardings, tin awnings, or old trees.',
        'Do not stand near glass windows watching flying debris.',
      ],
      helpingSomeoneElse: [
        'Guide outdoor pedestrians, cyclists, and children inside sturdy masonry buildings immediately as squalls hit.',
      ],
    },
    after: {
      whatToDoAfter: [
        'Avoid fallen billboards, snapped cables, and damaged roofs until inspected.',
      ],
    },
    whenToContactEmergency:
      'Call 112 if individuals are trapped under fallen trees/hoardings or injured by debris.',
    recommendedHelplines: ['112 (Unified Emergency)', '108 (Ambulance)'],
    officialReferences: ['NDMA Thunderstorm & Squall Guidelines', 'IMD'],
    relatedSlugs: ['thunderstorms-lightning', 'cyclones-storm-surges'],
  },
];
