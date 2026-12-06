/**
 * Centralised configuration & content source for ECHONYX — Jai Baranwal.
 * Configurable deployment / verification placeholders remain empty until supplied.
 */

export const NEON_DRIFT_DEMO_URL = 'https://neon-drift-two-chi.vercel.app/';
export const AMAZON_CLONE_DEMO_URL = 'https://amazon-clone-three-blush.vercel.app/';
export const RESUME_URL = '';
export const CURRENT_CGPA = '';

export const siteConfig = {
  brand: {
    name: 'ECHONYX',
    tagline: "BUILDING WHAT'S NEXT",
  },
  owner: {
    name: 'JAI BARANWAL',
    roles: ['DEVELOPER', 'AI ENTHUSIAST', 'PRODUCT BUILDER'],
    roleLine: 'FULL-STACK DEVELOPER · APPLIED AI BUILDER',
    roleSummary: 'Full-Stack Developer / Applied AI Builder',
    availability: 'AVAILABLE FOR SELECT BUILDS',
    location: 'Ghaziabad, Uttar Pradesh, India',
    base: 'India',
    about: [
      "I'm Jai Baranwal, a Computer Science & Engineering (Data Science) student at ABES Engineering College, Ghaziabad.",
      'I enjoy turning ideas into working digital products. My work spans full-stack applications, AI-powered systems, developer tools, geospatial intelligence and interactive experiences.',
      "I'm particularly interested in understanding how things work beneath the interface — from backend architecture and intelligent workflows to the details that make a product feel complete.",
      "Beyond development, I'm part of the Events Department at ABES E-Cell, where I enjoy working with people, organising experiences and exploring new ideas.",
    ],
  },
  education: {
    degree: 'B.Tech — Computer Science & Engineering (Data Science)',
    shortDegree: 'B.Tech CSE (DS)',
    institution: 'ABES Engineering College, Ghaziabad',
    period: '2025–2029',
    cgpa: CURRENT_CGPA,
  },
  community: {
    organization: 'ABES E-Cell',
    designation: 'Events Department — ABES E-Cell',
  },
  contact: {
    email: 'jaibaranwal1@gmail.com',
    phone: '+91 7905945276',
    phoneHref: 'tel:+917905945276',
    ctaLabel: 'START A PROJECT',
    resumeUrl: RESUME_URL,
  },
  social: {
    github: 'https://github.com/jaibaranwal',
    linkedin: 'https://www.linkedin.com/in/jai-baranwal/',
  },
  chapters: [
    { id: 'index', num: '01', label: 'TWO SIDES' },
    { id: 'the-street', num: '02', label: 'THE STREET' },
    { id: 'the-factory', num: '03', label: 'THE FACTORY' },
    { id: 'under-the-hood', num: '04', label: 'UNDER THE HOOD' },
    { id: 'missions', num: '05', label: 'MISSIONS' },
    { id: 'both-sides', num: '06', label: 'BOTH SIDES' },
  ],
  projects: [
    {
      id: 'orca',
      index: '01',
      name: 'ORCA',
      shortTitle: 'ORCA',
      status: 'LIVE',
      statusTone: 'live',
      category: 'GEOSPATIAL AI',
      facade: 'ink',
      awning: 'red',
      tagline: 'Marine Decision Support & Ocean Intelligence Engine',
      description:
        'AI-powered marine and coastal intelligence platform with GIS mapping, geospatial analysis, deterministic decision scoring and natural-language decision support.',
      stack: ['Next.js', 'React', 'Leaflet', 'Geospatial GIS', 'AI Decision Support'],
      liveUrl: 'https://orca-black.vercel.app',
      repoUrl: 'https://github.com/jaibaranwal/ORCA',
      primaryLabel: 'LIVE DEMO',
      previewImage: '/previews/orca.png',
      previewAlt: 'ORCA Enterprise live marine decision support and GIS mapping interface',
      previewKind: 'image',
    },
    {
      id: 'jai-ai-os',
      index: '02',
      name: 'JAI AI OS',
      shortTitle: 'JAI AI OS',
      status: 'IN DEVELOPMENT',
      statusTone: 'dev',
      category: 'CLI RUNTIME',
      facade: 'red',
      awning: 'ink',
      tagline: 'CLI-Based AI Development & Agent Runtime',
      description:
        'A CLI-based AI development and runtime environment with agent orchestration, specialised roles, MCP integrations and structured engineering workflows.',
      stack: ['Python', 'CLI Tooling', 'Agent Orchestration', 'MCP', 'LLM Workflows'],
      liveUrl: '',
      repoUrl: 'https://github.com/jaibaranwal/jai-ai-development-os',
      primaryLabel: 'VIEW REPOSITORY',
      previewKind: 'cli',
      previewNote: 'Command-line runtime — conceptual CLI schematic',
    },
    {
      id: 'neon-drift',
      index: '03',
      name: 'NEON DRIFT',
      shortTitle: 'NEON DRIFT',
      status: 'PLAYABLE PROTOTYPE / IN DEVELOPMENT',
      statusTone: 'proto',
      category: '3D ARCADE GAME',
      facade: 'stone',
      awning: 'red',
      tagline: 'Cyberpunk Arcade Drifting Browser Game',
      description:
        'A cyberpunk arcade drifting browser game with custom vehicle physics, Three.js rendering, multiple environments, garage, progression and interactive game modes.',
      stack: ['Three.js', 'TypeScript', 'Zustand', 'Custom Physics', 'Web Audio API'],
      liveUrl: NEON_DRIFT_DEMO_URL,
      repoUrl: 'https://github.com/jaibaranwal/neon-drift',
      primaryLabel: NEON_DRIFT_DEMO_URL ? 'PLAY GAME' : 'DEPLOYMENT PENDING',
      previewKind: 'game',
      previewNote: 'Prototype telemetry schematic — deployment pending',
    },
    {
      id: 'amazon-clone',
      index: '04',
      name: 'AMAZON CLONE',
      shortTitle: 'AMAZON CLONE',
      status: 'BUILT',
      statusTone: 'built',
      category: 'FRONTEND UI',
      facade: 'ink',
      awning: 'amber',
      tagline: 'React E-Commerce Storefront Interface',
      description:
        'React-based e-commerce frontend featuring product listings, categories, deals, product details, cart management, login, order screens and demo checkout.',
      stack: ['React', 'JavaScript', 'CSS', 'State Management', 'Frontend UI'],
      liveUrl: AMAZON_CLONE_DEMO_URL,
      repoUrl: 'https://github.com/jaibaranwal/AMAZON-CLONE',
      primaryLabel: 'LIVE DEMO',
      previewKind: 'commerce',
      previewNote: 'Frontend UI build — demo checkout only, no live payment backend',
    },
    {
      id: 'interview-os',
      index: '05',
      name: 'INTERVIEWOS',
      shortTitle: 'INTERVIEWOS',
      status: 'BUILT',
      statusTone: 'live',
      category: 'AI PLATFORM',
      facade: 'red-ink',
      awning: 'ink',
      tagline: 'Adaptive AI Technical Interviewing Platform',
      description:
        'Adaptive AI technical interviewing platform featuring candidate profiling, dynamic questions, conversation memory, competency evaluation and structured interview reports.',
      stack: ['React', 'Adaptive State Machine', 'Groq LLM', 'Competency Scoring'],
      liveUrl: 'https://interview-os-alpha.vercel.app',
      repoUrl: 'https://github.com/jaibaranwal/interview-os',
      primaryLabel: 'LIVE DEMO',
      previewImage: '/previews/interview-os.png',
      previewAlt: 'InterviewOS live adaptive AI technical interviewer interface',
      previewKind: 'image',
    },
    {
      id: 'patient-readmission',
      index: '06',
      name: 'PATIENT READMISSION',
      shortTitle: 'READMISSION',
      status: 'COMPLETED ACADEMIC PROJECT',
      statusTone: 'built',
      category: 'DATA ANALYTICS',
      facade: 'stone',
      awning: 'ink',
      tagline: '30-Day Hospital Readmission Analytics (Synthetic Dataset)',
      description:
        'Python-based analytics project covering data cleaning, 30-day readmission analysis, SQLite modelling, SQL queries and Streamlit dashboard on a synthetic healthcare dataset.',
      stack: ['Python', 'SQLite', 'SQL', 'Streamlit', 'Data Cleaning'],
      liveUrl: '',
      repoUrl: 'https://github.com/jaibaranwal/patient-readmission-analysis',
      primaryLabel: 'VIEW REPOSITORY',
      previewKind: 'analytics',
      previewNote: 'Academic analysis using a synthetic dataset',
    },
    {
      id: 'lifto',
      index: '07',
      name: 'LIFTO',
      shortTitle: 'LIFTO',
      status: 'COMING SOON',
      statusTone: 'soon',
      category: 'PLANNED PLM',
      facade: 'ink',
      awning: 'red',
      tagline: 'Every Product Has a Story.',
      description:
        'Product Lifecycle Management System planned to transform purchase invoices into structured digital product records and manage ownership history, warranty tracking, service logs, QR passports and resale readiness.',
      stack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Multer', 'OCR'],
      plannedFeatures: [
        'Invoice upload and OCR extraction',
        'Product inventory & user verification',
        'Warranty tracking, documents & reminders',
        'Service history, QR product passport & controlled sharing',
      ],
      liveUrl: '',
      repoUrl: '',
      primaryLabel: 'COMING SOON',
      previewKind: 'planned',
      previewNote: 'Planned architecture & capabilities — build upcoming',
    },
    {
      id: 'signal-x',
      index: '08',
      name: 'SIGNAL X',
      shortTitle: 'SIGNAL X',
      status: 'ARCHITECTURE READY / IN DEVELOPMENT',
      statusTone: 'dev',
      category: 'GNSS INTEGRITY',
      facade: 'red',
      awning: 'amber',
      tagline: 'Trust Every Signal. Secure Every Position.',
      description:
        'An AI-assisted GNSS integrity intelligence platform designed to detect and analyse potential jamming, spoofing and abnormal signal patterns.',
      stack: ['Python', 'Signal Analysis', 'AI-Assisted Integrity', 'Geospatial'],
      liveUrl: '',
      repoUrl: 'https://github.com/jaibaranwal/signal-x',
      primaryLabel: 'VIEW REPOSITORY',
      previewKind: 'signal',
      previewNote: 'Architecture ready, in development — no validated production detection model claimed',
    },
  ],
  capabilities: [
    {
      id: 'frontend',
      index: '01',
      category: 'FRONTEND',
      subtitle: 'UI & MOTION',
      description:
        'I craft responsive interfaces, design systems and scroll-choreographed web experiences with clean component architecture.',
      stack: ['React', 'Vite', 'GSAP', 'ScrollTrigger', 'SVG Motion'],
      proof: 'ECHONYX · Amazon Clone',
      stamp: 'VERIFIED',
      flagship: false,
    },
    {
      id: 'backend',
      index: '02',
      category: 'BACKEND',
      subtitle: 'API & SYSTEMS',
      description:
        'I structure RESTful services, relational models and modular backend architectures designed for clarity and maintainability.',
      stack: ['Node.js', 'Express', 'FastAPI', 'REST APIs', 'SQL'],
      proof: 'InterviewOS · LIFTO (Planned)',
      stamp: 'SYSTEMS',
      flagship: false,
    },
    {
      id: 'ai-workflows',
      index: '03',
      category: 'AI WORKFLOWS',
      subtitle: 'AGENTS & LLMS',
      description:
        'I build AI-assisted developer runtimes, MCP integrations, adaptive evaluation loops and structured agentic engineering workflows.',
      stack: ['LLM APIs', 'MCP', 'CLI Orchestration', 'Agent Roles', 'Python'],
      proof: 'JAI AI OS · InterviewOS',
      stamp: 'CORE STACK',
      flagship: true,
    },
    {
      id: 'geo-intelligence',
      index: '04',
      category: 'GEO-INTELLIGENCE',
      subtitle: 'SPATIAL & MAPPING',
      description:
        'I combine interactive GIS mapping, geometric analysis and deterministic decision scoring for spatial intelligence tools.',
      stack: ['GIS Mapping', 'React Leaflet', 'Leaflet', 'Shapely', 'Decision Scoring'],
      proof: 'ORCA · Signal X',
      stamp: 'SPATIAL',
      flagship: false,
    },
    {
      id: 'data-analytics',
      index: '05',
      category: 'DATA & ANALYTICS',
      subtitle: 'ML & INSIGHTS',
      description:
        'I turn messy tabular datasets into structured SQLite pipelines, exploratory SQL models and interactive analytical dashboards.',
      stack: ['Python', 'SQL', 'SQLite', 'Streamlit', 'Power BI'],
      proof: 'Patient Readmission Analysis',
      stamp: 'ANALYZED',
      flagship: false,
    },
    {
      id: 'interactive',
      index: '06',
      category: 'INTERACTIVE',
      subtitle: 'GAMES & EXPERIENCES',
      description:
        'I build browser-native 3D scenes, custom vehicle physics loops, state stores and Web Audio feedback for playful products.',
      stack: ['Three.js', 'TypeScript', 'Zustand', 'Game Loops', 'Web Audio API'],
      proof: 'Neon Drift',
      stamp: 'PLAYABLE',
      flagship: false,
    },
  ],
  missions: [
    {
      id: 'digital-products',
      index: '01',
      title: 'DIGITAL PRODUCTS',
      description:
        'Full-stack platforms, responsive frontend systems and product engineering built with clean architecture from interface to API.',
      loadout: ['React', 'Next.js', 'TypeScript', 'Node.js', 'FastAPI'],
      relatedIds: ['orca', 'lifto', 'amazon-clone'],
      ctaLabel: 'CHOOSE THIS MISSION',
    },
    {
      id: 'ai-automation',
      index: '02',
      title: 'AI & AUTOMATION',
      description:
        'Agentic workflows, AI-assisted developer tools, intelligent evaluation pipelines and structured automation systems.',
      loadout: ['Python', 'LLM APIs', 'MCP', 'CLI Tooling', 'Orchestration'],
      relatedIds: ['jai-ai-os', 'interview-os', 'signal-x'],
      ctaLabel: 'CHOOSE THIS MISSION',
    },
    {
      id: 'data-geointelligence',
      index: '03',
      title: 'DATA & GEOINTELLIGENCE',
      description:
        'Analytics, spatial intelligence, geospatial pipelines and deterministic decision-support applications.',
      loadout: ['Python', 'SQL', 'SQLite', 'Leaflet', 'Shapely'],
      relatedIds: ['orca', 'patient-readmission', 'signal-x'],
      ctaLabel: 'CHOOSE THIS MISSION',
    },
    {
      id: 'interactive-experiences',
      index: '04',
      title: 'INTERACTIVE EXPERIENCES',
      description:
        'Browser experiences, real-time game systems, GSAP scroll choreography and tactile interactive interfaces.',
      loadout: ['Three.js', 'TypeScript', 'Zustand', 'GSAP', 'Web Audio API'],
      relatedIds: ['neon-drift', 'orca'],
      extraBuild: {
        name: 'ECHONYX Portfolio',
        category: 'SCROLL CHOREOGRAPHY',
        href: '#index',
      },
      ctaLabel: 'CHOOSE THIS MISSION',
    },
  ],
};

/**
 * Returns the primary contact href (mailto to Jai Baranwal, optionally prefilled with a mission).
 */
export function getPrimaryContactHref(missionTitle = '') {
  const email = siteConfig.contact.email?.trim();
  if (!email) return siteConfig.social.linkedin;
  const subject = encodeURIComponent(
    missionTitle ? `ECHONYX Mission — ${missionTitle}` : 'Project Inquiry — Jai Baranwal'
  );
  const body = encodeURIComponent(
    missionTitle
      ? `Hi Jai,\n\nI'd like to discuss a ${missionTitle} project.\n\nProject overview:\n`
      : `Hi Jai,\n\nI'd like to discuss a project with you.\n\nProject overview:\n`
  );
  return `mailto:${email}?subject=${subject}&body=${body}`;
}
