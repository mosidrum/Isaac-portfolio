import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import localFont from 'next/font/local';
import { Navbar, Footer, CommandPalette, ResumeBadge, ThemeToggle } from '@/components';
import { getAllPosts } from '@/lib/blog';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  email,
  githubUrl,
  linkedinUrl,
  siteDescription,
  siteName,
  siteTitle,
  siteUrl
} from '@/data';
import './globals.css';

/* Self-hosted variable fonts (OFL). No network fetch at build time. */
const display = localFont({
  src: '../assets/fonts/bricolage-latin.woff2',
  weight: '200 800',
  variable: '--font-display-face',
  display: 'swap'
});

const inter = localFont({
  src: '../assets/fonts/inter-latin.woff2',
  weight: '100 900',
  variable: '--font-text-face',
  display: 'swap'
});

const mono = localFont({
  src: '../assets/fonts/jetbrains-mono-latin.woff2',
  weight: '100 800',
  variable: '--font-code-face',
  display: 'swap'
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#12100e' },
    { media: '(prefers-color-scheme: light)', color: '#faf7f2' }
  ],
  colorScheme: 'dark light'
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | ${siteTitle}`,
    template: `%s — ${siteName}`
  },
  description: siteDescription,
  keywords: [
    'Full-Stack Engineer',
    'AI Agents',
    'Software Engineer',
    'React',
    'Next.js',
    'TypeScript',
    'Node.js',
    'NestJS',
    'PostgreSQL',
    'Redis',
    'OpenAI',
    'RAG',
    'MCP',
    'Remote'
  ],
  authors: [{ name: siteName }],
  openGraph: {
    title: `${siteName} | ${siteTitle}`,
    description: siteDescription,
    type: 'website',
    url: siteUrl,
    siteName
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteName} | ${siteTitle}`,
    description: siteDescription
  },
  alternates: { types: { 'application/rss+xml': '/rss.xml' } },
  robots: { index: true, follow: true }
};

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteName,
    jobTitle: 'Full-Stack Software Engineer',
    url: siteUrl,
    email,
    address: { '@type': 'PostalAddress', addressCountry: 'NG' },
    knowsAbout: [
      'Full-stack web development',
      'AI agents',
      'OpenAI tool calling',
      'Retrieval-augmented generation',
      'React',
      'Next.js',
      'Node.js',
      'NestJS',
      'PostgreSQL',
      'Redis'
    ],
    sameAs: [linkedinUrl, githubUrl]
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteName,
    url: siteUrl
  }
];

const themeScript =
  "try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}";

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html
    lang="en"
    className={`${display.variable} ${inter.variable} ${mono.variable}`}
    suppressHydrationWarning
  >
    <head>
      {/* Applies a saved theme before first paint to avoid a flash. */}
      {/* eslint-disable-next-line react/no-danger -- static constant string */}
      <script dangerouslySetInnerHTML={{ __html: themeScript }} />
    </head>
    <body>
      {jsonLd.map((data) => (
        <JsonLd key={data['@type']} data={data} />
      ))}
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <CommandPalette posts={getAllPosts()} />
      <main id="main">{children}</main>
      <Footer />
      <ThemeToggle />
      <ResumeBadge />
    </body>
  </html>
);

export default RootLayout;
