import { describe, expect, it } from 'vitest';
import { computeLayout, layerHeight, scaleFactor } from './layout';
import type { Food, Ingredient } from './types';

function ing(id: string, over: Partial<Ingredient> = {}): Ingredient {
  return {
    id,
    name: { th: id, en: id },
    part: 'MissingPart',
    unitName: { th: 'ชิ้น', en: 'piece' },
    unitGrams: 10,
    defaultUnits: 1,
    minUnits: 0,
    maxUnits: 4,
    unitMode: 'stack',
    thickness: 0.1,
    per100g: { kcal: 0, protein: 0, carbs: 0, fat: 0, sugar: 0, fiber: 0, sodiumMg: 0 },
    source: { database: 'test', description: 'test' },
    verified: true,
    ...over,
  };
}

const food: Food = {
  id: 'test',
  order: 1,
  icon: 'ForkKnife',
  name: { th: 't', en: 't' },
  description: { th: 't', en: 't' },
  explodeGap: 0.5,
  cameraDistance: 6,
  ingredients: [ing('a', { thickness: 0.2 }), ing('b', { thickness: 0.1 }), ing('c', { thickness: 0.3 })],
};

describe('layerHeight', () => {
  it('stack mode multiplies thickness by units', () => {
    expect(layerHeight(ing('x', { thickness: 0.05 }), 3)).toBeCloseTo(0.15);
  });
  it('count mode keeps one thickness', () => {
    expect(layerHeight(ing('x', { unitMode: 'count', thickness: 0.05 }), 5)).toBeCloseTo(0.05);
  });
  it('scale mode grows with the cube root of units', () => {
    const x = ing('x', { unitMode: 'scale', thickness: 0.1 });
    expect(scaleFactor(x, 8)).toBeCloseTo(2);
    expect(layerHeight(x, 8)).toBeCloseTo(0.2);
  });
  it('0 units = no height', () => {
    expect(layerHeight(ing('x'), 0)).toBe(0);
  });
});

describe('computeLayout', () => {
  it('stacks layers bottom to top', () => {
    const l = computeLayout(food, { a: 1, b: 1, c: 1 });
    expect(l.layers.map((x) => x.assembledY)).toEqual([0, 0.2, expect.closeTo(0.3)]);
    expect(l.assembledHeight).toBeCloseTo(0.6);
  });

  it('adds one explode gap per layer', () => {
    const l = computeLayout(food, { a: 1, b: 1, c: 1 });
    expect(l.layers[0].explodedY).toBeCloseTo(0.5);
    expect(l.layers[1].explodedY).toBeCloseTo(0.2 + 1.0);
    expect(l.layers[2].explodedY).toBeCloseTo(0.3 + 1.5);
    expect(l.explodedHeight).toBeCloseTo(0.3 + 1.5 + 0.3);
  });

  it('more units of a lower layer push the upper layers up', () => {
    const l = computeLayout(food, { a: 1, b: 3, c: 1 });
    expect(l.layers[2].assembledY).toBeCloseTo(0.2 + 0.3);
  });

  it('skips layers with 0 units', () => {
    const l = computeLayout(food, { a: 1, b: 0, c: 1 });
    expect(l.layers.map((x) => x.ingredient.id)).toEqual(['a', 'c']);
    expect(l.layers[1].assembledY).toBeCloseTo(0.2);
  });

  it('starts above the base (plate)', () => {
    const l = computeLayout({ ...food, base: { part: 'Plate', thickness: 0.12 } }, {});
    expect(l.layers[0].assembledY).toBeCloseTo(0.12);
  });

  it('uses default units when a value is missing', () => {
    const l = computeLayout(food, {});
    expect(l.layers).toHaveLength(3);
  });
});
