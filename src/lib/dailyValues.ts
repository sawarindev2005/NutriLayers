import type { NutrientKey, Nutrients } from './types';

/**
 * Daily Values for adults, based on a 2,000 kcal diet.
 * Source: U.S. FDA, "Daily Value on the Nutrition and Supplement Facts Labels"
 * https://www.fda.gov/food/nutrition-facts-label/daily-value-nutrition-and-supplement-facts-labels
 *
 * Note: the FDA has no Daily Value for TOTAL sugars, only for ADDED sugars (50 g).
 * We show total sugars against 50 g as a rough reference and say so in the UI.
 */
export const DAILY_VALUES: Record<NutrientKey, number> = {
  kcal: 2000,
  protein: 50,
  carbs: 275,
  fat: 78,
  sugar: 50,
  fiber: 28,
  sodiumMg: 2300,
};

export function percentDailyValue(n: Nutrients, key: NutrientKey): number {
  return (n[key] / DAILY_VALUES[key]) * 100;
}
