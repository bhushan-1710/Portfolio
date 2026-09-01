/**
 * config/performance.ts
 * Performance budget configuration.
 */

export const PERFORMANCE_CONFIG = {
  /** DPR cap on HIGH tier (desktop standard) */
  DPR_HIGH: 1.5,
  /** DPR cap on MEDIUM tier (degraded desktop) */
  DPR_MEDIUM: 1.25,
  /** DPR cap on LOW tier (heavily degraded) */
  DPR_LOW: 1.0,
  /** DPR cap on mobile */
  DPR_MOBILE: 1.0,

  /** PerformanceMonitor: fps below this triggers degradation */
  FPS_THRESHOLD_LOW: 50,
  /** PerformanceMonitor: fps above this triggers upgrade attempt */
  FPS_THRESHOLD_HIGH: 58,

  /** Mobile breakpoint (px) */
  MOBILE_BREAKPOINT: 768,
  /** Tablet breakpoint (px) */
  TABLET_BREAKPOINT: 1024,
};

/** Explode scale magnitude for the Kinematic Compiler */
export const LAYER_EXPLODE_DISTANCE = 0.55;

/** Accent color as a vec3 for GLSL */
export const ACCENT_COLOR_VEC3 = [0.784, 0.333, 0.239] as const; // #C8553D
