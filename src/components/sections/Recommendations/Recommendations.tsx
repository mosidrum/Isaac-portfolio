import { linkedinUrl, recommendations } from '@/data';
import { SectionHead } from '@/components/ui';
import { formatMonth } from '@/lib/month';
import styles from './Recommendations.module.css';

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

export const Recommendations = () => {
  if (recommendations.length === 0) return null;

  return (
    <section
      className={styles.section}
      id="recommendations"
      aria-labelledby="recommendations-heading"
    >
      <div className={styles.inner}>
        <SectionHead
          label="Kind words"
          id="recommendations-heading"
          title={
            <>
              What teammates <span className="serif">say about me.</span>
            </>
          }
          intro="Recommendations from LinkedIn, quoted as written."
        />

        <ul className={styles.grid}>
          {recommendations.map((rec) => (
            <li key={rec.name} className={styles.card}>
              <figure className={styles.figure}>
                <blockquote className={styles.quote}>
                  <p>{rec.quote}</p>
                </blockquote>
                <figcaption className={styles.caption}>
                  <span className={styles.avatar} aria-hidden="true">
                    {initials(rec.name)}
                  </span>
                  <span className={styles.who}>
                    <span className={styles.name}>{rec.name}</span>
                    <span className={styles.title}>{rec.title}</span>
                    <span className={styles.meta}>
                      {rec.context} · {formatMonth(rec.date)}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <a
          href={`${linkedinUrl}/details/recommendations/`}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.more}
        >
          Read them on LinkedIn <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
};
