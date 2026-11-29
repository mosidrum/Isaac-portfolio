import { resumeUrl } from '@/data';
import styles from './ResumeBadge.module.css';

/**
 * Floating "Get CV" badge, pinned bottom-right on every page.
 * The one way to get the CV: a direct link to the PDF in /public.
 */
export const ResumeBadge = () => (
  <a
    href={resumeUrl}
    download="Isaac_Ayodele_Resume.pdf"
    target="_blank"
    rel="noopener noreferrer"
    title="Download resume"
    aria-label="Get CV: download résumé (PDF)"
    className={styles.badge}
  >
    {/* Stack of overlapping discs that slowly turns. */}
    <svg className={styles.stack} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="40" cy="44" r="29" />
      <circle cx="60" cy="42" r="28" />
      <circle cx="57" cy="61" r="29" />
      <circle cx="39" cy="59" r="27" />
    </svg>

    <svg className={styles.arrow} viewBox="0 0 16 64" aria-hidden="true">
      <path d="M8 1v60M1.5 54.5 8 61l6.5-6.5" />
    </svg>

    <span className={styles.label}>Get CV</span>
  </a>
);
