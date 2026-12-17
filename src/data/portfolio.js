import portrait from '../assets/images/hovik-portrait.png';

// Public-facing content from README.md. Add only images and project material
// you have permission to share. Asset paths can be imported here later.
export const portfolio = {
  name: 'Hovik Poghosyan',
  firstName: 'Hovik',
  initials: 'HP',
  role: 'Front-end Engineer',
  summary: 'Building modern web and mobile experiences with React, Next.js, TypeScript, and React Native.',
  currentWork: 'Currently contributing at EPAM Systems.',
  portrait: { src: portrait, alt: 'Hovik Poghosyan' },
  cvUrl: `${process.env.PUBLIC_URL}/Hovik_Poghosyan_CV.docx`,
  technologies: ['React', 'TypeScript', 'Node.js', 'Git', 'Next.js'],
  about: 'I am a Frontend Engineer from Gyumri, Armenia, with professional experience at EPAM Systems across healthcare, life sciences, and web application projects. I develop web and mobile interfaces with React, Next.js, React Native, and TypeScript. My work includes reusable component architecture, role-based dashboards, authentication, state management, REST API integration, and production deployment.',
  location: 'Gyumri, Armenia',
  dateOfBirth: '2005-03-08',
  drivingLicence: 'Categories B, C and D',
  education: [
    { institution: 'National Polytechnic University of Armenia', period: '2023 — 2027 (Expected)', qualification: "Bachelor's Degree in Computer Science", status: 'Currently studying' },
    { institution: 'Foton School', period: '2015 — 2023', location: 'Gyumri, Armenia', qualification: 'Secondary Education' },
    { institution: 'School No. 20', period: '2011 — 2015', qualification: 'Primary Education' },
  ],
  languages: ['Armenian — Native', 'English — B2', 'Russian — C1'],
  contact: {
    email: 'hovik.poghosyan2005@gmail.com',
    phone: '+37498080305',
    github: 'https://github.com/HovikPoghosyan/',
    instagram: 'https://www.instagram.com/poghosyan_hovik?hvrq=MWRpemFhcWVpZmR4NA%3D%3D&utm_source=qr',
    telegram: 'https://t.me/PoghosyanHovik',
    linkedin: 'https://www.linkedin.com/in/hovik-poghosyan-89bb5a352',
    whatsapp: 'https://wa.me/37498080305',
    viber: 'viber://chat?number=%2B37498080305',
  },
};

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  // { label: 'Projects', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const skillGroups = [
  { title: 'Languages & styling', items: ['TypeScript', 'JavaScript / ECMAScript', 'HTML', 'CSS', 'Sass / SCSS', 'CSS Modules', 'Tailwind CSS'] },
  { title: 'Web frontend', items: ['React', 'Next.js', 'React Router', 'Next.js App Router', 'Responsive design', 'Server-side rendering (SSR)', 'Static site generation (SSG)'] },
  { title: 'Mobile frontend', items: ['React Native', 'React Native Reanimated'] },
  { title: 'State & APIs', items: ['Redux', 'Redux Toolkit', 'React Redux', 'redux-persist', 'Axios', 'REST APIs', 'OpenAPI Specification'] },
  { title: 'Testing & quality', items: ['Jest', 'React Testing Library', 'Playwright', 'Test-driven development', 'ESLint', 'Prettier', 'Clean Code'] },
  { title: 'Authentication & security', items: ['Authentication & authorization', 'Protected routes', 'OAuth 2.0', 'Google reCAPTCHA', 'GDPR consent workflows', 'Secure SDLC principles'] },
  { title: 'Development tools', items: ['Git', 'GitHub', 'Figma', 'Jira', 'Teamwork.com'] },
  { title: 'Cloud foundations', items: ['AWS Lambda', 'Serverless architecture', 'Cloud-native development', 'Google Cloud Platform'] },
  { title: 'AI & agentic workflows', items: ['Prompt engineering', 'Context engineering', 'AI-assisted development', 'Agentic workflows & automation', 'Generative AI for test automation and the SDLC'] },
  { title: 'AI frameworks & tools', items: ['Google Agent Development Kit (ADK)', 'Model Context Protocol (MCP)', 'Agentic SDKs', 'GitHub Copilot', 'Claude Code', 'Microsoft Copilot', 'Google Gemini Enterprise', 'AI DIAL', 'ChatGPT', 'DeepSeek'] },
  { title: 'AI foundations', items: ['AI architecture', 'Responsible AI', 'Hallucination awareness', 'AI risk management & security', 'Human–AI collaboration', 'AI-driven development lifecycle (AI-DLC) concepts'] },
  { title: 'Engineering & collaboration', items: ['Reusable component architecture', 'Functional, declarative, imperative & object-oriented programming', 'Agile / Scrum', 'Communication', 'Teamwork', 'Adaptability', 'Problem-solving'] },
];

