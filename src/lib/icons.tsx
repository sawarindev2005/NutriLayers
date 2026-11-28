import {
  Avocado,
  Bird,
  BowlFood,
  BowlSteam,
  Bread,
  Carrot,
  Cheese,
  CookingPot,
  Cow,
  Cube,
  Drop,
  DropHalf,
  Egg,
  Fish,
  FishSimple,
  ForkKnife,
  Grains,
  Hamburger,
  Jar,
  Leaf,
  Nut,
  Orange,
  Pepper,
  Pizza,
  Plant,
  Shrimp,
  Tree,
  type Icon,
  type IconWeight,
} from '@phosphor-icons/react';

/**
 * Food icons (Phosphor Icons, bundled with the app — no download at runtime).
 *
 * Data files refer to icons by NAME (`"icon": "Hamburger"` in JSON), and this map turns the
 * name into a component. To use a new icon: import it above, add it here, then use the name in JSON.
 * Browse names at https://phosphoricons.com
 */
export const ICONS = {
  Avocado,
  Bird,
  BowlFood,
  BowlSteam,
  Bread,
  Carrot,
  Cheese,
  CookingPot,
  Cow,
  Cube,
  Drop,
  DropHalf,
  Egg,
  Fish,
  FishSimple,
  ForkKnife,
  Grains,
  Hamburger,
  Jar,
  Leaf,
  Nut,
  Orange,
  Pepper,
  Pizza,
  Plant,
  Shrimp,
  Tree,
} satisfies Record<string, Icon>;

export type IconName = keyof typeof ICONS;

export function isIconName(name: string): name is IconName {
  return name in ICONS;
}

/** Draws a food icon by name; unknown names fall back to a fork & knife. */
export function FoodIcon({ name, size = 22, weight = 'duotone', className }: { name: string; size?: number; weight?: IconWeight; className?: string }) {
  const Component = isIconName(name) ? ICONS[name] : ForkKnife;
  return <Component size={size} weight={weight} className={className} aria-hidden="true" />;
}
