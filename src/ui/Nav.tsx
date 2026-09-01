/**
 * ui/Nav.tsx
 * Minimal, typography-driven header.
 */

import { IDENTITY, CONTACT } from '../content/portfolio';
import styles from './Nav.module.css';

export function Nav() {
  return (
    <header className={styles.nav} aria-label="Main Navigation">
      <div className={styles.navContainer}>
        <div className={styles.identity}>
          <a href="#arrival" className={styles.nameLink}>
            <span className={styles.name}>{IDENTITY.name}</span>
            <span className={styles.role}>{IDENTITY.role}</span>
          </a>
        </div>

        <nav className={styles.menu} aria-label="Sections">
          <a href="#about" className={styles.navLink}>About</a>
          <a href="#work" className={styles.navLink}>Work</a>
          <a href="#services" className={styles.navLink}>Services</a>
          <a href="#process" className={styles.navLink}>Process</a>
          <a href="#contact" className={styles.navLink}>Contact</a>
          {CONTACT.email && (
            <a href={`mailto:${CONTACT.email}`} className={styles.navCta}>
              <span>Get in touch</span>
              <span className={styles.ctaArrow}>↗</span>
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
