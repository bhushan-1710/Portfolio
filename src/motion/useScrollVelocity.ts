/**
 * motion/useScrollVelocity.ts
 *
 * Exposes a subliminal skew distortion on target container based on scroll velocity.
 * Damps back to 0 immediately when scroll slows/stops.
 */

import { useEffect } from 'react';
import type { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION_CONFIG } from './motionConfig';

gsap.registerPlugin(ScrollTrigger);

interface UseScrollVelocityOptions {
  targetRef: RefObject<HTMLElement>;
  reducedMotion?: boolean;
}

export function useScrollVelocity({ targetRef, reducedMotion = false }: UseScrollVelocityOptions) {
  useEffect(() => {
    const target = targetRef.current;
    if (!target || reducedMotion) return;

    // Disable velocity skew on mobile touch devices
    if (window.innerWidth < MOTION_CONFIG.MOBILE_BREAKPOINT) return;

    let skewSetter = gsap.quickSetter(target, 'skewY', 'deg');
    let currentSkew = 0;

    const onUpdate = (self: ScrollTrigger) => {
      const velocity = self.getVelocity(); // px per sec
      // Map velocity (e.g. ±3000px/s) to max ±0.5 deg
      const targetSkew = gsap.utils.clamp(
        -MOTION_CONFIG.VELOCITY_MAX_SKEW,
        MOTION_CONFIG.VELOCITY_MAX_SKEW,
        (velocity / 1000) * 0.2
      );

      currentSkew += (targetSkew - currentSkew) * 0.15;
      skewSetter(currentSkew);
    };

    const trigger = ScrollTrigger.create({
      onUpdate,
    });

    // Reset when scrolling stops
    const tickerFn = () => {
      if (Math.abs(currentSkew) > 0.001) {
        currentSkew *= MOTION_CONFIG.VELOCITY_DAMPING;
        skewSetter(currentSkew);
      }
    };
    gsap.ticker.add(tickerFn);

    return () => {
      trigger.kill();
      gsap.ticker.remove(tickerFn);
      if (target) {
        gsap.set(target, { skewY: 0 });
      }
    };
  }, [targetRef, reducedMotion]);
}
