/**
 * motion/useMagnetic.ts
 *
 * Restrained magnetic cursor pull for primary desktop CTAs (4–8px max offset).
 * Automatically disabled on touch screens and prefers-reduced-motion.
 */

import { useEffect } from 'react';
import type { RefObject } from 'react';
import gsap from 'gsap';
import { MOTION_CONFIG } from './motionConfig';
import { EASINGS } from './easings';

interface UseMagneticOptions {
  elementRef: RefObject<HTMLElement>;
  maxOffset?: number;
  reducedMotion?: boolean;
}

export function useMagnetic({
  elementRef,
  maxOffset = MOTION_CONFIG.MAGNETIC_MAX_OFFSET,
  reducedMotion = false,
}: UseMagneticOptions) {
  useEffect(() => {
    const el = elementRef.current;
    if (!el || reducedMotion) return;

    // Only apply on fine-pointer (mouse) desktop devices
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: EASINGS.editorialOut });
    let yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: EASINGS.editorialOut });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distX = e.clientX - centerX;
      const distY = e.clientY - centerY;
      const distance = Math.hypot(distX, distY);

      if (distance < MOTION_CONFIG.MAGNETIC_DISTANCE) {
        const factor = 1 - distance / MOTION_CONFIG.MAGNETIC_DISTANCE;
        const offsetX = (distX / (rect.width / 2)) * maxOffset * factor;
        const offsetY = (distY / (rect.height / 2)) * maxOffset * factor;
        xTo(offsetX);
        yTo(offsetY);
      } else {
        xTo(0);
        yTo(0);
      }
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
      gsap.set(el, { x: 0, y: 0 });
    };
  }, [elementRef, maxOffset, reducedMotion]);
}
