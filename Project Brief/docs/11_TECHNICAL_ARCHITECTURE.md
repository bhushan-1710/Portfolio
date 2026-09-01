# 11 — Technical Architecture

## Layer model

### DOM
Responsible for semantic content, navigation, project information, and accessibility.

### R3F
Responsible for the visual scene, camera, geometry, shader, lighting, and frame rendering.

### Scroll controller
Responsible for Lenis, GSAP/ScrollTrigger, and the canonical normalized progress value.

### Content
Responsible for real portfolio data.

## Data flow

Scroll input
→ Lenis
→ ScrollTrigger
→ canonical progress ref
→ R3F `useFrame`
→ camera spline + shader uniforms + station derivation

## Suggested structure

```text
src/
├── main.tsx
├── App.tsx
├── config/
├── content/
├── hooks/
├── scene/
│   ├── Scene.tsx
│   ├── CameraRig.tsx
│   ├── HeroObject.tsx
│   ├── SceneLighting.tsx
│   ├── PerformanceManager.tsx
│   ├── geometry/
│   ├── spline/
│   └── shaders/
├── sections/
│   ├── Hero/
│   ├── Work/
│   ├── Process/
│   └── Contact/
├── ui/
├── styles/
└── types/
```

## Rules

- Do not put DOM content inside the R3F scene.
- Do not put ScrollTrigger logic into every section.
- Do not make React state the high-frequency animation transport.
- Do not hardcode project content into presentation components.
- Do not create abstractions without a concrete reuse case.
- Keep shader source separate from React components.
- Keep configuration and content centralized.

## Cleanup

All event listeners, ScrollTriggers, Lenis instances, and resources must be cleaned up.
