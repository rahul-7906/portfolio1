/**
 * Central portfolio data for Rahul Melkani.
 * Strictly focused on software development, web development, core CS & B.Tech CSE.
 * Update this single file as you grow through B.Tech — the entire site follows automatically.
 * No phone number, private account ID, or secondary email is stored here.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Rahul Melkani',
  displayName: 'Rahul Melkani',
  firstName: 'RAHUL',
  seriesTag: 'THE JOURNEY JUST BEGAN',
  /** Opening line shown at the start of the opening sequence. */
  originalLabel: 'THE JOURNEY JUST BEGAN',
  /** Short monogram used on project cards. */
  brandLetter: 'R',
  /** Small hero badge next to the metadata row. */
  heroBadge: 'B.TECH 1ST YR',
  role: 'Web Developer & Software Developer',
  tagline: ['Web Developer', 'Software Developer', 'B.Tech CSE · 2026–2030'],
  intro:
    'B.Tech CSE 1st Year student (2026–2030) at Graphic Era Hill University. I build and ship full-stack web apps solo — from zero-dependency JavaScript tools to gyansetutech.xyz, serving 1k+ page views in its first 15 days.',
  location: 'Haldwani, Uttarakhand, India',
  email: 'rahulmelkani4281@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/rahulmelkani/',
    github: 'https://github.com/rahul-7906',
    community: 'https://chat.whatsapp.com/BZHE48RcTb10JEtIpkzGcT',
  },
  /** Path to the downloadable single-page PDF resume served from `public/assets/`. */
  resumePdf: '/assets/Rahul_Melkani_Resume.pdf' as string | undefined,
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Rahul Melkani',
  },
  interests: ['Full-Stack Web Development', 'Data Structures & Algorithms', 'Software Engineering', 'Data Science'],
  languages: ['English (Professional Working)', 'Hindi (Native / Bilingual)'],
};

export const education = [
  {
    school: 'Graphic Era Hill University',
    place: 'Haldwani',
    degree: 'B.Tech — Computer Science & Engineering',
    period: '2026 – 2030',
    score: '1st Year (2026–2030)',
    highlights: [
      'Coursework: Computer Science Fundamentals, Data Structures, Programming in C/C++',
      'Focus: Web Development (HTML, CSS, JavaScript, Node.js) & Data Science',
    ],
  },
  {
    school: 'S.K.M. Senior Secondary School',
    place: 'Haldwani, Nainital',
    degree: 'Class 12th — PCM (Physics, Chemistry, Mathematics)',
    period: '2025 – 2026',
    score: '92.8%',
    highlights: [
      'Consistent 1st Rank track record throughout schooling',
      'School Head Boy, Class Leader & Student of the Year',
    ],
  },
  {
    school: 'S.K.M. Senior Secondary School',
    place: 'Haldwani, Nainital',
    degree: 'Class 10th — General Subjects',
    period: '2023 – 2024',
    score: '96%',
    highlights: ['School Topper with active participation in competitive activities'],
  },
];

export const leadership = [
  {
    org: 'GyanSetu',
    role: 'Lead Developer & Solo Maintainer (v2.0)',
    place: 'Haldwani, Uttarakhand',
    period: 'Nov 2026 – Present',
    points: [
      'Evolved GyanSetu from a 36-hour hackathon prototype (GyanSetu 1.0) into a live production web platform (GyanSetu 2.0 on gyansetutech.xyz), built and maintained independently.',
      'Designed and shipped core student-facing features including resource sharing, peer-to-peer learning channels, and progress tracking using HTML, CSS, JavaScript, Node.js, Tailwind CSS, Supabase, and PostgreSQL.',
    ],
  },
  {
    org: 'S.K.M. Senior Secondary School',
    role: 'School Head Boy & Student of the Year',
    place: 'Haldwani',
    period: '2025 – 2026',
    points: [
      'Led student council initiatives and coordinated team dynamics while maintaining a consistent 1st Rank academic record.',
    ],
  },
];

export type Metric = { value: string; label: string };
export type ProofItem = {
  image: string;
  alt: string;
  badge: string;
  title: string;
  caption: string;
};

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  badge?: string;
  roleLabel: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Optional tightly cropped telemetry / screenshot proof rendered in the project modal. */
  proof?: ProofItem[];
  /** Live deployed website URL (if available). */
  liveUrl?: string;
  /** Public GitHub repository URL (omit if private). */
  github?: string;
  /** Mark true when the repo is private because it runs in production. */
  privateRepo?: boolean;
  /** Optional demo video rendered inside the project modal. */
  video?: {
    src: string;
    poster: string;
    label: string;
    duration?: string;
  };
  palette: Palette;
  motif: 'live' | 'pulse' | 'collab' | 'focus' | 'suite';
};

