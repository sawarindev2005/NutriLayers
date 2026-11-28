import { describe, expect, it } from 'vitest';
import { findCatalogItem, getCatalog } from './catalogRepository';
import { calcNutrition, macroEnergySplit } from './calcNutrition';
import { validateCatalog } from './validateCatalog';

describe('nutrition catalog data', () => {
  const catalog = getCatalog();

  it('has the four categories in order', () => {
    expect(catalog.map((c) => c.macro)).toEqual(['carbs', 'protein', 'fat', 'fiber']);
  });

  it.each(catalog.map((c) => [c.id, c] as const))('%s is valid', (_id, cat) => {
    expect(validateCatalog(cat)).toEqual([]);
  });

  it('item ids are unique across all categories', () => {
    const ids = catalog.flatMap((c) => c.items.map((i) => i.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('every item in the protein tab gets a large share of its energy from protein', () => {
    const protein = catalog.find((c) => c.macro === 'protein')!;
    for (const item of protein.items) {
      expect(macroEnergySplit(item.per100g).protein, item.id).toBeGreaterThan(30);
    }
  });

  it('every item in the fat tab gets most of its energy from fat', () => {
    const fat = catalog.find((c) => c.macro === 'fat')!;
    for (const item of fat.items) {
      expect(macroEnergySplit(item.per100g).fat, item.id).toBeGreaterThan(50);
    }
  });

  it('calcNutrition works on catalog items (one ½ chicken breast = 86 g)', () => {
    const found = findCatalogItem('chickenBreast');
    expect(found).not.toBeNull();
    const n = calcNutrition(found!.item, found!.item.serving.grams);
    expect(n.kcal).toBeCloseTo(141.9);
    expect(n.protein).toBeCloseTo(26.68, 1);
  });

  it('findCatalogItem returns null for unknown ids', () => {
    expect(findCatalogItem('nope')).toBeNull();
  });
});
