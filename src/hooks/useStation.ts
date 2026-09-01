/**
 * hooks/useStation.ts
 * Derives the active shot from the canonical scroll progress ref.
 * Returns both state (for UI/Nav updates) and ref (hot path).
 */

import { useRef, useState } from 'react';
import type { ShotIndex } from '../types';
import { SHOTS } from '../config/stations';

export function useStation(_progressRef?: unknown) {
  const [stationIndex, setStationIndex] = useState<ShotIndex>(0);
  const stationRef = useRef<ShotIndex>(0);

  // Called from the scroll update path — derive shot from progress
  const updateStation = (progress: number) => {
    let current: ShotIndex = 0;
    for (let i = 0; i < SHOTS.length; i++) {
      if (progress >= SHOTS[i].rangeStart) {
        current = i as ShotIndex;
      }
    }
    if (stationRef.current !== current) {
      stationRef.current = current;
      setStationIndex(current);
    }
  };

  return { stationIndex, stationRef, updateStation };
}