export const projects: Project[] = [
  {
    id: 'gyansetu-2',
    title: 'GyanSetu 2.0',
    year: '2026',
    genre: 'Live Production • Full-Stack • Solo Build',
    badge: 'SOLO · LIVE',
    roleLabel: 'Solo Developer',
    logline: 'Built completely solo — a live production web platform serving 1,000+ page views and 574 unique human visits in its first 15 days on gyansetutech.xyz.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Cloudflare'],
    build: [
      'Independently architected, built, maintained, and shipped GyanSetu 2.0 entirely solo on a custom production domain (gyansetutech.xyz), advancing from GyanSetu 1.0 (gyansetu-edu.cv).',
      'Designed student-facing features including resource sharing, peer-to-peer learning channels, and progress tracking with a clean, fast experience.',
      'Handled 1,000+ page views and 574 unique human visits in the first 15 days after launch, measured via Cloudflare privacy-first Web Analytics (bot-filtered, cookieless).',
      'Served 73.75k+ total edge requests and ~928 MB bandwidth in a single 7-day window via Cloudflare edge caching (includes bots, scrapers, and API/asset requests).',
      'Source repository is kept private to protect active production deployment and real user workflows.',
    ],
    features: [
      '100% solo build — architecture, UI, deployment & maintenance',
      '1,000+ page views & 574 unique visits (first 15 days)',
      'Resource sharing, peer-to-peer channels & progress tracking',
      'Cloudflare edge caching & privacy-first Web Analytics',
      'Private source repository safeguarding live operations',
    ],
    metrics: [
      { value: '1k+', label: 'page views (first 15 days)' },
      { value: '574', label: 'unique human visits' },
      { value: '73.75k', label: 'edge requests (7 days)*' },
      { value: '928 MB', label: 'bandwidth served (7 days)*' },
    ],
    proof: [
      {
        image: '/assets/gyansetu-web-analytics.webp',
        alt: 'Cloudflare Web Analytics showing gyansetutech.xyz with 1k page views and 574 visits in 15 days',
        badge: 'Real Human Traffic · Primary',
        title: 'Cloudflare Web Analytics (First 15 Days)',
        caption: 'Cookieless, bot-filtered human visits measured directly on gyansetutech.xyz — 1k+ page views and 574 unique visits.',
      },
      {
        image: '/assets/gyansetu-edge-analytics.webp',
        alt: 'Cloudflare Account Analytics showing 73.75k requests, 927.84 MB bandwidth, and 3.44k visits in 7 days',
        badge: 'Infrastructure Proof · Last 7 Days',
        title: 'Cloudflare Edge Traffic & Global Reach',
        caption: 'Served 73.75k total requests and ~928 MB bandwidth in 7 days across Cloudflare edge caching. *Account analytics includes bots, scrapers, and API/asset requests.',
      },
    ],
    video: {
      src: '/assets/demos/gyansetu-2-demo.mp4',
      poster: '/assets/demos/gyansetu-2-poster.jpg',
      label: 'GyanSetu 2.0 Walkthrough',
      duration: '0:23',
    },
    liveUrl: 'https://gyansetutech.xyz',
    privateRepo: true,
    palette: { from: '#2b0510', via: '#99112b', to: '#08060c', accent: '#ff3d5a' },
    motif: 'live',
  },
  {
    id: 'linkpulse',
    title: 'LinkPulse',
    year: '2026',
    genre: 'Hackathon • URL Analytics • Security',
    badge: 'TEAM · DEMO',
    roleLabel: 'Team TECH-TITANS · Round 1 Hackathon (Tech Geeks GEHU)',
    logline: 'Links That Think For You — a secure URL management and analytics platform with ghost-click bot filtering, password-protected links, expiry limits, custom aliases, and QR codes.',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Node.js', 'Database', 'GitHub', 'Vercel'],
    build: [
      'First step into hackathons: built with team TECH-TITANS (with Dipanshu Chandola, Tanushree Patwal, Nikita Mehra & Ankush Bora) for Round 1 of the college hackathon organized by Tech Geeks GEHU.',
      'Engineered Traffic Quality Analytics & Ghost Click Detection — a live dashboard showing verified human visits, device breakdowns, and automated filtering of crawlers, bots, and link previews.',
      'Implemented password-protected links, time/click auto-expiry limits, custom slugs with downloadable PNG QR codes, instant redirects, and active on-the-fly link controls.',
      'Shipped a responsive light/dark adaptive UI with full GitHub collaboration and live deployment on Vercel.',
    ],
    features: [
      'Traffic Quality Analytics & Ghost Click bot filtering',
      'Password-protected links behind secret passphrases',
      'Auto-expiring links by time or total click limits',
      'Custom aliases & downloadable PNG QR codes',
      'Fast redirects with live enable/disable/edit controls',
      'Adaptive light & dark mode responsive UI',
    ],
    metrics: [
      { value: 'BOT', label: 'ghost-click filtering' },
      { value: 'QR', label: 'custom slugs & PNG export' },
      { value: 'LIVE', label: 'deployed on Vercel' },
      { value: '5×', label: 'team TECH-TITANS' },
    ],
    video: {
      src: '/assets/demos/linkpulse-demo.mp4',
      poster: '/assets/demos/linkpulse-poster.jpg',
      label: 'LinkPulse Launch & Feature Demo',
      duration: '0:59',
    },
    liveUrl: 'https://linkpulse-app.vercel.app/',
    github: 'https://github.com/rahul-7906/TECH-TITANS-LinkPulse',
    palette: { from: '#0c101b', via: '#1b2640', to: '#0a0a0b', accent: '#8ca9e6' },
    motif: 'pulse',
  },
  {
    id: 'gyansetu',
    title: 'GyanSetu 1.0',
    year: '2026',
    genre: '36-Hr Hackathon • Real-Time • Web App',
    badge: 'MAJOR BUILD',
    roleLabel: 'Lead Developer (Major Contribution)',
    logline: 'Started as a 36-hour hackathon prototype — a campus peer mentorship platform with a synchronized multi-user code editor, digital whiteboard, and escrow-backed credit ledger.',
    stack: ['Node.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    build: [
      'Drove the major contribution — core architecture, database integration, responsive UI, and full deployment — to turn the 36-hour hackathon prototype into a live platform.',
      'Built a decentralized campus collaboration platform featuring a synchronized multi-user code editor and digital whiteboard for live peer study sessions.',
      'Engineered an escrow-backed, double-entry credit ledger system to fairly incentivize teaching, manage transaction states, and prevent balance exploitation.',
      'Implemented gamified progress tracking with daily streaks, competitive technical quizzes, and automated study snapshot persistence.',
    ],
    features: [
      'Synchronized multi-user code editor',
      'Shared digital whiteboard for live sessions',
      'Escrow-backed double-entry credit ledger',
      'Daily streaks & competitive technical quizzes',
      'Automated study snapshot persistence',
    ],
    metrics: [
      { value: '36h', label: 'hackathon origin build' },
      { value: '2×', label: 'double-entry ledger safety' },
      { value: 'LIVE', label: 'deployed on Vercel' },
      { value: 'OSS', label: 'public source repo' },
    ],
    liveUrl: 'https://gyan-setu-six.vercel.app/',
    github: 'https://github.com/rahul-7906/TECH-TITANS-GyanSetu',
    palette: { from: '#041421', via: '#0f4c75', to: '#05080d', accent: '#4cc9ff' },
    motif: 'collab',
  },
  {
    id: 'focusflow',
    title: 'FocusFlow',
    year: '2026',
    genre: 'Productivity • Vanilla JS • Solo Build',
    badge: '100% SOLO',
    roleLabel: 'Solo Developer',
    logline: 'Built 100% solo — a responsive deep work dashboard with a Pomodoro timer, ambient sound generator, top-3 task tracker, and auto-saved scratchpad with zero dependencies.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage', 'Netlify'],
    build: [
      'Independently designed and developed a responsive deep work dashboard featuring 3 core productivity tools: Pomodoro timer, ambient sound generator, and top-3 task tracker.',
      'Handwrote the entire project from scratch in vanilla HTML, CSS, and JavaScript with 100% custom logic.',
      'Implemented persistent state handling using local storage to auto-save 100% of user notes and scratchpad data locally in real time.',
      'Deployed live on Netlify with 0 external framework dependencies.',
    ],
    features: [
      'Custom Pomodoro focus timer',
      'Built-in ambient sound generator',
      'Top-3 daily priority task tracker',
      'Real-time auto-saving notes & scratchpad',
      'Zero external framework dependencies',
    ],
    metrics: [
      { value: '3', label: 'core productivity tools' },
      { value: '0', label: 'external dependencies' },
      { value: '100%', label: 'solo vanilla logic' },
      { value: 'AUTO', label: 'localStorage persistence' },
    ],
    liveUrl: 'https://velvety-sundae-c35ef3.netlify.app/',
    github: 'https://github.com/rahul-7906/FocusFlow',
    palette: { from: '#041a13', via: '#0d6b4c', to: '#050a08', accent: '#46e3a8' },
    motif: 'focus',
  },
  {
    id: 'js-mini-projects',
    title: 'JS Core Suite',
    year: '2026',
    genre: 'Interactive • Core JavaScript • Solo Build',
    badge: '100% SOLO',
    roleLabel: 'Solo Developer',
    logline: 'Built 100% solo — an interactive suite of vanilla JavaScript apps featuring a Cricket Game, dynamic To-Do List, and Functional Calculator.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'DOM Manipulation'],
    build: [
      'Independently developed a suite of interactive JavaScript applications: an Interactive Cricket Game (conditional logic & random outcome generation), a To-Do List App (dynamic UI updates), and a Functional Calculator.',
      'Focused on mastering core programming concepts, event handling, user input validation, and algorithm implementation from scratch.',
    ],
    features: [
      'Interactive Cricket Game with conditional logic',
      'To-Do List App with dynamic DOM updates',
      'Functional Calculator with input validation',
      'Handwritten event handling & core algorithms',
    ],
    metrics: [
      { value: '3', label: 'interactive web apps' },
      { value: '100%', label: 'solo HTML/CSS/JS' },
      { value: 'LIVE', label: 'deployed on Netlify' },
      { value: 'DOM', label: 'first-principles mastery' },
    ],
    liveUrl: 'https://deft-cucurucho-358e29.netlify.app/',
    github: 'https://github.com/rahul-7906/learning-web-dev',
    palette: { from: '#1e1102', via: '#8f4f08', to: '#0a0806', accent: '#ffb547' },
    motif: 'suite',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
  /** Optional cert id to open directly in the certificate lightbox. */
  certId?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'gyansetu-live',
    title: '1k+ Views',
    org: 'GyanSetu 2.0 · Solo Build',
    detail: 'Built gyansetutech.xyz solo — 1,000+ page views & 574 unique human visits in its first 15 days via Cloudflare.',
    laurel: 'Live Product',
    link: 'https://gyansetutech.xyz',
  },
  {
    id: 'quizverse-2026',
    title: '3rd Position',
    org: 'Quizverse 2026 · GEHU',
    detail: 'Won 3rd place trophy in a university-wide web development & problem-solving quiz against senior batches in semester one.',
    laurel: 'Sep 2026',
    certId: 'quizverse-2026',
  },
  {
    id: 'innovista-finalist',
    title: 'Grand Finalist',
    org: 'Innovista · 36-Hr Hackathon',
    detail: 'Participated and reached the Grand Finale of the Innovista 2026 36-Hour Hackathon at GEHU Haldwani.',
    laurel: 'Nov 2026',
    certId: 'innovista-2026',
  },
  {
    id: 'sih-2026',
    title: 'Internal Round',
    org: 'Smart India Hackathon',
    detail: 'Selected to pitch system architecture & project proposals for real-world problem statements to faculty judges.',
    laurel: 'Aug 2026',
  },
  {
    id: 'academic-excellence',
    title: '96% & 92.8%',
    org: 'Rank 1 · S.K.M. Haldwani',
    detail: 'Class 10th School Topper (96%), Class 12th PCM (92.8%), School Head Boy & Student of the Year.',
    laurel: 'Academics',
  },
];

