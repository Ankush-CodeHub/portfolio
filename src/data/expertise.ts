export interface ExpertiseItem {
  number: string
  name: string
  description: string
}

export const expertise: ExpertiseItem[] = [
  {
    number: '01',
    name: 'Frontend Development',
    description:
      'Building scalable single-page applications with React, Angular, and TypeScript — responsive, accessible UIs powered by RxJS state management.',
  },
  {
    number: '02',
    name: 'Mobile Development',
    description:
      'Cross-platform Android and iOS apps with Flutter from a single codebase, delivering native-quality user experiences.',
  },
  {
    number: '03',
    name: 'UI Component Architecture',
    description:
      'Reusable design-system component libraries that cut development time and keep products consistent across teams.',
  },
  {
    number: '04',
    name: 'API Integration',
    description:
      'Robust RESTful API integration with global error-handling frameworks, following security and performance best practices.',
  },
  {
    number: '05',
    name: 'Performance & Quality',
    description:
      'Performance optimization, unit testing with Cypress, code reviews, and CI/CD within Agile and Scrum teams.',
  },
]
