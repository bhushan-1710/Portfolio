/**
 * motion/motionConfig.ts
 *
 * Central configuration for the portfolio's editorial motion system.
 * Character: Cinematic, weighted, physical, restrained.
 */

export const MOTION_CONFIG = {
  // Reveal timing tokens
  REVEAL_DURATION: 0.9,
  REVEAL_DURATION_HERO: 1.1,
  REVEAL_DURATION_FAST: 0.65,
  REVEAL_STAGGER: 0.08,
  REVEAL_STAGGER_FAST: 0.05,

  // Parallax constraints
  MAX_PARALLAX_Y: 30, // max px displacement for subtle depth
  HERO_DRIFT_X: 18,   // max px horizontal drift
  HERO_DRIFT_Y: 22,   // max px vertical drift
  HERO_SCALE_MAX: 1.035, // subtle scale increase

  // Scroll velocity distortion limits
  VELOCITY_MAX_SKEW: 0.5, // max ±0.5 deg (subliminal)
  VELOCITY_DAMPING: 0.85,

  // Magnetic cursor interaction (desktop only)
  MAGNETIC_DISTANCE: 45, // px radius around button center
  MAGNETIC_MAX_OFFSET: 6, // max px translation (4–8px)
  MAGNETIC_DAMPING: 0.2,

  // Breakpoints
  MOBILE_BREAKPOINT: 768,
} as const;
