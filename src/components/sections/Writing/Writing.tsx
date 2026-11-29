import Link from 'next/link';
import Image from 'next/image';
import { siteName } from '@/data';
import { SectionHead } from '@/components/ui';
import { getAllPosts } from '@/lib/blog';
import styles from './Writing.module.css';

/** Latest published posts as publication cards. Drafts never show here, even in development. */
export const Writing = () => {
  const posts = getAllPosts()
    .filter((post) => !post.draft)
    .slice(0, 3);

  if (posts.length === 0) return null;

  return (
    <section className={styles.section} id="writing" aria-labelledby="writing-heading">
      <div className={styles.inner}>
        <SectionHead
          label="Blog"
          id="writing-heading"
          title={
            <>
              I write about <span className="serif">what I build.</span>
            </>
          }
          action={
            <Link href="/blogs" className="btn btn-ghost">
              All posts <span aria-hidden="true">→</span>
            </Link>
          }
        />

        <ul className={styles.grid}>
          {posts.map((post) => (
            <li key={post.slug} className={styles.card}>
              <Link href={`/blogs/${post.slug}`} className={styles.link}>
                <span className={styles.thumb}>
                  <Image
                    src={`/blogs/${post.slug}/opengraph-image`}
                    alt=""
                    width={1200}
                    height={630}
                    unoptimized
                    className={styles.image}
                  />
                </span>
                <span className={styles.title}>{post.title}</span>
                <span className={styles.author}>{siteName}</span>
                <span className={styles.meta}>
                  <span className={styles.venue}>Blog</span>
                  <span>{post.readTime}</span>
                  <time dateTime={post.date} className={styles.year}>
                    {post.date.slice(0, 4)}
                  </time>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
