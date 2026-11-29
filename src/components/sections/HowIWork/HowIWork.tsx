import { Compass, GitBranch, Layers, Users } from 'lucide-react';
import { SectionHead } from '@/components/ui';
import styles from './HowIWork.module.css';

const principles = [
  {
    icon: Compass,
    title: 'Scope before code',
    body: 'Business requirements become scoped features, a prioritised backlog and a phased release plan. At Sage Grey that plan is what keeps a remote team shipping on schedule.'
  },
  {
    icon: Layers,
    title: 'One contract, many clients',
    body: 'A BFF in front of core banking, shared types and Zod schemas across a monorepo: I like one clear contract that every client can trust.'
  },
  {
    icon: GitBranch,
    title: 'Own the messy parts',
    body: 'I would rather pick up an unfinished system and make it reliable than wait for a perfect brief. AuxHR is that pattern: stabilise, then improve.'
  },
  {
    icon: Users,
    title: 'Ship as a team',
    body: 'Bi-weekly sprints, honest code reviews, async standups. Most of my work has been fully remote, so clear writing is part of the job.'
  }
];

export const HowIWork = () => (
  <section className={styles.section} aria-labelledby="how-heading">
    <div className={styles.inner}>
      <SectionHead
        label="How I work"
        id="how-heading"
        title={
          <>
            Clear ownership, <span className="serif">calm delivery.</span>
          </>
        }
      />
      <div className={styles.grid}>
        {principles.map(({ icon: Icon, title, body }) => (
          <article key={title} className={styles.card}>
            <span className={styles.icon} aria-hidden="true">
              <Icon size={20} />
            </span>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.body}>{body}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
