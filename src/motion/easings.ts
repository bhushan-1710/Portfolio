/**
 * motion/easings.ts
 *
 * Refined GSAP & CSS easing curves for editorial motion.
 * Strictly no cartoon bounce or overshoot.
 */

export const EASINGS = {
  // Primary editorial reveal: fast initial acceleration, weighted glide to stop
  editorialOut: 'power4.out',
  
  // Cinematic camera & spatial drift: smooth momentum
  cinematicInOut: 'power3.inOut',
  
  // Gentle soft fade / entrance
  softOut: 'power2.out',
  
  // Exponential luxury decel
  expoOut: 'expo.out',
  
  // CSS cubic-bezier strings for CSS transitions
  css: {
    editorialOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
    cinematicInOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
    magnetic: 'cubic-bezier(0.25, 1, 0.5, 1)',
  },
} as const;
