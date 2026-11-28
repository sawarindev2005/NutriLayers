import type { ComponentType } from 'react';
import type { PartProps } from './parts/shared/partState';
import { BunTop } from './parts/burger/BunTop';
import { BunBottom } from './parts/burger/BunBottom';
import { Patty } from './parts/burger/Patty';
import { CheeseSlice } from './parts/burger/CheeseSlice';
import { Lettuce } from './parts/burger/Lettuce';
import { TomatoSlices } from './parts/burger/TomatoSlices';
import { Pickles } from './parts/burger/Pickles';
import { Sauce } from './parts/shared/Sauce';
import { Plate } from './parts/shared/Plate';
import { Bowl } from './parts/shared/Bowl';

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
};

/** Non-clickable bases under the food (they only get a height) */
export const BASE_COMPONENTS: Record<string, ComponentType<{ height: number }>> = {
  Plate,
  Bowl,
};
