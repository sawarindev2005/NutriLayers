import { createElement, type ComponentType } from 'react';
import type { PartProps } from './parts/shared/partState';
// burger
import { BunTop } from './parts/burger/BunTop';
import { BunBottom } from './parts/burger/BunBottom';
import { Patty } from './parts/burger/Patty';
import { CheeseSlice } from './parts/burger/CheeseSlice';
import { Lettuce } from './parts/burger/Lettuce';
import { TomatoSlices } from './parts/burger/TomatoSlices';
import { Pickles } from './parts/burger/Pickles';
// pizza
import { PizzaCrust } from './parts/pizza/PizzaCrust';
import { PizzaSauce } from './parts/pizza/PizzaSauce';
import { Mozzarella } from './parts/pizza/Mozzarella';
import { GreenPepper, Olives, Pepperoni } from './parts/pizza/Toppings';
// kaprao
import { RiceMound } from './parts/kaprao/RiceMound';
import { MincedChicken } from './parts/kaprao/MincedMeat';
import { Chili, HolyBasil } from './parts/kaprao/HolyBasil';
import { FriedEgg } from './parts/kaprao/FriedEgg';
// salad
import {
  AvocadoSlices,
  CarrotShreds,
  CherryTomatoes,
  ChickenStrips,
  CucumberSlices,
  DressingDrizzle,
  RomaineBed,
} from './parts/salad/SaladParts';
// shared
import { Sauce } from './parts/shared/Sauce';
import { Plate } from './parts/shared/Plate';
import { Bowl } from './parts/shared/Bowl';

/** the same Sauce shape in another colour / size (no new component file needed) */
function sauceVariant(color: string, radius: number): ComponentType<PartProps> {
  const Variant = (props: PartProps) => createElement(Sauce, { ...props, color, radius });
  Variant.displayName = `Sauce(${color})`;
  return Variant;
}

/**
 * Maps the `"part"` name written in food JSON → the React component that draws it.
 *
 * Adding a new ingredient look:
 *   1. create `parts/<menu>/MyPart.tsx` (it receives PartProps and sits on y = 0)
 *   2. add one line here: `MyPart,`
 *   3. use `"part": "MyPart"` in the JSON
 */
export const PART_COMPONENTS: Record<string, ComponentType<PartProps>> = {
  // burger
  BunTop,
  BunBottom,
  Patty,
  CheeseSlice,
  Lettuce,
  TomatoSlices,
  Pickles,
  Sauce,
  // pizza
  PizzaCrust,
  PizzaSauce,
  Mozzarella,
  Pepperoni,
  GreenPepper,
  Olives,
  // kaprao
  RiceMound,
  MincedChicken,
  HolyBasil,
  Chili,
  FriedEgg,
  OilGlaze: sauceVariant('#e2b64a', 0.75),
  FishSauce: sauceVariant('#a8611c', 0.6),
  OysterSauce: sauceVariant('#4a2a16', 0.55),
  // salad
  RomaineBed,
  CarrotShreds,
  CucumberSlices,
  CherryTomatoes,
  ChickenStrips,
  AvocadoSlices,
  DressingDrizzle,
};

/** Non-clickable bases under the food (they only get a height) */
export const BASE_COMPONENTS: Record<string, ComponentType<{ height: number }>> = {
  Plate,
  Bowl,
};
