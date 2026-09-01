/**
 * sections/Process/Process.tsx
 *
 * Phase 4 — Working Methodology & Active Transformation Pipeline
 *
 * Implements:
 * 1. Staggered section entrance with masked heading
 * 2. Scroll-linked active stage progression (01 Discover → 02 Design → 03 Build → 04 Refine)
 * 3. Desktop micro-interaction on stage titles & indicators
 * 4. Soft visual handover to Contact
 * 5. Mobile & reduced-motion fallbacks
 */

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS } from '../../content/portfolio';
import { EASINGS, MOTION_CONFIG } from '../../motion';
import styles from './Process.module.css';

gsap.registerPlugin(ScrollTrigger);

interface ProcessProps {
  reducedMotion?: boolean;
}

export function Process({ reducedMotion = false }: ProcessProps) {
  const [activeStage, setActiveStage] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const leadRef = useRef<HTMLParagraphElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (reducedMotion) {
      // Instant readable layout
      gsap.set(
        [
          headerRef.current,
          titleRef.current?.querySelectorAll(`.${styles.titleLineInner}`),
          leadRef.current,
          gridRef.current?.querySelectorAll(`.${styles.stageCard}`),
        ],
        { opacity: 1, x: 0, y: 0 }
      );
      return;
    }

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth <= MOTION_CONFIG.MOBILE_BREAKPOINT;
      const titleLines = titleRef.current?.querySelectorAll(`.${styles.titleLineInner}`);
      const cards = gsap.utils.toArray<HTMLElement>(`.${styles.stageCard}`);

      // ── 1. INITIAL OFF-STAGE STATE ──────────────────────────
      gsap.set(headerRef.current, { opacity: 0, y: 15 });
      if (titleLines) {
        gsap.set(titleLines, { opacity: 0, yPercent: 105 });
      }
      gsap.set(leadRef.current, { opacity: 0, y: 16 });
      if (cards.length > 0) {
        gsap.set(cards, { opacity: 0, y: 30 });
      }

      // ── 2. STAGGERED ENTRANCE TIMELINE ───────────────────────
      const entranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 82%',
          toggleActions: 'play none none none',
        },
        defaults: { ease: EASINGS.editorialOut },
      });

      // Header badge (0.00s)
      entranceTl.to(headerRef.current, { opacity: 1, y: 0, duration: 0.65 }, 0.00);

      // Masked section title (0.08s)
      if (titleLines) {
        entranceTl.to(titleLines, { opacity: 1, yPercent: 0, duration: 0.95 }, 0.08);
      }

      // Section lead (0.20s)
      entranceTl.to(leadRef.current, { opacity: 1, y: 0, duration: 0.75 }, 0.20);

      // Staggered stage cards (0.30s)
      if (cards.length > 0) {
        entranceTl.to(
          cards,
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.1,
          },
          0.30
        );
      }

      // ── 3. SCROLL-LINKED ACTIVE STAGE PROGRESSION ─────────────
      cards.forEach((card, index) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top 70%',
          end: 'bottom 30%',
          onEnter: () => setActiveStage(index),
          onEnterBack: () => setActiveStage(index),
        });
      });

      // ── 4. SOFT EXIT RECESSION INTO CONTACT ──────────────────
      if (!isMobile) {
        gsap.to(section, {
          opacity: 0.96,
          y: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'bottom 85%',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className={`shot-container ${styles.process}`}
      id="process"
      aria-label="Working Methodology and Delivery Pipeline"
    >
      <div className={styles.inner}>
        {/* Section Header */}
        <header className={styles.sectionHeader}>
          <div ref={headerRef} className={styles.shotBadgeRow}>
            <span className={styles.shotBadge}>WORKING METHODOLOGY</span>
            <span className={styles.stageIndicator}>
              Phase 0{activeStage + 1} of 04
            </span>
          </div>

          <h2 ref={titleRef} className={styles.sectionTitle}>
            <span className={styles.titleMask}>
              <span className={styles.titleLineInner}>
                How complex visions are engineered into refined digital realities.
              </span>
            </span>
          </h2>

          <p ref={leadRef} className={styles.sectionLead}>
            A structured 4-stage pipeline balancing high-concept visual design with strict frontend performance and spatial precision.
          </p>
        </header>

        {/* 4-Stage Interactive Pipeline */}
        <div ref={gridRef} className={styles.stageGrid}>
          {PROCESS.map((step, idx) => (
            <article
              key={step.number}
              className={`${styles.stageCard} ${activeStage === idx ? styles.stageActive : ''}`}
              onClick={() => setActiveStage(idx)}
            >
              <div className={styles.cardHeader}>
                <span className={styles.stageNum}>PHASE 0{idx + 1}</span>
                <span className={styles.stageDot} aria-hidden="true" />
              </div>

              <span className={styles.stageSystemName}>{step.stageName}</span>
              <h3 className={styles.stageTitle}>{step.title}</h3>
              <p className={styles.stageDesc}>{step.description}</p>

              {step.deliverables && (
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverableLabel}>DELIVERABLES</span>
                  <div className={styles.tagWrap}>
                    {step.deliverables.map((item) => (
                      <span key={item} className={styles.deliverableTag}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
