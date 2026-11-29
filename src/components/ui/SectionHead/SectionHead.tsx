import type { ReactNode } from 'react';
import styles from './SectionHead.module.css';

interface SectionHeadProps {
  label: string;
  id?: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Optional element on the right of the heading row, e.g. an "All posts" link. */
  action?: ReactNode;
}

/** Section header: pill eyebrow, large display title, optional intro and action. */
export const SectionHead = ({ label, id, title, intro, action }: SectionHeadProps) => (
  <header className={styles.head}>
    <div className={styles.row}>
      <div>
        <p className="sheet-label">{label}</p>
        <h2 id={id} className={styles.title}>
          {title}
        </h2>
      </div>
      {action ? <div className={styles.action}>{action}</div> : null}
    </div>
    {intro ? <p className={styles.intro}>{intro}</p> : null}
  </header>
);
