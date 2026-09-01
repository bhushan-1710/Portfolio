/**
 * scene/PerformanceManager.tsx
 * Wraps R3F PerformanceMonitor from @react-three/drei.
 * Triggers controlled quality degradation/upgrade based on FPS.
 */

import { PerformanceMonitor } from '@react-three/drei';
import { PERFORMANCE_CONFIG } from '../config/performance';

interface PerformanceManagerProps {
  onDegrade: () => void;
  onUpgrade: () => void;
  children: React.ReactNode;
}

export function PerformanceManager({ onDegrade, onUpgrade, children }: PerformanceManagerProps) {
  return (
    <PerformanceMonitor
      factor={1}
      threshold={0.1}
      bounds={(refreshrate) => [
        refreshrate > 90 ? PERFORMANCE_CONFIG.FPS_THRESHOLD_HIGH : PERFORMANCE_CONFIG.FPS_THRESHOLD_LOW * 0.8,
        refreshrate > 90 ? refreshrate * 0.97 : PERFORMANCE_CONFIG.FPS_THRESHOLD_HIGH,
      ]}
      onDecline={onDegrade}
      onIncline={onUpgrade}
    >
      {children}
    </PerformanceMonitor>
  );
}
