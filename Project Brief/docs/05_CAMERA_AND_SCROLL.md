# 05 — Camera & Scroll

## Single-source principle

The experience has one canonical normalized progress value:

`0 → 1`

## Data flow

Lenis
→ GSAP
→ ScrollTrigger
→ normalized progress
→ R3F `useFrame`
→ camera + shader + station state

## Camera path

Use `CatmullRomCurve3`.

Sample the curve with normalized progress.
Use controlled look-at targets rather than hardcoding independent camera resets.

## Stations

### 01 — Hero
Range: `0.00 → 0.22`
Composition: Front-left oblique axonometric view elevated above Stage 01 & Stage 02.
Purpose: ASSEMBLE — observe all 4 separated compilation stages floating in axial registration at `p=0`.

### 02 — Work
Range: `0.22 → 0.48`
Composition: Side-oblique camera position shifted left, looking closely at the mating junction between Stage 02 (Transformation) and Stage 03 (Optimization).
Purpose: REGISTER — inspect modular interface tolerances as work items are presented on the right half of the screen.

### 03 — Process
Range: `0.48 → 0.72`
Composition: High overhead-oblique plan view inspecting internal data channels and notch registers across all four stages as they key together.
Purpose: SEQUENCE — step through execution pipeline methodology.

### 04 — Contact
Range: `0.72 → 1.00`
Composition: Grounded, direct frontal elevation view of the completed, interlocked Kinematic Compiler.
Purpose: SETTLE — final resolved state with distinct seam lines and calibration datum mark.

Ranges may be tuned after visual testing.

## Camera feel

The camera should feel like controlled inspection.

Avoid:
- rollercoaster movement
- unnecessary spins
- abrupt zooms
- random drift
- section-by-section camera resets

## Scroll rules

Do not create competing timelines.

GSAP/ScrollTrigger owns scroll orchestration.
R3F consumes progress in `useFrame`.

## Lenis

Use Lenis with the official GSAP/ScrollTrigger integration pattern.
Do not build a second manual RAF synchronization system that competes with it.
