'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Github, Linkedin, Mail, Search, Send, X } from 'lucide-react';
import { email, githubUrl, linkedinUrl, navItems } from '@/data';
import { LiveClock } from './LiveClock';
import { ScrollProgress } from './ScrollProgress';
import styles from './Navbar.module.css';

const Logo = ({ onClick }: { onClick?: () => void }) => (
  <Link href="/" className={styles.logo} aria-label="Home, Isaac Ayodele" onClick={onClick}>
    <span className={styles.logoMark} aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M7 8.5 10.5 12 7 15.5M12.5 16h4.5" />
      </svg>
    </span>
    <span className={styles.logoText}>isaac</span>
  </Link>
);

const socials = [
  { label: 'GitHub', href: githubUrl, Icon: Github },
  { label: 'LinkedIn', href: linkedinUrl, Icon: Linkedin },
  { label: 'Email', href: `mailto:${email}`, Icon: Mail }
];

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    closeMenu();
  }, [pathname, closeMenu]);

  useEffect(() => {
    if (!isMenuOpen) {
      return () => {};
    }

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const root = menuRef.current;
    const focusable = [
      ...(root?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [])
    ];
    focusable[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab' || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable.at(-1);
      if (!last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      previouslyFocused?.focus();
    };
  }, [isMenuOpen]);

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <nav className={styles.nav} aria-label="Primary">
          <Logo />

          <ul className={styles.socials} aria-label="Elsewhere">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className={styles.socialLink}
                  aria-label={label}
                  title={label}
                >
                  <Icon size={19} aria-hidden="true" />
                </a>
              </li>
            ))}
            <li className={styles.pillDivider} aria-hidden="true" />
            <li>
              <button
                type="button"
                className={styles.socialLink}
                onClick={() => globalThis.dispatchEvent(new Event('open-command-palette'))}
                aria-label="Search or ask (⌘K)"
                title="Search or ask (⌘K)"
              >
                <Search size={18} aria-hidden="true" />
              </button>
            </li>
          </ul>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setIsMenuOpen(true)}
            className={styles.burger}
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
            aria-controls="site-menu"
          >
            <span />
            <span />
          </button>
        </nav>
        <ScrollProgress />
      </header>

      {isMenuOpen && (
        <div
          id="site-menu"
          ref={menuRef}
          className={styles.menu}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className={styles.menuInner}>
            <div className={styles.menuTop}>
              <Logo onClick={closeMenu} />

              <div className={styles.status}>
                <LiveClock />
                <p className={styles.statusLine}>
                  <span className={styles.statusDot} aria-hidden="true" />
                  Available <strong>now</strong>
                </p>
                <a href={`mailto:${email}`} className={`${styles.statusLine} ${styles.statusLink}`}>
                  <Send size={14} aria-hidden="true" />
                  <strong>{email}</strong>
                </a>
              </div>

              <button
                type="button"
                className={styles.close}
                onClick={() => {
                  closeMenu();
                  toggleRef.current?.focus();
                }}
                aria-label="Close menu"
              >
                <X size={34} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>

            <ul className={styles.bigLinks}>
              {navItems.map(({ label, href }, i) => (
                <li key={href} style={{ animationDelay: `${60 + i * 55}ms` }}>
                  <Link href={href} className={styles.bigLink} onClick={closeMenu}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className={styles.menuContact}>
              <p className={styles.menuContactLabel}>Contact</p>
              <ul>
                <li>
                  <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
