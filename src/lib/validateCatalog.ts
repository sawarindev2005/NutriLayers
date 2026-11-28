import { NUTRIENT_KEYS, type CatalogCategory } from './types';

/** Checks one catalog JSON file. Returns a list of problems (empty = OK). */
export function validateCatalog(cat: CatalogCategory): string[] {
  const errors: string[] = [];
  const where = (s: string) => `[catalog ${cat.id ?? '?'}] ${s}`;
  if (!cat.id) errors.push(where('missing "id"'));
  if (!['carbs', 'protein', 'fat', 'fiber'].includes(cat.macro)) errors.push(where('bad "macro"'));
  if (!cat.name?.th || !cat.name?.en) errors.push(where('"name" needs th and en'));
  if (!Array.isArray(cat.items) || cat.items.length === 0) {
    errors.push(where('needs at least one item'));
    return errors;
  }
  const seen = new Set<string>();
  for (const item of cat.items) {
    const at = (s: string) => where(`item "${item.id}": ${s}`);
    if (seen.has(item.id)) errors.push(at('duplicate id'));
    seen.add(item.id);
    if (!item.name?.th || !item.name?.en) errors.push(at('"name" needs th and en'));
    if (!item.model) errors.push(at('missing "model"'));
    if (!item.icon) errors.push(at('missing "icon" (a name from src/lib/icons.tsx)'));
    if (!(item.serving?.grams > 0) || !item.serving?.name?.th) errors.push(at('"serving" needs name + grams > 0'));
    for (const key of NUTRIENT_KEYS) {
      const v = item.per100g?.[key];
      if (typeof v !== 'number' || v < 0) errors.push(at(`per100g.${key} must be a number >= 0`));
    }
    for (const key of item.notReported ?? []) {
      if (!NUTRIENT_KEYS.includes(key)) errors.push(at(`notReported has unknown key "${key}"`));
    }
    if (!item.source?.database || !item.source?.description) errors.push(at('"source" needs database + description'));
    if (typeof item.verified !== 'boolean') errors.push(at('"verified" must be true/false'));
  }
  return errors;
}
