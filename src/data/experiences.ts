import type { Experience } from './types';

import lampstandLogo from '../assets/images/lampstand-logo.png';
import salesplatLogo from '../assets/images/salesplat.jpeg';
import euaLogo from '../assets/images/eua.jpeg';
import sageGreyLogo from '../assets/images/sage-grey-logo.png';
import relaystackLogo from '../assets/images/relaystack-logo.png';

export const experiences: Experience[] = [
  {
    company: 'Sage Grey Technologies',
    logo: sageGreyLogo,
    role: 'Product Lead',
    period: 'Aug 2026 – Present',
    location: 'Remote',
    product: 'Internet banking application',
    about: 'A technology company building practical, sustainable digital solutions across multiple sectors.',
    highlights: [
      'Led end-to-end product delivery of an internet banking application, translating business requirements into scoped features, a prioritised backlog and a phased release plan.',
      'Drove the design of a NestJS Backend-for-Frontend (BFF) middleware that wraps and integrates with the Peerless core banking service, giving client apps a single, secure and consistent API layer.',
      'Planned the full development cycle, breaking features into well-defined engineering tasks, assigning work across the development team and tracking progress to keep delivery on schedule.',
      'Worked across product, backend and third-party integration workstreams in a fully remote team, unblocking developers and keeping the build aligned with business requirements.'
    ]
  },
  {
    company: 'Relaystack',
    logo: relaystackLogo,
    role: 'Full-Stack Engineer',
    period: 'Jan 2026 – Aug 2026',
    location: 'Remote',
    url: 'https://relaystack.io',
    product: 'AI agents that execute work',
    about:
      'AI execution platform that translates natural-language goals into real outcomes through autonomous, skill-based agents.',
    highlights: [
      'Engineered the core agent skill-routing system in TypeScript/Node.js, parsing natural-language user goals and dispatching tasks to domain-specific AI modules (lead gen, social media, career coaching), eliminating the need for manual prompt loops.',
      'Implemented persistent agent memory using Redis (session state) and PostgreSQL (long-term context), enabling personalised goal tracking across sessions and context-aware AI responses.',
      'Integrated OpenAI tool calling to power multi-step execution pipelines, automating content drafting, prospect identification and scheduling within a single agent session.',
      'Designed scalable REST APIs for agent task management, skill configuration and user progress tracking with JWT-based authentication, RBAC and structured error handling.',
      'Established a TypeScript monorepo with shared type definitions and Zod validation schemas across frontend and API layers, reducing interface-mismatch bugs and accelerating feature delivery.'
    ]
  },
  {
    company: 'Lampstand',
    logo: lampstandLogo,
    role: 'Full-Stack Engineer',
    period: 'Apr 2024 – Dec 2025',
    location: 'Remote',
    url: 'https://www.linkedin.com/company/lampstand-io/',
    product: 'Reading app and job board',
    about:
      'Early-stage startup building a cross-platform reading app and a job board platform in a shared monorepo.',
    highlights: [
      'Architected a React Native reading app and job board in a shared monorepo with a Storybook component library, cutting estimated frontend development time by ~30% through standardised UI patterns.',
      'Designed and built REST APIs for book management and file operations with AWS S3 integration, enforcing server-side validation for secure, reliable upload and download workflows.',
      'Built the React Native reading app with embedded user telemetry (session tracking, reading progress), informing data-backed product decisions.',
      'Delivered the job board backend supporting anonymous employer posting and bounty-based hiring, paired with a Next.js/TypeScript frontend for a seamless candidate experience.',
      'Hardened CI/CD pipelines with GitLab CI and Jest unit and integration tests, catching regressions before production and reducing deployment failures.'
    ]
  },
  {
    company: 'Salesplat Technologies',
    logo: salesplatLogo,
    role: 'Full-Stack Engineer',
    period: 'Jan 2023 – Mar 2024',
    location: 'Remote',
    url: 'https://www.linkedin.com/company/salesplat/',
    product: 'AuxHR hiring platform',
    highlights: [
      'Integrated React frontends with Node.js APIs using React Query, eliminating redundant network requests and improving perceived load performance across the application.',
      'Implemented Redis-based caching for high-traffic endpoints, reducing average API response times and relieving database load during peak traffic.',
      'Authored Jest integration tests validating API contracts across critical user flows, improving deployment confidence and cutting post-release production incidents.',
      'Improved client-side error handling and retry logic, delivering a resilient UX on the unstable network conditions common in target markets.',
      'Collaborated in a cross-functional Agile team across bi-weekly sprints, code reviews and async standups, consistently shipping features on schedule in a fully remote workflow.'
    ]
  },
  {
    company: 'eUniversity Africa',
    logo: euaLogo,
    role: 'Frontend Engineer (Contract)',
    period: 'Mar 2022 – Dec 2022',
    location: 'Lagos, Hybrid',
    url: 'https://www.linkedin.com/company/euniversity-africa/',
    product: 'Student dashboards',
    highlights: [
      'Built responsive student dashboards with React and Tailwind CSS, using SWR for real-time data fetching and significantly improving perceived page responsiveness.',
      'Refactored legacy frontend components for maintainability and WCAG 2.1 accessibility compliance, broadening usability across diverse student demographics.',
      'Wrote Jest test suites for critical UI flows, raising code reliability and enabling smoother knowledge transfer during team handoffs.'
    ]
  }
];
