import type { NavItem } from './types';

export const navItems: NavItem[] = [
  { label: 'about', href: '/about' },
  { label: 'work', href: '/projects' },
  { label: 'updates', href: '/#updates' },
  { label: 'writing', href: '/blogs' },
  { label: 'contact', href: '#contact' }
];

/** Self-hosted CV (public/). Served by the floating ResumeBadge on every page. */
export const resumeUrl = '/Isaac_Ayodele_Resume.pdf';

export const calendlyUrl = 'https://calendly.com/mosidrum/30min';