export type CertCategory = 'Cybersecurity' | 'Cloud & AI' | 'Data' | 'Awards';

export type Certification = {
  id: string;
  issuer: string;
  name: string;
  category: CertCategory;
  kind: string;
  date?: string;
  credentialId?: string;
  image: string;
  /** True for square badges (uses generous matte padding). */
  isBadge?: boolean;
  link?: string;
};

export const certifications: Certification[] = [
  {
    id: 'quizverse-2026',
    issuer: 'GEHU · SDC',
    name: 'Quizverse 2026 — 3rd Position Trophy & Certificate',
    category: 'Awards',
    kind: 'Trophy & Certificate',
    date: 'Sep 2026',
    image: '/assets/certs/quizverse-2026-trophy.webp',
  },
  {
    id: 'innovista-2026',
    issuer: 'GEHU · SOE&CA',
    name: 'Innovista 2026 — 36-Hour Hackathon',
    category: 'Awards',
    kind: 'Hackathon Certificate',
    date: 'Oct 30 – Nov 1, 2026',
    image: '/assets/certs/innovista-2026-hackathon.webp',
  },
  {
    id: 'ibm-bootcamp',
    issuer: 'IBM × BharatCares',
    name: '2-Week IBM SkillsBuild Cybersecurity BootCamp',
    category: 'Cybersecurity',
    kind: 'Training Certificate',
    date: 'Oct 5 – 19, 2026',
    credentialId: 'BHIBMCSB00711',
    image: '/assets/certs/ibm-bharatcares-bootcamp.webp',
  },
  {
    id: 'aws-prompt',
    issuer: 'AWS',
    name: 'Foundations of Prompt Engineering',
    category: 'Cloud & AI',
    kind: 'Completion Certificate',
    date: 'July 16, 2026',
    image: '/assets/certs/aws-prompt-engineering.webp',
  },
  {
    id: 'ms-azure',
    issuer: 'Microsoft × Simplilearn',
    name: 'Introduction to the Basics of Azure Services',
    category: 'Cloud & AI',
    kind: 'Completion Certificate',
    date: 'Aug 23, 2026',
    credentialId: '10636954',
    image: '/assets/certs/microsoft-azure-basics.webp',
  },
  {
    id: 'cisco-cyber',
    issuer: 'Cisco Networking Academy',
    name: 'Introduction to Cybersecurity',
    category: 'Cybersecurity',
    kind: 'Verified Badge',
    image: '/assets/certs/cisco-intro-cybersecurity.webp',
    isBadge: true,
  },
  {
    id: 'ibm-cyber',
    issuer: 'IBM SkillsBuild',
    name: 'Cybersecurity Fundamentals',
    category: 'Cybersecurity',
    kind: 'Verified Badge',
    image: '/assets/certs/ibm-cybersecurity-fundamentals.webp',
    isBadge: true,
  },
  {
    id: 'ibm-data',
    issuer: 'IBM SkillsBuild',
    name: 'Data Fundamentals',
    category: 'Data',
    kind: 'Verified Badge',
    image: '/assets/certs/ibm-data-fundamentals.webp',
    isBadge: true,
  },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core programming & the web',
    skills: [
      { name: 'JavaScript', mono: 'Js', note: 'Core' },
      { name: 'HTML5', mono: 'H5' },
      { name: 'CSS3', mono: 'C3' },
      { name: 'C', mono: 'C' },
      { name: 'C++', mono: 'C+' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frontend & UI',
    subtitle: 'Responsive modern interfaces',
    skills: [
      { name: 'Tailwind CSS', mono: 'Tw', note: 'Go-to' },
      { name: 'Bootstrap', mono: 'Bs' },
      { name: 'DOM Manipulation', mono: 'Dm' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    subtitle: 'APIs, auth & persistence',
    skills: [
      { name: 'Node.js', mono: 'No' },
      { name: 'Supabase', mono: 'Sb', note: 'Live' },
      { name: 'PostgreSQL', mono: 'Pg' },
      { name: 'MySQL', mono: 'My' },
      { name: 'LocalStorage', mono: 'Ls' },
    ],
  },
  {
    id: 'security-data',
    title: 'Security & Data Science',
    subtitle: 'Skills, analysis & fundamentals',
    skills: [
      { name: 'Cybersecurity', mono: 'Cs' },
      { name: 'Network Security', mono: 'Ns' },
      { name: 'Data Science', mono: 'Ds', note: 'Top' },
      { name: 'Data Analysis', mono: 'Da' },
      { name: 'Data Visualization', mono: 'Dv' },
    ],
  },
  {
    id: 'tools',
    title: 'Cloud & Dev Tools',
    subtitle: 'Shipping from code to global edge',
    skills: [
      { name: 'Cloudflare', mono: 'Cf', note: 'Edge' },
      { name: 'Microsoft Azure', mono: 'Az' },
      { name: 'GitHub', mono: 'Gh' },
      { name: 'VS Code', mono: 'Vs' },
      { name: 'Netlify', mono: 'Nf' },
      { name: 'Vercel', mono: 'Vc' },
    ],
  },
  {
    id: 'core',
    title: 'Core Strengths',
    subtitle: 'How I build & collaborate',
    skills: [
      { name: 'Data Structures', mono: 'Ds' },
      { name: 'Problem Solving', mono: 'Ps' },
      { name: 'Teamwork', mono: 'Tw' },
      { name: 'Communication', mono: 'Cm' },
      { name: 'Time Management', mono: 'Tm' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered or tapped.
 */
export const skillEvidence: Record<string, string[]> = {
  JavaScript: ['GyanSetu 2.0 (solo)', 'GyanSetu 1.0', 'FocusFlow (solo)', 'JS Core Suite (solo)'],
  HTML5: ['GyanSetu 2.0', 'GyanSetu 1.0', 'FocusFlow', 'JS Core Suite'],
  CSS3: ['GyanSetu 2.0', 'GyanSetu 1.0', 'FocusFlow', 'JS Core Suite'],
  C: ['B.Tech CSE coursework'],
  'C++': ['B.Tech CSE coursework · Data Structures'],
  'Tailwind CSS': ['GyanSetu 2.0', 'GyanSetu 1.0'],
  'DOM Manipulation': ['FocusFlow', 'JS Core Suite'],
  'Node.js': ['GyanSetu 2.0', 'GyanSetu 1.0'],
  Supabase: ['GyanSetu 2.0', 'GyanSetu 1.0'],
  PostgreSQL: ['GyanSetu 2.0', 'GyanSetu 1.0'],
  LocalStorage: ['FocusFlow auto-save notes'],
  Cybersecurity: ['TryHackMe (@rahulmelkani4281)', 'Cisco Intro to Cybersecurity', 'IBM Cybersecurity Fundamentals', 'IBM × BharatCares 2-Week BootCamp'],
  'Network Security': ['Cisco Networking Academy', 'IBM SkillsBuild'],
  'Data Science': ['IBM SkillsBuild Data Fundamentals'],
  'Data Analysis': ['IBM SkillsBuild Data Fundamentals'],
  'Data Visualization': ['LinkedIn Top Skill'],
  Cloudflare: ['GyanSetu 2.0 (gyansetutech.xyz) · 73.75k req/7d'],
  'Microsoft Azure': ['Microsoft × Simplilearn — Basics of Azure Services'],
  Netlify: ['FocusFlow', 'JS Core Suite'],
  Vercel: ['GyanSetu 1.0'],
  GitHub: ['Public solo repos + private GyanSetu 2.0'],
  'Data Structures': ['B.Tech CSE core coursework'],
  'Problem Solving': ['Quizverse 2026 (3rd)', 'Innovista Finalist', 'SIH 2026'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
  /** Optional real photograph or poster frame shown inside the episode card (clickable lightbox). */
  image?: string;
  imageAlt?: string;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: '2023 – 2026',
    synopsis: 'Discipline, consistency, and leadership at S.K.M. Senior Secondary School — 1st Rank trajectory culminating in 96% (10th), 92.8% (12th PCM), and Mr. SKM.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'School Topper',
        description: 'Scored 96% (rounded to 97% on the school poster) in Class 10th while participating actively in competitive events.',
        tags: ['96%', 'Rank 1', 'Class 10th'],
        runtime: '2023 – 2024',
        palette: amber,
        image: '/assets/journey/class-10-topper.webp',
        imageAlt: 'S.K.M. Senior Secondary School Class 10th Toppers poster (2023–24) featuring Rahul Melkani',
      },
      {
        code: 'S01 E02',
        title: 'Class 12th PCM',
        description: 'Topped Class 12th PCM with 92.8% (93% on the school poster) while serving as School Head Boy & Student of the Year.',
        tags: ['92.8%', 'PCM', 'Head Boy'],
        runtime: '2025 – 2026',
        palette: violet,
        image: '/assets/journey/class-12-topper.webp',
        imageAlt: 'S.K.M. Senior Secondary School Class 12th Toppers poster (2025–26) featuring Rahul Melkani',
      },
      {
        code: 'S01 E03',
        title: 'Past 4 Years',
        description: 'Commanded morning assembly as Head Boy, earned 10+ awards (Student of the Year, Mr. SKM) & 30+ certificates — fuel for the next 4 years.',
        tags: ['10+ Awards', '30+ Certs', 'Mr. SKM'],
        runtime: '2022 – 2026',
        palette: crimson,
        image: '/assets/journey/past-4-years.webp',
        imageAlt: 'Past 4 Years collage showing Rahul as Head Boy, 10+ awards, 30+ certificates, and Mr. SKM',
      },
    ],
  },
  {
    number: 2,
    title: 'Enter: B.Tech CSE',
    period: '2026 – Present',
    synopsis: 'Started B.Tech CSE (2026–2030) at Graphic Era Hill University — competing against senior batches from semester one.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'First Semester @ GEHU',
        description: 'Studying CS Fundamentals, Data Structures, and C/C++ while building web apps and exploring Data Science.',
        tags: ['GEHU', 'B.Tech CSE', 'Data Science'],
        runtime: '2026 – 2030',
        palette: ocean,
      },
      {
        code: 'S02 E02',
        title: 'SIH & Innovista Finalist',
        description: 'Selected for SIH 2026 internal round and reached the Grand Finale of the Innovista 36-Hour Hackathon.',
        tags: ['SIH 2026', 'Innovista Finalist'],
        runtime: '2026',
        palette: jade,
        image: '/assets/certs/innovista-2026-hackathon.webp',
        imageAlt: 'Innovista 2026 36-Hour Hackathon Certificate',
      },
      {
        code: 'S02 E03',
        title: 'Quizverse Podium',
        description: 'Won 3rd Place university-wide in Quizverse 2026 (Web Development), competing against senior batches in semester one.',
        tags: ['3rd Place', 'Web Development'],
        runtime: 'Sep 2026',
        palette: amber,
        image: '/assets/certs/quizverse-2026-trophy.webp',
        imageAlt: 'Quizverse 2026 3rd Position Trophy and Certificate',
      },
    ],
  },
  {
    number: 3,
    title: 'Core Web & Solo Builds',
    period: '2026',
    synopsis: 'Mastering web fundamentals by shipping clean, zero-dependency JavaScript applications solo.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'JS Core Suite',
        description: 'Built an Interactive Cricket Game, dynamic To-Do List App, and Functional Calculator from scratch in vanilla JS.',
        tags: ['100% Solo', 'Vanilla JS', 'DOM'],
        runtime: '2026',
        palette: amber,
      },
      {
        code: 'S03 E02',
        title: 'FocusFlow',
        description: 'Shipped a responsive deep work dashboard (Pomodoro, ambient sound, top-3 tasks, auto-saved notes) on Netlify with 0 dependencies.',
        tags: ['100% Solo', 'LocalStorage', 'Netlify'],
        runtime: '2026',
        palette: jade,
      },
    ],
  },
  {
    number: 4,
    title: 'Shipping Production',
    period: 'Nov 2026 – Present',
    synopsis: 'Taking hackathon prototypes all the way to live deployed platforms — GyanSetu 1.0, LinkPulse & GyanSetu 2.0.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'LinkPulse (First Hackathon)',
        description: 'Built with TECH-TITANS for Tech Geeks GEHU Round 1 — secure URL manager with ghost-click bot filtering, QR codes, expiry limits & password protection.',
        tags: ['Hackathon', 'TECH-TITANS', 'Vercel'],
        runtime: '2026',
        palette: ocean,
        image: '/assets/demos/linkpulse-poster.jpg',
        imageAlt: 'LinkPulse launch frame — Links That Think For You',
      },
      {
        code: 'S04 E02',
        title: 'GyanSetu 1.0',
        description: 'Major contribution building a multi-user code editor, digital whiteboard, and escrow-backed double-entry credit ledger.',
        tags: ['36-Hr Hackathon', 'Supabase', 'Vercel'],
        runtime: 'v1.0',
        palette: jade,
      },
      {
        code: 'S04 E03',
        title: 'GyanSetu 2.0',
        description: 'Built completely solo on gyansetutech.xyz — 1k+ page views & 574 unique visits in the first 15 days via Cloudflare.',
        tags: ['Solo Build', 'Production', 'Cloudflare'],
        runtime: 'Now Live',
        palette: crimson,
        image: '/assets/demos/gyansetu-2-poster.jpg',
        imageAlt: 'GyanSetu 2.0 walkthrough frame — gyansetutech.xyz',
      },
    ],
  },
  {
    number: 5,
    title: "What's Next",
    period: 'In Production',
    synopsis: 'Year one of B.Tech — treating software engineering as a long-term craft across web, systems, and security.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The Next Arc',
        description: 'Deepening DSA in C/C++, full-stack web architecture, software engineering, and data science.',
        tags: ['DSA', 'Full-Stack', 'Data Science'],
        runtime: '2026 – 2030',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Solo Live App', title: 'GyanSetu 2.0', detail: '1k+ views · 574 visits in 15 days', palette: crimson },
  { label: 'Edge Telemetry', title: '73.75k Req/Wk', detail: 'Cloudflare edge · ~928 MB bandwidth', palette: ocean },
  { label: 'Hackathon Honor', title: 'Innovista Finalist', detail: 'Grand Finalist · 36-Hour Hackathon', palette: jade },
  { label: 'University Podium', title: 'Quizverse 3rd', detail: 'Beat senior batches in semester one', palette: amber },
  { label: 'System Design', title: '2× Credit Ledger', detail: 'Escrow-backed double-entry ledger', palette: ocean },
  { label: 'National Pitch', title: 'SIH 2026', detail: 'Internal round participant at GEHU', palette: violet },
  { label: 'Zero-Dep Build', title: 'FocusFlow', detail: '100% solo vanilla HTML/CSS/JS', palette: jade },
  { label: 'Degree', title: 'B.Tech CSE', detail: '1st Year (2026–2030) · GEHU Haldwani', palette: violet },
  { label: 'Academics', title: '96% & 92.8%', detail: 'Rank 1 · Class 10th & 12th PCM', palette: amber },
  { label: 'Core Craft', title: 'Ship Early', detail: 'Real code live in year one', palette: crimson },
];

