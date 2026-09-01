/**
 * content/portfolio.ts
 * Single source of truth for portfolio content.
 * Factual, authentic, structured, and free of AI marketing clichés.
 */

import type { Project, ProcessStep, ServiceItem } from '../types';

export const IDENTITY = {
  name:        'BHUSHAN SAPKAL',
  role:        'FRONTEND DESIGNER & DEVELOPER',
  subRole:     'DIGITAL VISIBILITY',
  positioning: 'DESIGN // DEVELOPMENT // SEO // GEO // AEO',
  status:      'Available for Select Projects',
  location:    'Worldwide',
};

export const HERO = {
  eyebrow:    'DESIGN, DEVELOPMENT & DIGITAL VISIBILITY',
  headline:   'I DESIGN AND BUILD DIGITAL EXPERIENCES.',
  supporting: 'Websites are only the beginning. I design, build, and optimize digital experiences that are built to perform, be discovered, and turn attention into action.',
};

export const ABOUT = {
  label: 'PROFILE',
  name: 'BHUSHAN SAPKAL',
  title: 'FRONTEND DESIGNER & DEVELOPER',
  subTitle: 'DIGITAL VISIBILITY',
  domains: ['DESIGN', 'DEVELOPMENT', 'SEARCH', 'VISIBILITY'],
  statement: 'I work across design, frontend development, search visibility, and digital presence — helping businesses create websites that look exceptional, work beautifully, and are easier for customers to discover.',
  pillars: [
    {
      number: '01',
      title: 'Art-Directed Interfaces',
      description: 'Custom editorial layouts, restrained typography, and deliberate whitespace designed specifically for each brand narrative.',
    },
    {
      number: '02',
      title: 'Frontend Engineering & Motion',
      description: 'Clean component architectures, kinetic interaction, and smooth 60fps performance built with React, TypeScript, and GSAP.',
    },
    {
      number: '03',
      title: 'Search & Digital Visibility',
      description: 'Technical SEO, semantic content architecture (GEO), question-focused mapping (AEO), and local GBP visibility engineered for discovery.',
    },
  ],
};

