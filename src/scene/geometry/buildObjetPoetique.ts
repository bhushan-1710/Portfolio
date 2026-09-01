/**
 * scene/geometry/buildObjetPoetique.ts
 *
 * Authored procedural geometries for "L'Objet Poétique" (The Surrealist Editorial Assemblage):
 * 1. Plaster Portal — Asymmetric sculptural architectural portal with soft organic aperture and generous bevels.
 * 2. Cobalt Lens — Thick, convex optical resin disc with soft chamfered rims.
 * 3. Terracotta Ribbon — Tactile, undulating ceramic curve draping gracefully across the lower threshold.
 */

import {
  Shape,
  ExtrudeGeometry,
  CylinderGeometry,
  CatmullRomCurve3,
  TubeGeometry,
  Vector3,
  BufferGeometry,
} from 'three';

/**
 * 1. THE SCULPTURAL PLASTER PORTAL
 * Creates an organic, asymmetric architectural portal with a sweeping outer contour
 * and a softened inner aperture inspired by high-fashion sculptural staging.
 */
export function buildPlasterPortalGeometry(): BufferGeometry {
  const shape = new Shape();

  // Outer organic silhouette: tall, sweeping, asymmetrical architectural form with fluid curves
  shape.moveTo(-1.15, -1.95);
  shape.bezierCurveTo(-1.35, -1.10, -1.45,  0.20, -1.20,  1.10);
  shape.bezierCurveTo(-1.00,  1.85, -0.45,  2.35,  0.25,  2.30);
  shape.bezierCurveTo( 0.95,  2.25,  1.40,  1.75,  1.35,  0.95);
  shape.bezierCurveTo( 1.30,  0.15,  1.42, -0.90,  1.20, -1.95);
  shape.bezierCurveTo( 0.55, -2.15, -0.55, -2.15, -1.15, -1.95);

  // Inner organic aperture (hole): offset elliptical void framing the cobalt lens & background
  const hole = new Shape();
  hole.moveTo(-0.05, -0.75);
  hole.bezierCurveTo( 0.52, -0.75,  0.78, -0.20,  0.74,  0.45);
  hole.bezierCurveTo( 0.70,  1.15,  0.38,  1.55, -0.08,  1.50);
  hole.bezierCurveTo(-0.55,  1.45, -0.75,  1.00, -0.70,  0.35);
  hole.bezierCurveTo(-0.66, -0.30, -0.52, -0.75, -0.05, -0.75);

  shape.holes.push(hole);

  const extrudeSettings = {
    steps: 2,
    depth: 0.70,
    bevelEnabled: true,
    bevelThickness: 0.22,
    bevelSize: 0.16,
    bevelOffset: 0,
    bevelSegments: 12,
    curveSegments: 48,
  };

  const geom = new ExtrudeGeometry(shape, extrudeSettings);
  geom.center();
  geom.computeVertexNormals();

  return geom;
}

/**
 * 2. THE COBALT OPTICAL LENS
 * A thick, double-curved optical disc with smooth rounded bevels.
 */
export function buildCobaltLensGeometry(): BufferGeometry {
  const radiusTop = 0.54;
  const radiusBottom = 0.54;
  const height = 0.26;
  const radialSegments = 54;
  const heightSegments = 8;

  const geom = new CylinderGeometry(
    radiusTop,
    radiusBottom,
    height,
    radialSegments,
    heightSegments
  );

  // Modulate vertices along Z/Y to give front and back faces a gentle convex dome
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    const rSq = x * x + z * z;
    if (rSq < radiusTop * radiusTop) {
      const domeFactor = Math.max(0, 1.0 - rSq / (radiusTop * radiusTop));
      if (y > 0.01) {
        pos.setY(i, y + domeFactor * 0.09);
      } else if (y < -0.01) {
        pos.setY(i, y - domeFactor * 0.09);
      }
    }
  }

  geom.computeVertexNormals();
  return geom;
}

/**
 * 3. THE UNGLAZED TERRACOTTA CERAMIC RIBBON
 * An undulating, tactile curved ceramic band that wraps gracefully across the base.
 */
export function buildTerracottaRibbonGeometry(): BufferGeometry {
  const curvePoints = [
    new Vector3(-1.25, -1.45, -0.20),
    new Vector3(-0.75, -1.55,  0.48),
    new Vector3( 0.05, -1.65,  0.62),
    new Vector3( 0.80, -1.40,  0.42),
    new Vector3( 1.20, -1.50, -0.15),
  ];

  const spline = new CatmullRomCurve3(curvePoints, false, 'catmullrom', 0.5);

  const tubularSegments = 54;
  const radius = 0.085;
  const radialSegments = 20;
  const closed = false;

  const geom = new TubeGeometry(spline, tubularSegments, radius, radialSegments, closed);
  geom.computeVertexNormals();
  return geom;
}
