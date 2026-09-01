/**
 * sections/Hero/sequence/VisualState01.tsx
 *
 * State 01 — Interface Artifact (Scroll progress: 0.00 → 0.32)
 *
 * Hosts the Automatic Featured Project Rotator cycling through completed featured work.
 */

import { FeaturedProjectRotator } from '../FeaturedProjectRotator';
import { FEATURED_PROJECTS } from '../../../content/portfolio';

interface VisualState01Props {
  reducedMotion?: boolean;
}

export function VisualState01({ reducedMotion = false }: VisualState01Props) {
  return (
    <FeaturedProjectRotator
      projects={FEATURED_PROJECTS}
      reducedMotion={reducedMotion}
    />
  );
}