// Dates and issuers are transcribed from the supplied credential records.
// A missing expiry date means it was not specified, not that it never expires.
export const certificationGroups = [
  {
    title: 'Professional certifications',
    items: [
      { title: 'Certified Partner Specialist Gemini Deployment', issuer: 'Google', validFrom: '2026-09-04', validUntil: '2027-03-04', url: 'https://www.credly.com/badges/ed15e0ca-b6ea-4a12-af10-6d1d9b881897' },
      { title: 'Certified Partner Specialist Gemini Agent Development', issuer: 'Google', validFrom: '2026-09-04', validUntil: '2027-03-04', url: 'https://www.credly.com/badges/477bf3d7-4dc2-401d-aeb2-6ca118fb2b8f' },
      { title: 'AWS Knowledge: Serverless', issuer: 'Amazon Web Services', validFrom: '2025-12-16', validUntil: null, url: 'https://www.credly.com/badges/7ca40b39-28a2-4cd7-b9e1-5020e39aabf4' },
    ],
  },
  {
    title: 'AI agents & enterprise tools',
    items: [
      { title: 'Deploy Gemini with Workspace Data Sources and Model Armor', issuer: 'Google', validFrom: '2026-09-04', validUntil: null, url: 'https://www.credly.com/badges/7b8293e6-4872-4ada-b81a-ed4837199458' },
      { title: 'Evaluate and Improve Agent Development Kit Agents', issuer: 'Google', validFrom: '2026-09-04', validUntil: null, url: 'https://www.credly.com/badges/c834e851-ad22-4c17-9910-3ea99fba208f' },
      { title: 'Deploy an Agent with Agent Development Kit (ADK)', issuer: 'Google', validFrom: '2026-09-03', validUntil: null, url: 'https://www.credly.com/badges/ebeddd3e-2e69-4a28-9c09-9e85abb59293' },
      { title: 'Add Agents to Gemini', issuer: 'Google', validFrom: '2026-09-03', validUntil: null, url: 'https://www.credly.com/badges/94a4afb1-6b2e-45e6-a795-3a6b87890f03' },
      { title: 'Govern Agent Access with Gemini platform', issuer: 'Google', validFrom: '2026-09-03', validUntil: null, url: 'https://www.credly.com/badges/5486831b-dadc-4da0-af49-36cd55ca91ac' },
      { title: 'Accelerate Development with Antigravity', issuer: 'Google', validFrom: '2026-08-30', validUntil: null, url: 'https://www.credly.com/badges/b2b86f4a-1df0-4ac1-a72f-541593a4f047' },
    ],
  },
  {
    title: 'Frontend, APIs & cloud',
    items: [
      { title: 'Typescript For Node.Js Developers', issuer: 'LinkedIn Learning', validFrom: '2026-05-29', validUntil: null, url: 'https://www.linkedin.com/learning/certificates/386e3a1a509ccc5e8c5379800c86be3d57bb1404977fb201a0d0647ecc3401b5?u=2113185' },
      { title: 'Typescript Essential Training', issuer: 'LinkedIn', validFrom: '2026-05-24', validUntil: null, url: 'https://www.linkedin.com/learning/certificates/09ccc21fbf286ca6fdf421b34e9717f3f6d2e74585dd69236bc2367d57d4954c?u=2113185' },
      { title: 'Aws: Storage And Data Management', issuer: 'LinkedIn Learning', validFrom: '2026-05-24', validUntil: null, url: 'https://www.linkedin.com/learning/certificates/f128b9e4e657d4dd3a0cf0a558c8bd5ce61954c9f9b6328041758d0c7afb2f90?u=2113185' },
      { title: 'Learning Rest Apis', issuer: 'LinkedIn', validFrom: '2026-05-24', validUntil: null, url: 'https://www.linkedin.com/learning/certificates/02a9df3132a39d338fadf99b45f10d85fc8e96d38112acc896009867496923aa?u=2113185' },
      { title: 'Learning Next.Js', issuer: 'LinkedIn', validFrom: '2026-03-04', validUntil: null, url: 'https://www.linkedin.com/learning/certificates/2a8e62ce433e265d34c9d10fe67999e16dc9a6b1780f4f894729b9c39b01dcc4?u=2113185' },
      { title: 'Building Scalable Microservices with TypeScript and Node.js', issuer: 'LinkedIn Learning', validFrom: '2026-05-29', validUntil: null, url: 'https://www.linkedin.com/learning/certificates/4b982b1dcb2de20f773d09fac737ef2a1b03976f67b22c57ab585375248488c3?u=2113185' },
    ],
  },
];

