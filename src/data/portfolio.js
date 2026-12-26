export const SITE = {
  name: 'Raghunandhan T',
  brandMark: 'RAGHUNANDHAN T',
  role: 'Computer Science Engineering Student',
  email: 'raghunandhanthillai0@gmail.com',
  location: 'Chennai, India',
  availability: 'Open to SWE Roles & Internships, 2027',
  url: 'https://raghunandhan-t-portfolio.vercel.app',
  github: 'https://github.com/thillairaghu2005',
  linkedin: 'https://linkedin.com/in/raghunandhan-t-aaa678356',
  resumePath: '/resume.pdf',
};

export const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Stack' },
  { href: '#experience', label: 'XP' },
  { href: '#achievements', label: 'Recognition' },
  { href: '#contact', label: 'Contact' },
];

export const TICKER_ITEMS = [
  'Java',
  'Python',
  'C',
  'PHP',
  'SQL',
  'React',
  'Node.js',
  'Next.js',
  'MySQL',
  'AWS',
  'Azure AI',
  'IoT',
  'Cybersecurity',
  'Unreal Engine 5',
  'Git/GitHub',
  'DSA',
  'Generative AI',
];

export const CORE_BELIEFS = [
  'Java-first fundamentals',
  'Structured problem solving',
  'Team collaboration',
  'Applied AI & cloud',
  'Continuous learning',
];

export const EDUCATION = {
  index: '01',
  institution: 'Panimalar Engineering College',
  degree: 'B.E. Computer Science and Engineering',
  affiliation: 'Autonomous (Affiliated to Anna University), Chennai',
  period: '2023–2027',
  badge: 'CGPA 7.2/10 · 0 Arrears',
  summary:
    'Semesters 1–7 cleared on the first attempt with zero arrears (60 Pass, 2 CS). Coursework spans OOP, DSA, DBMS, operating systems, computer networks, and software engineering.',
};

export const SEMESTER_RESULTS = [
  { sem: 'S1', session: 'Nov 2023', gpa: 7.05 },
  { sem: 'S2', session: 'Apr 2024', gpa: 7.25 },
  { sem: 'S3', session: 'Nov 2024', gpa: 7.48 },
  { sem: 'S4', session: 'Apr 2025', gpa: 7.29 },
  { sem: 'S5', session: 'Nov 2025', gpa: 7.04 },
  { sem: 'S6', session: 'Apr 2026', gpa: 6.91 },
  { sem: 'S7', session: 'Nov 2026', gpa: 7.0 },
];

