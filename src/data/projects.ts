export interface Project {
  number: string
  category: string
  name: string
  tech: string
  /** Live project URL. Leave empty/undefined to hide the "Live Project" button. */
  liveUrl?: string
  points: string[]
}

export const projects: Project[] = [
  {
    number: '01',
    category: 'Client · Clinisys',
    name: 'Laboratory Information System (Atlas)',
    tech: 'Angular · TypeScript · RxJS · Angular Material',
    points: [
      'Led frontend development of a Laboratory Information System used across multiple products.',
      'Owned 10+ business-critical modules, including a full prescription & patient reporting module.',
      'Built a centralized global error-handling service adopted across the entire codebase.',
      'Designed a reusable UI component library that significantly cut development time.',
    ],
  },
  {
    number: '02',
    category: 'Itisiya Consultancy',
    name: 'Cross-Platform Mobile Apps',
    tech: 'Flutter · Dart',
    points: [
      'Developed two cross-platform Android & iOS apps from a single Flutter codebase.',
      'Shipped one app live to the Google Play Store; second under active development.',
      'Implemented responsive UI and RESTful API integration with maintainable architecture.',
    ],
  },
  {
    number: '03',
    category: 'Itisiya Consultancy',
    name: 'React Web Application',
    tech: 'React · TypeScript · Vite · Tailwind',
    points: [
      'Built a responsive, high-performance web application in a React + Vite environment.',
      'Created reusable components following modern frontend best practices.',
      'Collaborated with stakeholders and backend teams to deliver iterative releases.',
    ],
  },
  {
    number: '04',
    category: 'Treora',
    name: 'A Startup Website',
    tech: 'React · TypeScript · Vite · Tailwind',
    liveUrl: 'https://treora-website-source.vercel.app/',
    points: [
      'Designed and built the marketing website for Treora, a full-service freelance development studio.',
      'Crafted an animated single-page experience spanning hero, services, portfolio, process, and pricing sections.',
      'Implemented a responsive, conversion-focused UI with React, Vite, and Tailwind CSS.',
      'Built reusable section components with smooth scroll-based interactions for a polished, modern feel.',
    ],
  },
]