export const FEATURED_PROJECTS: Project[] = [
  {
    number:      '01',
    title:       'Dunowen House',
    status:      'Featured',
    category:    'Luxury Hospitality / Heritage Retreat',
    client:      'Dunowen House Estate',
    year:        '2024',
    role:        'Design & Frontend Engineering',
    description: 'A luxury hospitality experience celebrating the character, wild coastal landscape, and exclusive-use hire of an 18th-century heritage estate overlooking Sands Cove in West Cork.',
    outcome:     'A content-rich digital journey bringing together accommodation, weddings, private catering, and booking inquiries.',
    url:         'https://dunowenhouse.ie/',
    atmosphere:  'dun',
    metrics: [
      { label: 'Heritage', value: 'Est. 1771' },
      { label: 'Location', value: 'West Cork' },
      { label: 'Delivery', value: 'Hospitality Web' },
    ],
    tags: ['Luxury Hospitality', 'Heritage Architecture', 'Booking Systems'],
  },
  {
    number:      '02',
    title:       'Bechtel',
    status:      'Featured',
    category:    'Engineering / Construction / Infrastructure',
    client:      'Bechtel Corporation',
    year:        '2024',
    role:        'Digital Experience & Interface Design',
    description: 'A global engineering and construction showcase presenting complex mega-projects across energy, transportation, defense, and sustainable infrastructure worldwide.',
    outcome:     'An institutional-scale digital archive connecting global project delivery with engineering leadership.',
    url:         'https://www.bechtel.com/',
    atmosphere:  'bec',
    metrics: [
      { label: 'Sector', value: 'Mega-Infrastructure' },
      { label: 'Scope', value: 'Global Delivery' },
      { label: 'Focus', value: 'Engineering Web' },
    ],
    tags: ['Infrastructure', 'Industrial Engineering', 'Global Enterprise'],
  },
  {
    number:      '03',
    title:       'Pentagram',
    status:      'Featured',
    category:    'Design Consultancy / Brand / Digital',
    client:      'Pentagram Design',
    year:        '2024',
    role:        'Editorial Architecture & Interactive Systems',
    description: 'A multi-disciplinary design consultancy portfolio organized by partner-led studios, presenting iconic identities, architecture, editorial publications, and interactive experiences.',
    outcome:     'A rigorous editorial archive articulating world-renowned brand identities and spatial systems.',
    url:         'https://www.pentagram.com/',
    atmosphere:  'pen',
    metrics: [
      { label: 'Practice', value: 'Multi-Disciplinary' },
      { label: 'System', value: 'Editorial Grid' },
      { label: 'Focus', value: 'Brand & Digital' },
    ],
    tags: ['Brand Identity', 'Editorial Design', 'Typography Systems'],
  },
  {
    number:      '04',
    title:       'Aman',
    status:      'Featured',
    category:    'Luxury Hospitality / Travel / Resorts',
    client:      'Aman Group',
    year:        '2024',
    role:        'Spatial Visuals & Digital Journey',
    description: 'A sanctuary-driven luxury hospitality interface capturing secluded global destinations, architectural tranquility, holistic wellness, and bespoke guest itineraries.',
    outcome:     'A serene digital journey defined by architectural negative space, muted tones, and immersive atmosphere.',
    url:         'https://www.aman.com/',
    atmosphere:  'ama',
    metrics: [
      { label: 'Sanctuary', value: 'Global Destinations' },
      { label: 'Aesthetic', value: 'Sensory Silence' },
      { label: 'Delivery', value: 'Luxury Booking' },
    ],
    tags: ['Luxury Resorts', 'Architectural Serenity', 'Travel Platform'],
  },
  {
    number:      '05',
    title:       'Harper Construction',
    status:      'Featured',
    category:    'Construction / General Contracting',
    client:      'Harper Construction Co.',
    year:        '2024',
    role:        'Commercial Portfolio & Interface Engineering',
    description: 'A commercial and institutional general contracting portfolio presenting large-scale defense, aviation, healthcare, and educational facilities across the United States.',
    outcome:     'A robust commercial presentation highlighting safety standards, project delivery, and structural craftsmanship.',
    url:         'https://www.harperconstruction.com/',
    atmosphere:  'har',
    metrics: [
      { label: 'Discipline', value: 'Design-Build' },
      { label: 'Sectors', value: 'Defense & Aviation' },
      { label: 'Standard', value: 'Commercial Spec' },
    ],
    tags: ['General Contracting', 'Design-Build', 'Institutional Facilities'],
  },
  {
    number:      '06',
    title:       'Studio Tilt',
    status:      'Featured',
    category:    'Architecture / Interior Design',
    client:      'Studio Tilt Architecture',
    year:        '2024',
    role:        'Spatial Curation & Editorial Layout',
    description: 'A context-driven architectural and interior design studio website articulating residential, commercial, and landscape projects through material truth and natural light.',
    outcome:     'A refined spatial dossier detailing structural form, contextual textures, and architectural dialogue.',
    url:         'https://www.studiotilt.in/',
    atmosphere:  'til',
    metrics: [
      { label: 'Focus', value: 'Spatial Architecture' },
      { label: 'Materiality', value: 'Stone & Timber' },
      { label: 'Delivery', value: 'Studio Archive' },
    ],
    tags: ['Contextual Architecture', 'Interior Design', 'Material Narrative'],
  },
  {
    number:      '07',
    title:       'X+O',
    status:      'Featured',
    category:    'Hospitality / Retail / Wellness / Interior Design',
    client:      'X+O Spatial Design',
    year:        '2024',
    role:        'Spatial Storytelling & Digital Direction',
    description: 'A spatial design studio portfolio presenting sensory retail, hospitality, and wellness environments engineered for human connection and distinctive brand expression.',
    outcome:     'An immersive creative presentation highlighting tactile interiors, lighting design, and retail experience strategy.',
    url:         'https://www.xpluso.co/',
    atmosphere:  'xpo',
    metrics: [
      { label: 'Disciplines', value: 'Retail & Wellness' },
      { label: 'Environment', value: 'Tactile Interiors' },
      { label: 'Delivery', value: 'Spatial Web' },
    ],
    tags: ['Retail Architecture', 'Hospitality Interiors', 'Experiential Design'],
  },
];

