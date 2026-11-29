'use client';

import { useEffect, useState } from 'react';
import { getTheme, toggleTheme, type Theme } from '@/lib/theme';
import styles from './ThemeToggle.module.css';

/** Fixed bottom-left light/dark switch. */
export const ThemeToggle = () => {
  const [theme, setThemeState] = useState<Theme | null>(null);

  useEffect(() => {
    setThemeState(getTheme());
  }, []);

  const label = theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme';

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={() => setThemeState(toggleTheme())}
      aria-label={label}
      title={label}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.icon}>
        <circle cx="12" cy="12" r="9.5" />
        <path d="M12 2.5a9.5 9.5 0 0 0 0 19Z" className={styles.half} />
      </svg>
    </button>
  );
};
