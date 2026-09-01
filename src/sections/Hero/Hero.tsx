/**
 * sections/Hero/Hero.tsx
 *
 * Phase 5A — Pinned Cinematic Hero without Final 3D Asset
 *
 * Implements:
 * 1. Pinned sticky viewport container (175vh desktop / 145vh mobile)
 * 2. Unbroken initial entrance sequence (0.00s – 1.00s)
 * 3. Master scroll choreography timeline (0% → 25% → 50% → 75% → 100%) with scrub: 1
 * 4. Multi-layer depth and continuous handoff into Project 01 Civilisation
 * 5. Full reduced-motion & mobile adaptations
 */

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { MutableRefObject } from 'react';
import { HERO, IDENTITY } from '../../content/portfolio';
import { HeroVisualStage } from './HeroVisualStage';
import { EASINGS, useMagnetic, useScrollVelocity, MOTION_CONFIG } from '../../motion';
import styles from './Hero.module.css';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  progressRef: MutableRefObject<number>;
  reducedMotion?: boolean;
}

export function Hero({ progressRef, reducedMotion = false }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const compositionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const stageWrapRef = useRef<HTMLDivElement>(null);
  const manifestoRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  // Connect magnetic micro-interaction to Selected Work CTA (desktop only)
  useMagnetic({
    elementRef: ctaRef as unknown as React.RefObject<HTMLElement>,
    maxOffset: 6,
    reducedMotion,
  });

  // Connect subliminal scroll velocity to composition container (desktop only)
  useScrollVelocity({
    targetRef: compositionRef as unknown as React.RefObject<HTMLElement>,
    reducedMotion,
  });

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    if (reducedMotion) {
      // Reduced motion: instant readable state
      gsap.set(
        [
          metaRef.current,
          stageWrapRef.current,
          manifestoRef.current,
          headlineRef.current?.querySelectorAll(`.${styles.lineInner}`),
        ],
        { opacity: 1, x: 0, y: 0, scale: 1 }
      );
      return;
    }

    const ctx = gsap.context(() => {
      const lineInners = headlineRef.current?.querySelectorAll(`.${styles.lineInner}`);
      const isMobile = window.innerWidth <= MOTION_CONFIG.MOBILE_BREAKPOINT;

      // ── 1. INITIAL SILENT STATE ──────────────────────────
      gsap.set(metaRef.current, { opacity: 0, y: -12 });
      if (lineInners) {
        gsap.set(lineInners, { opacity: 0, yPercent: 110 });
      }
      gsap.set(stageWrapRef.current, {
        opacity: 0,
        y: 25,
        scale: 0.96,
      });
      gsap.set(manifestoRef.current, { opacity: 0, y: 16 });

      // ── 2. OPENING SEQUENCE TIMELINE (0.00s – 1.00s) ──────
      const entranceTl = gsap.timeline({ defaults: { ease: EASINGS.editorialOut } });

      // Top meta bar entrance (0.05s)
      entranceTl.to(metaRef.current, { opacity: 1, y: 0, duration: 0.75 }, 0.05);

      // Line 1: "I DESIGN" (0.15s)
      if (lineInners && lineInners[0]) {
        entranceTl.to(lineInners[0], { opacity: 1, yPercent: 0, duration: 1.05 }, 0.15);
      }

      // Line 2: "AND BUILD" (0.23s)
      if (lineInners && lineInners[1]) {
        entranceTl.to(lineInners[1], { opacity: 1, yPercent: 0, duration: 1.05 }, 0.23);
      }

      // Line 3: "DIGITAL EXPERIENCES." (0.31s)
      if (lineInners && lineInners[2]) {
        entranceTl.to(lineInners[2], { opacity: 1, yPercent: 0, duration: 1.05 }, 0.31);
      }

      // Hero visual stage resolves (0.55s)
      entranceTl.to(
        stageWrapRef.current,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
        },
        0.55
      );

      // Supporting manifesto copy (0.70s) & CTA (0.82s)
      entranceTl.to(manifestoRef.current, { opacity: 1, y: 0, duration: 0.85 }, 0.70);

      // ── 3. PINNED CINEMATIC SCROLL CHOREOGRAPHY (0 → 100%) ─
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        },
      });

      if (!isMobile) {
        // STAGE 01 — ARRIVAL (0 → 25%): Calm composition
        scrollTl.to(
          headlineRef.current,
          { x: 0, y: 0, opacity: 1, ease: 'none', duration: 0.25 },
          0.00
        );
        scrollTl.to(
          stageWrapRef.current,
          { x: 0, y: 0, scale: 1, ease: 'none', duration: 0.25 },
          0.00
        );

        // STAGE 02 — APPROACH (25 → 50%): Visual gets closer, typography shifts
        scrollTl.to(
          stageWrapRef.current,
          { scale: 1.055, x: 14, y: -8, ease: 'none', duration: 0.25 },
          0.25
        );
        scrollTl.to(
          headlineRef.current,
          { x: -24, y: -12, opacity: 0.9, ease: 'none', duration: 0.25 },
          0.25
        );
        scrollTl.to(
          metaRef.current,
          { y: 8, ease: 'none', duration: 0.25 },
          0.25
        );
        scrollTl.to(
          manifestoRef.current,
          { y: -10, ease: 'none', duration: 0.25 },
          0.25
        );

        // STAGE 03 — FOCUS (50 → 75%): Visual becomes the main focal point
        scrollTl.to(
          stageWrapRef.current,
          { scale: 1.12, x: 24, y: -22, ease: 'none', duration: 0.25 },
          0.50
        );
        scrollTl.to(
          headlineRef.current,
          { x: -45, y: -48, opacity: 0.62, ease: 'none', duration: 0.25 },
          0.50
        );
        scrollTl.to(
          manifestoRef.current,
          { opacity: 0.5, ease: 'none', duration: 0.25 },
          0.50
        );

        // STAGE 04 — EXIT (75 → 100%): Graceful handoff into Project 01 Civilisation
        scrollTl.to(
          stageWrapRef.current,
          { x: 55, y: -45, scale: 1.05, opacity: 0, ease: 'power2.in', duration: 0.25 },
          0.75
        );
        scrollTl.to(
          headlineRef.current,
          { x: -90, y: -90, opacity: 0, ease: 'power2.in', duration: 0.25 },
          0.75
        );
        scrollTl.to(
          manifestoRef.current,
          { opacity: 0, y: -20, ease: 'power2.in', duration: 0.25 },
          0.75
        );
      } else {
        // Mobile-specific vertical pinned progression
        scrollTl.to(
          stageWrapRef.current,
          { scale: 1.04, y: -10, ease: 'none', duration: 0.5 },
          0.00
        );
        scrollTl.to(
          headlineRef.current,
          { y: -18, opacity: 0.7, ease: 'none', duration: 0.5 },
          0.00
        );
        scrollTl.to(
          stageWrapRef.current,
          { y: -30, opacity: 0, scale: 0.98, ease: 'power2.in', duration: 0.5 },
          0.50
        );
        scrollTl.to(
          headlineRef.current,
          { y: -40, opacity: 0, ease: 'power2.in', duration: 0.5 },
          0.50
        );
      }
    }, hero);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={heroRef}
      className={`shot-container ${styles.hero} ${reducedMotion ? styles.heroReducedMotion : ''}`}
      id="arrival"
      aria-label="Digital Portfolio Hero"
    >
      <div className={styles.heroSticky}>
        <div className={styles.inner}>
          {/* Top Minimal Editorial Tag */}
          <div ref={metaRef} className={styles.topBar}>
            <span className={styles.disciplineTag}>{IDENTITY.positioning}</span>
            <span className={styles.statusTag}>{IDENTITY.status} // {IDENTITY.location}</span>
          </div>

          {/* Main Composition Grid: Typography Left (58%) + Visual Stage Right (42%) */}
          <div ref={compositionRef} className={styles.heroComposition}>
            {/* Monolithic Graphic Headline */}
            <div className={styles.headlineWrapper}>
              <h1 ref={headlineRef} className={styles.displayHeadline}>
                <span className={styles.lineMask}>
                  <span className={styles.lineInner}>I DESIGN</span>
                </span>
                <span className={styles.lineMask}>
                  <span className={styles.lineInner}>
                    AND <span className={styles.slitFocusWord}>BUILD</span>
                  </span>
                </span>
                <span className={styles.lineMask}>
                  <span className={styles.lineInner}>DIGITAL EXPERIENCES.</span>
                </span>
              </h1>
            </div>

            {/* Multi-Format Visual Stage (Right 42%) */}
            <div ref={stageWrapRef} className={styles.stageWrapper}>
              <HeroVisualStage
                progressRef={progressRef}
                reducedMotion={reducedMotion}
              />
            </div>
          </div>

          {/* Supporting Spatial Text & Action */}
          <div ref={manifestoRef} className={styles.manifestoRow}>
            <div className={styles.manifestoLeft}>
              <p className={styles.supportingText}>
                {HERO.supporting}
              </p>
            </div>

            <div className={styles.manifestoRight}>
              <a ref={ctaRef} href="#work" className={styles.exploreLink}>
                <span>Selected Work</span>
                <span className={styles.arrowIcon} aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
