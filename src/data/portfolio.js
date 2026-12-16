import portrait from '../assets/images/hovik-portrait.png';

// Public-facing content from README.md. Add only images and project material
// you have permission to share. Asset paths can be imported here later.
export const portfolio = {
  name: 'Hovik Poghosyan',
  firstName: 'Hovik',
  initials: 'HP',
  role: 'Front-end Engineer',
  summary: 'Building web interfaces with React, Next.js, and TypeScript.',
  currentWork: 'Currently contributing to Life Sciences Accelerator solutions at EPAM Systems.',
  portrait: { src: portrait, alt: 'Hovik Poghosyan' },
  cvUrl: null, // e.g. '/hovik-poghosyan-cv.pdf' after adding a real PDF to public/
  technologies: ['React', 'TypeScript', 'Node.js', 'Git', 'Next.js'],
  about: 'I work on reusable UI components, role-based dashboards, authentication, and REST API integration. My experience spans healthcare, life sciences, and web applications, with a focus on React, Next.js, React Native, and TypeScript.',
  education: "Bachelor’s degree, National Polytechnic University of Armenia",
  languages: ['Armenian', 'English', 'Russian'],
  contact: { email: null, github: null, linkedin: null },
};

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const skillGroups = [
  { title: 'Frontend', items: ['React', 'Next.js', 'React Native', 'TypeScript'] },
  { title: 'State & APIs', items: ['Redux Toolkit', 'Axios', 'REST APIs', 'OpenAPI'] },
  { title: 'Styling', items: ['CSS / SCSS', 'CSS Modules', 'Tailwind CSS', 'Responsive design'] },
  { title: 'Testing & delivery', items: ['Jest', 'React Testing Library', 'Playwright', 'Git'] },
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
