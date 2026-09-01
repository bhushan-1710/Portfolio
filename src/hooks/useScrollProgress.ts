/**
 * hooks/useScrollProgress.ts
 * Creates and returns the canonical normalized scroll progress ref (0→1).
 * This ref is the single source of truth consumed by R3F in useFrame.
 * It is a ref, NOT React state, to avoid re-renders on every scroll frame.
 */

import { useRef } from 'react';

export function useScrollProgress() {
  const progressRef = useRef<number>(0);
  return progressRef;
}
