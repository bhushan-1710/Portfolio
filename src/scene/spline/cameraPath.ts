/**
 * scene/spline/cameraPath.ts
 * Defines the camera position spline and look-at target spline.
 * Both are CatmullRomCurve3 instances sampled with normalized progress (0→1).
 */

import { CatmullRomCurve3 } from 'three';
import { CAMERA_POINTS, LOOKAT_POINTS } from '../../config/stations';

/** Camera position travels along this curve */
export const cameraSpline = new CatmullRomCurve3(CAMERA_POINTS, false, 'catmullrom', 0.5);

/** Camera look-at target travels along this curve */
export const lookAtSpline = new CatmullRomCurve3(LOOKAT_POINTS, false, 'catmullrom', 0.5);
