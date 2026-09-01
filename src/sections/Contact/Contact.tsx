/**
 * sections/Contact/Contact.tsx
 * Editorial Closure & Contact
 *
 * Monolithic typographic conclusion: LET'S BUILD SOMETHING GOOD.
 * Minimal supporting content, direct email, and authentic social channels.
 */

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CONTACT, IDENTITY } from '../../content/portfolio';
import styles from './Contact.module.css';

gsap.registerPlugin(ScrollTrigger);

interface ContactProps {
  reducedMotion?: boolean;
}

export function Contact({ reducedMotion = false }: ContactProps) {
  const innerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const emailBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !innerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: innerRef.current,
            start: 'top 75%',
          },
        }
      );

      gsap.fromTo(
        emailBoxRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          delay: 0.15,
          scrollTrigger: {
            trigger: innerRef.current,
            start: 'top 70%',
          },
        }
      );
    }, innerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      className={`shot-container ${styles.contact}`}
      id="contact"
      aria-label="Contact and collaboration"
    >
      <div ref={innerRef} className={styles.inner}>
        <div className={styles.mainBlock}>
          <div className={styles.shotHeader}>
            <span className={styles.eyebrow}>{CONTACT.eyebrow}</span>
            <span className={styles.availability}>{IDENTITY.status}</span>
          </div>

          <h2 ref={headlineRef} className={styles.closingHeadline}>
            <span className={styles.closeLine}>LET'S BUILD</span>
            <span className={styles.closeLine}>SOMETHING</span>
            <span className={styles.closeLine}>GOOD.</span>
          </h2>

          <p className={styles.supportingText}>
            {CONTACT.supporting}
          </p>

          <div ref={emailBoxRef} className={styles.emailContainer}>
            <a
              href={`mailto:${CONTACT.email}`}
              className={styles.primaryEmailLink}
              aria-label={`Send email to ${CONTACT.email}`}
            >
              <span className={styles.emailText}>{CONTACT.email}</span>
              <span className={styles.emailArrow} aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* Footer & Colophon */}
        <footer className={styles.footer}>
          <div className={styles.socialRow}>
            {CONTACT.socials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                className={styles.socialLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{social.label}</span>
                <span className={styles.socialArrow}>↗</span>
              </a>
            ))}
          </div>

          <div className={styles.colophonRow}>
            <span className={styles.identityTag}>
              {IDENTITY.name} — {IDENTITY.role}
            </span>
            <span className={styles.yearTag}>
              {new Date().getFullYear()} // {IDENTITY.location}
            </span>
          </div>
        </footer>
      </div>
    </section>
  );
}
