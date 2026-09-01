/**
 * motion/useReveal.ts
 *
 * Reusable masked and staggered scroll reveal hook using GSAP ScrollTrigger.
 * Uses direct DOM manipulation to avoid React re-render overhead.
 */

import { useEffect } from 'react';
import type { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION_CONFIG } from './motionConfig';
import { EASINGS } from './easings';

gsap.registerPlugin(ScrollTrigger);

interface UseRevealOptions {
  triggerRef: RefObject<HTMLElement>;
  targetSelector?: string;
  start?: string;
  stagger?: number;
  duration?: number;
  yOffset?: number;
  reducedMotion?: boolean;
}

export function useReveal({
  triggerRef,
  targetSelector,
  start = 'top 80%',
  stagger = MOTION_CONFIG.REVEAL_STAGGER,
  duration = MOTION_CONFIG.REVEAL_DURATION,
  yOffset = 30,
  reducedMotion = false,
}: UseRevealOptions) {
  useEffect(() => {
    const trigger = triggerRef.current;
    if (!trigger || reducedMotion) return;

    const targets = targetSelector
      ? trigger.querySelectorAll(targetSelector)
      : trigger;

    if (!targets || (targets instanceof NodeList && targets.length === 0)) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        {
          opacity: 0,
          y: yOffset,
        },
        {
          opacity: 1,
          y: 0,
          duration,
          stagger,
          ease: EASINGS.editorialOut,
          scrollTrigger: {
            trigger,
            start,
            toggleActions: 'play none none none',
          },
        }
      );
    }, trigger);

    return () => ctx.revert();
  }, [triggerRef, targetSelector, start, stagger, duration, yOffset, reducedMotion]);
}
