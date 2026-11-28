import { describe, expect, it } from 'vitest';
import { calcFoodTotal, calcNutrition, gramsFor, macroEnergySplit, sumNutrients } from './calcNutrition';
import { DAILY_VALUES, percentDailyValue } from './dailyValues';
import type { Food, Ingredient } from './types';

// Cheddar, USDA FDC 170899 (per 100 g)
const cheddar = {
  per100g: { kcal: 410, protein: 24.2, carbs: 2.13, fat: 33.8, sugar: 0.27, fiber: 0, sodiumMg: 644 },
};

describe('calcNutrition', () => {
  it('returns the per-100 g values for 100 g', () => {
    expect(calcNutrition(cheddar, 100)).toEqual(cheddar.per100g);
  });

  it('scales linearly with grams (one 21 g slice)', () => {
    const r = calcNutrition(cheddar, 21);
    expect(r.kcal).toBeCloseTo(86.1);
    expect(r.protein).toBeCloseTo(5.082);
    expect(r.fat).toBeCloseTo(7.098);
    expect(r.sodiumMg).toBeCloseTo(135.24);
  });

  it('returns zeros for 0 g', () => {
    const r = calcNutrition(cheddar, 0);
    expect(Object.values(r).every((v) => v === 0)).toBe(true);
  });

  it('rejects negative or invalid grams', () => {
    expect(() => calcNutrition(cheddar, -5)).toThrow(RangeError);
    expect(() => calcNutrition(cheddar, Number.NaN)).toThrow(RangeError);
    expect(() => calcNutrition(cheddar, Number.POSITIVE_INFINITY)).toThrow(RangeError);
  });

  it('does not modify the ingredient', () => {
    const copy = structuredClone(cheddar);
    calcNutrition(cheddar, 250);
    expect(cheddar).toEqual(copy);
  });
});

describe('sumNutrients / gramsFor', () => {
  it('adds every field', () => {
    const a = calcNutrition(cheddar, 50);
    const total = sumNutrients([a, a]);
    expect(total.kcal).toBeCloseTo(410);
    expect(total.sodiumMg).toBeCloseTo(644);
  });

  it('empty list = zeros', () => {
    expect(sumNutrients([]).kcal).toBe(0);
  });

  it('gramsFor multiplies unit weight', () => {
    expect(gramsFor({ unitGrams: 21 }, 3)).toBe(63);
  });
});

describe('calcFoodTotal', () => {
  const base: Omit<Ingredient, 'id' | 'unitGrams' | 'defaultUnits' | 'per100g'> = {
    name: { th: 'x', en: 'x' },
    part: 'X',
    unitName: { th: 'ชิ้น', en: 'pc' },
    minUnits: 0,
    maxUnits: 5,
    unitMode: 'stack',
    thickness: 0.1,
    source: { database: 'test', description: 'test' },
    verified: true,
  };
  const food: Food = {
    id: 'f',
    order: 1,
    icon: 'ForkKnife',
    name: { th: 'f', en: 'f' },
    description: { th: '', en: '' },
    explodeGap: 0.4,
    cameraDistance: 6,
    ingredients: [
      { ...base, id: 'cheese', unitGrams: 21, defaultUnits: 1, per100g: cheddar.per100g },
      {
        ...base,
        id: 'bread',
        unitGrams: 50,
        defaultUnits: 1,
        per100g: { kcal: 200, protein: 10, carbs: 40, fat: 2, sugar: 5, fiber: 2, sodiumMg: 400 },
      },
    ],
  };

  it('uses default units when none are given', () => {
    const r = calcFoodTotal(food, {});
    expect(r.grams).toBe(71);
    expect(r.nutrients.kcal).toBeCloseTo(86.1 + 100);
  });

  it('follows the chosen units (2 cheese slices, no bread)', () => {
    const r = calcFoodTotal(food, { cheese: 2, bread: 0 });
    expect(r.grams).toBe(42);
    expect(r.nutrients.kcal).toBeCloseTo(172.2);
    expect(r.nutrients.carbs).toBeCloseTo(0.8946);
  });
});

describe('macroEnergySplit', () => {
  it('uses 4/4/9 kcal per gram', () => {
    const s = macroEnergySplit({ protein: 10, carbs: 10, fat: 10 });
    // 40 + 40 + 90 = 170
    expect(s.protein).toBeCloseTo((40 / 170) * 100);
    expect(s.fat).toBeCloseTo((90 / 170) * 100);
    expect(s.protein + s.carbs + s.fat).toBeCloseTo(100);
  });

  it('is all zero when there is no energy', () => {
    expect(macroEnergySplit({ protein: 0, carbs: 0, fat: 0 })).toEqual({ protein: 0, carbs: 0, fat: 0 });
  });
});

describe('percentDailyValue', () => {
  it('compares with the FDA 2,000 kcal Daily Values', () => {
    const n = calcNutrition(cheddar, 100);
    expect(percentDailyValue(n, 'kcal')).toBeCloseTo((410 / 2000) * 100);
    expect(percentDailyValue(n, 'sodiumMg')).toBeCloseTo((644 / DAILY_VALUES.sodiumMg) * 100);
  });
});
