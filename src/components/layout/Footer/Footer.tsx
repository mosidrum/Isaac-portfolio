import { Linkedin, Mail } from 'lucide-react';
import { email, linkedinUrl, siteName } from '@/data';
import styles from './Footer.module.css';

/** Site-wide closing call to action. Also the target of every "contact" link. */
export const Footer = () => (
  <footer className={styles.footer} id="contact" aria-labelledby="footer-heading">
    <div className={styles.inner}>
      <h2 id="footer-heading" className={styles.heading}>
        Let&rsquo;s work together
      </h2>
      <p className={styles.body}>
        Got a remote role, a product idea, or just want to talk AI agents and banking APIs? Hit me
        up!
      </p>
      <div className={styles.actions}>
        <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className={styles.btn}>
          <Linkedin size={20} aria-hidden="true" className={styles.icon} />
          LinkedIn
        </a>
        <a href={`mailto:${email}`} className={styles.btn}>
          <Mail size={20} aria-hidden="true" className={styles.icon} />
          Email
        </a>
      </div>
      <p className={styles.legal}>
        © {new Date().getFullYear()} {siteName}
      </p>
    </div>
  </footer>
);
