// compiler.frag.glsl
// Custom GLSL Fragment Shader for Kinetic Editorial Sculpture.
// Features physical matte lacquer and satin terracotta ceramic finishes:
//   - Shell Outer: Deep Charcoal Ink (#141720) with matte eggshell light response
//   - Shell Inner Cavity: Soft Bone Ivory (#FAF6F0)
//   - Core Prism: Physical Satin Terracotta (#E85A3C) — Non-emissive, illuminated by gallery light

precision highp float;

uniform float uProgress;         // Canonical scroll progress 0→1
uniform float uTime;             // Temporal clock
uniform vec3  uAccent;           // Terracotta signature (#E85A3C)
uniform vec2  uResolution;       // Screen resolution
uniform float uPixelRatio;       // Render pixel ratio

varying vec3  vWorldPos;
varying vec3  vRestPos;
varying vec3  vNormal;
varying vec2  vUv;
varying float vComponentType;

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);

  // ─────────────────────────────────────────────────────────────
  // 1. GALLERY STUDIO LIGHTING MODEL
  // High warm daylight key + soft cream ambient fill + edge catch
  // ─────────────────────────────────────────────────────────────
  vec3 LKey  = normalize(vec3(3.8, 5.2, 3.2));
  vec3 LFill = normalize(vec3(-3.2, 1.8, -1.8));

  float NdotKey  = max(dot(N, LKey), 0.0);
  float NdotFill = max(dot(N, LFill), 0.0);

  // Subtle Fresnel edge definition for tactile silhouette legibility
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2);

  // ─────────────────────────────────────────────────────────────
  // 2. PHYSICAL MATERIAL ASSIGNMENT (2 Strict Material Families)
  // ─────────────────────────────────────────────────────────────
  vec3 baseColor;
  float roughness;
  float specularStrength;

  // 01 & 02: MONOLITH ANCHOR & CANTILEVER WING (Matte Lacquer Finish)
  if (vComponentType < 1.5) {
    // Interior facing reveals receive soft bone tone (#FAF6F0)
    bool isInteriorCavity = abs(vRestPos.x) < 0.22 && abs(vRestPos.z) < 0.18;
    if (isInteriorCavity) {
      baseColor = vec3(0.96, 0.945, 0.92); // Bone Ivory
      roughness = 0.70;
      specularStrength = 0.08;
    } else {
      baseColor = vec3(0.078, 0.090, 0.125); // Deep Charcoal Ink (#141720)
      roughness = 0.65;
      specularStrength = 0.12;
    }
  }
  // 03: TERRACOTTA CORE PRISM (Satin Ceramic Finish — Physical & Non-Emissive)
  else {
    baseColor = vec3(0.910, 0.353, 0.235); // Radiant Terracotta (#E85A3C)
    roughness = 0.38;
    specularStrength = 0.28;
  }

  // ─────────────────────────────────────────────────────────────
  // 3. SHADING & SURFACE INTEGRATION
  // ─────────────────────────────────────────────────────────────
  // Diffuse response
  vec3 diffuse = baseColor * (NdotKey * 0.85 + NdotFill * 0.32 + 0.18);

  // Soft planar specular catch on bevels and satin core facets
  vec3 H = normalize(LKey + V);
  float spec = pow(max(dot(N, H), 0.0), mix(32.0, 10.0, roughness)) * specularStrength;
  vec3 specular = vec3(spec);

  // Subtle natural rim definition
  vec3 rim = vec3(0.96, 0.94, 0.90) * fresnel * 0.12;

  vec3 finalColor = diffuse + specular + rim;

  gl_FragColor = vec4(finalColor, 1.0);
}
