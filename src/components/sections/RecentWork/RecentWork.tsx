import Link from 'next/link';
import Image from 'next/image';
import { featuredProjects, type Project } from '@/data';
import { SectionHead } from '@/components/ui';
import styles from './RecentWork.module.css';

/** "Jan 2026 – Aug 2026" → "2026", "Aug 2026 – Present" → "2026 – now". */
const shortWhen = (timeline?: string) => {
  if (!timeline) return '';
  const years = timeline.match(/\d{4}/g) ?? [];
  if (years.length === 0) return '';
  const first = years[0];
  if (/present/i.test(timeline)) return `${first} – now`;
  const last = years.at(-1);
  return first === last ? first : `${first} – ${last}`;
};

const initials = (title: string) =>
  title
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(-2)
    .map((w) => w[0])
    .join('');

const Row = ({ project }: { project: Project }) => {
  const external = project.primaryUrl ?? project.liveUrl ?? project.sourceUrl;
  const caseStudy = `/projects/${project.slug}`;
  const host = external?.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '');
  const when = shortWhen(project.timeline);
  const label = (
    <>
      {project.title}
      <span className={styles.arrow} aria-hidden="true">
        {external ? '↗' : '→'}
      </span>
    </>
  );

  return (
    <li className={styles.row}>
      <span className={styles.mark} aria-hidden="true">
        {project.logo ? (
          <Image src={project.logo} alt="" className={styles.logo} sizes="40px" />
        ) : (
          initials(project.title)
        )}
      </span>

      <div className={styles.main}>
        <h3 className={styles.title}>
          {external ? (
            <a
              href={external}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
              aria-label={`${project.title}, opens ${host} in a new tab`}
            >
              {label}
            </a>
          ) : (
            <Link href={caseStudy} className={styles.link}>
              {label}
            </Link>
          )}
        </h3>
        <p className={styles.tagline}>{project.tagline ?? project.category}</p>
      </div>

      <p className={styles.stack}>{project.techStack.slice(0, 3).join(' · ')}</p>
      <p className={styles.when}>{when}</p>

      <Link href={caseStudy} className={styles.case}>
        Case study
      </Link>
    </li>
  );
};

export const RecentWork = () => (
  <section className={styles.section} id="work" aria-labelledby="work-heading">
    <div className={styles.inner}>
      <SectionHead
        label="Selected work"
        id="work-heading"
        title={
          <>
            Things I&rsquo;ve built <span className="serif">and shipped.</span>
          </>
        }
        action={
          <Link href="/projects" className="btn btn-ghost">
            All projects <span aria-hidden="true">→</span>
          </Link>
        }
      />

      <ul className={styles.list}>
        {featuredProjects.map((project) => (
          <Row key={project.slug} project={project} />
        ))}
      </ul>
    </div>
  </section>
);
