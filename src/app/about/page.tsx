import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';
import {
  capabilities,
  education,
  email,
  experiences,
  githubUrl,
  linkedinUrl,
  recommendations
} from '@/data';
import portrait from '@/assets/images/portrait.jpg';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Isaac Ayodele is a full-stack software engineer in Nigeria: Product Lead on an internet banking BFF, previously AI agent systems at Relaystack.',
  alternates: { canonical: '/about' }
};

const AboutPage = () => (
  <div className={styles.page}>
    <div className={styles.inner}>
      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className="sheet-label">About me</p>
          <h1 className={styles.headline}>
            Hi, I&rsquo;m Isaac. <span className="serif">I like finishing things.</span>
          </h1>
          <p className={styles.lede}>
            I&rsquo;m a full-stack software engineer based in Nigeria, working remotely. For 5+
            years I&rsquo;ve shipped production web and mobile apps across startups and contract
            teams, from REST API design and database modelling to fast frontends and CI/CD.
          </p>
          <div className={styles.ctas}>
            <a href={`mailto:${email}`} className="btn btn-primary">
              <Mail size={18} aria-hidden="true" />
              Say hi!
            </a>
          </div>
        </div>
        <div className={styles.photo}>
          <Image
            src={portrait}
            alt="Isaac Ayodele smiling, in a checked shirt"
            sizes="(max-width: 900px) 70vw, 360px"
            priority
          />
        </div>
      </header>

      <section className={styles.block} aria-labelledby="now-heading">
        <h2 id="now-heading" className={styles.blockTitle}>
          <span aria-hidden="true">📍</span> What I&rsquo;m doing now
        </h2>
        <div className={styles.prose}>
          <p>
            I&rsquo;m <strong>Product Lead at Sage Grey Technologies</strong>, leading delivery of
            an internet banking application. I turn business requirements into scoped features, a
            prioritised backlog and a phased release plan, then break the work into engineering
            tasks for a fully remote team.
          </p>
          <p>
            I also drove the design of the <strong>NestJS Backend-for-Frontend</strong> that wraps
            the Peerless core banking service, so every client app talks to one secure, consistent
            API instead of integrating with core banking directly.{' '}
            <Link href="/projects/sage-grey-banking">Read the case study</Link>.
          </p>
        </div>
      </section>

      <section className={styles.block} aria-labelledby="path-heading">
        <h2 id="path-heading" className={styles.blockTitle}>
          <span aria-hidden="true">🧭</span> How I got here
        </h2>
        <ol className={styles.path}>
          {experiences.map((exp) => (
            <li key={exp.company} className={styles.step}>
              <p className={styles.stepWhen}>{exp.period}</p>
              <div>
                <h3 className={styles.stepTitle}>
                  {exp.url ? (
                    <a href={exp.url} target="_blank" rel="noopener noreferrer">
                      {exp.company} <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  ) : (
                    exp.company
                  )}
                </h3>
                <p className={styles.stepRole}>
                  {exp.role}
                  {exp.location ? ` · ${exp.location}` : ''}
                </p>
                {exp.about && <p className={styles.stepAbout}>{exp.about}</p>}
                {exp.highlights?.[0] && <p className={styles.stepHighlight}>{exp.highlights[0]}</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className={styles.twoUp}>
        <section className={styles.block} aria-labelledby="edu-heading">
          <h2 id="edu-heading" className={styles.blockTitle}>
            <span aria-hidden="true">🎓</span> Education
          </h2>
          <ul className={styles.cards}>
            {education.map((item) => (
              <li key={item.program} className={styles.card}>
                <p className={styles.cardTitle}>{item.program}</p>
                <p className={styles.cardMeta}>
                  {item.institution} · {item.period}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.block} aria-labelledby="kind-heading">
          <h2 id="kind-heading" className={styles.blockTitle}>
            <span aria-hidden="true">💬</span> What teammates say
          </h2>
          {recommendations[0] && (
            <figure className={styles.quote}>
              <blockquote>
                <p>{recommendations[2]?.quote ?? recommendations[0].quote}</p>
              </blockquote>
              <figcaption>
                {(recommendations[2] ?? recommendations[0]).name},{' '}
                {(recommendations[2] ?? recommendations[0]).context}
              </figcaption>
            </figure>
          )}
          <Link href="/#recommendations" className={styles.more}>
            Read all recommendations →
          </Link>
        </section>
      </div>

      <section className={styles.block} aria-labelledby="tools-heading">
        <h2 id="tools-heading" className={styles.blockTitle}>
          <span aria-hidden="true">🧰</span> Toolbox
        </h2>
        <div className={styles.tools}>
          {capabilities.map(({ area, items }) => (
            <div key={area} className={styles.card}>
              <p className={styles.cardTitle}>{area}</p>
              <p className={styles.cardMeta}>{items.join(', ')}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.contact} aria-labelledby="contact-heading">
        <h2 id="contact-heading" className={styles.blockTitle}>
          <span aria-hidden="true">👋</span> Contact
        </h2>
        <ul className={styles.contactList}>
          <li>
            <a href={githubUrl} target="_blank" rel="noopener noreferrer">
              github
            </a>
          </li>
          <li>
            <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
              linkedin
            </a>
          </li>
          <li>
            <a href={`mailto:${email}`}>{email}</a>
          </li>
        </ul>
      </section>
    </div>
  </div>
);

export default AboutPage;
