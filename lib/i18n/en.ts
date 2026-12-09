import type { Dictionary } from './id';

/**
 * English copy. Mirrors `id.ts` key for key — the `Dictionary` annotation makes
 * a missing key a compile error.
 *
 * This is also a rewrite, not a translation of the old text. The previous copy
 * leaned on filler headings ("Engineering excellence for high-stake
 * infrastructure", "Comprehensive solutions for every need", "Bring your vision
 * to life with us") that said nothing a client could act on. Replaced with the
 * scope, the numbers, and the process.
 */
export const en: Dictionary = {
  nav: {
    label: 'Main navigation',
    mobileLabel: 'Navigation',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    home: 'Home',
    about: 'About Us',
    profile: 'Company Profile',
    gallery: 'Gallery',
    video: 'Video Gallery',
    faq: 'FAQ',
    services: 'Services',
    projects: 'Projects',
    contact: 'Contact',
    quoteCta: 'Request a Quote',
    mobileQuoteNote: 'Send us the scope and we will come back with a survey date.',
    switchLabel: 'Choose language',
  },

  common: {
    skipToContent: 'Skip to main content',
    contactUs: 'Contact Us',
    chatWhatsApp: 'Chat on WhatsApp',
    sendBrief: 'Send Project Details',
    waOpener: 'Hello MUJ, I would like to discuss a project.',
  },

  home: {
    metaTitle: 'Office Fit-Out, Renovation & MEP Contractor',
    metaDescription:
      'PT. Multitech Utama Jaya (MUJ Construction) delivers office fit-out, warehouse and house renovation, and MEP work in Jakarta, Bekasi, Yogyakarta, Balikpapan, and beyond. Survey and 3D design before work starts.',
    heroEyebrow: 'Since 2019',
    heroHeading: 'Office Fit-Out, Renovation\n& MEP Contractor',
    heroLead:
      'One team for civil, electrical, mechanical, and plumbing work — from survey and 3D design through handover. 20 completed projects across 9 cities since 2019.',
    heroTagline: 'Strong Foundations. Greater Tomorrows.',
    heroPrimaryCta: 'See our projects',
    heroSecondaryCta: 'Our services',
    credentials: [
      { top: '{projects} Projects', bottom: 'Delivered' },
      { top: '{cities} Cities', bottom: 'Covered' },
      { top: 'Survey & 3D', bottom: 'Before We Build' },
    ],

    sectorsEyebrow: 'Four operational sectors',
    sectorsHeading: 'Civil, Electrical,\nMechanical, Plumbing',
    sectorsLink: 'See the full scope',

    milestonesEyebrow: 'Track record',
    milestonesHeading: 'MUJ Since 2019',

    projectsEyebrow: 'Selected projects',
    projectsHeading: '{shown} of {total}\nCompleted Projects',
    projectsLink: 'Open the full portfolio',

    brandsEyebrow: 'Materials & equipment',
    brandsHeading: 'The Brands We\nBuild With',
    brandsNote: '{count} material and equipment brands we specify on MUJ projects.',

    ctaEyebrow: 'Project consultation',
    ctaHeading: 'Tell Us What Needs Building',
    ctaBody:
      'Send the scope and the location. We schedule a survey, then build the quote from measurements taken on site — not from a price list.',
  },

  services: {
    metaTitle: 'Services',
    metaDescription:
      'What MUJ Construction builds: office fit-out, house and warehouse renovation, infrastructure, HVAC, electrical panels, generators, lighting, cabling, hydrant systems, wastewater treatment, and clean water networks.',
    heroEyebrow: 'Scope of work',
    heroTitle: 'Services',
    heroDescription:
      'Four sectors that close one building cycle: structure, power, mechanical systems, and water. One contractor, one schedule.',

    approachEyebrow: 'How we work',
    approachHeading: 'Measure First,\nQuote Second',
    approachBody:
      'Every quote we issue starts from a site survey, not a standard rate card. The condition of the existing building, site access, and utility points drive cost far more than floor area does.',
    compare: {
      listLabel: 'Standard price list',
      surveyLabel: 'MUJ site survey',
      sees: 'What gets counted',
      factorCount: '{n} factors',
      factorCountOne: '{n} factor',
      listFactors: ['Floor area'],
      surveyFactors: [
        'Floor area',
        'Condition of the existing building',
        'Access and loading route',
        'Utility points',
        'Measured site dimensions and condition',
        'Client needs and preferences',
      ],
    },

    scopeCount: '{n} scopes',
    scopeCountOne: '{n} scope',
    categoriesEyebrow: 'Four operational sectors',
    categoriesHeading: 'The Sectors We Handle',


    processEyebrow: 'Workflow',
    processHeading: 'Survey, 3D Design, Build',

    brandsEyebrow: 'Materials & equipment',
    brandsHeading: 'Brands We Specify',

    ctaHeading: 'Tell Us What Needs Building',
    ctaBody:
      'Send the scope and the location. We arrange the survey, then quote from real measurements.',
  },

  projects: {
    metaTitle: 'Projects',
    metaDescriptionPrefix: 'completed projects by MUJ Construction',
    metaDescriptionSuffix:
      '— office fit-out, warehouses, residential renovation, and MEP installation across Indonesia.',
    registerEyebrow: 'Work register',
    registerHeading: '{projects} Projects,\n{cities} Cities',
    reachSummary: '{projects} completed projects across {cities} cities on {islands} islands. Ordered by region — find the one nearest you.',
    registerCount: '{shown} of {total} projects',
    filterAll: 'All',
    islandCount: '{n} projects',
    islands: {
      jawa: 'Java',
      kalimantan: 'Kalimantan',
      sumatra: 'Sumatra',
    },
    categories: {
      fitout: 'Office Fit-Out',
      warehouse: 'Warehouse & Industrial',
      commercial: 'Renovation & Commercial',
      mep: 'MEP & Electrical',
      residential: 'Residential',
    },
  },

  gallery: {
    metaTitle: 'Gallery',
    metaDescription:
      'Photo documentation of MUJ Construction projects: office fit-out, residential renovation, warehouse, MEP, and commercial works across Indonesia.',
    heroEyebrow: 'Project documentation',
    heroTitle: 'Gallery',
    heroDescription:
      'Photographs taken on our own sites — fit-out, renovation, warehouse, and MEP work across Java, Kalimantan, and Sumatra.',
    filterAll: 'All',
    countSummary: '{photos} photos from {projects} projects',
  },

  video: {
    metaTitle: 'Video Gallery',
    metaDescription:
      'Video material from MUJ Construction covering site work and delivery capability.',
    heroEyebrow: 'Video material',
    heroTitle: 'Video Gallery',
    heroDescription:
      'Footage of how we work. Site documentation is added here as each project wraps.',
    conceptBadge: 'Concept visual',
    play: 'Play',
    close: 'Close video',
  },

  profile: {
    metaTitle: 'Company Profile',
    metaDescription:
      'PT. Multitech Utama Jaya — a general contractor established 17 November 2019, delivering civil, electrical, mechanical, and plumbing work across Indonesia.',
    heroEyebrow: 'Who we are',
    heroTitle: 'Company Profile',
    heroDescription:
      'PT. Multitech Utama Jaya has delivered general contracting since November 2019 — civil, electrical, mechanical, and plumbing, under one accountable team.',

    overviewEyebrow: 'Company overview',
    overviewHeading: 'A Contractor That\nFinishes the Job',
    overviewBody1:
      'MUJ is a general contractor for civil, mechanical, electrical, and plumbing work. Our legal documentation is complete — Notarial Deed, NIB, and NPWP — and we have delivered projects for office, banking, warehouse, retail, and food & beverage clients across Java, Kalimantan, and Sumatra.',
    overviewBody2:
      'Our strength is in the detail: a careful survey, a design the client signs off before work starts, and crews placed according to what each of them is actually good at.',
    downloadProfile: 'Company profile (PDF, 15 MB)',

    journeyEyebrow: 'Our journey',
    revColRev: 'Rev',
    revColYear: 'Year',
    revColDesc: 'Description',
    revGap: '+{years} yrs',
    revGapOne: '+{years} yr',
    revSheetLabel: 'Sheet',
    revSheetValue: 'Company Record',
    revLatestLabel: 'Latest revision',
    journeyHeading: 'From 2019 to Today',

    visionLabel: 'Vision',
    missionLabel: 'Mission',
    valuesMandate: 'Mandatory on every project',
    valuesLabel: 'The values we hold',
    leadershipHeading: 'The People Behind Our Work',

    ctaHeading: 'Ready to Start?',
    ctaBody: 'Send us your scope and location — we arrange the survey, then quote from there.',
  },

  faq: {
    metaTitle: 'FAQ',
    metaDescription:
      'Questions clients ask MUJ Construction: scope of services, legal documents, workflow, coverage area, and how to reach our team.',
    heroEyebrow: 'Questions & answers',
    heroTitle: 'Frequently Asked',
    heroDescription:
      'What clients usually ask before a project starts — company background, scope of services, and how we run a job from survey to handover.',
    searchPlaceholder: 'Search questions…',
    searchClear: 'Clear search',
    searchCount: '{shown} of {total} questions',
    searchEmpty: 'No questions match “{query}”. Try another keyword, or just ask us on WhatsApp.',
    chapters: {
      company: 'About the company',
      scope: 'Scope of work',
      process: 'How we work',
      principles: 'Principles & proof',
    },
  },

  contact: {
    metaTitle: 'Contact',
    metaDescription:
      'Contact PT. Multitech Utama Jaya in Bekasi. Request a survey and quote for civil, electrical, mechanical, and plumbing work.',
    heroEyebrow: 'Get in touch',
    heroTitle: 'Contact Our Team',
    heroDescription:
      'Have a project or a partnership in mind? Reach our operations and engineering desk directly, or send the scope through the form — we will follow up with a survey date.',

    channelsEyebrow: 'Office channels',
    channelsHeading: 'Contact Information',
    channelsBody:
      'Reach our engineering, procurement, and operations divisions by phone, email, or by visiting the office.',
    officeLabel: 'Office / Location',
    phoneLabel: 'Phone',
    emailLabel: 'Email',

    mapEyebrow: 'Location finder',
    mapHeading: 'Office Map',
    mapBody:
      'Our operations base is in Jakamulya, South Bekasi. Use the map below to navigate to the office.',
    openInMaps: 'Open in Google Maps',
    mapTitle: 'MUJ Construction office location',

    form: {
      heading: 'Request a Quote',
      intro:
        'Four fields only. Your number comes through with the WhatsApp message, so there is no need to type it again.',
      name: 'Your name',
      work: 'Type of work',
      location: 'Project location',
      message: 'What you need done',
      placeholderName: 'e.g. Budi Santoso',
      placeholderLocation: 'e.g. Bekasi, West Java',
      placeholderMessage:
        'Describe the current condition of the building and the result you are after. The more detail, the better we can prepare the survey.',
      submit: 'Send via WhatsApp',
      previewNote: 'The message opens in WhatsApp first — you can read and edit it before sending.',
      workTypes: [
        'Civil / Structural',
        'Electrical',
        'Mechanical Electrical (MEP)',
        'Plumbing',
        'Office fit-out',
        'Renovation (house / warehouse)',
        'Several at once / not sure yet',
      ],
      sentHeading: 'WhatsApp Is Open',
      sentBody:
        'Thank you, {name}. Your message is ready in WhatsApp — give it a read, then hit send. We reply within 24 working hours.',
      sentAgain: 'Fill in again',
    },
  },

  footer: {
    blurb:
      'Civil, electrical, mechanical, and plumbing contractor. Fully incorporated, delivering office, warehouse, and residential projects since 2019.',
    quickLinks: 'Quick Links',
    ourServices: 'Our Services',
    contactUs: 'Contact',
    workingHours: 'Working Hours',
    allServices: 'All services',
    closedNote: 'Closed on Sundays and public holidays.',
    hours: [
      { days: 'Monday – Friday', time: '09:00 – 17:00' },
      { days: 'Saturday', time: '08:00 – 12:00' },
    ],
    motto: ['Build', 'Engineer', 'Deliver'],
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    addressLabel: 'Office address',
    emailRoles: { operational: 'Operations email', company: 'Company email' },
    viewOnMaps: 'View on Google Maps',
    followUs: 'Follow us',
    bannerHeading: 'Got a project to build?',
    bannerBody: 'Send us the scope and our team will follow up with a survey date.',
    bannerCta: 'Chat on WhatsApp',
    rights: 'All rights reserved.',
  },
};
