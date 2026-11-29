'use client';

import { useCallback, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import type { LogEntry, LogKind } from '@/data';
import { formatMonthLong } from '@/lib/month';
import styles from './Log.module.css';

const kindIcon: Record<LogKind, string> = {
  role: '💼',
  ship: '🚀',
  write: '📝',
  learn: '🎓'
};

const linkLabel = (entry: LogEntry) => {
  if (entry.kind === 'write') return { icon: '📝', text: 'Read' };
  if (entry.href?.startsWith('/projects/')) return { icon: '📌', text: 'Case study' };
  return { icon: '🔗', text: 'More' };
};

interface MonthGroup {
  key: string;
  label: string;
  entries: LogEntry[];
}

interface YearGroup {
  year: string;
  months: MonthGroup[];
}

const groupEntries = (entries: LogEntry[]): YearGroup[] => {
  const years: YearGroup[] = [];
  entries.forEach((entry) => {
    const year = entry.date.slice(0, 4);
    let yearGroup = years.find((group) => group.year === year);
    if (!yearGroup) {
      yearGroup = { year, months: [] };
      years.push(yearGroup);
    }
    const key = entry.date;
    let month = yearGroup.months.find((group) => group.key === key);
    if (!month) {
      month = { key, label: key.length > 4 ? formatMonthLong(key) : `During ${year}`, entries: [] };
      yearGroup.months.push(month);
    }
    month.entries.push(entry);
  });
  return years;
};

export const LogTimeline = ({ entries }: { entries: LogEntry[] }) => {
  const groups = useMemo(() => groupEntries(entries), [entries]);
  const [activeYear, setActiveYear] = useState(groups[0]?.year ?? '');
  const panelRef = useRef<HTMLDivElement>(null);

  const jumpTo = (year: string) => {
    const panel = panelRef.current;
    const target = panel?.querySelector<HTMLElement>(`[data-year="${year}"]`);
    if (!panel || !target) return;
    panel.scrollTo({ top: target.offsetTop - panel.offsetTop, behavior: 'smooth' });
    setActiveYear(year);
  };

  const onScroll = useCallback(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const headings = [...panel.querySelectorAll<HTMLElement>('[data-year]')];
    const top = panel.scrollTop + 24;
    const current = headings.findLast((node) => node.offsetTop - panel.offsetTop <= top);
    if (current?.dataset.year) setActiveYear(current.dataset.year);
  }, []);

  return (
    <div className={styles.updates}>
      <nav className={styles.years} aria-label="Jump to year">
        {groups.map(({ year }) => (
          <button
            key={year}
            type="button"
            className={styles.year}
            aria-current={activeYear === year ? 'true' : undefined}
            onClick={() => jumpTo(year)}
          >
            {year}
          </button>
        ))}
      </nav>

      <div
        ref={panelRef}
        className={styles.panel}
        onScroll={onScroll}
        // A scrollable region must be keyboard-focusable so it can be scrolled without a mouse.
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        role="region"
        aria-label="Updates timeline"
      >
        {groups.map(({ year, months }) => (
          <section key={year} className={styles.yearGroup} aria-labelledby={`updates-${year}`}>
            <h3 id={`updates-${year}`} data-year={year} className={styles.yearHeading}>
              {year}
            </h3>
            {months.map((month) => (
              <div key={month.key} className={styles.month}>
                <p className={styles.monthLabel}>{month.label}</p>
                <ul className={styles.entries}>
                  {month.entries.map((entry) => {
                    const link = entry.href ? linkLabel(entry) : null;
                    return (
                      <li
                        key={`${entry.date}-${entry.text}`}
                        className={`${styles.entry} ${entry.current ? styles.entryCurrent : ''}`}
                      >
                        <span className={styles.kindIcon} aria-hidden="true">
                          {kindIcon[entry.kind]}
                        </span>
                        <div className={styles.entryBody}>
                          <p className={styles.text}>
                            {entry.text}
                            {entry.current && <span className={styles.now}>Now</span>}
                          </p>
                          {entry.href && link && (
                            <Link href={entry.href} className={styles.pill}>
                              <span aria-hidden="true">{link.icon}</span>
                              {link.text}
                              <span aria-hidden="true">↗</span>
                            </Link>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
};
