# 03 — 3D System

## Role of 3D

The 3D scene is the portfolio's central metaphor. It must make the work feel
structured, inspectable, and constructed.

## Primary object

**The Kinematic Compiler** — a precision-engineered 4-stage modular compilation and execution pipeline.

## Meaning

Represents structured digital builds and automation systems: taking disarticulated, discrete operational stages (Intake → Transformation → Optimization → Output) and compiling them into an interlocked, high-throughput execution unit.

## Geometry strategy

Four distinct modular stages keyed along guided structural axes:
- **Stage 01 — Intake / Ingestion**: Rectilinear input boundary block with interface bevels and ingestion port cutouts.
- **Stage 02 — Transformation Engine**: Primary computational core with internal data conduit channels.
- **Stage 03 — Optimization / Verification Gate**: Precision tolerance mating block with verification notch registers.
- **Stage 04 — Output / Runtime Unit**: Base foundation plinth and runtime emission manifold.

Merged into a single `BufferGeometry` with custom vertex attributes:
- `aStageIndex` (float 0..3)
- `aStageDir` (vec3 axial translate direction vector)
- `aBary` (vec3 barycentric coordinates for wireframe rendering)
- `aSeamCoord` (float coordinate for resolved seam identification)

## State A — construction (p = 0.0)

The 4 stages are physically disarticulated and suspended along their respective offset axes. The object is rendered primarily as clean, structural wireframe line cages with exposed internal channel geometry.

## State B — transition (p = 0.15 → 0.85)

As the user scrolls, the stages slide deterministically along precision registration vectors toward the center, keying into their matching joint mates. The wireframe fades as diffuse solid surface tone emerges.

## State C — resolved (p = 1.0)

A unified, interlocked execution system. Critically, **the resolved state is NOT a generic opaque monolith**:
- All four stages remain distinctly legible through fine recessed seam lines (0.015 world units).
- Internal routing channels and registration marks remain visible across module junctions.
- A single horizontal terracotta calibration datum line spans the unified assembly.

## Material

Custom GLSL signature material.

Forbidden:
- MeshDistortMaterial
- MeshWobbleMaterial
- Drei artistic materials
- generic liquid/hologram treatments

## Lighting
[REPLACE]

Keep lighting monochrome and restrained.

## Scene budget

Prefer:
- one primary hero object
- minimal draw calls
- efficient geometry
- limited textures
- capped DPR
- no effect that exists only for spectacle
