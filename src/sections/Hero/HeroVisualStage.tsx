/**
 * sections/Hero/HeroVisualStage.tsx
 *
 * Multi-Format Hero Visual Stage
 *
 * Provides a unified visual stage on the right side of the hero, supporting:
 *   1. GLB/GLTF WebGL Scene (when /3d/studio-diorama.glb is present)
 *   2. Cinematic Motion Video (when /video/hero-motion.mp4 is present)
 *   3. Cinematic Scroll-Driven Visual Sequence (Interface Artifact → Workspace → Architecture)
 */

import { useState, useEffect, useRef } from 'react';
import type { MutableRefObject } from 'react';
import { HeroVisualSequence } from './sequence/HeroVisualSequence';
import styles from './HeroVisualStage.module.css';

interface HeroVisualStageProps {
  progressRef: MutableRefObject<number>;
  reducedMotion?: boolean;
}

export function HeroVisualStage({
  progressRef,
  reducedMotion = false,
}: HeroVisualStageProps) {
  const [videoAvailable, setVideoAvailable] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Check for pre-rendered video availability
  useEffect(() => {
    fetch('/video/hero-motion.mp4', { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        setVideoAvailable(res.ok && !contentType.includes('text/html'));
      })
      .catch(() => setVideoAvailable(false));
  }, []);

  // Video scroll synchronization if video is active
  useEffect(() => {
    if (!videoAvailable || reducedMotion) return;

    let rafId: number;
    const syncVideo = () => {
      if (videoRef.current && !isNaN(videoRef.current.duration)) {
        const p = Math.max(0, Math.min(1, progressRef.current));
        videoRef.current.playbackRate = 1.0 + p * 0.5;
      }
      rafId = requestAnimationFrame(syncVideo);
    };

    rafId = requestAnimationFrame(syncVideo);
    return () => cancelAnimationFrame(rafId);
  }, [videoAvailable, reducedMotion, progressRef]);

  // Mode 1: Pre-rendered Cinematic Motion Video
  if (videoAvailable) {
    return (
      <div className={styles.stageContainer}>
        <div className={styles.videoFrame}>
          <video
            ref={videoRef}
            src="/video/hero-motion.mp4"
            autoPlay
            loop
            muted
            playsInline
            className={styles.videoPlayer}
            aria-label="Art-directed 3D studio motion sequence"
          />
        </div>
      </div>
    );
  }

  // Mode 2: Cinematic Scroll-Driven Visual Sequence
  return (
    <div className={styles.stageContainer}>
      <HeroVisualSequence
        progressRef={progressRef}
        reducedMotion={reducedMotion}
      />
    </div>
  );
}
