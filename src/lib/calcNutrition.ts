import { NUTRIENT_KEYS, type Food, type Ingredient, type Nutrients, type UnitsMap } from './types';

/** Nutrients with every value = 0 */
export function emptyNutrients(): Nutrients {
  return { kcal: 0, protein: 0, carbs: 0, fat: 0, sugar: 0, fiber: 0, sodiumMg: 0 };
}

/**
 * Nutrition of `grams` of an ingredient.
 * JSON stores values per 100 g, so: value × grams / 100.
 */
export function calcNutrition(ingredient: Pick<Ingredient, 'per100g'>, grams: number): Nutrients {
  if (!Number.isFinite(grams) || grams < 0) {
    throw new RangeError(`grams must be a non-negative number, got ${grams}`);
  }
  const result = emptyNutrients();
  for (const key of NUTRIENT_KEYS) {
    result[key] = (ingredient.per100g[key] * grams) / 100;
  }
  return result;
}

/** add up many Nutrients */
export function sumNutrients(list: Nutrients[]): Nutrients {
  const total = emptyNutrients();
  for (const n of list) {
    for (const key of NUTRIENT_KEYS) total[key] += n[key];
  }
  return total;
}

export function gramsFor(ingredient: Pick<Ingredient, 'unitGrams'>, units: number): number {
  return ingredient.unitGrams * units;
}

/** total nutrition of the whole dish for the chosen units */
export function calcFoodTotal(food: Food, units: UnitsMap): { nutrients: Nutrients; grams: number } {
  let grams = 0;
  const parts = food.ingredients.map((ing) => {
    const g = gramsFor(ing, units[ing.id] ?? ing.defaultUnits);
    grams += g;
    return calcNutrition(ing, g);
  });
  return { nutrients: sumNutrients(parts), grams };
}

/**
 * Share of energy from each macro, using Atwater factors
 * (protein 4 kcal/g, carbs 4 kcal/g, fat 9 kcal/g). Returns percentages that add up to 100
 * (or all 0 when there is no energy).
 */
export function macroEnergySplit(n: Pick<Nutrients, 'protein' | 'carbs' | 'fat'>) {
  const protein = n.protein * 4;
  const carbs = n.carbs * 4;
  const fat = n.fat * 9;
  const sum = protein + carbs + fat;
  if (sum <= 0) return { protein: 0, carbs: 0, fat: 0 };
  return { protein: (protein / sum) * 100, carbs: (carbs / sum) * 100, fat: (fat / sum) * 100 };
}
