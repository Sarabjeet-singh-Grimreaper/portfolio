export type AgentId =
  | 'architect'
  | 'builder'
  | 'uiux'
  | 'reviewer'
  | 'security'
  | 'devops';

export interface AgentConfig {
  id: AgentId;
  name: string;
  color: string;
  shortRole: string;
  actionLabel: string;
}

export const AGENTS: AgentConfig[] = [
  {
    id: 'architect',
    name: 'Architect',
    color: '#3B82F6',
    shortRole: 'Layout Grid',
    actionLabel: 'Drafting section hierarchy',
  },
  {
    id: 'builder',
    name: 'Builder',
    color: '#FF4D00',
    shortRole: 'Core UI',
    actionLabel: 'Assembling components',
  },
  {
    id: 'uiux',
    name: 'UI/UX',
    color: '#EAB308',
    shortRole: 'Type & Rhythm',
    actionLabel: 'Tuning spacing & contrast',
  },
  {
    id: 'reviewer',
    name: 'Reviewer',
    color: '#22C55E',
    shortRole: 'QA Pass',
    actionLabel: 'Checking copy & links',
  },
  {
    id: 'security',
    name: 'Security',
    color: '#A855F7',
    shortRole: 'Integrity',
    actionLabel: 'Verifying client-side safety',
  },
  {
    id: 'devops',
    name: 'DevOps',
    color: '#06B6D4',
    shortRole: 'Ship Check',
    actionLabel: 'Optimizing static bundle',
  },
];

export type SectionId = 'home' | 'work' | 'experience' | 'about' | 'contact';

export interface BuildSequenceStep {
  sectionId: SectionId;
  primaryAgent: AgentId;
  supportingAgents: AgentId[];
  durationMs: number;
  statusText: string;
}

export const BUILD_SEQUENCE: BuildSequenceStep[] = [
  {
    sectionId: 'home',
    primaryAgent: 'architect',
    supportingAgents: ['builder', 'uiux'],
    durationMs: 900,
    statusText: 'Framing hero grid & typography',
  },
  {
    sectionId: 'work',
    primaryAgent: 'builder',
    supportingAgents: ['uiux', 'reviewer'],
    durationMs: 900,
    statusText: 'Mounting 4 shipped project cards',
  },
  {
    sectionId: 'experience',
    primaryAgent: 'reviewer',
    supportingAgents: ['architect', 'devops'],
    durationMs: 800,
    statusText: 'Validating timeline & impact metrics',
  },
  {
    sectionId: 'about',
    primaryAgent: 'security',
    supportingAgents: ['uiux', 'builder'],
    durationMs: 850,
    statusText: 'Inspecting stack matrix & principles',
  },
  {
    sectionId: 'contact',
    primaryAgent: 'devops',
    supportingAgents: ['reviewer', 'builder'],
    durationMs: 800,
    statusText: 'Wiring links & final ship check',
  },
];

export const NAV_LINKS: { label: string; href: string; id: SectionId }[] = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const HERO_STATS = [
  { value: '06+', label: 'Shipped AI & Full-Stack Projects' },
  { value: '03', label: 'Engineering & Data Roles' },
  { value: '26', label: 'Active Year' },
];

