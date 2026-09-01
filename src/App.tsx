/**
 * App.tsx
 * Root application component for Motion-First Digital Portfolio.
 *
 * Composes:
 *   - Fixed R3F Canvas (alpha transparent over warm cream foundation)
 *   - Scrollable DOM Journey (Hero → About → Work → Services → Process → Contact)
 *   - Floating Header Navigation
 *
 * Scroll data flow:
 *   Lenis → GSAP ScrollTrigger → progressRef → R3F useFrame & Camera Spline
 */

import { Canvas } from '@react-three/fiber';
import { Scene } from './scene/Scene';
import { Hero } from './sections/Hero/Hero';
import { About } from './sections/About/About';
import { Work } from './sections/Work/Work';
import { Services } from './sections/Services/Services';
import { Process } from './sections/Process/Process';
import { Contact } from './sections/Contact/Contact';
import { Nav } from './ui/Nav';
import { useLenis } from './hooks/useLenis';
import { useScrollProgress } from './hooks/useScrollProgress';
import { useStation } from './hooks/useStation';
import { useReducedMotion } from './hooks/useReducedMotion';
import { usePerformanceTier } from './hooks/usePerformanceTier';
import { PERFORMANCE_CONFIG } from './config/performance';

export function App() {
  const reducedMotion = useReducedMotion();
  const { tier, degrade, upgrade } = usePerformanceTier();
  const progressRef = useScrollProgress();
  const { updateStation } = useStation(progressRef);

  useLenis({
    progressRef,
    onProgressUpdate: updateStation,
    reducedMotion,
  });

  // DPR cap: dynamically mapped to active performance tier
  const dprMap: Record<typeof tier, [number, number]> = {
    HIGH: [1, PERFORMANCE_CONFIG.DPR_HIGH],
    MEDIUM: [1, PERFORMANCE_CONFIG.DPR_MEDIUM],
    LOW: [1, PERFORMANCE_CONFIG.DPR_LOW],
    MOBILE: [PERFORMANCE_CONFIG.DPR_MOBILE, PERFORMANCE_CONFIG.DPR_MOBILE],
  };
  const dpr = dprMap[tier];

  return (
    <>
      {/* Fixed 3D canvas — behind all DOM shots */}
      <div className="canvas-wrapper" aria-hidden="true">
        <Canvas
          dpr={dpr}
          camera={{ fov: 45, near: 0.1, far: 50 }}
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <Scene
            progressRef={progressRef}
            reducedMotion={reducedMotion}
            tier={tier}
            onDegrade={degrade}
            onUpgrade={upgrade}
          />
        </Canvas>
      </div>

      {/* Floating navigation header */}
      <Nav />

      {/* Editorial DOM Journey */}
      <main className="dom-content" aria-label="Digital Portfolio Journey">
        <a href="#about" className="sr-only">
          Skip to profile and capabilities
        </a>

        <Hero progressRef={progressRef} reducedMotion={reducedMotion} />
        <About reducedMotion={reducedMotion} />
        <Work reducedMotion={reducedMotion} />
        <Services reducedMotion={reducedMotion} />
        <Process reducedMotion={reducedMotion} />
        <Contact reducedMotion={reducedMotion} />
      </main>
    </>
  );
}
