import { describe, expect, it } from 'vitest';
import { getCatalog } from './catalogRepository';
import { getFoods } from './foodRepository';
import { isIconName } from './icons';

/** Every "icon" written in the JSON data must exist in src/lib/icons.tsx (typos are caught here). */
describe('icons used in data files', () => {
  it.each(getFoods().map((f) => [f.id, f.icon] as const))('food %s uses a known icon (%s)', (_id, icon) => {
    expect(isIconName(icon)).toBe(true);
  });

  const catalogIcons = getCatalog().flatMap((c) => [[`tab ${c.id}`, c.icon] as const, ...c.items.map((i) => [i.id, i.icon] as const)]);
  it.each(catalogIcons)('catalog %s uses a known icon (%s)', (_id, icon) => {
    expect(isIconName(icon)).toBe(true);
  });
});
