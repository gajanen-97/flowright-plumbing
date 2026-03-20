export const businessInfo = {
  name: 'FlowRight Plumbing',
  phone: '0412 555 789',
  phoneHref: 'tel:0412555789',
  email: 'info@flowrightplumbing.com.au',
  licence: 'NSW #267891',
  abn: '45 678 901 234',
  googleRating: 4.8,
  reviewCount: 200,
  responseMinutes: 60,
  avgResponseMinutes: 38,
  founded: 2010,
  yearsExperience: 15,
  tagline: "Western Sydney's trusted emergency plumber. Available 24/7, 365 days a year.",
}

export const services = [
  {
    id: 'emergency-plumbing',
    title: 'Emergency Plumbing',
    icon: '🚨',
    tagline: '24/7 Emergency Service',
    description: 'Burst pipes, flooding, gas leaks — available 24/7 with a 60-minute response guarantee across Western Sydney.',
    longDescription:
      "Plumbing emergencies don't wait for business hours. Our licensed emergency plumbers are on call around the clock with a guaranteed 60-minute response across Western Sydney. When disaster strikes, we answer — every time.",
    includedItems: [
      'Burst and leaking pipes',
      'Internal flooding response',
      'Gas leaks and gas emergencies',
      'Sewage overflow and backups',
      'Blocked drains causing flooding',
      'Complete loss of hot water',
    ],
    priceFrom: null,
    calloutNote: 'Call-out based pricing. See our transparent after-hours rates.',
    isFeatured: true,
    path: '/emergency',
  },
  {
    id: 'blocked-drains',
    title: 'Blocked Drains',
    icon: '🔧',
    tagline: null,
    description: 'CCTV inspection, high-pressure jet blasting, and tree root removal to clear any blockage fast.',
    longDescription:
      'Slow drains, gurgling pipes, or a complete blockage? We use the latest CCTV inspection technology and high-pressure water jetting to locate and clear any blockage — the first time.',
    includedItems: [
      'Kitchen sink and laundry blockages',
      'Bathroom and shower drain clearing',
      'Stormwater drain cleaning',
      'Sewer line blockages',
      'Tree root intrusion removal',
      'Preventative maintenance plans',
    ],
    methods: [
      {
        title: 'CCTV Drain Inspection',
        icon: '📷',
        description: 'Camera technology to pinpoint the exact cause before we begin — no guesswork.',
      },
      {
        title: 'High-Pressure Jet Blasting',
        icon: '💦',
        description: 'Powerful water jetting clears even the most stubborn grease and scale buildup.',
      },
      {
        title: 'Tree Root Removal',
        icon: '🌿',
        description: 'Specialist cutting tools and root barrier treatments to prevent regrowth.',
      },
    ],
    priceFrom: 180,
    isFeatured: false,
    path: '/services#blocked-drains',
  },
  {
    id: 'hot-water',
    title: 'Hot Water Systems',
    icon: '🌡️',
    tagline: null,
    description: 'Repair and replacement of all hot water systems including solar and heat pump units.',
    longDescription:
      "Cold showers are never acceptable. Whether your system needs repair or full replacement, our licensed plumbers work with all major brands — electric, gas, solar, and heat pump.",
    includedItems: [
      'Electric hot water repair & replacement',
      'Gas hot water system service',
      'Solar hot water installation',
      'Heat pump hot water systems',
      'Continuous flow (instantaneous) units',
      'Emergency same-day repairs',
    ],
    systemTypes: [
      { type: 'Electric Storage', note: 'Budget-friendly' },
      { type: 'Gas Continuous Flow', note: 'Lower running costs' },
      { type: 'Solar Hot Water', note: 'Eco & cost-efficient' },
      { type: 'Heat Pump', note: 'Most energy-efficient' },
    ],
    brands: ['Rheem', 'Dux', 'Rinnai', 'Bosch', 'Chromagen', 'Thermann'],
    priceFrom: 250,
    isFeatured: false,
    path: '/services#hot-water',
  },
  {
    id: 'gas-fitting',
    title: 'Gas Fitting',
    icon: '🔥',
    tagline: null,
    description: 'Licensed gas fitting, installation, repairs, and compliance certificates for all gas appliances.',
    longDescription:
      'Fully licensed gas fitters servicing all residential and light commercial gas requirements. We issue compliance certificates (Form 3) for all work carried out. Safety is non-negotiable.',
    includedItems: [
      'Gas appliance installation (cooktops, ovens, BBQs)',
      'Gas leak detection and repair',
      'Gas line installation and extensions',
      'Gas metre service connections',
      'Compliance certificates (Form 3)',
      'LPG and natural gas systems',
    ],
    safetyNotice:
      'All gas work must be performed by a licensed gas fitter. DIY gas work is illegal and extremely dangerous in NSW. Smell gas? Call 000 immediately, then call us.',
    priceFrom: 150,
    isFeatured: false,
    path: '/services#gas-fitting',
  },
  {
    id: 'bathroom-renovations',
    title: 'Bathroom Renovations',
    icon: '🛁',
    tagline: null,
    description: 'Complete bathroom fit-outs from design to installation. Quality workmanship, fixed pricing.',
    longDescription:
      "Transform your bathroom with FlowRight's complete renovation service. From concept through to the final connection — we handle all the plumbing so your project runs on time and on budget.",
    includedItems: [
      'Full bathroom fit-outs',
      'Toilet, vanity and bath installation',
      'Shower recess and screen fitting',
      'Tapware and fixtures replacement',
      'Ensuite renovations',
      'Laundry fit-outs',
    ],
    advantages: [
      {
        title: 'Single-trade convenience',
        description: "We coordinate all plumbing so you don't manage multiple tradies.",
      },
      {
        title: 'Council-compliant work',
        description: 'All work meets NSW plumbing codes and regulations.',
      },
      {
        title: 'Fixed-price quotes',
        description: "No surprises — your quote is the price you pay.",
      },
    ],
    priceFrom: 1500,
    isFeatured: false,
    path: '/services#bathroom-renovations',
  },
  {
    id: 'general-maintenance',
    title: 'General Maintenance',
    icon: '🛠️',
    tagline: null,
    description: 'Tap repairs, leaking pipes, toilet repairs, preventative maintenance and more.',
    longDescription:
      "Don't ignore small plumbing problems — they always get worse. Our team handles all routine maintenance and repairs quickly and affordably. Fixed pricing, no call-out surprises.",
    includedItems: [
      'Dripping tap repairs and replacement',
      'Running toilet and cistern repairs',
      'Leaking pipe detection and repair',
      'Water pressure diagnosis and fix',
      'Pre-purchase plumbing inspections',
      'Garden taps and outdoor plumbing',
    ],
    maintenanceTypes: [
      {
        icon: '🚿',
        title: 'Tap Repairs & Replacement',
        description: 'Dripping taps, faulty washers, mixer cartridges and tapware upgrades.',
      },
      {
        icon: '🚽',
        title: 'Toilet Repairs',
        description: 'Running cisterns, faulty flush valves, leaking toilets and full replacements.',
      },
      {
        icon: '💧',
        title: 'Leaking Pipes',
        description: 'Pinhole leaks, pipe joint repairs, and pipe replacement to prevent water damage.',
      },
      {
        icon: '🏠',
        title: 'Water Pressure Issues',
        description: 'Diagnosing and fixing low or high water pressure throughout your home.',
      },
      {
        icon: '🔍',
        title: 'Plumbing Inspections',
        description: 'Pre-purchase property inspections and routine maintenance checks.',
      },
      {
        icon: '🛠️',
        title: 'Outdoor Plumbing',
        description: 'Garden taps, irrigation connections, outdoor showers and pool plumbing.',
      },
    ],
    priceFrom: 120,
    isFeatured: false,
    path: '/services#general-maintenance',
  },
]

