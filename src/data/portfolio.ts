
export const profile = {
  name: 'Anjali Agambare',
  initials: 'AJ',
  role: 'Software Developer',
  domains: 'React · TypeScript · Javascript · Next.js',
  intro:
    'I design and build fast, accessible web interfaces for the telecommunications and banking worlds — from real-time dashboards to customer-facing portals.',
  email: 'agambare.anjali@gmail.com',
  location: 'Open to remote opportunities',
  socials: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  ],
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
]

export const stats = [
  { value: '7+', label: 'Years building for the web' },
  { value: '2', label: 'Domains shipped: telecom & banking' },
  { value: '6+', label: 'Products delivered' },
]

export const aboutParagraphs = [
  "I started my career in January 2019, cutting my teeth on large telecommunications platforms where uptime and clarity matter — provisioning portals, operations dashboards, and the internal tooling that keeps networks moving.",
  'On 11 November 2024 I moved into banking, where I bring the same focus on reliability to customer-facing financial products: careful state handling, accessible UI, and a delivery pipeline that never surprises anyone on release day.',
  'Right now I am expanding beyond the front end by learning Microsoft Azure, so the applications I build can grow into the cloud with me.',
]

export const responsibilities = [
  {
    title: 'Product engineering',
    body: 'Turning designs and requirements into resilient React + TypeScript features that ship on schedule.',
  },
  {
    title: 'Delivery & automation',
    body: 'Keeping feedback loops short with Jenkins pipelines, linting, type checks and automated tests.',
  },
  {
    title: 'UI quality',
    body: 'Responsive layouts, accessible interaction patterns and performance work users can feel.',
  },
]

export type SkillGroup = {
  title: string
  blurb: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Front-end',
    blurb: 'The daily toolkit.',
    skills: [
      'React.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'Next.js',
      'HTML5',
      'CSS3',
    ],
  },
  {
    title: 'Build & delivery',
    blurb: 'How code reaches production.',
    skills: ['Jenkins', 'Git', 'Vite', 'Webpack', 'npm', 'REST APIs'],
  },
  {
    title: 'Craft & practice',
    blurb: 'What keeps quality high.',
    skills: [
      'Responsive design',
      'Accessibility (WCAG)',
      'Performance tuning',
      'State management',
      'Unit testing',
      'Agile / Scrum',
    ],
  },
]

export const learning = {
  name: 'Microsoft Azure',
  note: 'Currently learning',
  body: 'Cloud fundamentals, hosting modern web apps and extending CI/CD pipelines into the cloud.',
}

export const tickerItems = [
  'React',
  'TypeScript',
  'JavaScript',
  'Next.js',
  'HTML5',
  'CSS3',
  'Jenkins',
  'Azure',
  'Git',
  'Vite',
]

export type Role = {
  company: string
  role: string
  period: string
  domain: string
  current?: boolean
  summary: string
  achievements: string[]
}

export const experience: Role[] = [
  {
    company: 'LTM',
    role: 'Specialist Architecture',
    period: 'Nov 2024 — Present',
    domain: 'Banking / Pension Services',
    current: true,
    summary:
      'Strategic migration of Pension applications from an on-premise data center to Microsoft Azure Cloud ,including the adoption of Azure DevOps for CI/CD automation.Building customer-facing and internal banking interfaces on a React and TypeScript stack, with a strong emphasis on correctness and repeatable delivery.',
    achievements: [
      'Rebuilt legacy screens into a shared React component library, reducing duplicated UI and regression bugs across teams.',
      'Migrated VUE.js applications to React, improving maintainability and performance.',
      'Built screens for end-to-end user flows, including validation and error handling, with a focus on responsive design, language translation, and consumed by Azure-hosted APIs.',
      'Maintained react applications and worked on stabilizing the codebase by refactoring , maintaining test coverage standards , adding graphana implentation to keep check on application health on Azure dashboards.',
      'Contributed to robust unit test coverage and end-to-end testing using playwright, ensuring high-quality releases and reducing post-deployment issues.',
      'Documented system architecture , operational procedures, and incident handling processes as part of transition delieverables.',
      'Ensured code adherence to SonarQube quality standards by resolving code smells, bugs, and vulnarabilities flagged during static analysis.'
    ],
  },
  {
    company: 'Coditas Solutions LLP',
    role: 'Software Developer',
    period: 'Jan 2019 — Nov 2024',
    domain: 'Telecommunications ,Banking, Web Development',
    summary:
      'Grew from junior developer to a core member of the web team, delivering tools used daily by operations and customer support teams. Built React + TypeScript applications that handle real-time data, complex forms, and multi-step workflows.',
    achievements: [
      'Delivered  ',
    ],
  },
]

export type Project = {
  title: string
  domain: 'Telecommunications' | 'Banking' | 'Web Development'
  year: string
  summary: string
  tags: string[]
  highlights: string[]
}

export const projects: Project[] = [
  {
    title: 'Nordea Life and Pension',
    domain: 'Banking',
    year: '2025',
    summary:
      'Self-service portal that guides customers for the best pension plans, collects documents and submits applications with clear progress and validation.',
    tags: ['React', 'TypeScript', 'REST APIs', 'CSS3','HTML','RTK Query', 'Redux'],
    highlights: [
      'Migrated frontend from VUE.js to React, improving maintainability and performance. ',
      'Added stability and performance improvements to the existing React application, including code refactoring, optimizing rendering, and maintained test coverage standards.',
      "Developed new screens and added usre onboarding flows, including validation and error handling, with a focus on responsive design, language translation, and consumed by Azure-hosted APIs.",
      "Documented system architecture , operational procedures, and incident handling processes as part of transition delieverables.",
      'Ensured code adherence to SonarQube quality standards by resolving code smells, bugs, and vulnarabilities flagged during static analysis.',
    ],
  },
  {
    title: 'KYC Onboarding Flow',
    domain: 'Banking',
    year: '2026',
    summary:
      'Guided onboarding experience that collects, validates and submits identity documents with clear progress.',
    tags: ['Next.js', 'TypeScript', 'Accessibility'],
    highlights: [
      'Step-by-step validation reduces abandoned applications.',
      'Keyboard and screen-reader friendly from the first release.',
    ],
  },
]
