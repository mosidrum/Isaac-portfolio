'use client';

import { useState, useEffect } from 'react';
import { country, timeZone } from '@/data';
import styles from './Navbar.module.css';

/** Isaac's local time (not the visitor's), so people know when he's likely to reply. */
export const LiveClock = () => {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => {
      setTime(
        new Date().toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
          timeZone
        })
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <p className={styles.statusLine} aria-label={time ? `Isaac's local time in ${country}: ${time}` : undefined}>
      <strong>{country}</strong>
      <span className={styles.clockTime}>{time ?? ' '}</span>
    </p>
  );
};