export const testimonials = [
  {
    id: 1,
    quote:
      "Burst pipe at 1am — Dave was at our door within 40 minutes. Stopped the flooding, fixed the pipe, and left the place spotless. Absolute legends. This is the only plumber I'll ever call.",
    name: 'Sarah T.',
    suburb: 'Parramatta',
    initials: 'ST',
    rating: 5,
  },
  {
    id: 2,
    quote:
      'Used FlowRight for our full bathroom reno. The team were professional, punctual, and the quality of the work is outstanding. They kept us in the loop at every step. Couldn\'t be happier.',
    name: 'Karen L.',
    suburb: 'Blacktown',
    initials: 'KL',
    rating: 5,
  },
  {
    id: 3,
    quote:
      'Best plumber in Western Sydney, full stop. Blocked main drain fixed the same day, price was fair and upfront, and they explained exactly what caused the problem. Won\'t use anyone else.',
    name: 'Mark R.',
    suburb: 'Penrith',
    initials: 'MR',
    rating: 5,
  },
  {
    id: 4,
    quote:
      'Called at 11pm for a gas smell. Technician arrived in under 35 minutes, identified a faulty cooktop connection, and had it sorted safely within the hour. Professional and reassuring.',
    name: 'Tony B.',
    suburb: 'Merrylands',
    initials: 'TB',
    rating: 5,
  },
  {
    id: 5,
    quote:
      'Our hot water system died on a Sunday with three kids in the house. FlowRight had a new unit installed by 2pm. Fair Sunday callout pricing and honest advice on the options.',
    name: 'Jessica H.',
    suburb: 'St Marys',
    initials: 'JH',
    rating: 5,
  },
  {
    id: 6,
    quote:
      'Came to do a pre-purchase plumbing inspection. Thorough, detailed written report, found three issues the vendor hadn\'t disclosed. Saved us from a very expensive mistake.',
    name: 'Andrew C.',
    suburb: 'Quakers Hill',
    initials: 'AC',
    rating: 5,
  },
]

