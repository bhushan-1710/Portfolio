# 08 — Performance Specification

## Target

60fps on a mid-tier laptop.

## Budget philosophy

Spend performance on the signature object and camera experience—not decorative effects.

## Rendering

DPR cap: approximately 1.5–2.
Use adaptive quality when sustained performance pressure is detected.

## PerformanceMonitor

Use R3F `PerformanceMonitor` to trigger controlled degradation.

## Quality tiers

### HIGH
Approved desktop scene.

### MEDIUM
Reduce DPR and, where necessary, geometry/shader complexity.

### LOW
Further simplify geometry and expensive shader work.

### MOBILE
Disable postprocessing and optional expensive effects.

## Postprocessing

Optional on desktop.
Never essential to the visual identity.
Disabled below the mobile breakpoint.

## React

Avoid:
- `setState` in `useFrame`
- scroll events that cause React renders every frame
- duplicate animation loops
- unnecessary context updates

Prefer:
- refs
- uniforms
- derived values
- memoization

## Memory

Dispose geometries, materials, textures, listeners, ScrollTriggers, and Lenis correctly.

## Tradeoff rule

If an effect threatens the 60fps target, simplify the effect rather than hiding the problem.
Document the tradeoff.
