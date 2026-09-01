/**
 * ui/StationIndicator.tsx
 * Fixed UI element showing the current station number.
 * Positioned upper-right. Updates reactively on station change.
 * No animation — state changes are instantaneous.
 */

import type { StationIndex } from '../types';
import { STATIONS } from '../config/stations';

interface StationIndicatorProps {
  stationIndex: StationIndex;
}

export function StationIndicator({ stationIndex }: StationIndicatorProps) {
  const current = STATIONS[stationIndex]?.label ?? '01';
  const total = STATIONS.length.toString().padStart(2, '0');

  return (
    <aside className="station-indicator" aria-live="polite" aria-label={`Station ${current} of ${total}`}>
      <span className="type-mono-sm station-indicator__label">
        [{current} // {total}]
      </span>
    </aside>
  );
}
