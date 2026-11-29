import type { CapabilityGroup, FocusGroup } from './types';

export const capabilities: CapabilityGroup[] = [
  {
    area: 'Frontend',
    items: [
      'React, Next.js, TypeScript',
      'Tailwind CSS, Storybook',
      'Redux, Zustand, React Hook Form',
      'React Native'
    ]
  },
  {
    area: 'Backend',
    items: [
      'Node.js, Express, NestJS',
      'PostgreSQL, Redis, MongoDB, MySQL',
      'REST APIs, GraphQL, WebSockets',
      'Prisma, TypeORM'
    ]
  },
  {
    area: 'AI & LLM',
    items: [
      'OpenAI API, prompt engineering',
      'AI agents, tool calling, MCP',
      'RAG workflows, pgvector, semantic search'
    ]
  },
  {
    area: 'DevOps & quality',
    items: [
      'Docker, AWS (S3, EC2, RDS), Vercel',
      'GitLab CI, GitHub Actions, Git',
      'Jest, Cypress, Vitest'
    ]
  }
];

/** Two-tier focus summary shown above the full stack lists. */
export const focusAreas: FocusGroup[] = [
  {
    icon: '🧭',
    label: 'Core focus',
    items: [
      'Backend-for-Frontend and API design',
      'AI agents and skill routing',
      'Agent memory with Redis and Postgres',
      'OpenAI tool calling and MCP',
      'React and React Native frontends',
      'Product delivery and planning'
    ]
  },
  {
    icon: '🌍',
    label: 'Applied domains',
    items: [
      'Fintech and core banking',
      'AI agents for growth and careers',
      'AI-powered hiring',
      'Reading apps and job boards',
      'Developer tools',
      'Edtech dashboards'
    ]
  }
];
