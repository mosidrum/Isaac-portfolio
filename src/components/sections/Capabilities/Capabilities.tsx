import { capabilities, focusAreas } from '@/data';
import { SectionHead } from '@/components/ui';
import styles from './Capabilities.module.css';

export const Capabilities = () => (
  <section className={styles.section} id="focus" aria-labelledby="skills-heading">
    <div className={styles.inner}>
      <SectionHead
        label="What I do"
        id="skills-heading"
        title={
          <>
            Full-stack, <span className="serif">with a product lead&rsquo;s eye.</span>
          </>
        }
        intro="From REST API design and database modelling to fast frontends and CI/CD. Lately: AI agents and banking middleware."
      />

      <div className={styles.focus}>
        {focusAreas.map(({ icon, label, items }, index) => (
          <div key={label} className={styles.focusRow}>
            <h3 className={styles.focusLabel}>
              <span aria-hidden="true">{icon}</span> {label}
            </h3>
            <ul className={styles.focusChips}>
              {items.map((item) => (
                <li
                  key={item}
                  className={`${styles.focusChip} ${index === 0 ? styles.focusChipCore : ''}`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className={styles.stackLabel}>
        <span aria-hidden="true">🧰</span> Tools I use every week
      </p>
      <div className={styles.grid}>
        {capabilities.map(({ area, items }) => (
          <div key={area} className={styles.cell}>
            <h3 className={styles.area}>{area}</h3>
            <ul className={styles.chips}>
              {items
                .flatMap((item) => item.split(/, (?![^()]*\))/))
                .map((tool) => (
                  <li key={tool} className={styles.chip}>
                    {tool}
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);