/** Slides for the "▶ Play Intro" cinematic highlight reel. */
export type IntroSlide = {
  kicker: string;
  title: string;
  lines: string[];
  accent: string;
  chips?: string[];
  stats?: { value: string; label: string }[];
  visual?: 'portrait' | 'gyansetu' | 'linkpulse' | 'builds' | 'awards' | 'certs' | 'profiles' | 'journey';
};

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Profile · 2026–2030',
    title: 'RAHUL MELKANI',
    lines: [
      'B.Tech CSE 1st Year at Graphic Era Hill University, Haldwani.',
      'Building & shipping full-stack web apps solo — turning fundamentals into live products.',
    ],
    accent: '#e5132b',
    stats: [
      { value: '5', label: 'Shipped Projects' },
      { value: '1k+', label: 'Live Views (15d)' },
      { value: '8', label: 'Verified Certs' },
    ],
    chips: ['Web Developer', 'Software Developer', 'B.Tech CSE'],
    visual: 'portrait',
  },
  {
    kicker: 'Solo Flagship · Live',
    title: 'GYANSETU 2.0',
    lines: [
      'Built 100% solo on gyansetutech.xyz — from architecture and UI to deployment and Cloudflare edge caching.',
      'Private repo safeguarding active production workflows and real users.',
    ],
    accent: '#ff3d5a',
    stats: [
      { value: '1,000+', label: 'Page Views (15d)' },
      { value: '574', label: 'Human Visits' },
      { value: '73.75k', label: 'Edge Req (7d)' },
    ],
    chips: ['Node.js', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Cloudflare'],
    visual: 'gyansetu',
  },
  {
    kicker: 'First Hackathon · Team Demo',
    title: 'LINKPULSE',
    lines: [
      'Built with Team TECH-TITANS for Tech Geeks GEHU Round 1 — Links That Think For You.',
      'Ghost-click bot filtering, password-protected links, expiry limits, custom aliases & PNG QR codes.',
    ],
    accent: '#8ca9e6',
    stats: [
      { value: 'BOT', label: 'Ghost-Click Filter' },
      { value: 'QR', label: 'Custom Slugs' },
      { value: '0:59', label: 'Demo Video' },
    ],
    chips: ['JavaScript', 'Node.js', 'Database', 'Vercel'],
    visual: 'linkpulse',
  },
  {
    kicker: 'Built From Scratch',
    title: 'CORE BUILDS',
    lines: [
      'Consistent shipping across team prototypes and 100% solo zero-dependency web apps.',
      'Every project lives online — real code you can open, test, and inspect.',
    ],
    accent: '#46e3a8',
    chips: ['Vanilla JS', 'DOM Mastery', 'LocalStorage', 'Netlify', 'Vercel'],
    visual: 'builds',
  },
  {
    kicker: 'Competitions & Honors',
    title: 'TOP MOMENTS',
    lines: [
      '3rd Place — Quizverse 2026 (Web Dev), competing against senior batches in semester one.',
      'Grand Finalist — Innovista 36-Hour Hackathon & SIH 2026 Internal Round.',
    ],
    accent: '#ffb547',
    stats: [
      { value: '3rd', label: 'Quizverse 2026' },
      { value: '36h', label: 'Innovista Finale' },
      { value: 'SIH', label: '2026 Internal' },
    ],
    chips: ['Problem Solving', 'Speed', 'Teamwork'],
    visual: 'awards',
  },
  {
    kicker: 'Verified Learning',
    title: '8 CREDENTIALS',
    lines: [
      'Hands-on certifications & verified badges across Cybersecurity, Cloud & AI, and Data Fundamentals.',
      'Issued by AWS, Microsoft × Simplilearn, Cisco, IBM SkillsBuild & BharatCares.',
    ],
    accent: '#4cc9ff',
    stats: [
      { value: '3', label: 'Cybersecurity' },
      { value: '2', label: 'Cloud & AI' },
      { value: '1', label: 'Data Fundamentals' },
    ],
    chips: ['AWS', 'Microsoft Azure', 'Cisco', 'IBM SkillsBuild'],
    visual: 'certs',
  },
  {
    kicker: 'Practice & Community',
    title: 'LEARN TOGETHER',
    lines: [
      'Sharpening DSA & security fundamentals daily across GitHub, TryHackMe, LeetCode, GFG & Codeforces.',
      'Part of the 1,500+ member Gyan Setu WhatsApp community — learning, sharing, and helping each other grow.',
    ],
    accent: '#b98bff',
    stats: [
      { value: '5', label: 'Active Profiles' },
      { value: '1,500+', label: 'Community' },
      { value: '11', label: 'Tech Tracks' },
    ],
    chips: ['GitHub', 'TryHackMe', 'LeetCode', 'GFG', 'Codeforces'],
    visual: 'profiles',
  },
  {
    kicker: 'The Journey Just Began',
    title: 'KEEP SHIPPING',
    lines: [
      'Consistent Rank 1 foundation (96% in 10th · 92.8% in 12th PCM · Head Boy & Mr. SKM).',
      'Now deep in Year 1 of B.Tech CSE — building full-stack systems, DSA, and Data Science.',
    ],
    accent: '#e5132b',
    stats: [
      { value: '96%', label: 'Class 10th' },
      { value: '92.8%', label: 'Class 12th PCM' },
      { value: '2030', label: 'B.Tech CSE' },
    ],
    chips: ['Learn · Grow · Achieve', 'Consistency compounds'],
    visual: 'journey',
  },
];