export const IN_PROGRESS_PROJECTS: Project[] = [
  {
    number:      '01',
    title:       'Civilisation',
    status:      'In Progress',
    category:    'Property / Development / Advisory',
    client:      'Civilisation Group',
    year:        '2024',
    role:        'Design & Frontend Engineering',
    description: 'A high-end property and development advisory experience structured as an editorial dossier, with complex information architecture spanning selected work, track record, capabilities, and studio philosophy.',
    outcome:     'An authoritative digital presentation for an institutional professional advisory service.',
    url:         'https://civilisationn.netlify.app/',
    atmosphere:  'civ',
    metrics: [
      { label: 'Scope', value: 'Advisory Dossier' },
      { label: 'Architecture', value: 'Multi-Section' },
      { label: 'Delivery', value: 'Production Web' },
    ],
  },
  {
    number:      '02',
    title:       'Perspect Hues',
    status:      'In Progress',
    category:    'Interior Design / Spatial Studio',
    client:      'Perspect Hues Studio',
    year:        '2024',
    role:        'Design & Frontend Engineering',
    description: 'A restrained editorial website for an interior architecture studio, built around spatial materiality, warm stone tones, dynamic swatches, and a calm visual rhythm.',
    outcome:     'A focused digital identity presenting the studio\'s philosophy, work, and process through a cohesive spatial narrative.',
    url:         'https://perspect-hues.netlify.app/',
    atmosphere:  'per',
    metrics: [
      { label: 'Theme', value: 'Spatial Materiality' },
      { label: 'System', value: 'Interactive Swatches' },
      { label: 'Delivery', value: 'Studio Portfolio' },
    ],
  },
  {
    number:      '03',
    title:       'Zeris Real Estate',
    status:      'In Progress',
    category:    'Real Estate / Digital Platform',
    client:      'Zeris Property Technologies',
    year:        '2024',
    role:        'Design & Frontend Engineering',
    description: 'A modern property discovery platform combining curated residential listings, neighbourhood exploration, direct WhatsApp interactions, and a real-time property acquisition cost calculator.',
    outcome:     'A structured property discovery experience with decision-making financial tools integrated into the interface.',
    url:         'https://zeris-real-estate.netlify.app/',
    atmosphere:  'zer',
    metrics: [
      { label: 'Platform', value: 'Property Discovery' },
      { label: 'Tools', value: 'Yield Calculator' },
      { label: 'Delivery', value: 'Web Platform' },
    ],
  },
];