export const PROJECTS = [
  {
    id: 'shm-dashboard',
    index: '01',
    title: 'Ultrasonic Structural Health Monitoring (SHM) Dashboard',
    context: 'ICISESSC-2026 Paper · IoT · AI-Assisted',
    github: 'https://github.com/thillairaghu2005/shm-dashboard',
    demo: 'https://shm-dashboard-one.vercel.app/',
    summary:
      'Interactive monitoring dashboard and non-destructive concrete crack detection concept pairing ultrasonic sensing, optical fiber IoT, and AI-assisted diagnostics.',
    stack: ['Ultrasonic Sensors', 'ESP32 / Raspberry Pi', 'Optical Fiber IoT', 'SVM · Random Forest · CNN', 'Predictive Maintenance'],
    pipeline: [
      { stage: '01', label: 'Ultrasonic Sensing', note: 'Surface & embedded transducers' },
      { stage: '02', label: 'Edge DAQ', note: 'Arduino / ESP32 / Raspberry Pi' },
      { stage: '03', label: 'Optical Fiber IoT', note: 'Low-latency, EMI-immune link' },
      { stage: '04', label: 'AI Dashboard', note: 'Anomaly & crack diagnostics' },
    ],
    details: {
      problem:
        'Manual concrete inspection is slow, periodic, and misses internal cracks before they compromise structural safety.',
      objective:
        'Design an automated, non-destructive monitoring concept that interprets ultrasonic signals continuously and surfaces maintenance priorities.',
      architecture:
        'Layered sensing, signal conditioning, optical fiber transmission, ML/DL classification (SVM, Random Forest, CNN), and a visualization dashboard for waveforms, risk alerts, and 3D sensor context.',
      contribution:
        'Co-authored and presented the research paper "Crack Detection in Concrete Structures Using Ultrasonic Sensors" with Panimalar Engineering College CSE peers and Dr. A. Hemalathadhevi.',
      outcome:
        'Presented at ICISESSC-2026 (IILM University, Greater Noida; technically co-sponsored by IEEE UP Section, 9–10 Apr 2026).',
    },
  },
  {
    id: 'placement-system',
    index: '02',
    title: 'College Placement Management System',
    context: 'MySQL · Relational Database',
    summary:
      'Normalized relational database system organizing student profiles, company listings, job postings, applications, interviews, and final placement records.',
    stack: ['MySQL', 'Normalized Schema', 'SQL Joins & Views', 'Stored Procedures', 'Triggers'],
    pipeline: [
      { stage: '01', label: 'Students & Drives', note: 'Normalized entity tables' },
      { stage: '02', label: 'Applications', note: 'FK-enforced integrity' },
      { stage: '03', label: 'Scheduling', note: 'Procedures & triggers' },
      { stage: '04', label: 'Reporting', note: 'Joins & summary views' },
    ],
    details: {
      problem:
        'Tracking student eligibility, company drives, interview rounds, and final offers across spreadsheets introduces duplication and inconsistent status records.',
      objective:
        'Model the placement lifecycle in a structured relational database supporting accurate CRUD workflows and reporting queries.',
      architecture:
        'Normalized tables linked by primary/foreign keys, business rules enforced with triggers and stored procedures, and reusable SQL views for placement summaries.',
      contribution:
        'Designed the relational schema, key constraints, CRUD operations, joins, views, stored procedures, triggers, and reporting queries in MySQL.',
      outcome:
        'End-to-end relational backend architecture covering student registration through final offer records.',
    },
  },
  {
    id: 'event-management',
    index: '03',
    title: 'Event Management System',
    context: 'HTML · CSS · JS · PHP · MySQL',
    github: 'https://github.com/thillairaghu2005/event-management',
    demo: 'https://event-management-sage-kappa.vercel.app/',
    summary:
      'Full-stack web application built during the CodeBind Technologies internship (Dec 2024) for managing event coordination workflows.',
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    pipeline: [
      { stage: '01', label: 'Responsive UI', note: 'HTML · CSS · JavaScript' },
      { stage: '02', label: 'Server Logic', note: 'PHP request handling' },
      { stage: '03', label: 'Persistence', note: 'MySQL relational tables' },
      { stage: '04', label: 'Verification', note: 'Internship review' },
    ],
    details: {
      problem:
        'Coordinating event details and attendee workflows manually splits frontend presentation from structured record storage.',
      objective:
        'Deliver a cohesive browser interface backed by server-side PHP handlers and persistent MySQL storage within the internship sprint.',
      architecture:
        'Three-tier web stack with semantic HTML/CSS/JS frontend, PHP processing layer, and MySQL database for event records.',
      contribution:
        'Developed the frontend interfaces, integrated PHP/MySQL workflows, and debugged layout and integration issues during the Dec 2024 internship.',
      outcome:
        'Awarded Certificate of Project Completion by CodeBind Technologies (23–27 Dec 2024, Chennai).',
    },
  },
];

export const SKILL_GROUPS = [
  {
    name: 'Languages & Core',
    items: ['Java', 'Python (basic)', 'C (basic)', 'PHP', 'SQL', 'OOP', 'DSA'],
  },
  {
    name: 'Web & Databases',
    items: ['React', 'Next.js', 'Node.js', 'HTML', 'CSS', 'JavaScript', 'MySQL', 'Git / GitHub'],
  },
  {
    name: 'Cloud, AI & Domains',
    items: [
      'AWS Cloud Essentials',
      'Microsoft Azure AI',
      'Generative AI basics',
      'IoT Fundamentals',
      'Cybersecurity',
      'Data Analytics',
      'Unreal Engine 5',
    ],
  },
  {
    name: 'Soft Skills',
    items: ['Problem solving', 'Analytical thinking', 'Technical communication', 'Team collaboration', 'Time management'],
  },
];

export const EXPERIENCES = [
  {
    company: 'Monolith Technologies Pvt. Ltd.',
    role: 'Game Development Intern',
    period: 'Jun–Sep 2025 · Chennai',
    detail:
      'Completed a 3-month internship (2 Jun – 1 Sep 2025). Developed gameplay mechanics, designed levels, and built interactive features in Unreal Engine 5 while collaborating on game development workflows.',
    tags: ['Unreal Engine 5', 'Level Design', 'Gameplay Mechanics'],
  },
  {
    company: 'Microsoft / Edunet Foundation / AICTE',
    role: 'AI Azure Intern',
    period: 'May–Jun 2025 · Virtual (4 Weeks)',
    detail:
      'Completed the 4-week virtual AI Azure internship (13 May – 13 Jun 2025) covering AI/ML/DL fundamentals, Generative AI on Azure, Azure Custom Vision, and neural networks.',
    tags: ['Azure AI', 'Machine Learning', 'Custom Vision', 'Gen AI'],
  },
  {
    company: 'CodeBind Technologies',
    role: 'Web Development Intern & Inplant Trainee',
    period: 'Dec 2024 · Chennai',
    detail:
      'Completed a Web Development internship and inplant training (23–27 Dec 2024), building an Event Management System with HTML, CSS, JavaScript, PHP, and MySQL.',
    tags: ['HTML / CSS / JS', 'PHP', 'MySQL', 'Debugging'],
  },
];

