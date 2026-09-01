/**
 * config/stations.ts
 *
 * 10-Shot Sequence Definitions & Camera Spline Control Points.
 * Single signature dimensional composition transitioning across the digital studio archive.
 */

import { Vector3 } from 'three';

export interface ShotDef {
  index: number;
  shotId: string;
  label: string;
  title: string;
  rangeStart: number;
  rangeEnd: number;
}

export const SHOTS: ShotDef[] = [
  { index: 0, shotId: 'arrival',      label: '01', title: 'Studio Arrival',        rangeStart: 0.00, rangeEnd: 0.08 },
  { index: 1, shotId: 'reveal',       label: '02', title: 'Depth & Parallax',      rangeStart: 0.08, rangeEnd: 0.16 },
  { index: 2, shotId: 'transition',   label: '03', title: 'Archive Transition',    rangeStart: 0.16, rangeEnd: 0.24 },
  { index: 3, shotId: 'civilisation', label: '04', title: 'Civilisation Dossier',  rangeStart: 0.24, rangeEnd: 0.38 },
  { index: 4, shotId: 'dunowen',      label: '05', title: 'Dunowen Heritage',      rangeStart: 0.38, rangeEnd: 0.50 },
  { index: 5, shotId: 'perspect',     label: '06', title: 'Perspect Spatial Studio',rangeStart: 0.50, rangeEnd: 0.62 },
  { index: 6, shotId: 'zeris',        label: '07', title: 'Zeris Platform Engine', rangeStart: 0.62, rangeEnd: 0.74 },
  { index: 7, shotId: 'about',        label: '08', title: 'Philosophy & Craft',    rangeStart: 0.74, rangeEnd: 0.84 },
  { index: 8, shotId: 'process',      label: '09', title: 'Working Methodology',   rangeStart: 0.84, rangeEnd: 0.94 },
  { index: 9, shotId: 'contact',      label: '10', title: 'Closure & Contact',     rangeStart: 0.94, rangeEnd: 1.00 },
];

export const STATIONS = SHOTS;

/**
 * Camera spline trajectory control points across 10 shots.
 * Positioned for viewport integration and readable typography framing.
 */
export const CAMERA_POINTS: Vector3[] = [
  new Vector3( 0.40,  0.05, 4.80),  // 01 ARRIVAL — Right 50% framing, unoccluded typography on left
  new Vector3( 0.25,  0.10, 4.35),  // 02 DISCOVERY — Subtle push-in & facet parallax reveal
  new Vector3( 0.10,  0.18, 3.80),  // 03 IMMERSION — Camera passes into midground space
  new Vector3( 1.80,  0.35, 3.60),  // 04 CIVILISATION — Docks as right framing structure
  new Vector3(-1.75,  0.45, 3.50),  // 05 DUNOWEN — Docks as left framing structure
  new Vector3( 1.60, -0.20, 3.40),  // 06 PERSPECT — Low-angle tactile inspection
  new Vector3(-1.65,  0.25, 3.25),  // 07 ZERIS — Structural left balance
  new Vector3( 0.00,  0.60, 3.80),  // 08 ABOUT — Balanced center-high view
  new Vector3( 0.00,  2.00, 3.00),  // 09 PROCESS — Overhead spatial breakdown
  new Vector3( 0.00, -0.10, 4.60),  // 10 CONTACT — Grounded resting sculpture
];

/**
 * Look-at target spline control points across 10 shots.
 */
export const LOOKAT_POINTS: Vector3[] = [
  new Vector3( 0.18, -0.05,  0.0),  // 01 ARRIVAL — Balanced gaze
  new Vector3( 0.15,  0.00,  0.0),  // 02 DISCOVERY
  new Vector3( 0.05,  0.12,  0.0),  // 03 IMMERSION
  new Vector3(-0.35,  0.00,  0.0),  // 04 CIVILISATION
  new Vector3( 0.35,  0.05,  0.0),  // 05 DUNOWEN
  new Vector3(-0.30, -0.10,  0.0),  // 06 PERSPECT
  new Vector3( 0.30,  0.00,  0.0),  // 07 ZERIS
  new Vector3( 0.00,  0.10,  0.0),  // 08 ABOUT
  new Vector3( 0.00,  0.00,  0.0),  // 09 PROCESS
  new Vector3( 0.00, -0.15,  0.0),  // 10 CONTACT
];