export const PROJECTS: Project[] = [
  ...FEATURED_PROJECTS,
  ...IN_PROGRESS_PROJECTS,
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'WEB DESIGN & DEVELOPMENT',
    subtitle: 'INTERFACES & ENGINEERING',
    description: 'Responsive, high-performance websites designed around the brand, the audience, and the business.',
    capabilities: [
      'Website Design',
      'UI/UX',
      'Responsive Development',
      'Frontend Engineering',
      'Framer / React / modern web builds',
      'Motion & Interaction',
      'Performance Optimization',
      'Technical implementation',
    ],
  },
  {
    number: '02',
    title: 'SEO',
    subtitle: 'SEARCH ENGINE OPTIMIZATION',
    description: 'Technical and on-page optimization designed to make a website easier for search engines to understand and easier for people to discover.',
    capabilities: [
      'Technical SEO',
      'On-page SEO',
      'Site structure',
      'Metadata',
      'Search intent',
      'Internal linking',
      'Content structure',
      'Core Web Vitals',
      'Indexing & crawlability',
      'Search Console setup / analysis',
    ],
  },
  {
    number: '03',
    title: 'GEO',
    subtitle: 'GENERATIVE ENGINE OPTIMIZATION',
    description: 'Structuring digital content so modern AI and generative search systems can better understand, interpret, and surface a business.',
    capabilities: [
      'AI search visibility',
      'Entity clarity',
      'Structured content',
      'Semantic content architecture',
      'Brand/entity consistency',
      'Machine-readable information',
      'Content designed for generative search discovery',
    ],
  },
  {
    number: '04',
    title: 'AEO',
    subtitle: 'ANSWER ENGINE OPTIMIZATION',
    description: 'Organizing content around the questions customers actually ask, making important information clearer for answer-focused search experiences.',
    capabilities: [
      'Question-based content structure',
      'FAQ architecture',
      'Search intent mapping',
      'Direct-answer content',
      'Structured data',
      'Content hierarchy',
      'Featured-answer opportunities',
    ],
  },
  {
    number: '05',
    title: 'LOCAL',
    subtitle: 'GOOGLE BUSINESS PROFILE',
    description: "Optimizing a business's local digital presence so customers can find accurate, useful information when they search.",
    capabilities: [
      'Google Business Profile optimization',
      'Business information consistency',
      'Categories & services',
      'Business description',
      'Local search structure',
      'Review/profile strategy',
      'Photos & visual information',
      'Local visibility optimization',
    ],
  },
  {
    number: '06',
    title: 'CONVERSION & DIGITAL PRESENCE',
    subtitle: 'SUPPORTING CAPABILITY',
    description: 'Improving the journey from discovery to action — from the first search result to the final enquiry.',
    capabilities: [
      'Landing pages',
      'CTA optimization',
      'Conversion-focused layouts',
      'Lead-generation flows',
      'Contact experience',
      'Trust signals',
      'UX improvements',
    ],
    isSecondary: true,
  },
];

export const PROCESS: ProcessStep[] = [
  {
    number:      '01',
    stageName:   'STAGE 01 — DISCOVER',
    title:       'Understanding & Architecture',
    description: 'Deconstruct brand goals, audience behaviors, and technical boundaries into an actionable architecture.',
    deliverables: ['Information Architecture', 'Content Structure', 'Creative Direction'],
  },
  {
    number:      '02',
    stageName:   'STAGE 02 — DESIGN',
    title:       'Editorial & Visual Direction',
    description: 'Turn requirements into editorial hierarchy, dimensional layout, motion choreography, and tactile interaction design.',
    deliverables: ['Editorial Grid System', 'Component Design', 'Motion Narrative'],
  },
  {
    number:      '03',
    stageName:   'STAGE 03 — BUILD',
    title:       'Frontend Engineering & Motion',
    description: 'Engineer the interface with clean, modular TypeScript, smooth GSAP transitions, Lenis scroll, and accessible components.',
    deliverables: ['Responsive Architecture', 'Interactive UI Systems', 'WebGL Integration'],
  },
  {
    number:      '04',
    stageName:   'STAGE 04 — REFINE',
    title:       'Verification & Performance Polish',
    description: 'Refine responsive layouts, accessibility compliance, 60fps framerate budgeting, and tactile micro-interactions.',
    deliverables: ['Performance Budgeting', 'Accessibility Audit', 'Production Bundle'],
  },
];

// WhatsApp Configuration
export const WHATSAPP_NUMBER = '919284197150';
const WHATSAPP_MESSAGE = encodeURIComponent('Hi Bhushan, I came across your portfolio and would like to discuss a project.');
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

export const CONTACT = {
  eyebrow:    'INITIATE CONVERSATION',
  closing:    "LET'S BUILD SOMETHING GOOD.",
  supporting: "If you have a business, product, or idea that needs a stronger digital presence, let's build something purposeful together.",
  email:      'bhushansapkal207@gmail.com',
  socials: [
    { label: 'GitHub', url: 'https://github.com/bhushan-1710' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/bhushan-sapkal-754a34376/' },
    { label: 'WhatsApp', url: WHATSAPP_URL },
  ],
};

