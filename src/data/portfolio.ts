export interface SkillItem {
  id: string;
  name: string;
  category: 'languages' | 'frontend' | 'backend' | 'databases' | 'tools';
  description: string;
  status: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  developmentChallenges: string[];
  showcaseLabels: string[];
  highlights: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  visualType: 'smartkart' | 'artiva' | 'travelmind' | 'peerland' | 'floodwise' | 'evalsystem';
}

export interface EducationMilestone {
  id: string;
  institution: string;
  degree: string;
  department: string;
  duration: string;
  location: string;
  summary: string;
  focusAreas: string[];
  achievements: string[];
}

export const PORTFOLIO_PROFILE = {
  brandName: 'THINA.DEV',
  fullName: 'THINA RAJKUMAR R',
  firstName: 'THINA',
  lastName: 'RAJKUMAR R',
  greeting: "HELLO, WORLD! I'M",
  title: 'FULL STACK DEVELOPER',
  goalTitle: 'ASPIRING SOFTWARE ENGINEER',
  tagline: 'BEYOND CODE. BEYOND IMAGINATION.',
  heroDescription:
    'I love transforming ideas into beautiful digital experiences through programming, creativity and modern technology.',
  location: 'Tamil Nadu, India',
  portraitCutoutSrc: '/images/thina-cutout.png',
  portraitOriginalSrc: '/images/thina-original.jpg',
  githubHandle: 'thinarajkumar2008-source',
  githubUrl: 'https://github.com/thinarajkumar2008-source',
  linkedinUrl: 'https://www.linkedin.com/in/thina-rajkumar-02824a422/',
  portfolioDomain: 'codekathai.vercel.app',
  portfolioUrl: 'https://codekathai.vercel.app',
  // Editable email field — update with your real email address when ready
  email: '',
  // Optional Web3Forms / Formspree endpoint for real contact form submissions
  contactFormEndpoint: '',
  web3FormsAccessKey: '',
};

export const ABOUT_CONTENT = {
  heading: 'BEHIND THE CODE.',
  subheading: 'A LITTLE ABOUT ME.',
  paragraphs: [
    'I am Thina Rajkumar R, a B.Tech Information Technology student at Kongu Engineering College.',
    'I am passionate about programming, full-stack development, modern web technologies and creating meaningful digital experiences.',
    'I enjoy exploring new technologies, solving problems and transforming creative ideas into practical applications.',
    'My goal is to become a skilled software engineer and build innovative technology solutions.',
  ],
  cards: [
    {
      index: '01',
      label: 'EDUCATION',
      title: 'B.Tech Information Technology.',
      detail: 'Kongu Engineering College (2025–2029)',
    },
    {
      index: '02',
      label: 'PASSION',
      title: 'Programming and Full Stack Development.',
      detail: 'Crafting end-to-end digital systems',
    },
    {
      index: '03',
      label: 'FOCUS',
      title: 'Building practical digital applications.',
      detail: 'Transforming ideas into working solutions',
    },
    {
      index: '04',
      label: 'AMBITION',
      title: 'Becoming a professional software engineer.',
      detail: 'Building innovative technology solutions',
    },
  ],
};

export const SKILL_CATEGORIES: {
  id: SkillItem['category'];
  title: string;
  subtitle: string;
}[] = [
  {
    id: 'languages',
    title: 'Programming',
    subtitle: 'Core languages, OOP & problem solving',
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Modern interfaces, styling & interactive web UI',
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Server-side logic, APIs & application workflows',
  },
  {
    id: 'databases',
    title: 'Database',
    subtitle: 'Relational & document-based data persistence',
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control, collaboration & primary IDE',
  },
];

