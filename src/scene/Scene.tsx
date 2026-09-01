/**
 * scene/Scene.tsx
 * Root R3F scene content.
 * Composes lighting, performance manager, camera rig, and production GLTF studio viewer.
 */

import { Suspense } from 'react';
import type { MutableRefObject } from 'react';
import type { QualityTier } from '../types';
import { SceneLighting } from './SceneLighting';
import { CameraRig } from './CameraRig';
import { GLTFStudioViewer } from './GLTFStudioViewer';
import { PerformanceManager } from './PerformanceManager';

interface SceneProps {
  progressRef: MutableRefObject<number>;
  reducedMotion?: boolean;
  tier: QualityTier;
  onDegrade: () => void;
  onUpgrade: () => void;
}

export function Scene({
  progressRef,
  reducedMotion = false,
  tier,
  onDegrade,
  onUpgrade,
}: SceneProps) {
  return (
    <PerformanceManager onDegrade={onDegrade} onUpgrade={onUpgrade}>
      <SceneLighting />
      <CameraRig progressRef={progressRef} reducedMotion={reducedMotion} />
      <Suspense fallback={null}>
        <GLTFStudioViewer
          url="/3d/studio-diorama.glb"
          progressRef={progressRef}
          reducedMotion={reducedMotion}
          tier={tier}
        />
      </Suspense>
    </PerformanceManager>
  );
}
