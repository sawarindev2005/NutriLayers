import { NUTRIENT_KEYS, type Food } from './types';

/**
 * Checks a food JSON for mistakes that are easy to make when adding a new menu
 * (missing fields, min > max, duplicate ids...). Returns a list of problems (empty = OK).
 */
export function validateFood(food: Food): string[] {
  const errors: string[] = [];
  const where = (s: string) => `[${food.id ?? '?'}] ${s}`;

  if (!food.id) errors.push(where('missing "id"'));
  if (!food.name?.th || !food.name?.en) errors.push(where('"name" needs th and en'));
  if (!food.icon) errors.push(where('missing "icon" (a name from src/lib/icons.tsx)'));
  if (!(food.explodeGap >= 0)) errors.push(where('"explodeGap" must be >= 0'));
  if (!(food.cameraDistance > 0)) errors.push(where('"cameraDistance" must be > 0'));
  if (!Array.isArray(food.ingredients) || food.ingredients.length === 0) {
    errors.push(where('needs at least one ingredient'));
    return errors;
  }

  const seen = new Set<string>();
  for (const ing of food.ingredients) {
    const at = (s: string) => where(`ingredient "${ing.id}": ${s}`);
    if (seen.has(ing.id)) errors.push(at('duplicate id'));
    seen.add(ing.id);
    if (!ing.name?.th || !ing.name?.en) errors.push(at('"name" needs th and en'));
    if (!ing.unitName?.th || !ing.unitName?.en) errors.push(at('"unitName" needs th and en'));
    if (!ing.part) errors.push(at('missing "part"'));
    if (!(ing.unitGrams > 0)) errors.push(at('"unitGrams" must be > 0'));
    if (!(ing.thickness > 0)) errors.push(at('"thickness" must be > 0'));
    if (!['stack', 'count', 'scale'].includes(ing.unitMode)) errors.push(at('bad "unitMode"'));
    if (!(ing.minUnits >= 0 && ing.minUnits <= ing.defaultUnits && ing.defaultUnits <= ing.maxUnits)) {
      errors.push(at('needs 0 <= minUnits <= defaultUnits <= maxUnits'));
    }
    for (const key of NUTRIENT_KEYS) {
      const v = ing.per100g?.[key];
      if (typeof v !== 'number' || v < 0) errors.push(at(`per100g.${key} must be a number >= 0`));
    }
    if (!ing.source?.database || !ing.source?.description) errors.push(at('"source" needs database + description'));
    if (typeof ing.verified !== 'boolean') errors.push(at('"verified" must be true/false'));
  }
  return errors;
}
