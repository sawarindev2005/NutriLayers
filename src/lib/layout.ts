import type { Food, Ingredient, UnitsMap } from './types';

/**
 * Layout = where each layer sits on the Y (up) axis.
 *
 * Convention used by every 3D part component:
 *   the part is modelled sitting ON y = 0 and is `height` tall.
 * So to stack layers we only need to know the bottom Y of each layer.
 *
 * We compute positions instead of hard-coding them in JSON because the user
 * can change quantities (2 cheese slices = taller burger = everything above moves up).
 */

export interface LayerLayout {
  ingredient: Ingredient;
  units: number;
  /** total height of this layer (all stacked units) */
  height: number;
  /** size multiplier for "scale" mode (1 = default size) */
  scale: number;
  /** bottom Y when assembled */
  assembledY: number;
  /** bottom Y when exploded */
  explodedY: number;
}

export interface FoodLayout {
  layers: LayerLayout[];
  assembledHeight: number;
  explodedHeight: number;
}

/** size factor for "scale" mode: volume grows with units, so size grows with the cube root */
export function scaleFactor(ingredient: Ingredient, units: number): number {
  if (ingredient.unitMode !== 'scale' || units <= 0) return 1;
  return Math.cbrt(units / Math.max(ingredient.defaultUnits, 1));
}

/** height of one ingredient layer for the given units */
export function layerHeight(ingredient: Ingredient, units: number): number {
  if (units <= 0) return 0;
  switch (ingredient.unitMode) {
    case 'stack':
      return ingredient.thickness * units;
    case 'scale':
      return ingredient.thickness * scaleFactor(ingredient, units);
    case 'count':
      return ingredient.thickness;
  }
}

export function computeLayout(food: Food, units: UnitsMap): FoodLayout {
  const baseHeight = food.base?.thickness ?? 0;
  let cursor = baseHeight; // assembled: top of what is already stacked
  let visibleIndex = 0;
  const layers: LayerLayout[] = [];

  for (const ingredient of food.ingredients) {
    const n = units[ingredient.id] ?? ingredient.defaultUnits;
    if (n <= 0) continue; // removed by the user → not drawn

    const height = layerHeight(ingredient, n);
    const assembledY = Math.max(baseHeight, cursor + (ingredient.yOffset ?? 0));
    // exploded: same stacking, plus one extra gap per layer below
    const explodedY = assembledY + (visibleIndex + 1) * food.explodeGap;

    layers.push({ ingredient, units: n, height, scale: scaleFactor(ingredient, n), assembledY, explodedY });
    cursor = Math.max(cursor, assembledY + height);
    visibleIndex++;
  }

  const last = layers[layers.length - 1];
  return {
    layers,
    assembledHeight: cursor,
    explodedHeight: last ? last.explodedY + last.height : baseHeight,
  };
}
