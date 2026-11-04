export const personalInfo = {
  name: "Thina Rajkumar R",
  role: "B.Tech Information Technology Student",
  institution: "Kongu Engineering College (KEC)",
  institutionShort: "Kongu Engineering College",
  department: "Information Technology",
  academicPeriod: "2025 – 2029",
  careerGoal: "Software Engineer",
  tagline: "Creative Developer | IT Student | Future Software Engineer",
  heroSubtitle: "Building Digital Experiences Through Code, Creativity & Innovation.",
  introduction: "Hello! I'm Thina Rajkumar R, an Information Technology student at Kongu Engineering College. I'm passionate about programming, web development and building innovative digital experiences. I enjoy exploring new technologies and transforming creative ideas into functional applications. My goal is to become a skilled Software Engineer.",
  professionalInterests: [
    "Full Stack Web Development",
    "Frontend Development",
    "Backend Development",
    "Artificial Intelligence",
    "3D Web Development",
    "Software Engineering",
    "Learning New Technologies"
  ],
  socials: {
    github: "https://github.com/thinarajkumar2008-source",
    linkedin: "https://www.linkedin.com/in/thina-rajkumar-r-placeholder", // Editable placeholder
    email: "thinarajkumar.kec@gmail.com", // Editable placeholder
  }
};

export const skillCategories = [
  { id: "all", label: "All Arsenal" },
  { id: "languages", label: "Programming" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "database", label: "Database" },
  { id: "tools", label: "Tools" }
];

export const skillsData = [
  // Programming Languages
  {
    name: "C",
    category: "languages",
    iconName: "Binary",
    color: "#00599C",
    level: "Core Fundamentals",
    description: "Low-level system programming, memory management, pointers, and algorithm implementations."
  },
  {
    name: "C++",
    category: "languages",
    iconName: "Cpu",
    color: "#659AD2",
    level: "OOP & Systems",
    description: "Object-oriented architecture, STL containers, performance-critical logic and data structures."
  },
  {
    name: "Java",
    category: "languages",
    iconName: "Coffee",
    color: "#F89820",
    level: "Enterprise Core",
    description: "Strong OOP principles, JDBC connectivity, multi-threading, and enterprise application modeling."
  },
  {
    name: "JavaScript",
    category: "languages",
    iconName: "FileCode",
    color: "#F7DF1E",
    level: "Modern ES6+",
    description: "Asynchronous programming, event-driven DOM manipulation, and full-stack runtime fluency."
  },

  // Frontend
  {
    name: "HTML5",
    category: "frontend",
    iconName: "Layout",
    color: "#E34F26",
    level: "Semantic Web",
    description: "Semantic document structure, accessibility standards, web components, and media integration."
  },
  {
    name: "CSS3",
    category: "frontend",
    iconName: "Palette",
    color: "#1572B6",
    level: "Design & Styling",
    description: "Flexbox, CSS Grid, keyframe animations, glassmorphism, and responsive layout systems."
  },
  {
    name: "React.js",
    category: "frontend",
    iconName: "Atom",
    color: "#61DAFB",
    level: "Component Architecture",
    description: "Hook-based state management, virtual DOM reconciliation, reusable modular UI systems."
  },
  {
    name: "Responsive Web Design",
    category: "frontend",
    iconName: "Smartphone",
    color: "#42E8D8",
    level: "Cross-Platform",
    description: "Fluid media queries, mobile-first strategies, fluid typography, and multi-device parity."
  },

  // Backend
  {
    name: "Node.js",
    category: "backend",
    iconName: "Server",
    color: "#339933",
    level: "Runtime Engine",
    description: "High-performance event-loop I/O, RESTful API design, server-side JavaScript architecture."
  },
  {
    name: "Express.js",
    category: "backend",
    iconName: "Layers",
    color: "#FFFFFF",
    level: "API Framework",
    description: "Middleware routing pipelines, authentication tokens, microservice endpoints, and controllers."
  },

  // Database
  {
    name: "MongoDB",
    category: "database",
    iconName: "Database",
    color: "#47A248",
    level: "NoSQL Document",
    description: "Flexible document schemas, aggregation pipelines, JSON collections, and indexing."
  },
  {
    name: "MySQL",
    category: "database",
    iconName: "HardDrive",
    color: "#4479A1",
    level: "Relational DBMS",
    description: "Structured relational tables, foreign key constraints, complex joins, and ACID compliance."
  },
  {
    name: "PostgreSQL",
    category: "database",
    iconName: "Boxes",
    color: "#336791",
    level: "Advanced SQL",
    description: "Robust open-source relational engine, transactional security, JSONB fields, and complex queries."
  },

  // Developer Tools
  {
    name: "Git",
    category: "tools",
    iconName: "GitBranch",
    color: "#F05032",
    level: "Version Control",
    description: "Branching strategies, conflict resolution, rebase, merge workflows, and commit integrity."
  },
  {
    name: "GitHub",
    category: "tools",
    iconName: "Github",
    color: "#FFFFFF",
    level: "Collaboration",
    description: "Remote repositories, collaborative pull requests, project tracking, and CI/CD triggers."
  },
  {
    name: "Visual Studio Code",
    category: "tools",
    iconName: "Terminal",
    color: "#007ACC",
    level: "Primary IDE",
    description: "Integrated debugging, workspace workspaces, extensions ecosystem, and terminal workflows."
  }
];