export interface ProjectItem {
  repository?: string;
  number: string;
  title: string;
  description: string;
  highlights: string[];
  stack: string[];
  meta: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    title: 'TASKORA',
    description:
      'Voice-powered task management app with an offline deterministic text-parsing engine supporting English, Hindi, Punjabi, and Hinglish.',
    highlights: [
      'Deterministic offline NLP parser for dates, priorities, and intent across four languages',
      'Voice-first capture flow backed by dual SQLite local and PostgreSQL production storage',
      'Containerized full-stack delivery wired with Docker and repeatable CI builds',
    ],
    stack: ['FastAPI', 'React', 'Vite', 'SQLite', 'PostgreSQL', 'Docker'],
    meta: 'VOICE • MULTILINGUAL • FULL STACK',
  },
  {
    number: '02',
    title: 'AI CyberShield',
    repository: 'https://github.com/Sarabjeet-singh-Grimreaper/Ai-driven-phishing-email-project',
    description:
      'An email scanner that flags suspected phishing and shows which parts of a message contributed to its risk score.',
    highlights: [
      'Scans pasted emails and extracts text from screenshots using OCR',
      'Highlights warning signs such as suspicious links and requests for passwords',
      'Exports the findings as a PDF for review',
    ],
    stack: ['Next.js', 'FastAPI', 'scikit-learn', 'OCR', 'ReportLab'],
    meta: 'EMAIL SECURITY • MACHINE LEARNING',
  },
  {
    number: '03',
    title: 'VERIFIQ',
    description:
      'Explainable AI fake news detection platform using 30+ stylometric features, Chi-Square feature selection, and an interactive analytics dashboard.',
    highlights: [
      'Extracts 30+ stylometric and lexical signals to keep classification transparent',
      'Prunes noise via Chi-Square feature selection for faster, interpretable models',
      'Pairs model verdicts with visual feature breakdowns in an interactive React dashboard',
    ],
    stack: ['Python', 'Scikit-Learn', 'TF-IDF', 'React'],
    meta: 'EXPLAINABLE ML • ANALYTICS',
  },
  {
    number: '04',
    title: 'NEXUS ERP PRO',
    description:
      'Smart college management and scheduling system with JWT role-based access, an NLP question paper analyzer, and a Google OR-Tools timetable generator.',
    highlights: [
      'Constraint-solved timetable generation powered by Google OR-Tools',
      'JWT role-based access control separating admin, faculty, and student workflows',
      'Built-in NLP analyzer assisting faculty with question paper structure and balance',
    ],
    stack: ['FastAPI', 'React', 'Supabase', 'OR-Tools'],
    meta: 'ERP • OPTIMIZATION • RBAC',
  },
];

export const TECH_MARQUEE_ITEMS = [
  'FastAPI',
  'Python',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'SQL',
  'PostgreSQL',
  'SQLite',
  'Docker',
  'Jenkins',
  'Git',
  'GitHub',
  'Gemini API',
];

export interface ExperienceItem {
  year: string;
  role: string;
  company: string;
  detail?: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    year: '2026',
    role: 'Full Stack / DevOps Intern',
    company: 'AiVanta Labs',
    detail: 'Taskora, Maven/npm, Jenkins CI, Docker',
  },
  {
    year: '2026',
    role: 'AI & ML Summer Intern',
    company: 'Indian Institute of Computing and Technology (IICT)',
  },
  {
    year: '2024',
    role: 'Data Analyst',
    company: 'eClerx Services Limited',
    detail: 'SQL analytics, CRM reporting for Altice',
  },
  {
    year: '2022–23',
    role: 'Field Specialist Trainee',
    company: 'Schlumberger Asia Services Limited',
    detail: 'Sensors & instrumentation, HSE',
  },
];

export interface SkillGroup {
  category: string;
  items: string[];
}

export const SKILL_MATRIX: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'C++', 'HTML / CSS'],
  },
  {
    category: 'Backend',
    items: ['FastAPI', 'REST APIs', 'JWT Auth', 'OR-Tools', 'Pydantic'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Responsive UI'],
  },
  {
    category: 'Databases',
    items: ['PostgreSQL', 'SQLite', 'Supabase', 'SQL Analytics'],
  },
  {
    category: 'AI / ML',
    items: ['Scikit-Learn', 'NLP', 'TF-IDF', 'Gemini API', 'Explainable ML'],
  },
  {
    category: 'DevOps / Tools',
    items: ['Docker', 'Jenkins', 'Git', 'GitHub', 'Maven / npm'],
  },
];

export const ENGINEERING_PRINCIPLES = [
  'Ship clean MVPs',
  'Prefer local/open-source architectures',
  'Automate the boring stuff',
];

// Replace with your real email address before deploying.
export const CONTACT_EMAIL = 'sarabjeetsinghsagi2356@gmail.com';

export const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    display: 'github.com/Sarabjeet-singh-Grimreaper',
    href: 'https://github.com/Sarabjeet-singh-Grimreaper',
  },
  {
    label: 'LinkedIn',
    display: 'linkedin.com/in/sarabjeet-singh-mail75',
    href: 'https://www.linkedin.com/in/sarabjeet-singh-mail75',
  },
];
