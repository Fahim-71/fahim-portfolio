export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: 'Full-Stack' | 'Frontend' | 'Backend';
  stack: string[];
  summary: string;
  highlights: string[];
  repoUrl: string;
  screenshotPlaceholderLabel: string;
}

export interface ResearchItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  meta: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
}

export interface SkillGroup {
  id: string;
  category: string;
  iconName: 'code' | 'layout' | 'server' | 'database' | 'wrench' | 'layers';
  items: string[];
  wide?: boolean;
}

export interface ExperienceItem {
  id: string;
  type: string;
  role: string;
  organization: string;
  description: string;
}

export interface LeadershipItem {
  id: string;
  role: string;
  date: string;
}

export interface ReferenceItem {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
}

export const RESUME_PDF_PATH =
  '/assets/aistudio/Mohammed_Fahim_Development_Resume_Nov22_3e5c7cc0.pdf';

export const PERSONAL_INFO = {
  fullName: 'Mohammed Fahim',
  firstName: 'Fahim',
  title: 'Software Engineer | Full-Stack Developer',
  degreeLine: 'BSc in Computer Science & Engineering',
  heroHeadline: 'Building reliable software, end to end.',
  heroBio:
    'CSE graduate building full-stack web applications with the MERN stack, RESTful APIs, and applied AI research.',
  careerObjective:
    'Computer Science & Engineering graduate (May 2026) with strong foundations in full-stack web development using the MERN stack. Experienced in building end-to-end projects with RESTful APIs, database integration, JWT authentication and Git, plus research experience in Bengali vision-language datasets and AI-based flood prediction. Seeking an entry-level Software Engineer or Full-Stack Developer role.',
  email: 'fahimn573@gmail.com',
  phone: '+88 01719055044',
  linkedinUrl: 'https://www.linkedin.com/in/fahim71/',
  linkedinHandle: 'linkedin.com/in/fahim71',
  githubUrl: 'https://github.com/Fahim-71',
  githubHandle: 'github.com/Fahim-71',
};

