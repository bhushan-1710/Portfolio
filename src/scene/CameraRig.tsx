/**
 * scene/CameraRig.tsx
 * Reads the canonical scroll progress ref and samples both splines
 * to set camera position and look-at target each frame.
 * No props dependencies on React state — all updates happen in useFrame.
 */

import { useFrame, useThree } from '@react-three/fiber';
import type { MutableRefObject } from 'react';
import { Vector3 } from 'three';
import { cameraSpline, lookAtSpline } from './spline/cameraPath';

interface CameraRigProps {
  progressRef: MutableRefObject<number>;
  reducedMotion?: boolean;
}

const _cameraPos = new Vector3();
const _lookAtTarget = new Vector3();

export function CameraRig({ progressRef, reducedMotion = false }: CameraRigProps) {
  const { camera } = useThree();

  useFrame(() => {
    if (reducedMotion) {
      cameraSpline.getPointAt(0, _cameraPos);
      lookAtSpline.getPointAt(0, _lookAtTarget);
      camera.position.copy(_cameraPos);
      camera.lookAt(_lookAtTarget);
      return;
    }

    const p = Math.max(0, Math.min(1, progressRef.current));
    cameraSpline.getPointAt(p, _cameraPos);
    lookAtSpline.getPointAt(p, _lookAtTarget);
    camera.position.copy(_cameraPos);
    camera.lookAt(_lookAtTarget);
  });

  return null;
}
