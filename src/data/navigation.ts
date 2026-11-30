import type { NavItem } from './types';

export const navItems: NavItem[] = [
  { label: 'about', href: '/about' },
  { label: 'work', href: '/projects' },
  { label: 'updates', href: '/#updates' },
  { label: 'writing', href: '/blogs' },
  { label: 'contact', href: '#contact' }
];

/** CV on Google Drive. Opened by the floating Get CV badge on every page. */
export const resumeUrl =
  'https://drive.google.com/file/d/1VThhNNYy3tPzaghqY6og9GNy5RcNCnKi/view?usp=sharing';

export const calendlyUrl = 'https://calendly.com/mosidrum/30min';
