import { createRandom } from '../../../../lib/random';

/**
 * Helpers that decide WHERE to put N small pieces inside one layer ("count" mode).
 * They return [x, z] pairs (y is decided by the part itself).
 */

/** n pieces evenly around a circle (1 piece → centre) */
export function ringPositions(n: number, radius: number, startAngle = 0): [number, number][] {
  if (n <= 0) return [];
  if (n === 1) return [[0, 0]];
  return Array.from({ length: n }, (_, i) => {
    const a = startAngle + (i / n) * Math.PI * 2;
    return [Math.cos(a) * radius, Math.sin(a) * radius];
  });
}

/**
 * n pieces scattered randomly inside a disc, trying to keep `minDist` between them.
 * Seeded → the same n always gives the same picture; adding one piece keeps the old ones in place.
 */
export function scatterInDisc(n: number, radius: number, minDist: number, seed = 7): [number, number][] {
  const random = createRandom(seed);
  const out: [number, number][] = [];
  let tries = 0;
  while (out.length < n && tries < n * 60) {
    tries++;
    // sqrt → uniform over the area (not bunched in the centre)
    const r = Math.sqrt(random()) * radius;
    const a = random() * Math.PI * 2;
    const p: [number, number] = [Math.cos(a) * r, Math.sin(a) * r];
    const dist = tries > n * 40 ? minDist * 0.5 : minDist; // relax if it is too crowded
    if (out.every(([x, z]) => Math.hypot(x - p[0], z - p[1]) >= dist)) out.push(p);
  }
  return out;
}
