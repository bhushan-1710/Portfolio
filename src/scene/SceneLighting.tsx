/**
 * scene/SceneLighting.tsx
 *
 * Editorial Studio Lighting Setup for Direction 1 ("L'Écran Plissé & Le Prisme"):
 * - High-angle directional warm daylight (upper-left) creating rhythmic shadow ridges across the pleated screen
 * - Warm ambient fill matching the #F5EFE6 cream foundation
 * - Soft fill light illuminating the faceted cobalt prism and terracotta stoneware
 * - Optical facet specular light creating clean daylight glints
 */

export function SceneLighting() {
  return (
    <>
      {/* Primary Key Light — High-angle warm daylight from upper-left */}
      <directionalLight
        position={[-2.5, 6.0, 5.5]}
        intensity={2.2}
        color="#FFF9EE"
        castShadow
      />

      {/* Secondary Soft Fill — Right studio bounce */}
      <directionalLight
        position={[4.0, 3.0, 3.5]}
        intensity={0.75}
        color="#F4EDE0"
      />

      {/* Optical Grazing Light — Enhances internal brilliance on cobalt facets */}
      <directionalLight
        position={[0.0, 2.5, 4.5]}
        intensity={0.85}
        color="#E8F0FF"
      />

      {/* Ambient Fill — Prevents dark voids, harmonizing with #F5EFE6 canvas */}
      <ambientLight intensity={0.85} color="#F5EFE6" />
    </>
  );
}