export const projectsData = [
  {
    id: "smartkart",
    title: "SMARTKART",
    subtitle: "Supermarket Billing & Inventory System",
    description: "A supermarket billing, inventory management and shopping platform equipped with dynamic barcode scanning, cart calculation, and payment workflows.",
    longDescription: "SMARTKART is engineered to streamline retail checkout queues and warehouse inventory audits. It integrates barcode scanning pipelines, instant price checks, real-time cart synchronization, and structured transaction history with robust error handling.",
    techStack: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Barcode API"],
    previewType: "smartkart",
    badge: "Full Stack Retail",
    features: [
      "Product management & catalogue sync",
      "Inventory management with threshold tracking",
      "Dynamic shopping cart with real-time tax calculation",
      "Fast billing system with digital receipt generation",
      "Instant product search & barcode indexing",
      "Payment gateway integration pipeline"
    ],
    github: "https://github.com/thinarajkumar2008-source",
    liveUrl: "https://github.com/thinarajkumar2008-source", // verified editable placeholder
    accentColor: "#42E8D8"
  },
  {
    id: "artiva-ecart",
    title: "ARTIVA ECART",
    subtitle: "Creative Products E-Commerce Platform",
    description: "An online art and creative products e-commerce platform offering an immersive gallery shopping experience with category filtering and interactive previews.",
    longDescription: "ARTIVA ECART blends aesthetic gallery presentations with performant e-commerce mechanics. Designed for artists and art collectors, it features high-resolution image galleries, categorized showcases, secure checkout flows, and responsive UI micro-interactions.",
    techStack: ["React.js", "Vite", "Tailwind CSS", "Express.js", "MongoDB"],
    previewType: "artiva",
    badge: "Creative E-Commerce",
    features: [
      "Art product browsing with high-resolution zooms",
      "Category-driven curation (Paintings, Digital, Sculptures)",
      "Frictionless shopping cart & wishlisting",
      "Interactive modern frontend with fluid transitions",
      "Comprehensive e-commerce checkout functionality"
    ],
    github: "https://github.com/thinarajkumar2008-source/ARTIVA_ECART",
    liveUrl: "https://github.com/thinarajkumar2008-source/ARTIVA_ECART",
    accentColor: "#B7A4FF"
  },
  {
    id: "travelmind-ai",
    title: "TRAVELMIND AI",
    subtitle: "AI-Powered Travel Discovery Platform",
    description: "An AI-powered travel discovery platform that analyzes travel videos and helps users explore destinations, curated itineraries, hotels, and attractions.",
    longDescription: "TRAVELMIND AI transforms travel video exploration into actionable destination guides. Utilizing computer vision and generative travel insights, it pinpoints locations seen in media, offers intelligent travel suggestions, and renders interactive map coordinates.",
    techStack: ["React.js", "TypeScript", "Python AI Engine", "Supabase", "Interactive Maps"],
    previewType: "travelmind",
    badge: "AI Travel Intelligence",
    features: [
      "AI-powered destination discovery from video context",
      "Personalized itinerary & route recommendations",
      "Interactive geographic mapping with pinpoints",
      "Hotels and restaurants exploration with ratings",
      "Rich cultural and travel advisory information"
    ],
    github: "https://github.com/thinarajkumar2008-source/travelmind-ai",
    liveUrl: "https://github.com/thinarajkumar2008-source/travelmind-ai",
    accentColor: "#42E8D8"
  },
  {
    id: "floodwise-ai",
    title: "FLOODWISE AI",
    subtitle: "Dam-Break Inundation & Risk Analysis",
    description: "A disaster management technology project focused on dam-break inundation modelling, hydraulic simulation, and flood-risk analysis.",
    longDescription: "FLOODWISE AI empowers disaster response teams and civil engineers with predictive hydraulic simulation data. It visualizes inundation depth maps, breach release vectors, and population vulnerability matrices to safeguard communities along vulnerable river basins.",
    techStack: ["Python", "GIS Mapping", "Hydraulic Modeling", "React.js", "Data Viz"],
    previewType: "floodwise",
    badge: "Disaster Tech & GIS",
    features: [
      "Dam-break flood inundation modelling & surge analysis",
      "Disaster management alert & evacuation mapping",
      "Interactive geographic contour visualization",
      "Dynamic risk assessment reports and safety metrics"
    ],
    github: "https://github.com/thinarajkumar2008-source/FLOODWISE-AI",
    liveUrl: "https://github.com/thinarajkumar2008-source/FLOODWISE-AI",
    accentColor: "#38bdf8"
  },
  {
    id: "peerland",
    title: "PEERLAND",
    subtitle: "Campus Academic Equipment Sharing",
    description: "A student-focused textbook and academic equipment sharing platform facilitating peer-to-peer exchanges and reducing educational resource barriers.",
    longDescription: "PEERLAND creates a circular economy within college campuses. Students can list textbooks, scientific calculators, lab aprons, and drafting kits for short-term borrow or exchange, fostering academic collaboration and sustainable resource utilization.",
    techStack: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Tailwind CSS"],
    previewType: "peerland",
    badge: "Peer-to-Peer Campus",
    features: [
      "Direct student-to-student sharing and messaging",
      "Curriculum-aligned textbook exchange library",
      "Engineering calculator & lab equipment sharing",
      "Verified student profiles and item reservation ledger"
    ],
    github: "https://github.com/thinarajkumar2008-source",
    liveUrl: "https://github.com/thinarajkumar2008-source",
    accentColor: "#F472B6"
  },
  {
    id: "student-evaluation-system",
    title: "STUDENT EVALUATION SYSTEM",
    subtitle: "Academic Performance & Marks Ledger",
    description: "A Java JDBC and MySQL-based student academic evaluation system designed for institutional recordkeeping, marks calculation, and GPA computation.",
    longDescription: "Built with enterprise-style data integrity, this evaluation system automates academic scoring. It computes continuous internal assessments (CIA), end-semester exam (ESE) scores, weighted attendance tiers, and produces certified semester GPA scorecards.",
    techStack: ["Java", "JDBC", "MySQL", "Relational Schema", "Data Validation"],
    previewType: "evalsystem",
    badge: "Enterprise Java & DB",
    features: [
      "Comprehensive student roster & cohort management",
      "Granular attendance tracking with percentage thresholds",
      "CIA (Continuous Internal Assessment) marks ledger",
      "ESE (End Semester Examination) score inputs",
      "Automated weighted GPA / CGPA computation engine",
      "Institutional academic evaluation reports"
    ],
    github: "https://github.com/thinarajkumar2008-source",
    liveUrl: "https://github.com/thinarajkumar2008-source",
    accentColor: "#FBBF24"
  }
];