export const team = [
  {
    id: 1,
    name: 'Dave Mitchell',
    role: 'Founder & Master Plumber',
    icon: '👷',
    yearsExperience: 15,
    licenceNote: 'NSW Lic. #267891',
    bio: "Dave started FlowRight in 2010 after a decade working for large plumbing contractors across Sydney. With NSW Plumbing Licence #267891 and full gas fitting authorisation, he still leads emergency callouts personally and sets the benchmark for every job. A Parramatta local born and bred.",
    isFeatured: true,
  },
  {
    id: 2,
    name: 'Mia Chen',
    role: 'Senior Plumber & Gas Fitter',
    icon: '🔧',
    yearsExperience: 8,
    licenceNote: 'Gas Fitter Auth.',
    bio: "Mia joined FlowRight in 2016 and quickly became indispensable. She specialises in hot water systems, gas fitting, and bathroom renovations. Her attention to detail and calm under pressure make her the first call for complex jobs. Based in Penrith, she covers the western corridor.",
    isFeatured: false,
  },
  {
    id: 3,
    name: 'Jake Thompson',
    role: 'Apprentice Plumber',
    icon: '⚙️',
    yearsExperience: 2,
    licenceNote: 'Apprentice Year 2',
    bio: "Jake joined FlowRight as a first-year apprentice in 2024, bringing fresh energy and a hunger to learn. Under Dave and Mia's guidance, he's already showing a real knack for CCTV drain inspections. When he's not honing his trade, Jake plays for the Blacktown Tigers.",
    isFeatured: false,
  },
]

export const serviceAreas = [
  { suburb: 'Parramatta', postcode: 2150 },
  { suburb: 'Penrith', postcode: 2750 },
  { suburb: 'Blacktown', postcode: 2148 },
  { suburb: 'Liverpool', postcode: 2170 },
  { suburb: 'Westmead', postcode: 2145 },
  { suburb: 'Merrylands', postcode: 2160 },
  { suburb: 'Auburn', postcode: 2144 },
  { suburb: 'Granville', postcode: 2142 },
  { suburb: 'Quakers Hill', postcode: 2763 },
  { suburb: 'Rooty Hill', postcode: 2766 },
  { suburb: 'St Marys', postcode: 2760 },
  { suburb: 'Campbelltown', postcode: 2560 },
  { suburb: 'Fairfield', postcode: 2165 },
  { suburb: 'Cabramatta', postcode: 2166 },
  { suburb: 'Bankstown', postcode: 2200 },
  { suburb: 'Lidcombe', postcode: 2141 },
  { suburb: 'Guildford', postcode: 2161 },
  { suburb: 'Mount Druitt', postcode: 2770 },
  { suburb: 'Windsor', postcode: 2756 },
  { suburb: 'Richmond', postcode: 2753 },
]

// Postcode ranges served: Inner/Mid Western Sydney, Campbelltown area, Penrith/Mt Druitt corridor
export const coveredPostcodeRanges = [
  [2140, 2200],
  [2560, 2570],
  [2745, 2770],
]

export const emergencyPricing = [
  {
    label: 'Standard Hours',
    times: 'Mon–Fri 7am–6pm · Sat 7am–4pm',
    icon: '☀️',
    fee: 120,
    highlight: false,
    badge: null,
  },
  {
    label: 'After Hours',
    times: 'Mon–Fri 6pm–7am · Sun all day',
    icon: '🌙',
    fee: 180,
    highlight: true,
    badge: 'MOST COMMON',
  },
  {
    label: 'Public Holidays',
    times: 'All NSW public holidays',
    icon: '📅',
    fee: 240,
    highlight: false,
    badge: null,
  },
]

export const whatToDoWhileWaiting = [
  {
    step: 1,
    title: 'Turn off your water main',
    detail: 'Locate your water metre (usually near the front of your property or in the meter box) and turn the valve clockwise to shut off the supply.',
    icon: '🔴',
  },
  {
    step: 2,
    title: 'Locate and close the stopcock',
    detail: 'Individual stopcocks under sinks or behind toilets can isolate specific fixtures without cutting water to the whole house.',
    icon: '🔧',
  },
  {
    step: 3,
    title: 'Turn off your hot water system',
    detail: 'If you have a burst pipe or flooding, switch off your hot water at the system to prevent damage to the unit.',
    icon: '🌡️',
  },
  {
    step: 4,
    title: 'Move valuables away from water',
    detail: 'Quickly relocate items that could be water-damaged — electronics, documents, furniture. Place towels to contain the spread.',
    icon: '📦',
  },
  {
    step: 5,
    title: 'Do NOT use electrical switches',
    detail: 'If water is near electrical outlets or your switchboard, do not touch any electrical switches. Call an electrician or 000 if in doubt.',
    icon: '⚡',
  },
]
