import * as THREE from 'three';
import { createRandom } from './random';

/**
 * PROCEDURAL TEXTURES — images drawn by code (no image files to download).
 *
 * A texture is a picture wrapped onto a 3D shape. Every vertex of a geometry has a
 * UV coordinate (u, v in 0…1) that says which pixel of the picture lands there.
 *
 * Each texture here comes as a pair:
 *  - `map`  : a "detail" colour picture. It is MULTIPLIED with the material colour,
 *             so it is mostly white (= keep the colour) with darker spots
 *             (toasted crust, grill marks...). The colour itself still comes from JSX.
 *  - `bump` : a black-and-white height picture. White = higher, black = lower.
 *             three.js uses it to fake small bumps in the lighting (no extra triangles!).
 *
 * Textures are created once per (name, repeat) and kept in a cache for the whole app,
 * so their number never grows while switching menus (no GPU memory leak).
 */

export type TextureName =
  | 'crust'
  | 'crumb'
  | 'seared'
  | 'cheese'
  | 'leaf'
  | 'rice'
  | 'eggWhite'
  | 'skin'
  | 'marble'
  | 'wood'
  | 'tiles'
  | 'steel'
  | 'salmon'
  | 'stoneTiles'
  | 'windowView';

export interface TexturePair {
  map: THREE.Texture;
  bump: THREE.Texture;
}

// ---------- tileable value noise ----------

/** smooth random values on a `period`×`period` grid that wraps around (so the texture tiles) */
function makeNoise(seed: number, period: number) {
  const random = createRandom(seed);
  const grid = Array.from({ length: period * period }, () => random());
  const at = (x: number, y: number) => grid[((y % period) + period) % period * period + (((x % period) + period) % period)];
  const smooth = (t: number) => t * t * (3 - 2 * t);
  return (u: number, v: number) => {
    const x = u * period;
    const y = v * period;
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const tx = smooth(x - x0);
    const ty = smooth(y - y0);
    const a = at(x0, y0) + (at(x0 + 1, y0) - at(x0, y0)) * tx;
    const b = at(x0, y0 + 1) + (at(x0 + 1, y0 + 1) - at(x0, y0 + 1)) * tx;
    return a + (b - a) * ty; // 0…1
  };
}

/** "fractal" noise: several noise layers, each finer and weaker (looks natural) */
function makeFbm(seed: number, basePeriod: number, octaves = 4) {
  const layers = Array.from({ length: octaves }, (_, i) => makeNoise(seed + i * 101, basePeriod * 2 ** i));
  return (u: number, v: number) => {
    let sum = 0;
    let amp = 0.5;
    let norm = 0;
    for (const layer of layers) {
      sum += layer(u, v) * amp;
      norm += amp;
      amp *= 0.5;
    }
    return sum / norm;
  };
}

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const step = (edge0: number, edge1: number, x: number) => clamp01((x - edge0) / (edge1 - edge0));

/** a pixel: detail colour (0…1 each, multiplied with the material colour) + height (0…1) */
type Pixel = [r: number, g: number, b: number, height: number];
type Painter = (u: number, v: number) => Pixel;

// ---------- the recipes ----------

