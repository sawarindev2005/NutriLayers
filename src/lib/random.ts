/**
 * Small seeded random generator (mulberry32).
 * We use it to scatter sesame seeds, pepperoni, etc. The same seed always gives the
 * same positions, so the model does not "jump" every time React re-renders.
 */
export function createRandom(seed: number) {
  let a = seed >>> 0;
  return function random() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