export const ABOUT_HIGHLIGHTS = [
  {
    label: 'Full-stack & web projects',
    value: '4',
  },
  {
    label: 'AI & vision research systems',
    value: '2',
  },
  {
    label: 'Bangla VQA pairs curated',
    value: '22,896',
  },
  {
    label: 'B.Sc. CSE graduation',
    value: 'May 2026',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'techgiant-pro',
    type: 'Internship',
    role: 'Software Developer Intern',
    organization: 'TechGiant Pro - TGP',
    description:
      'Contributed to web application development as a software developer intern, working with JavaScript-based frontend and backend code.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'job-application-tracker',
    index: '01',
    title: 'Job Application Tracker',
    category: 'Full-Stack',
    stack: ['React 19', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    summary:
      'MERN job-application tracker with JWT authentication, per-user data isolation, a four-stage status board, server-side search, summary metrics, and CSV export.',
    highlights: [
      'Built a MERN job-application tracker with JWT authentication, per-user data isolation and a four-stage status board.',
      'Implemented server-side search, status filtering, summary metrics and CSV export with a responsive Tailwind CSS interface.',
    ],
    repoUrl: 'https://github.com/Fahim-71/Job-Tracker',
    screenshotPlaceholderLabel: 'Project Screenshot Placeholder · Job Application Tracker Board UI',
  },
  {
    id: 'spotify-clone-backend',
    index: '02',
    title: 'Spotify Clone (Backend)',
    category: 'Backend',
    stack: ['Node.js', 'Express.js', 'MongoDB'],
    summary:
      'RESTful backend service featuring JWT authentication, cookie-based sessions, bcrypt password hashing, and cloud media storage with Multer and ImageKit.',
    highlights: [
      'Built a RESTful backend with JWT authentication, cookie-based sessions and bcrypt password hashing.',
      'Integrated Multer and ImageKit for media file uploads and cloud storage.',
    ],
    repoUrl: 'https://github.com/Fahim-71/Spotify',
    screenshotPlaceholderLabel: 'Project Screenshot Placeholder · Spotify Clone API Architecture',
  },
  {
    id: 'bytespace-learning',
    index: '03',
    title: 'ByteSpace Learning Platform',
    category: 'Frontend',
    stack: ['React 19', 'Vite', 'React Router'],
    summary:
      'Responsive learning platform with course category filtering, real-time search, custom client-side validation, and accessible CSS converted from Figma designs.',
    highlights: [
      'Built a responsive learning-platform app with course category filtering, real-time search and custom client-side form validation.',
      'Converted Figma designs into mobile-first, accessible CSS with reusable components and CSS custom properties.',
    ],
    repoUrl: 'https://github.com/Fahim-71/ByteSpace-New',
    screenshotPlaceholderLabel: 'Project Screenshot Placeholder · ByteSpace Course Catalog UI',
  },
  {
    id: 'book-management',
    index: '04',
    title: 'Book Management System',
    category: 'Frontend',
    stack: ['HTML5', 'CSS3', 'JavaScript (ES6)'],
    summary:
      'Full-CRUD book management web application built with modular UI components and a responsive, mobile-first layout.',
    highlights: [
      'Developed a full-CRUD book management web app with modular UI components and a responsive, mobile-first design.',
    ],
    repoUrl: 'https://github.com/Fahim-71/Bookshop-main',
    screenshotPlaceholderLabel: 'Project Screenshot Placeholder · Book Management CRUD Interface',
  },
];

export const RESEARCH_PROJECTS: ResearchItem[] = [
  {
    id: 'banglavqa-road',
    index: '01',
    title: 'BanglaVQA-Road: Bengali Visual Question Answering Dataset for Urban Road Scenes',
    shortTitle: 'BanglaVQA-Road',
    meta: '3,819 road-scene images · 22,896 QA pairs · Qwen2.5-VL · Qwen3-VL · InternVL3 · ResNet',
    highlights: [
      'Created a Bangla VQA dataset of 3,819 road-scene images and 22,896 question-answer pairs; preprocessed and split it 70/10/20 per category.',
      'Benchmarked Qwen2.5-VL, Qwen3-VL, InternVL3 and ResNet, reaching 89.12% on yes/no and 71.12% on count questions.',
    ],
    metrics: [
      { label: 'Road-scene images', value: '3,819' },
      { label: 'Question-answer pairs', value: '22,896' },
      { label: 'Yes / No accuracy', value: '89.12%' },
      { label: 'Count accuracy', value: '71.12%' },
    ],
  },
  {
    id: 'agropulse-bd',
    index: '02',
    title: 'AgroPulse-BD: Automated Flood Prediction & Crop Monitoring',
    shortTitle: 'AgroPulse-BD',
    meta: 'Sentinel satellite & hydrological data · Bi-LSTM · GitHub Actions · Streamlit & Folium NDVI',
    highlights: [
      'Developed an AI decision-support system forecasting floods and monitoring crop health from Sentinel satellite and hydrological data.',
      'Automated daily ingestion with GitHub Actions, trained a Bi-LSTM for flood onset detection, and built a Streamlit dashboard with Folium NDVI maps and Gemini-generated Bengali advisories.',
    ],
    metrics: [
      { label: 'Ingestion schedule', value: 'Daily CI' },
      { label: 'Sequence model', value: 'Bi-LSTM' },
      { label: 'Geospatial layer', value: 'Folium NDVI' },
      { label: 'Advisory output', value: 'Bengali' },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    category: 'Languages',
    iconName: 'code',
    items: ['Python', 'JavaScript (ES6+)', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    category: 'Frontend',
    iconName: 'layout',
    items: ['React.js', 'React Router', 'Responsive Web Design'],
  },
  {
    id: 'backend',
    category: 'Backend & APIs',
    iconName: 'server',
    items: ['Node.js', 'Express.js', 'REST API Development', 'JWT Authentication'],
  },
  {
    id: 'database',
    category: 'Database',
    iconName: 'database',
    items: ['MongoDB', 'PostgreSQL'],
  },
  {
    id: 'tools',
    category: 'Tools',
    iconName: 'wrench',
    items: ['Git', 'GitHub', 'VS Code', 'Postman', 'npm', 'Vercel'],
    wide: true,
  },
  {
    id: 'concepts',
    category: 'Concepts',
    iconName: 'layers',
    items: [
      'CRUD Operations',
      'API Integration',
      'Component-Based Architecture',
      'Responsive UI Design',
    ],
    wide: true,
  },
];

export const EDUCATION = {
  degree: 'B.Sc. in Computer Science and Engineering',
  institution: 'Ahsanullah University of Science and Technology',
  period: 'May 2022 – May 2026',
  coursework: [
    'Data Structures',
    'Algorithms',
    'Database Systems',
    'Operating Systems',
    'OOP',
    'Software Engineering',
    'Web Technologies',
  ],
};

export const LEADERSHIP: LeadershipItem[] = [
  {
    id: 'carnival-6',
    role: 'Organizer, AUST CSE Carnival 6.0',
    date: 'August 2025',
  },
  {
    id: 'resonance',
    role: 'Organizer, AUST CSE Resonance',
    date: 'September 2025',
  },
];

export const REFERENCES: ReferenceItem[] = [
  {
    id: 'moinul-haque',
    name: 'Md. Moinul Haque',
    role: 'Associate Professor, Department of CSE, AUST',
    email: 'moinul@aust.edu',
    phone: '01817579779',
  },
  {
    id: 'abu-sufian-shadi',
    name: 'Abu Sufian Shadi',
    role: 'Officer, Business Growth, Brain Station 23',
    email: 'sufian.shadi@brainstation-23.com',
    phone: '01601053247',
  },
];

export const NAV_SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
] as const;
