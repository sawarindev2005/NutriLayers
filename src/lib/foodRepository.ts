import type { Food, UnitsMap } from './types';
import { validateFood } from './validateFood';

/**
 * The ONLY place that knows where food data comes from.
 *
 * Today: every `src/data/foods/*.json` file is bundled by Vite.
 * `import.meta.glob` finds them automatically, so adding a new menu = adding a JSON file.
 *
 * Later (Express + MySQL): replace the body of these functions with
 *   `fetch('/api/foods')` and `fetch('/api/foods/:id')` — the UI does not need to change.
 */
const modules = import.meta.glob<{ default: Food }>('../data/foods/*.json', { eager: true });

const foods: Food[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => a.order - b.order);

for (const food of foods) {
  const problems = validateFood(food);
  if (problems.length > 0) {
    throw new Error(`Invalid food data:\n${problems.join('\n')}`);
  }
}

export function getFoods(): Food[] {
  return foods;
}

export function getFood(id: string): Food {
  const food = foods.find((f) => f.id === id);
  if (!food) throw new Error(`Unknown food "${id}"`);
  return food;
}

export function defaultUnits(food: Food): UnitsMap {
  return Object.fromEntries(food.ingredients.map((i) => [i.id, i.defaultUnits]));
}
