import type { LogEntry } from './types';

/**
 * Dated career log. Only facts that are on the résumé.
 * Published blog posts are merged in automatically by the Log section.
 */
export const logEntries: LogEntry[] = [
  {
    date: '2026-08',
    kind: 'role',
    current: true,
    text: 'Started as Product Lead at Sage Grey Technologies, leading an internet banking app and the NestJS BFF in front of its core banking service.',
    href: '/projects/sage-grey-banking'
  },
  {
    date: '2026-08',
    kind: 'role',
    text: 'Wrapped up eight months at Relaystack.'
  },
  {
    date: '2026-01',
    kind: 'role',
    text: 'Joined Relaystack as a full-stack engineer, building agent skill routing and persistent agent memory.',
    href: '/projects/relaystack'
  },
  {
    date: '2025-12',
    kind: 'ship',
    text: 'Finished at Lampstand after shipping a React Native reading app and a job board from one monorepo.',
    href: '/projects/lampstand-mobile'
  },
  {
    date: '2024-04',
    kind: 'role',
    text: 'Joined Lampstand as a full-stack engineer.'
  },
  {
    date: '2024-03',
    kind: 'role',
    text: 'Left Salesplat Technologies after working on the AuxHR hiring platform.',
    href: '/projects/auxhr'
  },
  {
    date: '2023-06',
    kind: 'learn',
    text: 'Three Microverse teammates wrote LinkedIn recommendations about working with me.',
    href: '/#recommendations'
  },
  {
    date: '2023',
    kind: 'learn',
    text: 'Completed the Microverse remote software engineering program.'
  },
  {
    date: '2023-01',
    kind: 'role',
    text: 'Joined Salesplat Technologies as a full-stack engineer.'
  },
  {
    date: '2022-03',
    kind: 'role',
    text: 'Started a frontend contract at eUniversity Africa, building student dashboards.'
  },
  {
    date: '2022',
    kind: 'learn',
    text: 'Started the Microverse remote software engineering program: pair programming with developers around the world.'
  },
  {
    date: '2021',
    kind: 'learn',
    text: 'Completed an HND in Computer Science at Federal Polytechnic Ede.'
  },
  {
    date: '2019',
    kind: 'learn',
    text: 'Started an HND in Computer Science at Federal Polytechnic Ede.'
  }
];
