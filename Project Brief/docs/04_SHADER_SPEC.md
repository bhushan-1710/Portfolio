# 04 — Hero Shader Specification

## Objective

Represent **CONSTRUCTION → RESOLUTION** through one custom GLSL material.

## Concept
Modular Stage Kinematics & Seam Register:
- **Vertex Shader**: Translates each modular stage along its dedicated registration vector `aStageDir * (1.0 - uProgress) * uExplodeDistance`.
- **Fragment Shader**: Blends from dominant barycentric structural wireframe (`p=0`) to solid diffuse material with sharp, recessed seam incisions at module boundaries, conduit channel markings on horizontal faces, and a single terracotta calibration datum mark at `p=1.0`. All four stages remain legibly articulated in the resolved state.

## Uniform contract

- `uProgress` — canonical scroll progress, 0–1
- `uTime` — subtle temporal behavior only
- `uAccent` — approved ink color
- `uResolution` — viewport resolution
- `uPixelRatio` — rendering density

Additional uniforms require justification.

## Vertex responsibilities

- transform geometry
- establish required coordinate spaces
- apply controlled structural transformation
- avoid gratuitous displacement

## Fragment responsibilities

- monochrome base
- structural/wireframe contribution
- construction-to-surface blend
- restrained edge emphasis
- selective accent
- clean final material response

## Progress states

0.00 — construction dominant
0.25 — structure emerging
0.50 — controlled transformation
0.75 — surface dominant
1.00 — resolved system

## Accent rule

The accent is an ink/annotation language, not a glow blanket.
Use it sparingly at meaningful structural boundaries or states.

## Forbidden

- rainbow shading
- liquid distortion
- psychedelic noise
- particle dissolve
- generic hologram effect
- excessive Fresnel
- excessive bloom
- expensive calculations without perceptual value

## Performance

Keep fragment work predictable. Prefer inexpensive math and avoid unnecessary texture
lookups. Document any expensive operation and its visual justification.

## Required explanation

After implementation, document:
- the mathematical model
- what each major GLSL stage does
- how `uProgress` maps to the transformation
- why the effect represents the portfolio concept
