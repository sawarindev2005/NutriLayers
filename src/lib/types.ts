/**
 * Data model of NutriLayers.
 *
 * Every menu lives in one JSON file inside `src/data/foods/`.
 * The shape of that JSON is described by the `Food` type below, so the same
 * structure can later be returned by an API (Express + MySQL) without
 * changing any UI code.
 */

export type Lang = 'th' | 'en';

/** Text in both languages, e.g. { th: 'ชีส', en: 'Cheese' } */
export type LocalizedText = Record<Lang, string>;

/** Nutrition facts. In JSON these are always "per 100 g". */
export interface Nutrients {
  kcal: number;
  protein: number; // g
  carbs: number; // g
  fat: number; // g
  sugar: number; // g (total sugars)
  fiber: number; // g
  sodiumMg: number; // mg
}

export const NUTRIENT_KEYS = ['kcal', 'protein', 'carbs', 'fat', 'sugar', 'fiber', 'sodiumMg'] as const;
export type NutrientKey = (typeof NUTRIENT_KEYS)[number];

/**
 * How extra units of an ingredient appear in the 3D model:
 * - "stack": each unit is another layer on top (cheese slices, patties)
 * - "count": the part component draws N pieces in the same layer (pepperoni, tomato slices)
 * - "scale": one piece that grows in size (rice mound, sauce)
 */
export type UnitMode = 'stack' | 'count' | 'scale';

export interface NutritionSource {
  /** e.g. "USDA FoodData Central (SR Legacy)" */
  database: string;
  /** USDA FDC ID, when the source is USDA */
  fdcId?: number;
  /** Exact food description in the source database */
  description: string;
  url?: string;
  /** Anything a reviewer should know (e.g. "proxy: sweet basil used for holy basil") */
  note?: string;
}

export interface Ingredient {
  /** unique inside one food, e.g. "cheese" */
  id: string;
  name: LocalizedText;
  /** name of the 3D component in `partRegistry.ts`, e.g. "CheeseSlice" */
  part: string;
  /** name of one unit, e.g. { th: 'แผ่น', en: 'slice' } */
  unitName: LocalizedText;
  /** grams of one unit (standard serving weight) */
  unitGrams: number;
  defaultUnits: number;
  minUnits: number;
  maxUnits: number;
  unitMode: UnitMode;
  /** height of ONE unit in scene units (1 scene unit ≈ 5 cm) */
  thickness: number;
  /** optional manual nudge of this layer's assembled Y (+ = up, - = sink into the layer below) */
  yOffset?: number;
  per100g: Nutrients;
  source: NutritionSource;
  /** true = the per-100 g numbers were checked against `source` */
  verified: boolean;
}

/** Non-food decoration under the food (plate, bowl). Not clickable, no nutrition. */
export interface FoodBase {
  part: string;
  /** height of the base; the first ingredient starts at this Y */
  thickness: number;
}

export interface Food {
  id: string;
  /** sort order in the menu picker */
  order: number;
  /** Phosphor icon name, see src/lib/icons.tsx (e.g. "Hamburger") */
  icon: string;
  name: LocalizedText;
  description: LocalizedText;
  base?: FoodBase;
  /** vertical gap added between layers in exploded view (scene units) */
  explodeGap: number;
  /** default camera distance from the food */
  cameraDistance: number;
  /** listed from the BOTTOM layer to the TOP layer */
  ingredients: Ingredient[];
}

/** units chosen by the user, keyed by ingredient id */
export type UnitsMap = Record<string, number>;

// ---------- Nutrition catalog ("หมวดโภชนาการ") ----------

/** which nutrient a catalog category is about (fiber = vegetables) */
export type CatalogMacro = 'carbs' | 'protein' | 'fat' | 'fiber';

/** one single food in the catalog, e.g. "chicken breast" (not a whole dish) */
export interface CatalogItem {
  id: string;
  name: LocalizedText;
  /** Phosphor icon name, see src/lib/icons.tsx */
  icon: string;
  /** name of the 3D model in `catalogRegistry.ts` */
  model: string;
  /** a typical serving, e.g. { name: {th:'½ อก', en:'½ breast'}, grams: 86 } */
  serving: { name: LocalizedText; grams: number };
  per100g: Nutrients;
  /** nutrients USDA does not report for this food (stored as 0, shown as "–") */
  notReported?: NutrientKey[];
  source: NutritionSource;
  verified: boolean;
}

/** one tab of the catalog, stored as `src/data/catalog/<id>.json` */
export interface CatalogCategory {
  id: string;
  order: number;
  macro: CatalogMacro;
  /** Phosphor icon name, see src/lib/icons.tsx */
  icon: string;
  name: LocalizedText;
  description: LocalizedText;
  items: CatalogItem[];
}