function painterFor(name: TextureName): { size: number; paint: Painter } {
  switch (name) {
    case 'crust': {
      // golden bread crust: soft blotches + darker toasted patches
      const n = makeFbm(11, 6);
      const spots = makeFbm(12, 10, 3);
      return {
        size: 256,
        paint: (u, v) => {
          const base = 0.86 + n(u, v) * 0.14;
          const toast = step(0.62, 0.8, spots(u, v)) * 0.18;
          return [base - toast * 0.8, base - toast, base - toast * 1.15, n(u, v) * 0.7 + spots(u, v) * 0.3];
        },
      };
    }
    case 'crumb': {
      // soft inside of bread: many small dark pores
      const n = makeFbm(21, 24, 3);
      return {
        size: 256,
        paint: (u, v) => {
          const pore = step(0.42, 0.3, n(u, v)); // 1 inside a pore
          const c = 1 - pore * 0.22;
          return [c, c * 0.98, c * 0.94, 1 - pore];
        },
      };
    }
    case 'seared': {
      // grilled meat: lumpy surface, darker crust, diagonal grill marks
      const n = makeFbm(31, 8);
      const fine = makeFbm(32, 32, 2);
      return {
        size: 256,
        paint: (u, v) => {
          const lump = n(u, v);
          const grill = step(0.07, 0.02, Math.abs(((u + v) * 5) % 1 - 0.5)) * 0.55;
          const c = 0.75 + lump * 0.3 + fine(u, v) * 0.1 - grill;
          return [c, c * 0.95, c * 0.9, lump * 0.7 + fine(u, v) * 0.3 - grill * 0.4];
        },
      };
    }
    case 'cheese': {
      const n = makeFbm(41, 5, 3);
      return { size: 128, paint: (u, v) => { const c = 0.9 + n(u, v) * 0.1; return [c, c, c * 0.97, n(u, v)]; } };
    }
    case 'leaf': {
      // lettuce/romaine: veins fanning out + lighter vein lines, gentle crinkles
      const n = makeFbm(51, 6);
      return {
        size: 256,
        paint: (u, v) => {
          const x = u - 0.5;
          const y = v - 0.5;
          const a = Math.atan2(y, x);
          const vein = step(0.9, 1, Math.abs(Math.sin(a * 14))) * step(0.02, 0.1, Math.hypot(x, y));
          const c = 0.82 + n(u, v) * 0.15 + vein * 0.12;
          return [c, Math.min(1, c + vein * 0.05), c * 0.92, n(u, v) * 0.6 + vein * 0.4];
        },
      };
    }
    case 'rice': {
      // tiny grain bumps for the rice dome under the instanced grains
      const n = makeFbm(61, 40, 2);
      return { size: 256, paint: (u, v) => { const h = step(0.45, 0.62, n(u, v)); const c = 0.9 + h * 0.1; return [c, c, c * 0.98, h]; } };
    }
    case 'eggWhite': {
      const n = makeFbm(71, 4, 3);
      return { size: 128, paint: (u, v) => { const c = 0.95 + n(u, v) * 0.05; return [c, c, c, n(u, v)]; } };
    }
    case 'skin': {
      // fine organic noise for vegetables, fruit, meat surfaces in the catalog
      const n = makeFbm(81, 10, 4);
      return { size: 256, paint: (u, v) => { const c = 0.85 + n(u, v) * 0.15; return [c, c, c, n(u, v)]; } };
    }
    case 'marble': {
      // white marble: soft grey veins made by bending a sine wave with noise ("turbulence")
      const n = makeFbm(91, 3, 5);
      return {
        size: 512,
        paint: (u, v) => {
          const t = Math.abs(Math.sin((u * 3 + v * 1.5 + n(u, v) * 4) * Math.PI));
          const vein = Math.pow(1 - t, 7);
          const c = 1 - vein * 0.22 - n(u, v) * 0.03; // thin, light-grey veins (cool white marble)
          return [c, c, c * 1.0, 0.5 - vein * 0.5];
        },
      };
    }
    case 'wood': {
      // wood grain: stretched rings + noise
      const n = makeFbm(101, 4, 4);
      return {
        size: 512,
        paint: (u, v) => {
          const ring = (Math.sin((v * 22 + n(u * 0.3, v) * 6) * Math.PI) + 1) / 2;
          const c = 0.8 + ring * 0.12 + n(u, v) * 0.08;
          return [c, c * 0.97, c * 0.93, ring];
        },
      };
    }
    case 'tiles': {
      // white subway tiles (2:1 bricks) with grey grout lines; 4 rows × 4 columns per texture
      const n = makeFbm(111, 8, 2);
      return {
        size: 512,
        paint: (u, v) => {
          const rows = 8;
          const row = Math.floor(v * rows);
          const x = (u * 4 + (row % 2) * 0.5) % 1;
          const y = (v * rows) % 1;
          const groutW = 0.035;
          const grout = Math.max(step(groutW, 0, Math.min(x, 1 - x) * 0.5), step(groutW * 2, 0, Math.min(y, 1 - y)));
          const bevel = 1 - Math.pow(1 - Math.min(1, Math.min(x, 1 - x) * 8, Math.min(y, 1 - y) * 4), 2);
          const c = mix(0.97 + n(u, v) * 0.03, 0.62, grout);
          return [c, c, c * 0.98, bevel * (1 - grout)];
        },
      };
    }
    case 'stoneTiles': {
      // large-format grey stone tiles (2:1), thin grout, soft cloudy stone pattern.
      // 2 columns × 4 rows per texture → each tile is twice as wide as it is tall
      const n = makeFbm(141, 3, 5);
      const fine = makeFbm(142, 24, 2);
      return {
        size: 512,
        paint: (u, v) => {
          const x = (u * 2) % 1;
          const y = (v * 4) % 1;
          const grout = Math.max(step(0.012, 0.004, Math.min(x, 1 - x)), step(0.024, 0.008, Math.min(y, 1 - y)));
          const tile = Math.floor(u * 2) + Math.floor(v * 4) * 2; // each tile a slightly different shade
          const shade = 0.93 + ((tile * 37) % 7) * 0.01;
          const c = mix(shade - n(u, v) * 0.08 - fine(u, v) * 0.03, 0.72, grout);
          return [c, c, c * 1.01, (1 - grout) * (0.6 + fine(u, v) * 0.4)];
        },
      };
    }
    case 'windowView': {
      // what you see through the kitchen window: pale sky + a row of soft green trees.
      // Holds REAL colours (use with a white, unlit material).
      const crowns = makeFbm(151, 6, 4);
      const leaves = makeFbm(152, 30, 2);
      return {
        size: 512,
        paint: (u, v) => {
          // v = 0 is the BOTTOM of the window in three.js UVs, but canvas rows go top→bottom,
          // so here v = 0 is the TOP (sky) and v = 1 the bottom (garden)
          const sky: [number, number, number] = [mix(0.8, 0.94, v), mix(0.88, 0.96, v), mix(0.97, 0.98, v)];
          const treeLine = 0.35 + crowns(u, 0.2) * 0.35; // wavy top edge of the tree crowns
          const isTree = step(treeLine - 0.03, treeLine + 0.03, v);
          const g = 0.35 + leaves(u, v) * 0.35 + crowns(u, v) * 0.15;
          const tree: [number, number, number] = [g * 0.55, g * 0.85, g * 0.45];
          const lawn = step(0.86, 0.9, v);
          const lawnCol: [number, number, number] = [0.55, 0.72, 0.4];
          const r = mix(mix(sky[0], tree[0], isTree), lawnCol[0], lawn);
          const gg = mix(mix(sky[1], tree[1], isTree), lawnCol[1], lawn);
          const b = mix(mix(sky[2], tree[2], isTree), lawnCol[2], lawn);
          return [r, gg, b, 0.5];
        },
      };
    }
    case 'salmon': {
      // salmon flesh: pale wavy fat lines running diagonally across the fillet.
      // Exception to the "detail map" rule: this one holds the REAL colours,
      // so use it with color="#ffffff" (white lines can't be made by darkening orange).
      const n = makeFbm(131, 4, 3);
      return {
        size: 256,
        paint: (u, v) => {
          const wave = Math.abs(Math.sin((u * 7 + v * 2 + n(u, v) * 0.8) * Math.PI));
          const fat = step(0.12, 0.03, wave);
          const shade = 0.9 + n(u, v) * 0.1;
          return [mix(0.96, 1, fat) * shade, mix(0.5, 0.88, fat) * shade, mix(0.32, 0.8, fat) * shade, 1 - fat * 0.5];
        },
      };
    }
    case 'steel': {
      // brushed stainless steel: fine horizontal streaks
      const random = createRandom(121);
      const streaks = Array.from({ length: 512 }, () => random());
      return {
        size: 256,
        paint: (_u, v) => {
          const s = streaks[Math.floor(v * 511)];
          const c = 0.86 + s * 0.14;
          return [c, c, c, s];
        },
      };
    }
  }
}

