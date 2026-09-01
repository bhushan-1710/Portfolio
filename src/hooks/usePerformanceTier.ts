/**
 * hooks/usePerformanceTier.ts
 * Exposes a quality tier ref for use in shader/geometry degradation.
 * The actual PerformanceMonitor component drives this via a callback.
 */

import { useRef, useState } from 'react';
import type { QualityTier } from '../types';
import { PERFORMANCE_CONFIG } from '../config/performance';

export function usePerformanceTier() {
  const [tier, setTier] = useState<QualityTier>(() => {
    if (typeof window === 'undefined') return 'HIGH';
    return window.innerWidth < PERFORMANCE_CONFIG.MOBILE_BREAKPOINT ? 'MOBILE' : 'HIGH';
  });

  const tierRef = useRef<QualityTier>(tier);

  const degrade = () => {
    const next: Record<QualityTier, QualityTier> = {
      HIGH: 'MEDIUM',
      MEDIUM: 'LOW',
      LOW: 'MOBILE',
      MOBILE: 'MOBILE',
    };
    const nextTier = next[tierRef.current];
    tierRef.current = nextTier;
    setTier(nextTier);
  };

  const upgrade = () => {
    const prev: Record<QualityTier, QualityTier> = {
      HIGH: 'HIGH',
      MEDIUM: 'HIGH',
      LOW: 'MEDIUM',
      MOBILE: 'MOBILE',
    };
    const prevTier = prev[tierRef.current];
    tierRef.current = prevTier;
    setTier(prevTier);
  };

  return { tier, tierRef, degrade, upgrade };
}
