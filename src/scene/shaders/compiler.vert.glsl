// compiler.vert.glsl
// Custom GLSL Vertex Shader for Kinetic Editorial Sculpture.
// Drives 3-Act mechanical transformation strictly from canonical scroll progress (uProgress 0→1):
//   ACT I  (0.00 → 0.15): CLOSED  — Unified sculpture, narrow negative-space slit.
//   ACT II (0.15 → 0.55): FOLD    — Cantilever wing pivots outward 35°, opening the central window.
//   ACT III(0.55 → 1.00): REVEAL  — Terracotta core elevates +0.85 and tilts into gallery light; docks.

uniform float uProgress;         // Canonical scroll progress 0→1
uniform float uTime;             // Zero when reduced motion

attribute float aComponentType;  // 0.0: Monolith Anchor, 1.0: Cantilever Wing, 2.0: Terracotta Core
attribute vec3  aHingePivot;     // Hinge axis location for wing rotation
attribute vec3  aLiftVector;     // Elevation vector for core reveal

varying vec3  vWorldPos;
varying vec3  vRestPos;
varying vec3  vNormal;
varying vec2  vUv;
varying float vComponentType;

// Rodrigues rotation formula around an arbitrary unit axis
vec3 rotateAxis(vec3 v, vec3 axis, float angle) {
  vec3 a = normalize(axis);
  float s = sin(angle);
  float c = cos(angle);
  return v * c + cross(a, v) * s + a * dot(a, v) * (1.0 - c);
}

void main() {
  vUv            = uv;
  vComponentType = aComponentType;
  vRestPos       = position;

  float p = clamp(uProgress, 0.0, 1.0);

  vec3 pos  = position;
  vec3 norm = normal;

  // ─────────────────────────────────────────────────────────────
  // ACT II — FOLD (Cantilever Wing Pivot: aComponentType == 1.0)
  // Wing rotates outward around its vertical hinge axis
  // ─────────────────────────────────────────────────────────────
  if (aComponentType > 0.5 && aComponentType < 1.5) {
    // Smooth parametric easing for fold progression (0.15 → 0.55)
    float foldProgress = smoothstep(0.12, 0.52, p);
    float pivotAngle   = foldProgress * 0.62; // ~35.5 degrees

    vec3 localPos = pos - aHingePivot;
    pos  = rotateAxis(localPos, vec3(0.0, 1.0, 0.0), pivotAngle) + aHingePivot;
    norm = rotateAxis(norm, vec3(0.0, 1.0, 0.0), pivotAngle);
  }

  // ─────────────────────────────────────────────────────────────
  // ACT III — REVEAL (Terracotta Core Elevation: aComponentType == 2.0)
  // Core elevates along liftVector and tilts forward
  // ─────────────────────────────────────────────────────────────
  if (aComponentType > 1.5) {
    // Reveal progression (0.45 → 0.85)
    float revealProgress = smoothstep(0.40, 0.82, p);
    
    // Vertical translation and forward push
    pos += aLiftVector * revealProgress;

    // Subtle 8-degree forward pitch to catch key gallery light
    float tiltAngle = revealProgress * 0.14;
    pos  = rotateAxis(pos, vec3(1.0, 0.0, 0.0), tiltAngle);
    norm = rotateAxis(norm, vec3(1.0, 0.0, 0.0), tiltAngle);
  }

  // ─────────────────────────────────────────────────────────────
  // COMPUTATION & PROJECTION
  // ─────────────────────────────────────────────────────────────
  vec4 worldPos = modelMatrix * vec4(pos, 1.0);
  vWorldPos     = worldPos.xyz;
  vNormal       = normalize(normalMatrix * norm);

  gl_Position   = projectionMatrix * viewMatrix * worldPos;
}
