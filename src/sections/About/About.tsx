/**
 * sections/About/About.tsx
 *
 * Phase 4 — Designed Profile Artifact & Editorial Choreography
 * Featuring authentic portrait photography, masked typography, and capability pillars.
 */

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT } from '../../content/portfolio';
import { EASINGS, MOTION_CONFIG } from '../../motion';
import styles from './About.module.css';

gsap.registerPlugin(ScrollTrigger);

interface AboutProps {
  reducedMotion?: boolean;
}

export function About({ reducedMotion = false }: AboutProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const roleRef = useRef<HTMLSpanElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (reducedMotion) {
      // Instant readable layout
      gsap.set(
        [
          headerRef.current,
          portraitRef.current,
          nameRef.current?.querySelectorAll(`.${styles.nameLineInner}`),
          roleRef.current,
          statementRef.current,
          pillarsRef.current?.querySelectorAll(`.${styles.pillarCard}`),
        ],
        { opacity: 1, x: 0, y: 0, scale: 1 }
      );
      return;
    }

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth <= MOTION_CONFIG.MOBILE_BREAKPOINT;
      const nameLines = nameRef.current?.querySelectorAll(`.${styles.nameLineInner}`);
      const pillarCards = pillarsRef.current?.querySelectorAll(`.${styles.pillarCard}`);

      // ── 1. INITIAL OFF-STAGE STATE ──────────────────────────
      gsap.set(headerRef.current, { opacity: 0, y: 15 });
      gsap.set(portraitRef.current, { opacity: 0, scale: 0.96, y: 20 });
      if (nameLines) {
        gsap.set(nameLines, { opacity: 0, yPercent: 105 });
      }
      gsap.set(roleRef.current, { opacity: 0, y: 12 });
      gsap.set(statementRef.current, { opacity: 0, y: 18 });
      if (pillarCards) {
        gsap.set(pillarCards, { opacity: 0, y: 24 });
      }

      // ── 2. STAGGERED PROFILE ENTRANCE ────────────────────────
      const entranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
        defaults: { ease: EASINGS.editorialOut },
      });

      // Step 1: Metadata badge row (0.00s)
      entranceTl.to(headerRef.current, { opacity: 1, y: 0, duration: 0.65 }, 0.00);

      // Step 2: Portrait Photo reveal (0.06s)
      entranceTl.to(
        portraitRef.current,
        { opacity: 1, scale: 1, y: 0, duration: 0.9 },
        0.06
      );

      // Step 3: Masked name reveal (0.12s)
      if (nameLines) {
        entranceTl.to(nameLines, { opacity: 1, yPercent: 0, duration: 0.95 }, 0.12);
      }

      // Step 4: Role & discipline (0.22s)
      entranceTl.to(roleRef.current, { opacity: 1, y: 0, duration: 0.7 }, 0.22);

      // Step 5: Profile statement (0.30s)
      entranceTl.to(statementRef.current, { opacity: 1, y: 0, duration: 0.8 }, 0.30);

      // Step 6: Sequential capability pillars (0.40s)
      if (pillarCards) {
        entranceTl.to(
          pillarCards,
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.1,
          },
          0.40
        );
      }

      // ── 3. SUBTLE VERTICAL SCROLL DEPTH ──────────────────────
      if (!isMobile) {
        gsap.fromTo(
          portraitRef.current,
          { y: 12 },
          {
            y: -12,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className={`shot-container ${styles.aboutSection}`}
      id="about"
      aria-label="Profile and Capabilities"
    >
      <div className={styles.inner}>
        {/* Designed Profile Artifact Plate */}
        <div ref={cardRef} className={styles.profileArtifact}>
          <div ref={headerRef} className={styles.artifactHeader}>
            <span className={styles.artifactBadge}>{ABOUT.label}</span>
            <div className={styles.domainRow}>
              {ABOUT.domains.map((dom) => (
                <span key={dom} className={styles.domainTag}>
                  {dom}
                </span>
              ))}
            </div>
          </div>

          <div className={styles.profileBody}>
            {/* Authentic Portrait Image Plate */}
            <div ref={portraitRef} className={styles.portraitWrapper}>
              <div className={styles.portraitFrame}>
                <img
                  src="/images/bhushan-profile.jpg"
                  alt="Bhushan Sapkal — Frontend Designer & Developer"
                  className={styles.portraitImg}
                  loading="lazy"
                />
                <div className={styles.portraitOverlay} aria-hidden="true" />
                <div className={styles.portraitMeta}>
                  <span className={styles.portraitTag}>BHUSHAN SAPKAL</span>
                  <span className={styles.portraitStatus}>2024 // ACTIVE</span>
                </div>
              </div>
            </div>

            {/* Typography & Statement Content */}
            <div className={styles.contentCol}>
              <div className={styles.nameBlock}>
                <h2 ref={nameRef} className={styles.profileName}>
                  <span className={styles.nameMask}>
                    <span className={styles.nameLineInner}>{ABOUT.name}</span>
                  </span>
                </h2>
                <span ref={roleRef} className={styles.profileTitle}>
                  {ABOUT.title} {ABOUT.subTitle ? `// ${ABOUT.subTitle}` : ''}
                </span>
              </div>

              <p ref={statementRef} className={styles.statement}>
                {ABOUT.statement}
              </p>
            </div>
          </div>

          {/* 3 Core Capability Pillars */}
          <div ref={pillarsRef} className={styles.pillarsGrid}>
            {ABOUT.pillars.map((pillar) => (
              <article key={pillar.number} className={styles.pillarCard}>
                <div className={styles.pillarHeader}>
                  <span className={styles.pillarNumber}>{pillar.number}</span>
                  <span className={styles.pillarLine} aria-hidden="true" />
                </div>
                <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                <p className={styles.pillarDesc}>{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
