/**
 * sections/Hero/sequence/HeroVisualSequence.tsx
 *
 * Cinematic Scroll-Driven Visual Sequence
 *
 * Manages the 3-state evolution across hero scroll:
 *   - State 01: Interface Artifact (0.00 → 0.32)
 *   - State 02: Creative Workspace / Digital Workshop (0.32 → 0.66)
 *   - State 03: Architectural / Project Artifact (0.66 → 0.88)
 *   - Transition: Continuous spatial handoff into Project 01 Civilisation (0.88 → 1.00)
 */

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { MutableRefObject } from 'react';
import { VisualState01 } from './VisualState01';
import { VisualState02 } from './VisualState02';
import { VisualState03 } from './VisualState03';
import { EASINGS, MOTION_CONFIG } from '../../../motion';
import styles from './HeroVisualSequence.module.css';

gsap.registerPlugin(ScrollTrigger);

interface HeroVisualSequenceProps {
  progressRef?: MutableRefObject<number>;
  reducedMotion?: boolean;
}

export function HeroVisualSequence({
  progressRef: _progressRef,
  reducedMotion = false,
}: HeroVisualSequenceProps) {
  const sequenceStageRef = useRef<HTMLDivElement>(null);
  const state01WrapRef = useRef<HTMLDivElement>(null);
  const state02WrapRef = useRef<HTMLDivElement>(null);
  const state03WrapRef = useRef<HTMLDivElement>(null);

  // ── 1. SCROLL-DRIVEN CHOREOGRAPHY TIMELINE ─────────────────
  useEffect(() => {
    const stage = sequenceStageRef.current;
    if (!stage) return;

    if (reducedMotion) {
      // Reduced motion: static State 01 only
      gsap.set(state01WrapRef.current, { opacity: 1, x: 0, y: 0, scale: 1 });
      gsap.set([state02WrapRef.current, state03WrapRef.current], { display: 'none' });
      return;
    }

    const heroSection = document.getElementById('arrival') || stage.closest('section');
    if (!heroSection) return;

    const isMobile = window.innerWidth <= MOTION_CONFIG.MOBILE_BREAKPOINT;

    const ctx = gsap.context(() => {
      // Initial Setup
      gsap.set(state01WrapRef.current, { opacity: 1, x: 0, y: 0, scale: 1, zIndex: 3 });
      gsap.set(state02WrapRef.current, {
        opacity: 0,
        x: isMobile ? 0 : -30,
        y: isMobile ? 25 : 0,
        scale: 0.95,
        zIndex: 2,
      });
      gsap.set(state03WrapRef.current, {
        opacity: 0,
        x: isMobile ? 0 : 25,
        y: isMobile ? 30 : 20,
        scale: 0.94,
        zIndex: 1,
      });

      if (isMobile) {
        // Simplified mobile vertical progression
        const mobileTl = gsap.timeline({
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });

        // 0.00 → 0.35: State 01 holds, then fades up
        mobileTl.to(state01WrapRef.current, { opacity: 0, y: -15, duration: 0.35 }, 0.15);
        mobileTl.to(state02WrapRef.current, { opacity: 1, y: 0, duration: 0.35 }, 0.30);
        mobileTl.to(state02WrapRef.current, { opacity: 0, y: -15, duration: 0.35 }, 0.65);
        mobileTl.to(state03WrapRef.current, { opacity: 1, y: 0, duration: 0.35 }, 0.70);
        mobileTl.to(state03WrapRef.current, { opacity: 0.4, y: -20, duration: 0.2 }, 0.88);
      } else {
        // Desktop cinematic overlapping spatial sequence
        const sequenceTl = gsap.timeline({
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });

        // ── PHASE 1: State 01 camera push & lateral drift (0.00 → 0.32)
        sequenceTl.to(
          state01WrapRef.current,
          {
            scale: 1.03,
            x: 16,
            y: -8,
            ease: 'none',
            duration: 0.32,
          },
          0.00
        );

        // ── TRANSITION 1 → 2: Overlapping Choreography (0.28 → 0.45)
        sequenceTl.to(
          state01WrapRef.current,
          {
            x: 45,
            scale: 0.94,
            opacity: 0,
            ease: 'power3.inOut',
            duration: 0.18,
          },
          0.28
        );

        sequenceTl.to(
          state02WrapRef.current,
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            zIndex: 4,
            ease: 'power3.out',
            duration: 0.22,
          },
          0.30
        );

        // ── PHASE 2: State 02 Creative Workspace exploration (0.45 → 0.66)
        sequenceTl.to(
          state02WrapRef.current,
          {
            x: 14,
            y: -10,
            scale: 1.035,
            ease: 'none',
            duration: 0.21,
          },
          0.45
        );

        // ── TRANSITION 2 → 3: Architectural Monolith Entrance (0.62 → 0.76)
        sequenceTl.to(
          state02WrapRef.current,
          {
            x: -35,
            scale: 0.93,
            opacity: 0,
            ease: 'power3.inOut',
            duration: 0.16,
          },
          0.62
        );

        sequenceTl.to(
          state03WrapRef.current,
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            zIndex: 5,
            ease: 'power3.out',
            duration: 0.2,
          },
          0.64
        );

        // ── PHASE 3: State 03 Spatial Monolith Dominance (0.76 → 0.88)
        sequenceTl.to(
          state03WrapRef.current,
          {
            y: -12,
            scale: 1.025,
            ease: 'none',
            duration: 0.12,
          },
          0.76
        );

        // ── TRANSITION 3 → CIVILISATION: Continuous Project 01 Handoff (0.88 → 1.00)
        sequenceTl.to(
          state03WrapRef.current,
          {
            x: 30,
            y: -40,
            scale: 0.98,
            opacity: 0.35,
            ease: 'power2.in',
            duration: 0.12,
          },
          0.88
        );
      }
    }, heroSection);

    return () => ctx.revert();
  }, [reducedMotion]);

  // ── 2. MULTI-LAYER DESKTOP DEPTH MOUSE PARALLAX ──────────
  useEffect(() => {
    const stage = sequenceStageRef.current;
    if (!stage || reducedMotion) return;

    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const bgLayers = stage.querySelectorAll<HTMLElement>('[data-layer="bg"]');
    const midLayers = stage.querySelectorAll<HTMLElement>('[data-layer="mid"]');
    const fgLayers = stage.querySelectorAll<HTMLElement>('[data-layer="fg"]');

    const handleMouseMove = (e: MouseEvent) => {
      const rect = stage.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const normX = (e.clientX - centerX) / (rect.width / 2);
      const normY = (e.clientY - centerY) / (rect.height / 2);

      // Background layer: ±2px
      bgLayers.forEach((el) => {
        gsap.to(el, { x: normX * 2, y: normY * 2, duration: 0.6, ease: EASINGS.editorialOut, overwrite: 'auto' });
      });

      // Midground layer: ±4px
      midLayers.forEach((el) => {
        gsap.to(el, { x: normX * 4, y: normY * 4, duration: 0.5, ease: EASINGS.editorialOut, overwrite: 'auto' });
      });

      // Foreground layer: ±6px
      fgLayers.forEach((el) => {
        gsap.to(el, { x: normX * 6, y: normY * 6, duration: 0.4, ease: EASINGS.editorialOut, overwrite: 'auto' });
      });
    };

    const handleMouseLeave = () => {
      [...bgLayers, ...midLayers, ...fgLayers].forEach((el) => {
        gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: EASINGS.editorialOut, overwrite: 'auto' });
      });
    };

    stage.addEventListener('mousemove', handleMouseMove, { passive: true });
    stage.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      stage.removeEventListener('mousemove', handleMouseMove);
      stage.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [reducedMotion]);

  return (
    <div ref={sequenceStageRef} className={styles.sequenceStage} aria-label="Hero visual sequence">
      {/* State 01: Interface Artifact (0.00 → 0.32) */}
      <div ref={state01WrapRef} className={styles.stateContainer}>
        <VisualState01 reducedMotion={reducedMotion} />
      </div>

      {/* State 02: Creative Workspace / Workshop (0.32 → 0.66) */}
      <div ref={state02WrapRef} className={styles.stateContainer}>
        <VisualState02 reducedMotion={reducedMotion} />
      </div>

      {/* State 03: Architectural / Spatial Artifact (0.66 → 0.88) */}
      <div ref={state03WrapRef} className={styles.stateContainer}>
        <VisualState03 reducedMotion={reducedMotion} />
      </div>
    </div>
  );
}
