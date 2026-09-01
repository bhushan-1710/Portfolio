/**
 * scene/geometry/buildKinematicCompilerGeometry.ts
 *
 * Authored Kinetic Editorial Sculpture.
 * Exactly 3 pure structural components:
 *   1. Monolith Anchor (Left Shell)  — ComponentType: 0.0
 *   2. Cantilever Wing (Right Shell) — ComponentType: 1.0
 *   3. Terracotta Core Prism        — ComponentType: 2.0
 *
 * Engineered with a central negative-space slit, sweeping curved-and-angular
 * outer silhouette, and clean interlocking keyed channels.
 */

import {
  BufferGeometry,
  Shape,
  ExtrudeGeometry,
  BoxGeometry,
  Float32BufferAttribute,
  Vector3,
  Matrix4,
} from 'three';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';

interface ComponentDef {
  geo: BufferGeometry;
  componentType: number; // 0: Anchor, 1: Wing, 2: Core
  hingePivot: Vector3;
  liftVector: Vector3;
}

export function buildKinematicCompilerGeometry(): BufferGeometry {
  const parts: BufferGeometry[] = [];
  const defs: ComponentDef[] = [];

  const extrudeSettings = {
    steps: 1,
    depth: 0.45,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 3,
  };

  // ─────────────────────────────────────────────────────────────
  // 01 — MONOLITH ANCHOR (Left Shell — ComponentType = 0.0)
  // Sweeping curved outer flank + knife-edge inner slit edge
  // ─────────────────────────────────────────────────────────────
  {
    const shape = new Shape();
    shape.moveTo(-0.08, -1.8);  // Bottom-right at slit
    shape.lineTo(-0.08,  1.8);  // Top-right at slit
    shape.lineTo(-0.65,  1.7);  // Top-left chamfer
    shape.quadraticCurveTo(-1.4, 0.4, -1.1, -1.2); // Sweeping sculptural curve
    shape.lineTo(-0.75, -1.8);  // Bottom-left base
    shape.closePath();

    const baseGeo = new ExtrudeGeometry(shape, extrudeSettings);
    let geo = baseGeo.toNonIndexed();

    // Center Z depth
    const m = new Matrix4().makeTranslation(0, 0, -0.225);
    geo.applyMatrix4(m);

    defs.push({
      geo,
      componentType: 0.0,
      hingePivot: new Vector3(0, 0, 0),
      liftVector: new Vector3(0, 0, 0),
    });
  }

  // ─────────────────────────────────────────────────────────────
  // 02 — CANTILEVER WING (Right Shell — ComponentType = 1.0)
  // Interlocking folding wing + right slit edge + vertical pivot
  // ─────────────────────────────────────────────────────────────
  {
    const shape = new Shape();
    shape.moveTo(0.08, -1.8);   // Bottom-left at slit
    shape.lineTo(0.08,  1.8);   // Top-left at slit
    shape.lineTo(0.70,  1.55);  // Top-right stepped chamfer
    shape.lineTo(1.15, -0.2);   // Angular cantilever shoulder
    shape.quadraticCurveTo(1.05, -1.2, 0.65, -1.8); // Lower curve
    shape.closePath();

    const baseGeo = new ExtrudeGeometry(shape, extrudeSettings);
    let geo = baseGeo.toNonIndexed();

    const m = new Matrix4().makeTranslation(0, 0, -0.225);
    geo.applyMatrix4(m);

    // Hinge axis is located along the right plinth line (X: 0.65, Y: -1.8, Z: 0)
    defs.push({
      geo,
      componentType: 1.0,
      hingePivot: new Vector3(0.65, 0.0, 0.0),
      liftVector: new Vector3(0, 0, 0),
    });
  }

  // ─────────────────────────────────────────────────────────────
  // 03 — TERRACOTTA CORE PRISM (ComponentType = 2.0)
  // Solid physical ceramic block nested inside central channel
  // ─────────────────────────────────────────────────────────────
  {
    // A clean, faceted vertical prism (Width: 0.28, Height: 1.1, Depth: 0.32)
    const baseGeo = new BoxGeometry(0.24, 1.05, 0.32);
    let geo = baseGeo.toNonIndexed();

    // Rests inside the lower portion of the central slit in Act I
    const m = new Matrix4().makeTranslation(0, -0.35, 0);
    geo.applyMatrix4(m);

    defs.push({
      geo,
      componentType: 2.0,
      hingePivot: new Vector3(0, 0, 0),
      liftVector: new Vector3(0, 0.85, 0.15), // Elevates and pushes forward in Act III
    });
  }

  // ─────────────────────────────────────────────────────────────
  // MERGE WITH CUSTOM VERTEX ATTRIBUTES
  // ─────────────────────────────────────────────────────────────
  defs.forEach((def) => {
    const vertexCount = def.geo.attributes.position.count;

    const compTypeArr = new Float32Array(vertexCount).fill(def.componentType);
    const hingeArr = new Float32Array(vertexCount * 3);
    const liftArr = new Float32Array(vertexCount * 3);

    for (let i = 0; i < vertexCount; i++) {
      hingeArr[i * 3]     = def.hingePivot.x;
      hingeArr[i * 3 + 1] = def.hingePivot.y;
      hingeArr[i * 3 + 2] = def.hingePivot.z;

      liftArr[i * 3]     = def.liftVector.x;
      liftArr[i * 3 + 1] = def.liftVector.y;
      liftArr[i * 3 + 2] = def.liftVector.z;
    }

    def.geo.setAttribute('aComponentType', new Float32BufferAttribute(compTypeArr, 1));
    def.geo.setAttribute('aHingePivot', new Float32BufferAttribute(hingeArr, 3));
    def.geo.setAttribute('aLiftVector', new Float32BufferAttribute(liftArr, 3));

    // Ensure standard UVs
    if (!def.geo.attributes.uv) {
      const uvs = new Float32Array(vertexCount * 2);
      def.geo.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
    }

    parts.push(def.geo);
  });

  const merged = BufferGeometryUtils.mergeGeometries(parts, false);
  if (!merged) {
    throw new Error('Failed to merge sculpture geometries.');
  }

  merged.computeVertexNormals();
  return merged;
}