export const experience = [
  { id: 'epam-life-sciences', company: 'EPAM Systems', role: 'Engineer', period: 'April 2026 — Present', project: 'Life Sciences Accelerator / Fact Checker', description: 'Contributing to pharmaceutical promotional-material review and automated document review workflows for regulated processes.' },
  { id: 'epam-clinic', company: 'EPAM Systems', role: 'Engineer', period: 'December 2025 — March 2026', project: 'Diagnostic Clinic Application', description: 'Built role-based dashboards, appointment workflows, authentication and account recovery flows.' },
  { id: 'orchestra', company: 'Gyumri State Symphony Orchestra', role: 'Front-End Developer', period: 'December 2025 — January 2026', project: 'Symphony Orchestra Website', description: 'Owned frontend architecture, implementation, and production deployment; continue to maintain the platform.' },
  { id: 'epam-race', company: 'EPAM Systems', role: 'Front-End Developer', period: 'October 2025', project: 'Car Race Simulation', description: 'Built asynchronous engine controls, race animations, and winners statistics with REST API integration.' },
  { id: 'academy', company: 'Techno-Educational Academy', role: 'Front-End Developer', period: 'March 2025 — August 2025', project: 'RentMyCar', description: 'Built vehicle listings, booking workflows, authentication, and rental management.' },
];

export const projects = [
  {
    id: 'gyumri-symphony',
    title: 'Gyumri Symphony Orchestra',
    category: 'Live website',
    description: 'Frontend architecture, responsive pages, and production deployment for a concert and educational-content platform.',
    technologies: ['Next.js', 'React', 'SSR / SSG'],
    image: null, // { src: importedScreenshot, alt: 'Descriptive screenshot text' }
    url: 'https://gyumrisymphony.am/',
  },
  {
    id: 'diagnostic-clinic',
    title: 'Diagnostic Clinic',
    category: 'Healthcare application',
    description: 'Role-based dashboards, appointment workflows, and authentication with persisted application state.',
    technologies: ['React', 'TypeScript', 'Redux Toolkit'],
    image: null,
    url: null,
  },
  {
    id: 'rent-my-car',
    title: 'RentMyCar',
    category: 'Rental application',
    description: 'Vehicle listings, booking and availability workflows, user dashboards, and rental management.',
    technologies: ['React', 'Redux', 'SCSS'],
    image: null,
    url: null,
  },
  {
    id: 'car-race',
    title: 'Car Race Simulation',
    category: 'Web application',
    description: 'Asynchronous engine controls, live race animations, and winners statistics with sorting and pagination.',
    technologies: ['TypeScript', 'REST APIs', 'CSS'],
    image: null,
    url: null,
  },
];
