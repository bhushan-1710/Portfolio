/**
 * hooks/useLenis.ts
 * Initializes Lenis smooth scroll and connects it to GSAP ScrollTrigger
 * using the official integration pattern.
 *
 * Data flow:
 *   Lenis → GSAP ticker → ScrollTrigger → onUpdate → progressRef
 *
 * This is the ONLY place scroll progress is written.
 */

import { useEffect } from 'react';
import type { MutableRefObject } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface UseLenisOptions {
  progressRef: MutableRefObject<number>;
  onProgressUpdate?: (progress: number) => void;
  reducedMotion?: boolean;
}

export function useLenis({
  progressRef,
  onProgressUpdate,
  reducedMotion = false,
}: UseLenisOptions) {
  useEffect(() => {
    if (reducedMotion) {
      progressRef.current = 0;
      return;
    }

    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.8,
      touchMultiplier: 1.5,
    });

    // Official GSAP integration: connect Lenis to GSAP's ticker
    const tickerFn = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    // Create the master ScrollTrigger tracking total page progress
    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const p = Math.max(0, Math.min(1, self.progress));
        progressRef.current = p;
        onProgressUpdate?.(p);
      },
    });

    // Sync Lenis scroll events with ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      trigger.kill();
    };
  }, [reducedMotion, progressRef, onProgressUpdate]);
}