export const academicTimeline = [
  {
    year: "2025",
    stage: "Commencement & Foundations",
    title: "B.Tech Information Technology Matriculation",
    institution: "Kongu Engineering College (KEC)",
    description: "Commenced formal engineering education in Information Technology. Focusing on low-level programming foundations (C, C++), discrete mathematical logic, and computer systems architecture.",
    status: "Active / In Progress",
    highlights: ["Data Structures & Algorithms in C/C++", "Object-Oriented Programming foundations", "Algorithmic thinking"]
  },
  {
    year: "2026",
    stage: "Full Stack & Modern Web Systems",
    title: "Architecting Distributed & 3D Web Apps",
    institution: "Kongu Engineering College (KEC)",
    description: "Diving deep into modern web stacks: React.js, Node.js, Express, relational & NoSQL databases. Experimenting with WebGL, Three.js, and AI-driven platforms like TravelMind & FloodWise.",
    status: "Current Milestone",
    highlights: ["Interactive 3D Three.js experiences", "Full-stack client-server architecture", "Database normalization & optimization"]
  },
  {
    year: "2027",
    stage: "Systems Engineering & AI Integration",
    title: "Advanced Software Architecture & AI Engineering",
    institution: "Kongu Engineering College (KEC)",
    description: "Specializing in large-scale system design, microservices, cloud deployments, and intelligent machine learning pipelines.",
    status: "Upcoming Target",
    highlights: ["Advanced Database Systems & Query Optimization", "Cloud Computing & API Gateways", "Enterprise Java & System Design"]
  },
  {
    year: "2028 – 2029",
    stage: "Capstone & Industry Launch",
    title: "B.Tech IT Graduation & Software Engineer Trajectory",
    institution: "Kongu Engineering College (KEC)",
    description: "Completing degree capstone engineering research. Transitioning into the technology industry as a versatile, high-impact Software Engineer.",
    status: "Career Goal Milestone",
    highlights: ["B.Tech Degree Completion", "Industry-Grade Software Engineering", "Impactful Production Systems"]
  }
];
