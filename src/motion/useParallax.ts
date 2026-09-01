/**
 * motion/useParallax.ts
 *
 * Lightweight parallax hook using GSAP ScrollTrigger scrub.
 * Supports elements with `data-parallax="<speed>"` attributes within a container.
 */

import { useEffect } from 'react';
import type { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION_CONFIG } from './motionConfig';

gsap.registerPlugin(ScrollTrigger);

interface UseParallaxOptions {
  containerRef: RefObject<HTMLElement>;
  reducedMotion?: boolean;
}

export function useParallax({ containerRef, reducedMotion = false }: UseParallaxOptions) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    // Check if mobile (reduce/disable parallax on small touch devices)
    if (window.innerWidth < MOTION_CONFIG.MOBILE_BREAKPOINT) return;

    const parallaxElements = container.querySelectorAll<HTMLElement>('[data-parallax]');
    if (parallaxElements.length === 0) return;

    const ctx = gsap.context(() => {
      parallaxElements.forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-parallax') || '0.1');
        const maxDisplacement = MOTION_CONFIG.MAX_PARALLAX_Y * speed * 10;

        gsap.fromTo(
          el,
          { y: -maxDisplacement },
          {
            y: maxDisplacement,
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );
      });
    }, container);

    return () => ctx.revert();
  }, [containerRef, reducedMotion]);
}
