export interface ProjectStat {
  value: string;
  label: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  type: string;
  role: string;
  tech: string[];
  description: string;
  overview: string;
  challenge: string;
  solution: string;
  stats: ProjectStat[];
  accent: string;
  myRole: string[];
  images: string[];
  hoverImage: string;
  github: string;
  liveUrl: string;
}

const projects: Project[] = [
  {
    id: 1,
    slug: 'safeguard-global',
    title: 'Safeguard Global',
    type: 'Web & Mobile Platform',
    role: 'Full Stack Developer',
    tech: ['Gatsby.js', 'React Native', 'TypeScript', 'Tailwind CSS', 'GraphQL', 'Contentful CMS', 'Zod'],
    description:
      'End-to-end web and mobile applications built for Safeguard Global using Gatsby, React Native, Tailwind CSS, GraphQL, and Contentful CMS. Focused on modular component architecture, smooth multi-step workflows, and unified content delivery across platforms.',
    overview:
      'Safeguard Global delivers *seamless* web and mobile experiences powered by a shared GraphQL and headless CMS backbone—giving teams consistent, fast, and easily manageable content across every screen.',
    challenge:
      'Maintaining consistent UI behavior, complex multi-step form states, and schema-validated content across both web (Gatsby) and mobile (React Native) apps without duplicating business logic.',
    solution:
      'I built custom reusable components from scratch, introduced component registries and Zod validation for additive rollouts, and managed multi-step form state cleanly at the parent level while sourcing structured content via GraphQL from Contentful CMS.',
    stats: [
      { value: '2', label: 'Platforms (Web & Mobile)' },
      { value: '100%', label: 'Headless CMS driven' },
      { value: 'GraphQL', label: 'Unified data layer' },
    ],
    accent: '#2D6A4F',
    myRole: [
      'Built both web and mobile applications using Gatsby.js, React Native, Tailwind CSS, and GraphQL.',
      'Integrated Contentful CMS to power structured, scalable content across web and mobile views.',
      'Engineered custom UI components from scratch, component registries, and parent-managed multi-step form states.',
      'Implemented Zod schema validation to support safe, additive rollouts and reliable form handling.',
      'Debugged mobile layout issues and ensured responsive behavior across screen sizes and viewports.',
    ],
    images: ['/Projects/safeguard/1.png','/Projects/safeguard/2.png','/Projects/safeguard/3.png',],
    hoverImage: '/Projects/safeguard/1.png',
    github: '',
    liveUrl: 'https://www.safeguardglobal.com/',
  },
  {
    id: 2,
    slug: 'idmc-platform',
    title: 'Internal Displacement Monitoring Centre (IDMC)',
    type: 'Web Platform Revamp',
    role: 'Frontend / Full Stack Developer',
    tech: ['Gatsby.js', 'TypeScript', 'GraphQL', 'Context API', 'Drupal CMS'],
    description:
      'Revamped and optimized the web platform for the Internal Displacement Monitoring Centre (IDMC), connecting a fast GatsbyJS and TypeScript frontend to a Drupal CMS backend via GraphQL.',
    overview:
      'A *high-performance* revamp of IDMC’s global monitoring platform, transforming dense displacement data and reports into a fast, accessible, and easy-to-navigate web experience.',
    challenge:
      'Modernizing a content-heavy humanitarian platform to improve frontend speed, state management clarity, and maintainability while preserving tight integration with an existing Drupal CMS.',
    solution:
      'I architected a strongly typed Gatsby.js and TypeScript frontend utilizing GraphQL for efficient data fetching and React Context API for streamlined global state, significantly improving page responsiveness and developer workflow.',
    stats: [
      { value: 'SSG', label: 'Static-site performance' },
      { value: 'Drupal', label: 'Headless CMS backend' },
      { value: 'TS', label: 'End-to-end type safety' },
    ],
    accent: '#1D4E89',
    myRole: [
      'Revamped and optimized core frontend pages and components using Gatsby.js and TypeScript.',
      'Connected Drupal CMS to the frontend via GraphQL for structured, fast data retrieval.',
      'Implemented React Context API to manage application state cleanly without unnecessary re-renders.',
      'Improved overall site performance, responsiveness, and code maintainability.',
    ],
    images: ['/Projects/idmc/1.png','/Projects/idmc/2.png','/Projects/idmc/3.png',],
    hoverImage: '/Projects/idmc/1.png',
    github: '',
    liveUrl: 'https://www.internal-displacement.org/',
  },
  {
    id: 3,
    slug: 'gsynergy-data-viewer',
    title: 'GSynergy Data Viewer App',
    type: 'Frontend Web App',
    role: 'Frontend Developer',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Data Grid'],
    description:
      'A structured React and TypeScript data viewer application built to display, inspect, and interact with complex tabular datasets cleanly and efficiently.',
    overview:
      'A *focused*, responsive data-viewing interface designed to make inspecting and working with structured business datasets fast and intuitive.',
    challenge:
      'Presenting structured data cleanly with strong TypeScript typing and responsive layouts while keeping UI interactions snappy.',
    solution:
      'Built a modular React and TypeScript application focused on clean component separation, predictable state updates, and clear tabular visualization.',
    stats: [
      { value: 'React + TS', label: 'Typed frontend stack' },
      { value: 'Modular', label: 'Component architecture' },
      { value: 'Fast', label: 'Client-side rendering' },
    ],
    accent: '#7B2CBF',
    myRole: [
      'Architected the React and TypeScript frontend for structured data rendering.',
      'Designed clean, responsive UI views for inspecting and navigating tabular data.',
      'Applied strong TypeScript typing and modular component patterns for maintainability.',
    ],
    images: ['/Projects/gsynergy/1.png','/Projects/gsynergy/2.png','/Projects/gsynergy/3.png',],
    hoverImage: '/Projects/gsynergy/1.png',
    github: '',
    liveUrl: 'https://www.gsynergy.com/',
  },
];

export function getAllProjects(): Project[] {
  return projects;
}
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
export function getAdjacentProjects(slug: string): { prev?: Project; next?: Project } {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return {};
  return {
    prev: projects[(idx - 1 + projects.length) % projects.length],
    next: projects[(idx + 1) % projects.length],
  };
}
