/**
 * scene/GLTFStudioViewer.tsx
 *
 * Production Asset-First GLB/GLTF 3D Viewer & Animation Controller
 *
 * Dedicated to loading authored 3D models (e.g. `/3d/studio-diorama.glb`),
 * supporting:
 *   - Draco compression decoding
 *   - Embedded animation clip playback synchronized with scroll progress
 *   - Real-time PBR material calibration & shadow casting
 *   - Automatic GPU resource disposal on unmount
 *   - Graceful fallback state if the production 3D asset is not yet provided
 */

import { Component, useRef, useEffect, useMemo, useState } from 'react';
import type { ReactNode, MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, useAnimations } from '@react-three/drei';
import { Group, Mesh, MeshStandardMaterial, Material } from 'three';
import type { QualityTier } from '../types';

interface GLTFStudioViewerProps {
  url?: string;
  progressRef: MutableRefObject<number>;
  reducedMotion?: boolean;
  tier?: QualityTier;
  onLoadStatus?: (loaded: boolean) => void;
}

/**
 * Robust Error Boundary to catch any GLTF parsing issues
 */
class ModelErrorBoundary extends Component<
  { children: ReactNode; fallback?: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback?: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully catch GLTF loading failures
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

/**
 * Inner component that executes useGLTF inside an error/suspense boundary
 */
function ModelContent({
  url,
  progressRef,
  reducedMotion,
  onLoaded,
}: {
  url: string;
  progressRef: MutableRefObject<number>;
  reducedMotion: boolean;
  onLoaded: () => void;
}) {
  const groupRef = useRef<Group>(null);
  const gltf = useGLTF(url);
  const { actions, names } = useAnimations(gltf.animations, groupRef);

  useEffect(() => {
    onLoaded();
  }, [onLoaded]);

  // Setup shadow casting and material optimization across all sub-meshes
  useMemo(() => {
    if (!gltf.scene) return;
    gltf.scene.traverse((child) => {
      if ((child as Mesh).isMesh) {
        const mesh = child as Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if (mesh.material) {
          const mat = mesh.material as MeshStandardMaterial;
          if (mat.roughness !== undefined) {
            mat.envMapIntensity = 0.85;
          }
        }
      }
    });
  }, [gltf.scene]);

  // Scroll synchronization with animation mixer and model transforms
  useFrame(() => {
    const group = groupRef.current;
    if (!group) return;

    const p = Math.max(0, Math.min(1, progressRef.current));

    if (reducedMotion) {
      group.position.set(0, 0, 0);
      group.rotation.set(0, 0, 0);
      return;
    }

    // Choreographed scroll-driven transforms
    if (p < 0.25) {
      // 0-25%: Hero establishing framing
      const t = p / 0.25;
      group.position.y = -t * 0.05;
      group.rotation.y = t * 0.08;
    } else if (p < 0.65) {
      // 25-65%: Subtle camera/model glide
      const t = (p - 0.25) / 0.4;
      group.position.y = -0.05 - t * 0.12;
      group.rotation.y = 0.08 + Math.sin(t * Math.PI) * 0.15;
    } else {
      // 65-100%: Smooth transition toward project archive
      const t = (p - 0.65) / 0.35;
      group.position.y = -0.17 - t * 0.2;
      group.rotation.y = 0.08 * (1 - t);
    }

    // Scrub primary animation clip if present
    if (names.length > 0 && actions[names[0]]) {
      const action = actions[names[0]];
      if (action) {
        action.play();
        action.paused = true;
        const duration = action.getClip().duration;
        action.time = p * duration;
      }
    }
  });

  // Dispose geometries and materials on unmount
  useEffect(() => {
    return () => {
      gltf.scene?.traverse((child) => {
        if ((child as Mesh).isMesh) {
          const mesh = child as Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m: Material) => m.dispose());
          } else if (mesh.material) {
            mesh.material.dispose();
          }
        }
      });
    };
  }, [gltf]);

  return (
    <group ref={groupRef} dispose={null}>
      <primitive object={gltf.scene} />
    </group>
  );
}

export function GLTFStudioViewer({
  url = '/3d/studio-diorama.glb',
  progressRef,
  reducedMotion = false,
  onLoadStatus,
}: GLTFStudioViewerProps) {
  const [assetExists, setAssetExists] = useState(false);

  useEffect(() => {
    // Check if file exists and is NOT returning SPA HTML index fallback
    fetch(url, { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        // If content-type is HTML or not ok, the file doesn't exist yet
        if (res.ok && !contentType.includes('text/html')) {
          setAssetExists(true);
          onLoadStatus?.(true);
        } else {
          setAssetExists(false);
          onLoadStatus?.(false);
        }
      })
      .catch(() => {
        setAssetExists(false);
        onLoadStatus?.(false);
      });
  }, [url, onLoadStatus]);

  if (!assetExists) {
    return null;
  }

  return (
    <ModelErrorBoundary fallback={null}>
      <ModelContent
        url={url}
        progressRef={progressRef}
        reducedMotion={reducedMotion}
        onLoaded={() => onLoadStatus?.(true)}
      />
    </ModelErrorBoundary>
  );
}