export type CodingProfile = {
  id: 'github' | 'tryhackme' | 'leetcode' | 'gfg' | 'codeforces';
  platform: string;
  handle: string;
  url: string;
  focus: string;
  accent: string;
  mono: string;
};

/** Competitive programming, cybersecurity labs & open-source profiles (update stats/ratings anytime). */
export const codingProfiles: CodingProfile[] = [
  {
    id: 'github',
    platform: 'GitHub',
    handle: '@rahul-7906',
    url: 'https://github.com/rahul-7906/',
    focus: 'Code & Open Source',
    accent: '#e2e0da',
    mono: 'GH',
  },
  {
    id: 'tryhackme',
    platform: 'TryHackMe',
    handle: '@rahulmelkani4281',
    url: 'https://tryhackme.com/p/rahulmelkani4281',
    focus: 'Cybersecurity Labs',
    accent: '#c97b7b',
    mono: 'THM',
  },
  {
    id: 'leetcode',
    platform: 'LeetCode',
    handle: '@rahul7906',
    url: 'https://leetcode.com/u/rahul7906/',
    focus: 'DSA & Problem Solving',
    accent: '#d4a853',
    mono: 'LC',
  },
  {
    id: 'gfg',
    platform: 'GeeksforGeeks',
    handle: '@rahulmelkani123',
    url: 'https://www.geeksforgeeks.org/profile/rahulmelkani123',
    focus: 'CS Core & Practice',
    accent: '#6fa88f',
    mono: 'GFG',
  },
  {
    id: 'codeforces',
    platform: 'Codeforces',
    handle: '@rahulmelkani4281',
    url: 'https://codeforces.com/profile/rahulmelkani4281',
    focus: 'Competitive Programming',
    accent: '#8ca9e6',
    mono: 'CF',
  },
];

export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

/** Unified director's-cut order shown to every visitor (no per-audience switcher). */
export const sectionOrder: SectionId[] = ['about', 'originals', 'journey', 'picks', 'skills', 'moments', 'story'];

const totalEpisodes = seasons.reduce((n, s) => n + s.episodes.length, 0);

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'Web dev • B.Tech CSE', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${totalEpisodes} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'Projects', meta: `${projects.length} Projects • Live & video demos`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 highlights', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'Awards & Certs', meta: `${achievements.length} Awards • ${certifications.length} Certs`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Interactive resume sheet', palette: violet },
};
