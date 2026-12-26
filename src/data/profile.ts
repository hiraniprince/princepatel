export interface ExperienceItem {
  id: string;
  index: string;
  company: string;
  role: string;
  duration: string;
  periodNote: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface CapabilityGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  items: { name: string; techKey: string; context?: string }[];
  orbitPreset: { x: number; y: number; scale: number };
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  role: string;
  stack: string[];
  summary: string;
  contribution: string[];
  plateType: 'sizing-calculator' | 'theme-architecture' | 'landing-system';
  plateCaption: string;
  conceptNote: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  board: string;
  score: string;
  year: string;
}

export const PROFILE = {
  fullName: 'Prince N. Hirani',
  firstName: 'Prince',
  lastName: 'Hirani',
  monogram: 'PH.',
  headlineRole: 'Web Developer · WordPress, Custom CMS (Laravel) & Frontend',
  shortRole: 'Web Developer · WordPress · Custom CMS (Laravel) · React.js',
  location: 'Ahmedabad, Gujarat, India',
  hometown: 'Moti Paneli, Rajkot, Gujarat',
  coordinates: '23.0225° N, 72.5714° E',
  timeZone: 'Asia/Kolkata',
  email: 'princehirani9977@gmail.com',
  workEmail: 'prince@karmaasource.com',
  alternateEmail: 'princepatel9977@gmail.com',
  phones: ['+91 99746 30508', '+91 75672 28899'],
  linkedin: 'https://www.linkedin.com/in/prince-hirani-bb1428171',
  linkedinLabel: 'linkedin.com/in/prince-hirani-bb1428171',
  languages: ['English', 'Gujarati', 'Hindi'],
  degreeShort: 'B.Tech Electronics & Communication · CHARUSAT',
  availability: 'Dedicated project support & collaboration',
  heroIntro:
    'Ahmedabad-based web developer with 4+ years of hands-on experience specializing in WordPress engineering, Custom CMS development powered by Laravel, pixel-accurate Figma implementation, and AI-assisted workflows.',
  aboutLead:
    'Translating complex Figma designs and business requirements into custom CMS platforms, fast websites, and cleanly coded experiences.',
  aboutParagraphs: [
    'I am Prince N. Hirani, a dedicated Web Developer trained in Electronics & Communication Engineering (B.Tech, First Class, CHARUSAT University) with 4+ years of professional experience building and maintaining production websites across Ahmedabad-based digital teams.',
    'My core focus spans WordPress theme customization, plugin modification and development, Custom CMS Development (Laravel-based), and pixel-faithful Figma UI/UX implementation across Elementor, WPBakery, Divi Theme Builder, and Bravo Theme Builder — alongside Shopify, React.js, JavaScript, and PHP.',
    'Whether engineering custom sizing calculators for e-commerce products, crafting coaching and membership landing pages, or resolving complex bugs on ongoing client platforms, I pair clean coding practices with AI-assisted workflows (Google AI certified) to ship faster without sacrificing detail.',
  ],
  strengths: [
    { index: '01', title: 'Attention to Detail', detail: 'Strict Figma-to-code fidelity across layout, spacing, and typography.' },
    { index: '02', title: 'Clean Coding Practices', detail: 'Maintainable WordPress, Laravel, PHP, CSS, and JavaScript structures.' },
    { index: '03', title: 'AI-Assisted Acceleration', detail: 'Modern LLM tooling for faster prototyping, optimization, and debugging.' },
    { index: '04', title: 'Fast Issue Resolution', detail: 'Rapid diagnosis and dependable fixes across live production sites.' },
    { index: '05', title: 'Ownership & Responsibility', detail: 'Dedicated ongoing support under founder & delivery oversight.' },
  ],
  deliveryDomains: [
    'Custom CMS Development (Laravel)',
    'E-Commerce Websites',
    'Corporate WordPress Themes',
    'Coaching & Membership Landing Pages',
    'Figma-Strict UI/UX Implementation',
    'Plugin Modification & Custom Utilities',
  ],
  subjectInterests: ['WordPress', 'Custom CMS (Laravel)', 'JavaScript', 'React.js'],
  quickFacts: [
    { label: 'Total Experience', value: '4+ Yrs' },
    { label: 'Started in Web Dev', value: '2019' },
    { label: 'Page Builders', value: '04' },
    { label: 'Languages', value: 'EN · GU · HI' },
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'karmaa-source',
    index: '01',
    company: 'Karmaa Source Private Limited',
    role: 'Web Developer',
    duration: '2023 — Present',
    periodNote: 'Full-time · Dedicated Ongoing Support · Founder / Delivery Oversight',
    location: 'Ahmedabad, Gujarat',
    summary:
      'Leading ongoing website development, WordPress theme customization, Custom CMS development (Laravel-based), plugin modification & development, and Figma-to-code frontend implementation.',
    highlights: [
      'Website development, corporate theme customization, Custom CMS architecture (Laravel-based), and plugin modification & development.',
      'Frontend UI/UX implementation strictly aligned with Figma designs across responsive breakpoints.',
      'Page-builder integration across Elementor, WPBakery, Divi Theme Builder, and Bravo Theme Builder.',
      'Bug fixing, performance optimization, website maintenance, and dedicated ongoing client support.',
    ],
    stack: [
      'WordPress',
      'Laravel',
      'Elementor',
      'WPBakery',
      'Divi',
      'Bravo',
      'Shopify',
      'React.js',
      'PHP',
    ],
  },
  {
    id: 'cogent-commerce',
    index: '02',
    company: 'Cogent Commerce',
    role: 'Junior WordPress Developer',
    duration: 'May 2019 — Dec 2020',
    periodNote: '1 Yr 8 Mos · 6-Month Training + Full-time',
    location: '904, Ganesh Glory, SG Highway to Jagatpur Road, Ahmedabad',
    summary:
      'Built commercial foundations across WordPress core code updates, responsive e-commerce frontends, and pixel-faithful Figma-to-code delivery.',
    highlights: [
      'Started with 6 months of structured training before transitioning into full-time frontend and WordPress engineering.',
      'Delivered e-commerce frontend updates and custom sizing-calculator logic aligned directly with client requirements.',
      'Maintained and redesigned WordPress websites working inside core template code as well as Elementor and WPBakery page builders.',
    ],
    stack: ['WordPress', 'HTML5', 'CSS3', 'JavaScript', 'jQuery', 'Figma', 'Elementor', 'WPBakery'],
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    id: 'cms-commerce',
    index: '01',
    title: 'CMS, Builders & Commerce',
    subtitle: 'Platforms built to convert and scale',
    description:
      'Tailored Custom CMS engineering on Laravel, core WordPress theme & plugin work, four major visual builders, and modern e-commerce storefronts.',
    items: [
      { name: 'Custom CMS (Laravel)', techKey: 'Laravel', context: 'Tailored admin & content architecture' },
      { name: 'WordPress', techKey: 'WordPress', context: 'Themes, core code & plugin dev' },
      { name: 'Elementor', techKey: 'Elementor', context: 'Modular landing & CMS systems' },
      { name: 'WPBakery', techKey: 'WPBakery', context: 'Structured visual page layouts' },
      { name: 'Divi & Bravo Builders', techKey: 'Divi', context: 'Advanced theme builder setups' },
      { name: 'Shopify', techKey: 'Shopify', context: 'Storefront customization' },
    ],
    orbitPreset: { x: 0.25, y: 0.6, scale: 1.05 },
  },
  {
    id: 'frontend-languages',
    index: '02',
    title: 'Engineering Stack',
    subtitle: 'Core languages & application foundations',
    description:
      'Clean, maintainable markup and scripting backed by interactive React interfaces, PHP, and Laravel-powered custom CMS backends.',
    items: [
      { name: 'Laravel', techKey: 'Laravel', context: 'Custom CMS & backend engineering' },
      { name: 'PHP', techKey: 'PHP', context: 'WordPress themes & plugin coding' },
      { name: 'React.js', techKey: 'React.js', context: 'Component-driven interfaces' },
      { name: 'JavaScript', techKey: 'JavaScript', context: 'Interactive DOM & custom logic' },
      { name: 'HTML5 & CSS3', techKey: 'HTML5', context: 'Semantic, pixel-accurate UI' },
      { name: 'jQuery', techKey: 'jQuery', context: 'Theme scripting & legacy support' },
    ],
    orbitPreset: { x: -0.35, y: 1.8, scale: 0.96 },
  },
  {
    id: 'design-tools',
    index: '03',
    title: 'Design & Dev Tools',
    subtitle: 'From Figma frame to production commit',
    description:
      'Everyday craft environments bridging visual precision, vector graphics, and rapid modern code editing.',
    items: [
      { name: 'Figma to Code', techKey: 'Figma', context: 'Strict layout & spacing fidelity' },
      { name: 'Adobe Illustrator', techKey: 'Adobe Illustrator', context: 'Vector graphics & assets' },
      { name: 'VS Code', techKey: 'VS Code', context: 'Primary development environment' },
      { name: 'Cursor', techKey: 'Cursor', context: 'AI-native code editor' },
      { name: 'Trae', techKey: 'Trae', context: 'Assisted engineering IDE' },
      { name: 'Antigravity', techKey: 'Antigravity', context: 'Agentic development workspace' },
    ],
    orbitPreset: { x: 0.5, y: 2.9, scale: 1.08 },
  },
  {
    id: 'ai-workflows',
    index: '04',
    title: 'AI Workflows',
    subtitle: 'Google AI certified · accelerated delivery',
    description:
      'Practical integration of cloud and local LLMs for performance optimization, faster debugging, documentation synthesis, and clean prototyping.',
    items: [
      { name: 'Google AI Certified', techKey: 'Google AI', context: 'Verified certification' },
      { name: 'Claude AI', techKey: 'Claude AI', context: 'Architecture & refactoring' },
      { name: 'ChatGPT', techKey: 'ChatGPT', context: 'Rapid iteration & problem solving' },
      { name: 'DeepSeek', techKey: 'DeepSeek', context: 'Technical reasoning support' },
      { name: 'Open WebUI & Local LLMs', techKey: 'Open WebUI', context: 'Self-hosted private workflows' },
      { name: 'NotebookLM', techKey: 'NotebookLM', context: 'Research & doc synthesis' },
    ],
    orbitPreset: { x: -0.2, y: 4.1, scale: 1.02 },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'just-chaps',
    index: '01',
    title: 'Just Chaps',
    category: 'E-Commerce Frontend · Custom Utility',
    role: 'Developer',
    stack: ['Figma', 'HTML5', 'CSS3', 'JavaScript'],
    summary:
      'E-commerce design overhaul and custom waterproof-product sizing calculator implemented directly against Figma designs and client specification.',
    contribution: [
      'Translated updated Figma designs into clean, responsive e-commerce storefront views.',
      'Engineered an interactive sizing calculator specifically for waterproof products to streamline customer fit selection.',
      'Presented interactive calculator logic and storefront refinements directly against client requirements.',
    ],
    plateType: 'sizing-calculator',
    plateCaption: 'Architectural Study · Sizing Logic Module',
    conceptNote:
      'Interactive demonstration illustrates the sizing-selector interaction pattern; exact brand sizing tables are omitted to preserve client confidentiality.',
    liveUrl: 'https://www.justchaps.com',
    liveLabel: 'justchaps.com',
  },
  {
    id: 'cogent-commerce-site',
    index: '02',
    title: 'Cogent Commerce',
    category: 'WordPress · Full Theme Redesign',
    role: 'Developer',
    stack: ['WordPress', 'HTML5', 'CSS3', 'Figma'],
    summary:
      'End-to-end corporate WordPress theme redesign translating complete Figma layouts into clean, maintainable production HTML and CSS across the entire site.',
    contribution: [
      'Executed full-site theme design updates inside WordPress templates following Figma specs closely.',
      'Structured reusable HTML and CSS rules across core sections to maintain visual consistency.',
      'Balanced visual fidelity with reliable cross-section responsiveness and easy content maintenance.',
    ],
    plateType: 'theme-architecture',
    plateCaption: 'Architectural Study · Full-Site Theme Grid',
    conceptNote:
      'Interactive comparison study represents the Figma-to-WordPress grid overhaul process described in project records.',
    liveUrl: 'https://www.cogentcommerce.com',
    liveLabel: 'cogentcommerce.com',
  },
  {
    id: 'coachmitulpatel',
    index: '03',
    title: 'Coachmitulpatel',
    category: 'WordPress · Coaching & Landing Pages',
    role: 'Developer',
    stack: ['WordPress', 'Elementor', 'WPBakery'],
    summary:
      'Dedicated coaching and conversion-focused landing pages crafted for a trainer using structured Elementor and WPBakery page-builder architectures.',
    contribution: [
      'Designed and assembled structured coaching and membership-ready landing pages tailored to clear program presentation.',
      'Built modular layouts in Elementor and WPBakery so non-technical teams can easily update copy and offers.',
      'Focused on crisp typographic hierarchy, scannable sections, and responsive mobile readability.',
    ],
    plateType: 'landing-system',
    plateCaption: 'Architectural Study · Modular Page Sections',
    conceptNote:
      'Visual composition depicting the modular section system built with WordPress page builders.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech in Electronics and Communication',
    institution: 'Chandubhai S. Patel Institute of Technology',
    board: 'CHARUSAT University',
    score: '7.14 CGPA (First Class)',
    year: '2017 — 2021',
  },
  {
    degree: 'Higher Secondary Education (H.S.C.)',
    institution: 'Shree Sandipani Vidhya Sankul, Dhoraji, Rajkot',
    board: 'Gujarat Board',
    score: '70.17 Percentile (64.16%)',
    year: '2017',
  },
  {
    degree: 'Secondary Education (S.S.C.)',
    institution: 'Unique School of Science, Dhoraji, Rajkot',
    board: 'Gujarat Board',
    score: '95.69 Percentile (76.33%)',
    year: '2015',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Google AI',
    issuer: 'Google',
    source: 'Verified on LinkedIn Profile',
    description:
      'Foundational certification in applied artificial intelligence concepts and modern AI productivity tools.',
  },
];

export const MARQUEE_ITEMS = [
  { label: 'Custom CMS (Laravel)', tech: 'Laravel' },
  { label: 'WordPress Core', tech: 'WordPress' },
  { label: 'Plugin Development', tech: 'PHP' },
  { label: 'Elementor', tech: 'Elementor' },
  { label: 'WPBakery', tech: 'WPBakery' },
  { label: 'Divi & Bravo', tech: 'Divi' },
  { label: 'Shopify', tech: 'Shopify' },
  { label: 'React.js', tech: 'React.js' },
  { label: 'JavaScript', tech: 'JavaScript' },
  { label: 'Figma to Code', tech: 'Figma' },
  { label: 'Google AI Certified', tech: 'Google AI' },
];
