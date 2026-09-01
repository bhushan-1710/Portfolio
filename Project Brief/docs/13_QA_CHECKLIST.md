# 13 — QA Checklist

## Build
- [ ] `npm run build`
- [ ] no TypeScript errors
- [ ] no console errors
- [ ] no missing assets

## 3D
- [ ] hero geometry loads
- [ ] custom GLSL compiles
- [ ] shader follows progress states
- [ ] CatmullRom camera path works
- [ ] look-at behavior works
- [ ] resize works

## Scroll
- [ ] Lenis works
- [ ] official GSAP/ScrollTrigger integration is used
- [ ] one canonical progress value exists
- [ ] progress remains 0–1
- [ ] no duplicate RAF
- [ ] cleanup works

## Performance
- [ ] DPR capped
- [ ] PerformanceMonitor active
- [ ] quality degradation works
- [ ] mobile postprocessing disabled
- [ ] no `setState` in `useFrame`
- [ ] no unnecessary frame-time allocations
- [ ] draw calls and geometry remain reasonable

## Responsive
- [ ] desktop
- [ ] tablet
- [ ] mobile
- [ ] mobile scene is intentionally composed, not merely scaled

## Accessibility
- [ ] keyboard navigation
- [ ] visible focus
- [ ] semantic markup
- [ ] contrast
- [ ] reduced motion
- [ ] meaningful alt text

## Content
- [ ] no lorem ipsum
- [ ] no invented clients
- [ ] no fabricated metrics
- [ ] no fake testimonials
- [ ] all `[REPLACE]` values intentionally resolved or deliberately retained

## Design
- [ ] no gradients
- [ ] no purple/blue atmosphere
- [ ] no particles/starfield
- [ ] no cursor blob/ring
- [ ] no glassmorphism
- [ ] no bento grid
- [ ] no typewriter hero
- [ ] no universal fade/stagger
- [ ] no stock photography
- [ ] no decorative effect without purpose

## AI-slop test

Ask:

> Could this be mistaken for an AI-generated portfolio?

If yes, identify the exact visual patterns causing that impression and redesign them.

## Verification rule

Never claim a test passed unless it was actually performed.