export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'java',
    name: 'Java',
    category: 'languages',
    description: 'Object-oriented programming, JDBC database connectivity, and backend logic.',
    status: 'Core Foundation',
  },
  {
    id: 'c',
    name: 'C',
    category: 'languages',
    description: 'Structured programming, pointers, memory concepts, and algorithmic logic.',
    status: 'Core Foundation',
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'languages',
    description: 'Object-oriented problem solving, STL fundamentals, and competitive logic.',
    status: 'Actively Practicing',
  },
  {
    id: 'html5',
    name: 'HTML5',
    category: 'frontend',
    description: 'Semantic markup, accessible document structure, and modern web standards.',
    status: 'Building Regularly',
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'frontend',
    description: 'Responsive layouts with Grid/Flexbox, motion styling, and clean UI polish.',
    status: 'Building Regularly',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'frontend',
    description: 'Modern ES6+ syntax, DOM interactivity, async workflows, and state logic.',
    status: 'Actively Expanding',
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'frontend',
    description: 'Component-driven architecture, hooks, and interactive UI state.',
    status: 'Actively Building',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    description: 'JavaScript runtime for building REST APIs and server-side services.',
    status: 'Learning & Building',
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'backend',
    description: 'Server-side web scripting and dynamic form/database integration.',
    status: 'Core Exposure',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'databases',
    description: 'Relational database modeling, SQL queries, joins, and structured tables.',
    status: 'Building Regularly',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'databases',
    description: 'Document-oriented NoSQL collections for flexible full-stack apps.',
    status: 'Learning & Building',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'tools',
    description: 'Branching, commit history management, and source version control.',
    status: 'Daily Workflow',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'tools',
    description: 'Remote code hosting, repository management, and project collaboration.',
    status: 'Daily Workflow',
  },
  {
    id: 'vscode',
    name: 'Visual Studio Code',
    category: 'tools',
    description: 'Primary development environment for full-stack coding and debugging.',
    status: 'Primary IDE',
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'smartkart',
    number: '01',
    title: 'SMARTKART',
    category: 'Full Stack Application',
    description:
      'SmartKart is a supermarket billing, inventory management and online shopping platform designed to simplify supermarket operations and customer shopping experiences.',
    overview:
      'SmartKart unifies supermarket operations and digital shopping into one cohesive full-stack application—covering billing workflows, inventory tracking, product administration, and customer cart & checkout management.',
    problemStatement:
      'Traditional retail setups often separate in-store billing, inventory tracking, and online ordering, leading to stock mismatches and slow checkout.',
    proposedSolution:
      'Designed an integrated web platform connecting a centralized product and inventory ledger with both a fast billing interface and an online shopping flow.',
    developmentChallenges: [
      'Keeping inventory quantities synchronized across billing and online cart actions',
      'Structuring clean product, category, and transaction schemas for fast lookups',
      'Designing a clear dashboard usable by both store operators and shoppers',
    ],
    showcaseLabels: [
      'Supermarket billing',
      'Inventory management',
      'Product management',
      'Online shopping',
      'Shopping cart and checkout',
    ],
    highlights: [
      'Supermarket billing',
      'Inventory management',
      'Product management',
      'Online shopping',
      'Shopping cart and checkout',
    ],
    techStack: ['React.js', 'Node.js', 'Full Stack Architecture', 'Database Integration'],
    githubUrl: '',
    liveUrl: '',
    visualType: 'smartkart',
  },
  {
    id: 'artiva',
    number: '02',
    title: 'ARTIVA',
    category: '3D Creative Web Experience',
    description:
      'ARTIVA is a premium 3D digital art gallery website designed to showcase artwork through immersive environments, interactive visuals and creative presentation.',
    overview:
      'ARTIVA reimagines how digital art and creative works are presented online—replacing flat image grids with spatial depth, interactive 3D presentation, curated lighting, and smooth visual transitions.',
    problemStatement:
      'Conventional online art galleries feel static and transactional, failing to convey the atmosphere and presence of a physical exhibition.',
    proposedSolution:
      'Built an interactive 3D-inspired gallery experience combining curated visual framing, smooth motion choreography, and responsive spatial layouts.',
    developmentChallenges: [
      'Balancing rich 3D visual effects with smooth frame rates across devices',
      'Designing minimal UI chrome so the artwork stays the primary focus',
      'Creating fluid transitions between gallery browsing and artwork inspection',
    ],
    showcaseLabels: [
      'Immersive 3D gallery',
      'Digital artwork presentation',
      'Interactive visual elements',
      'Premium gallery experience',
    ],
    highlights: [
      'Immersive 3D gallery',
      'Digital artwork presentation',
      'Interactive visual elements',
      'Premium gallery experience',
    ],
    techStack: ['React.js', 'Three.js', 'React Three Fiber', 'Creative UI'],
    githubUrl: 'https://github.com/thinarajkumar2008-source/Artiva_Art-Gallery-Website',
    liveUrl: '',
    visualType: 'artiva',
  },
  {
    id: 'travelmind-ai',
    number: '03',
    title: 'TRAVELMIND AI',
    category: 'AI-Powered Travel Platform',
    description:
      'TRAVELMIND AI is an AI-powered travel video analysis platform designed to help users discover destinations and explore travel experiences through video content.',
    overview:
      'TRAVELMIND AI turns inspiring travel videos into structured destination discovery—helping travelers explore locations, map coordinates, and curated travel insights directly from video content.',
    problemStatement:
      'Travelers frequently discover inspiring places inside short videos or vlogs without an easy way to identify destinations and explore them spatially.',
    proposedSolution:
      'Created a video-driven travel discovery interface that pairs travel video analysis with destination highlights and interactive map exploration.',
    developmentChallenges: [
      'Designing an intuitive flow connecting video moments to geographic locations',
      'Structuring destination insights cleanly without overwhelming the explorer UI',
      'Maintaining responsive map and media layouts across desktop and mobile',
    ],
    showcaseLabels: [
      'Travel video analysis',
      'Destination discovery',
      'Interactive maps',
      'Travel exploration',
    ],
    highlights: [
      'Travel video analysis',
      'Destination discovery',
      'Interactive maps',
      'Travel exploration',
    ],
    techStack: ['React.js', 'TypeScript', 'Leaflet Maps', 'Supabase'],
    githubUrl: 'https://github.com/thinarajkumar2008-source/travelmind-ai',
    liveUrl: '',
    visualType: 'travelmind',
  },
  {
    id: 'peerland',
    number: '04',
    title: 'PEERLAND',
    category: 'Campus Sharing Platform',
    description:
      'PEERLAND is a campus-based sharing platform that enables students to share, borrow, rent and exchange textbooks, calculators and educational equipment.',
    overview:
      'PEERLAND empowers college communities to share essential academic tools—from textbooks to scientific calculators and educational equipment—making campus resources accessible and collaborative.',
    problemStatement:
      'Students often purchase expensive textbooks, calculators, and lab instruments for a single semester while peers nearby already own unused ones.',
    proposedSolution:
      'Developed a campus-focused peer-to-peer platform enabling students to list, borrow, rent, and exchange educational items within their college network.',
    developmentChallenges: [
      'Designing clear status flows for borrow, rent, and exchange listings',
      'Organizing textbook and educational equipment categories for quick search',
      'Keeping the interface lightweight and fast for students on mobile devices',
    ],
    showcaseLabels: [
      'Textbook sharing',
      'Borrowing and renting',
      'Educational equipment exchange',
      'Student-focused platform',
    ],
    highlights: [
      'Textbook sharing',
      'Borrowing and renting',
      'Educational equipment exchange',
      'Student-focused platform',
    ],
    techStack: ['React.js', 'Node.js', 'Database Storage', 'Campus Platform'],
    githubUrl: '',
    liveUrl: '',
    visualType: 'peerland',
  },
  {
    id: 'floodwise-ai',
    number: '05',
    title: 'FLOODWISE AI',
    category: 'Environmental Risk Analysis',
    description:
      'FLOODWISE AI is a dam-break inundation modelling and flood-risk analysis platform designed to support the understanding and visualisation of potential flood impact areas.',
    overview:
      'FLOODWISE AI combines dam-break inundation modelling with geographical analysis to help visualize potential flood impact zones, surge propagation, and risk levels for safer disaster preparedness.',
    problemStatement:
      'Understanding downstream flood impact during dam-break scenarios requires translating complex hydraulic models into clear, actionable geographical insights.',
    proposedSolution:
      'Built a modelling and geographical visualization interface that presents dam-break inundation zones and flood-risk assessment metrics clearly.',
    developmentChallenges: [
      'Translating inundation modelling parameters into readable geographical layers',
      'Presenting multi-zone flood-risk severity cleanly without visual clutter',
      'Structuring responsive analytical views for rapid risk evaluation',
    ],
    showcaseLabels: [
      'Dam-break modelling',
      'Flood inundation analysis',
      'Flood-risk assessment',
      'Geographical visualisation',
    ],
    highlights: [
      'Dam-break modelling',
      'Flood inundation analysis',
      'Flood-risk assessment',
      'Geographical visualisation',
    ],
    techStack: ['Environmental Modelling', 'GIS Visualisation', 'Risk Analysis', 'Web UI'],
    githubUrl: 'https://github.com/thinarajkumar2008-source/FLOODWISE-AI',
    liveUrl: '',
    visualType: 'floodwise',
  },
  {
    id: 'student-evaluation-system',
    number: '06',
    title: 'STUDENT EVALUATION SYSTEM',
    category: 'Java Database Application',
    description:
      'A Java JDBC and MySQL-based academic evaluation system designed to manage student academic information and evaluate academic performance.',
    overview:
      'Built with Java, JDBC, and MySQL, this academic evaluation system centralizes student records, attendance tracking, Continuous Internal Assessment (CIA) and End Semester Examination (ESE) marks, and automated GPA calculation.',
    problemStatement:
      'Manual tracking of student attendance, internal assessments, end-semester scores, and GPA computation is error-prone and time-consuming.',
    proposedSolution:
      'Engineered a relational MySQL schema connected through Java JDBC to manage student records reliably and automate CIA, ESE, and GPA calculations.',
    developmentChallenges: [
      'Maintaining relational data integrity across students, attendance, and exam tables',
      'Handling accurate weighted GPA calculation across CIA and ESE components',
      'Writing clean JDBC queries with proper input validation and error handling',
    ],
    showcaseLabels: [
      'Student management',
      'Attendance management',
      'CIA and ESE marks',
      'GPA calculation',
      'Database integration',
    ],
    highlights: [
      'Student management',
      'Attendance management',
      'CIA and ESE marks',
      'GPA calculation',
      'Database integration',
    ],
    techStack: ['Java', 'JDBC', 'MySQL', 'Relational Database'],
    githubUrl: '',
    liveUrl: '',
    visualType: 'evalsystem',
  },
];