export const FEATURED_CERTIFICATIONS = [
  {
    index: '01',
    badge: 'GOLD · 96%',
    badgeTone: 'accent',
    title: 'Software Programmer – Java',
    issuer: 'FutureSkills Prime / NASSCOM',
    date: 'Apr 2026',
    meta: 'ID FSP/2026/4/10283788',
  },
  {
    index: '02',
    badge: 'GOLD · 88.25%',
    badgeTone: 'accent',
    title: 'Cybersecurity Analysis & Design',
    issuer: 'FutureSkills Prime / NASSCOM',
    date: 'Jun 2024',
    meta: 'ID FSP/2024/6/10173649',
  },
  {
    index: '03',
    badge: 'CERTIFIED',
    badgeTone: 'accent',
    title: 'OCI AI Foundations Associate',
    issuer: 'Oracle University',
    date: 'Jul 2024',
    meta: 'ID 312739460OCI23AIFCA',
  },
  {
    index: '04',
    badge: 'ELITE · 60%',
    badgeTone: 'subtle',
    title: 'Introduction to Internet of Things',
    issuer: 'NPTEL · IIT Kharagpur / SWAYAM',
    date: 'Jan–Apr 2026',
    meta: '12-week course · 4 credits',
  },
  {
    index: '05',
    badge: 'ELITE · 63%',
    badgeTone: 'subtle',
    title: 'Technical Communication for Engineers',
    issuer: 'NPTEL · IIT Roorkee / SWAYAM',
    date: 'Jul–Aug 2026',
    meta: '4-week course · 2 credits',
  },
  {
    index: '06',
    badge: 'COMPLETED',
    badgeTone: 'subtle',
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'AWS Training & Certification',
    date: 'Oct 2026',
    meta: 'Cloud fundamentals · AWS Skill Builder',
  },
];

export const ADDITIONAL_CREDENTIALS = [
  {
    issuer: 'HackerRank',
    date: 'Dec 2026',
    title: 'Java (Basic) Skill Certification',
    meta: 'ID ACC2940B0858',
  },
  {
    issuer: 'HackerRank',
    date: 'Dec 2026',
    title: 'SQL (Basic) Skill Certification',
    meta: 'ID 3D6338B3202F',
  },
  {
    issuer: 'Microsoft · AICTE',
    date: 'May–Jun 2025',
    title: 'AI Azure Virtual Internship',
    meta: 'Edunet Foundation · 4 weeks',
  },
  {
    issuer: 'IBM SkillsBuild',
    date: 'Oct 2026',
    title: 'Getting Started with Cybersecurity',
    meta: 'Verified Credly badge',
  },
  {
    issuer: 'Deloitte · Forage',
    date: 'Jul 2025',
    title: 'Data Analytics Job Simulation',
    meta: 'Data analysis & forensic tech',
  },
  {
    issuer: 'Udemy',
    date: 'Jun 2025',
    title: 'Unreal Engine Blueprint Game Developer',
    meta: '10.5 total hours',
  },
  {
    issuer: 'be10X',
    date: 'Jun 2025',
    title: 'AI Tools & ChatGPT Workshop',
    meta: 'Productivity & AI workflows',
  },
  {
    issuer: 'Cisco NetAcad',
    date: 'Jun 2024',
    title: 'Introduction to Cybersecurity',
    meta: 'Verified badge · NASSCOM',
  },
  {
    issuer: 'Accenture · FSP',
    date: 'Jun 2024',
    title: 'Acquiring Data (Level 1 – AI ASCEND)',
    meta: 'ID FSP/2024/7/6947757',
  },
];

export const ACHIEVEMENTS = [
  {
    roman: 'I',
    title: 'ICISESSC-2026 Paper Presentation',
    detail:
      'Presented "Crack Detection in Concrete Structures Using Ultrasonic Sensors" at IILM University, Greater Noida (IEEE UP Section, Apr 2026).',
  },
  {
    roman: 'II',
    title: 'Three Completed Internships',
    detail:
      'Hands-on experience across Game Development (Monolith Technologies), AI Azure (Microsoft / AICTE), and Web Development (CodeBind Technologies).',
  },
  {
    roman: 'III',
    title: 'THREX Hackathon — 1% Club',
    detail:
      'Participated in the THREX Hackathon (Feb 2026 · Gritscape, ZOHO & MediaTrix), recognized for innovation and collaboration.',
  },
];
