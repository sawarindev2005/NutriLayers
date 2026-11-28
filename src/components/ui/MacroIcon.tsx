import { Barbell, Drop, Grains, Leaf, type Icon } from '@phosphor-icons/react';
import { MACROS, type MacroKey } from '../../lib/macros';

/** colour of the fiber/vegetable icon (separate from the three energy macros) */
export const FIBER_COLOR = '#4f8a3c';

const ICON_FOR: Record<MacroKey | 'fiber', Icon> = {
  protein: Barbell, // builds muscle
  carbs: Grains,
  fat: Drop,
  fiber: Leaf,
};

/**
 * Macro icons (Phosphor, duotone) in each macro's colour, so macros are never
 * told apart by colour alone: protein = barbell, carbs = grains, fat = drop, fiber = leaf.
 */
export function MacroIcon({ macro, size = 16 }: { macro: MacroKey | 'fiber'; size?: number }) {
  const color = macro === 'fiber' ? FIBER_COLOR : MACROS.find((m) => m.key === macro)!.color;
  const Component = ICON_FOR[macro];
  return <Component size={size} weight="duotone" color={color} className="shrink-0" aria-hidden="true" />;
}
