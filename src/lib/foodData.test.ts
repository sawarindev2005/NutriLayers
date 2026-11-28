import { describe, expect, it } from 'vitest';
import { getFoods } from './foodRepository';
import { validateFood } from './validateFood';

/** Checks every real JSON file in src/data/foods — catches typos when adding a menu. */
describe('food data files', () => {
  const foods = getFoods();

  it('has at least one menu', () => {
    expect(foods.length).toBeGreaterThan(0);
  });

  it.each(foods.map((f) => [f.id, f] as const))('%s is valid', (_id, food) => {
    expect(validateFood(food)).toEqual([]);
  });

  it('menu ids are unique', () => {
    const ids = foods.map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
