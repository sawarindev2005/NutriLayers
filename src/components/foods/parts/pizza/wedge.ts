import * as THREE from 'three';

/**
 * Shared shape of one pizza slice (a 1/8 "pie wedge"), used by every pizza part
 * so the sauce, cheese and toppings all line up on the same slice.
 *
 * The tip of the wedge is at the origin and it points along +X.
 * `PIZZA_SHIFT_X` moves it back so the slice's centre of mass sits at x = 0
 * (then the camera and the explode animation are centred on the slice).
 */
export const PIZZA_R = 2.5;
export const HALF_ANGLE = Math.PI / 8; // 45° slice = 1/8 of a pizza
// centroid of a circular sector: 2R·sin(α) / 3α
export const PIZZA_SHIFT_X = -(2 * PIZZA_R * Math.sin(HALF_ANGLE)) / (3 * HALF_ANGLE);

/**
 * A wedge-shaped slab. CylinderGeometry can draw only part of a circle
 * (thetaStart + thetaLength) — that is exactly a pizza slice.
 * `inset` shrinks the wedge so toppings stay inside the crust.
 */
export function createWedgeGeometry(height: number, inset = 0, radialSegments = 24, heightSegments = 1) {
  const r = PIZZA_R - inset;
  // CylinderGeometry measures theta from +Z towards +X, so +X is at theta = PI/2
  const g = new THREE.CylinderGeometry(r, r, height, radialSegments, heightSegments, false, Math.PI / 2 - HALF_ANGLE, HALF_ANGLE * 2);
  // move inward from the straight edges too (distance to an edge = x · sin(α))
  g.translate(inset / Math.sin(HALF_ANGLE) - inset * 0.6, height / 2, 0);
  return g;
}

/** random point inside the wedge (r between rMin and rMax, `margin` away from the straight edges) */
export function randomPointInWedge(random: () => number, rMin: number, rMax: number, margin: number): [number, number] {
  for (let tries = 0; tries < 50; tries++) {
    const r = rMin + Math.sqrt(random()) * (rMax - rMin);
    const theta = (random() * 2 - 1) * HALF_ANGLE;
    const x = r * Math.cos(theta);
    const z = r * Math.sin(theta);
    // distance from the two straight edges of the wedge
    const d = Math.min(x * Math.sin(HALF_ANGLE) - z * Math.cos(HALF_ANGLE), x * Math.sin(HALF_ANGLE) + z * Math.cos(HALF_ANGLE));
    if (d >= margin) return [x, z];
  }
  return [(rMin + rMax) / 2, 0];
}
