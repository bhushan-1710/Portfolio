# AGENTS.md — Systems Portfolio

## Mission
Build a precise, art-directed 3D portfolio for structured digital work. It should feel like
an engineering drafting table, architectural documentation, industrial design system, and
creative-technology studio—not a generic 3D portfolio.

## Mandatory workflow
1. Read `docs/00_PROJECT_BRIEF.md` first.
2. Read the relevant specification before implementing that subsystem.
3. Do not scaffold a generic portfolio and retrofit the design later.
4. Complete the creative approval gate before implementation.
5. Never invent portfolio facts. Use `[REPLACE]` for missing information.
6. Maintain one canonical normalized scroll progress value: `0 → 1`.
7. GSAP/ScrollTrigger owns scroll orchestration; R3F consumes progress in `useFrame`.
8. Lenis must use the official GSAP/ScrollTrigger integration pattern.
9. The signature hero material must be authored in custom GLSL.
10. Test before claiming completion.

## Hard visual prohibitions
Never use:
- `MeshDistortMaterial`, `MeshWobbleMaterial`, or Drei artistic materials
- purple/blue gradients or gradient text
- particle/starfield backgrounds
- mouse-parallax particle systems
- glassmorphism or decorative backdrop blur
- custom cursor blobs/rings
- universal fade-up + stagger
- typewriter hero text
- bento-grid skill/service cards
- stock photography
- lorem ipsum
- fabricated clients, metrics, testimonials, awards, credentials, or outcomes

## Design discipline
Every animation, annotation, line, UI element, and visual effect must communicate something.
Reject decorative effects that do not strengthen the concept.

## Performance
Target 60fps on a mid-tier laptop.
- Cap DPR around 1.5–2.
- Use `PerformanceMonitor` and quality degradation.
- Disable postprocessing below the mobile breakpoint.
- Avoid `setState` in `useFrame`.
- Avoid scroll-driven React rerenders.
- Avoid duplicate RAF loops.
- Keep draw calls, geometry, textures, and fragment work controlled.

## Accessibility
Respect `prefers-reduced-motion` with a meaningful static hero fallback.
Maintain semantic DOM, keyboard navigation, visible focus, contrast, and meaningful alt text.

## Content integrity
Do not fabricate credibility. Missing information must remain `[REPLACE]`.

## Architecture rules
Keep these boundaries:
- `Scene/` = R3F and 3D rendering
- `sections/` = DOM composition
- `hooks/` = orchestration/state bridges
- `content/` = portfolio data
- `ui/` = restrained technical interface
- `styles/` = design tokens and global styling
- `docs/` = source of truth

Do not create abstractions without a concrete need.

## Implementation gate
Before writing application code, propose:
1. hero object
2. shader behavior
3. camera spline
4. station composition
5. accent color
6. typography
7. material language
8. motion language
9. UI language
10. performance tradeoffs

Wait for approval.
