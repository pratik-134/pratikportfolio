export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  highlights: string[];
  result: string;
  diagramType: 'marketplace' | 'booking' | 'security';
}

export interface ExperienceItem {
  index: string;
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface MetricItem {
  id: string;
  prefix?: string;
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
  context?: string;
}

export const PERSONAL_INFO = {
  name: 'Pratik Kumawat',
  firstName: 'Pratik',
  lastName: 'Kumawat',
  title: 'React.js / Next.js Frontend Developer',
  location: 'Indore, Madhya Pradesh, India',
  phone: '9926923111',
  phoneFormatted: '+91 99269 23111',
  email: 'pratikkumawat98265@gmail.com',
  experienceYears: '~4',
  status: 'Available for new opportunities',
  summary:
    'Frontend developer with nearly 4 years of professional experience building and shipping production web apps with React.js and Next.js. Skilled in component architecture, state management (Redux Toolkit, Redux-Saga, React Query), REST API integration, authentication and session management, and SSR/SSG rendering. Experienced in SEO and Core Web Vitals optimization, unit and integration testing (Jest, React Testing Library), accessible WCAG-compliant UI, and CMS-driven platforms. Works in agile teams with sprint planning and peer code reviews, and is comfortable as the sole frontend developer on client projects, working directly with backend teams, clients and SEO specialists.',
  resumeFileName: 'pratik_kumawat_frontend_developer.pdf',
  resumeDownloadName: 'Pratik_Kumawat_Resume.pdf',
};

export const METRICS: MetricItem[] = [
  {
    id: 'years',
    prefix: '~',
    value: 4,
    suffix: ' Yrs',
    label: 'Production Experience',
    sublabel: 'Dec 2022 — Oct 2026',
    context: 'Sole & team lead UI frontend execution',
  },
  {
    id: 'projects',
    value: 3,
    suffix: '+',
    label: 'Enterprise Platforms',
    sublabel: 'Shipped to production',
    context: 'B2B marketplace, scheduling, assessment engine',
  },
  {
    id: 'lighthouse',
    value: 90,
    prefix: '60→',
    suffix: '+',
    label: 'Lighthouse / PageSpeed',
    sublabel: 'Core Web Vitals tuned',
    context: 'LCP, CLS, INP optimization & asset pipeline',
  },
  {
    id: 'sections',
    value: 60,
    suffix: '+',
    label: 'Code-Split Sections',
    sublabel: 'next/dynamic layout engine',
    context: 'Minimized initial JS payload & catch-all routes',
  },
  {
    id: 'latency',
    prefix: '~',
    value: 1220,
    suffix: 'ms',
    label: 'Latency Saved',
    sublabel: 'ISR & deferred scripts',
    context: 'Document request latency eliminated & zero CLS',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    index: '01',
    role: 'Software Engineer',
    company: 'JOURNAI',
    location: 'Indore, India',
    period: 'Jan 2026 — Oct 2026',
    bullets: [
      'Built and shipped production apps end-to-end with React.js and Next.js, owning frontend architecture through deployment.',
      'Auth and session management using cookies and Next.js middleware; REST APIs powering dynamic CMS-driven content.',
      'SSR/SSG with structured data (JSON-LD), dynamic sitemaps and indexing for organic search visibility.',
      'Optimized images/assets and Core Web Vitals, raising Google PageSpeed/Lighthouse scores from 60 to 90+.',
      'Followed WCAG accessibility practices and cross-browser checks, and took part in agile sprint planning and peer code reviews.',
    ],
  },
  {
    index: '02',
    role: 'React.js Developer',
    company: 'Maven Cluster',
    location: 'Indore, India',
    period: 'Dec 2022 — Dec 2025',
    bullets: [
      'Sole React.js developer across multiple concurrent client projects, with Redux and Redux-Saga for async state orchestration.',
      'Built reusable, production-grade component libraries adopted across client projects, accelerating release velocity.',
      'Integrated REST APIs and third-party services including Stripe for secure payment checkout and webhook verification.',
      'Wrote unit and integration tests with Jest and React Testing Library, and used React Query for data fetching and caching to keep applications stable and reduce network requests.',
      'Shipped features with clients and backend teams via Git/FTP, including CMS-based and Laravel Blade environments.',
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'machinery-marketplace',
    index: '01',
    title: 'Industrial Machinery Marketplace, Quoting & Auction Platform',
    subtitle: 'B2B E-Commerce & CNC Auction Architecture',
    description:
      'B2B e-commerce and auction platform for machine shops and dealers to browse, buy, sell, finance and liquidate used CNC machinery.',
    stack: ['Next.js', 'React', 'TypeScript', 'SCSS', 'Bootstrap', 'Docker', 'GitLab CI/CD', 'AWS Secrets'],
    highlights: [
      'API-driven CMS layout engine (DynamicRenderer) using catch-all routing and server-side metadata, 60+ sections code-split with next/dynamic.',
      'Faceted catalog search with category filters, debounced autocomplete, price/year sliders and URL state sync.',
      'In-browser PDF quote generator with React Context state and auth handoffs.',
      'Tag-based ISR caching and deferred scripts that cut document request latency by ~1,220ms and removed layout shift.',
      'Multi-stage Docker builds with GitLab CI/CD and AWS Secrets Manager.',
    ],
    result: 'Reduced document request latency by ~1,220ms and eliminated CLS layout shifts.',
    diagramType: 'marketplace',
  },
  {
    id: 'instructor-booking',
    index: '02',
    title: 'Driving Instructor Booking Platform',
    subtitle: 'Two-Sided Instructor Discovery & Scheduling Engine',
    description:
      'Marketplace connecting learner drivers with verified local instructors for lesson discovery, scheduling and package checkout.',
    stack: ['React.js', 'Redux', 'Redux-Saga', 'Ant Design', 'SCSS', 'REST APIs', 'Stripe'],
    highlights: [
      'Redux and Redux-Saga orchestrating async side effects across instructor queries, cart state and bookings.',
      'Location-based instructor directory with distance filters, ratings and verified credentials.',
      'Custom-styled Ant Design calendar slots for real-time scheduling with slot reservation locks.',
      'Secure learner authentication, profile management, and end-to-end checkout with automated lesson tracking.',
    ],
    result: 'Responsive and cross-browser tested with real-time async booking orchestration.',
    diagramType: 'booking',
  },
  {
    id: 'security-assessment',
    index: '03',
    title: 'Cybersecurity & AI/ML Assessment Report Generator',
    subtitle: 'Enterprise Compliance Audit & Report Engine',
    description:
      'Enterprise assessment platform that turns audit responses into downloadable structured technical reports.',
    stack: ['React.js', 'SCSS', 'Stripe', 'REST APIs', 'PDF Engine', 'Form Engine'],
    highlights: [
      'Multi-step questionnaire engine with conditional branching logic, input validation, and domain-restricted corporate signup.',
      'Automated PDF report generation converting user audit responses into executive and technical summary exports.',
      'Stripe-gated premium report tiers with post-checkout verification webhooks and immediate access provisioning.',
      'Modular SCSS UI with strict state persistence and real-time validation across form steps.',
    ],
    result: 'Automated technical report generation pipelines with Stripe tier monetization.',
    diagramType: 'security',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Languages',
    skills: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'SCSS'],
  },
  {
    title: 'Frameworks & Core',
    skills: [
      'React.js',
      'Next.js (App Router, Pages Router)',
      'SSR / SSG / ISR',
      'Component Architecture',
    ],
  },
  {
    title: 'State & Caching',
    skills: ['Redux Toolkit', 'Redux-Saga', 'React Query', 'Context API'],
  },
  {
    title: 'UI & Styling',
    skills: ['SCSS Modules', 'Tailwind CSS', 'Ant Design', 'Bootstrap', 'Responsive Systems'],
  },
  {
    title: 'APIs & Security',
    skills: [
      'REST APIs',
      'Axios',
      'Next.js Middleware',
      'Cookie / Session Auth',
      'Stripe Payments',
    ],
  },
  {
    title: 'Testing & Quality',
    skills: [
      'Jest',
      'React Testing Library',
      'Unit & Integration Testing',
      'Accessibility (WCAG)',
      'Cross-Browser Compatibility',
    ],
  },
  {
    title: 'Performance & SEO',
    skills: [
      'Core Web Vitals (LCP, CLS, INP)',
      'Lighthouse 90+',
      'JSON-LD Structured Data',
      'Dynamic Sitemaps',
      'Code Splitting',
    ],
  },
  {
    title: 'Tools & Workflows',
    skills: [
      'Git, GitHub Actions & GitLab CI/CD',
      'Docker Multi-Stage',
      'Vite & Webpack',
      'Postman & Figma',
      'FTP / SFTP',
      'Agile Workflow & Code Reviews',
    ],
  },
];

export const MARQUEE_TECH = [
  'React.js',
  'Next.js App Router',
  'TypeScript',
  'SCSS Modules',
  'Redux Toolkit',
  'Redux-Saga',
  'React Query',
  'Jest & RTL',
  'WCAG Accessibility',
  'Core Web Vitals',
  'SSR & ISR',
  'Stripe Payments',
  'Docker',
  'Vite & Webpack',
  'Lighthouse 90+',
  'JSON-LD Schema',
  'REST APIs',
  'GitLab CI/CD',
];

export const EDUCATION = {
  degree: 'Bachelor of Computer Applications (BCA)',
  institution: 'Sanskar College of Professional Studies',
  location: 'Indore, India',
  period: '2017 — 2020',
};
