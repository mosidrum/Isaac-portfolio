import Link from 'next/link';
import Image from 'next/image';
import { Mail } from 'lucide-react';
import { email } from '@/data';
import portrait from '@/assets/images/portrait.jpg';
import { AgentConsole } from './AgentConsole';
import styles from './Hero.module.css';


const proof = [
  { value: '5+', label: 'years shipping production web and mobile apps' },
  { value: '5', label: 'product teams, from early-stage startups to contract work' },
  { value: 'BFF', label: 'NestJS layer over a core banking service, in delivery now' },
  { value: '~30%', label: 'less frontend dev time at Lampstand (est.), via a shared UI library' }
];

export const Hero = () => (
  <section className={styles.hero}>
    <div className={styles.stage}>
      <div className={styles.portrait}>
        <Image
          src={portrait}
          alt="Isaac Ayodele smiling, in a checked shirt"
          priority
          sizes="(max-width: 720px) 78vw, 460px"
          className={styles.photo}
        />
        <svg className={styles.sparkle} viewBox="0 0 40 40" aria-hidden="true">
          <path d="M20 0c1.6 10.4 9.6 18.4 20 20-10.4 1.6-18.4 9.6-20 20-1.6-10.4-9.6-18.4-20-20C10.4 18.4 18.4 10.4 20 0Z" />
        </svg>
      </div>

      <div className={styles.titleBlock}>
        <h1 className={styles.name}>Isaac Ayodele</h1>
        <p className={styles.tagline}>Building software that finishes the work.</p>
      </div>
    </div>

    <div className={styles.intro}>
      <p className={styles.body}>
        It seems I&rsquo;ve got your attention! I&rsquo;m <strong>Isaac</strong>, a full-stack
        software engineer with 5+ years shipping production web and mobile apps. I&rsquo;m currently{' '}
        <strong>Product Lead at Sage Grey Technologies</strong>, leading an internet banking app and
        the NestJS Backend-for-Frontend that connects it to core banking.
      </p>
      <p className={styles.body}>
        Before that, I engineered the agent skill routing and memory at{' '}
        <a href="https://relaystack.io" target="_blank" rel="noopener noreferrer">
          Relaystack
        </a>
        , shipped a reading app and a job board at{' '}
        <Link href="/projects/lampstand-mobile">Lampstand</Link>, and built React products at{' '}
        <Link href="/projects/auxhr">Salesplat</Link> and{' '}
        <a
          href="https://www.linkedin.com/company/euniversity-africa/"
          target="_blank"
          rel="noopener noreferrer"
        >
          eUniversity Africa
        </a>
        . I trained at Microverse and hold an HND in Computer Science.
      </p>

      <div className={styles.ctas}>
        <a href={`mailto:${email}`} className="btn btn-primary cta-glow">
          <Mail size={18} aria-hidden="true" />
          Say hi!
        </a>
        <Link href="/about" className="btn btn-ghost">
          Find out more!
        </Link>
      </div>
    </div>

    <div className={styles.inner}>
      <dl className={styles.proof}>
        {proof.map((item) => (
          <div key={item.label} className={styles.proofItem}>
            <dt className={styles.proofValue}>{item.value}</dt>
            <dd className={styles.proofLabel}>{item.label}</dd>
          </div>
        ))}
      </dl>
    </div>

    <div className={`${styles.inner} ${styles.demo}`}>
      <div className={styles.demoHead}>
        <p className="sheet-label">Interactive demo</p>
        <h2 className={styles.demoTitle}>
          How an agent run works, <span className="serif">step by step.</span>
        </h2>
        <p className={styles.demoBody}>
          A simplified replay of the skill-routing pattern I built at Relaystack: parse the goal,
          load memory, pick a skill, call tools, then wait for a human yes. Pick a goal to replay it.
        </p>
      </div>
      <AgentConsole />
    </div>
  </section>
);