export const EDUCATION_DATA: EducationMilestone[] = [
  {
    id: 'kec-btech-it',
    institution: 'KONGU ENGINEERING COLLEGE',
    degree: 'Bachelor of Technology.',
    department: 'Information Technology.',
    duration: '2025–2029.',
    location: 'Tamil Nadu, India',
    summary:
      'Pursuing undergraduate engineering studies in Information Technology, building strong foundations in programming, full-stack web development, database systems, and software engineering.',
    focusAreas: [
      'Programming Foundations (Java, C, C++)',
      'Full Stack Web Development',
      'Database Management (MySQL, MongoDB)',
      'Interactive 3D Web & Software Engineering',
    ],
    achievements: [],
  },
];

export const EXPLORING_TOPICS = [
  {
    title: 'Full Stack Development',
    note: 'Connecting modern React frontends with scalable backend APIs.',
  },
  {
    title: 'Modern JavaScript',
    note: 'Deepening fluency in ES6+, async patterns, and TypeScript.',
  },
  {
    title: 'React Development',
    note: 'Component architecture, hooks, and smooth motion choreography.',
  },
  {
    title: 'Backend Technologies',
    note: 'Exploring Node.js services, PHP workflows, and RESTful design.',
  },
  {
    title: 'Database Management',
    note: 'Designing relational schemas in MySQL and document models in MongoDB.',
  },
  {
    title: 'Interactive 3D Web Development',
    note: 'Crafting purposeful WebGL experiences with Three.js and React Three Fiber.',
  },
  {
    title: 'Software Engineering',
    note: 'Practicing clean code, version control, and real-world problem solving.',
  },
];

export const NAV_LINKS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'education', label: 'EDUCATION' },
  { id: 'contact', label: 'CONTACT' },
] as const;
