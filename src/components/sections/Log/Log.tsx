import { logEntries, type LogEntry } from '@/data';
import { SectionHead } from '@/components/ui';
import { getAllPosts } from '@/lib/blog';
import { LogTimeline } from './LogTimeline';
import styles from './Log.module.css';

/** Career log: résumé facts plus every published post, newest first. */
export const Log = () => {
  const postEntries: LogEntry[] = getAllPosts()
    .filter((post) => !post.draft && post.date)
    .map((post) => ({
      date: post.date.slice(0, 7),
      kind: 'write',
      text: `Published “${post.title}”.`,
      href: `/blogs/${post.slug}`
    }));

  const entries = [...logEntries, ...postEntries].sort((a, b) =>
    a.date < b.date ? 1 : a.date > b.date ? -1 : 0
  );

  return (
    <section className={styles.section} id="updates" aria-labelledby="log-heading">
      <div className={styles.inner}>
        <SectionHead
          label="Updates"
          id="log-heading"
          title={
            <>
              What I&rsquo;ve been <span className="serif">up to.</span>
            </>
          }
          intro="Roles, launches, writing and learning, newest first. Jump to a year on the left."
        />
        <LogTimeline entries={entries} />
      </div>
    </section>
  );
};