function drawTexture(name: TextureName): { color: HTMLCanvasElement; height: HTMLCanvasElement } {
  const { size, paint } = painterFor(name);
  const color = document.createElement('canvas');
  const height = document.createElement('canvas');
  color.width = color.height = height.width = height.height = size;
  const cctx = color.getContext('2d')!;
  const hctx = height.getContext('2d')!;
  const cimg = cctx.createImageData(size, size);
  const himg = hctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const [r, g, b, h] = paint(x / size, y / size);
      const i = (y * size + x) * 4;
      cimg.data[i] = clamp01(r) * 255;
      cimg.data[i + 1] = clamp01(g) * 255;
      cimg.data[i + 2] = clamp01(b) * 255;
      cimg.data[i + 3] = 255;
      const hv = clamp01(h) * 255;
      himg.data[i] = himg.data[i + 1] = himg.data[i + 2] = hv;
      himg.data[i + 3] = 255;
    }
  }
  cctx.putImageData(cimg, 0, 0);
  hctx.putImageData(himg, 0, 0);
  return { color, height };
}

const canvases = new Map<TextureName, ReturnType<typeof drawTexture>>();
const cache = new Map<string, TexturePair>();

/**
 * Get (or create once) the texture pair for `name`.
 * `repeat` = how many times the picture repeats across the surface's UVs.
 */
export function getFoodTexture(name: TextureName, repeat: [number, number] = [1, 1]): TexturePair {
  const key = `${name}:${repeat[0]}x${repeat[1]}`;
  const hit = cache.get(key);
  if (hit) return hit;

  let source = canvases.get(name);
  if (!source) {
    source = drawTexture(name);
    canvases.set(name, source);
  }
  const make = (canvas: HTMLCanvasElement, srgb: boolean) => {
    const t = new THREE.CanvasTexture(canvas);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
    t.anisotropy = 4; // sharper when seen at a grazing angle
    // colour pictures are stored in sRGB; height data is plain numbers
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    return t;
  };
  const pair = { map: make(source.color, true), bump: make(source.height, false) };
  cache.set(key, pair);
  return pair;
}
