import { BackWall } from './BackWall';
import { Countertop } from './Countertop';
import { HerbPot, KnifeBlock, StoveCorner } from './CounterProps';
import { Fridge } from './Fridge';
import { UpperCabinets } from './UpperCabinets';

/**
 * Modern white & grey kitchen backdrop (white marble counter, grey stone-tile wall,
 * long garden window, grey shaker wall cabinets, black hood, stainless fridge).
 * Everything is built from basic shapes + procedural textures.
 *
 * Tricks that keep the FOOD the star:
 *  - fog (set in FoodCanvas) softly fades the far wall into the light-grey background
 *  - the room is neutral grey/white; the food is the only strongly coloured thing
 *  - only objects near the food cast shadows
 *
 * `detailed = false` (phones) drops the smaller props to save GPU time.
 * The kitchen has no event handlers, so it never steals clicks from the food.
 */
export function KitchenScene({ detailed }: { detailed: boolean }) {
  return (
    <group>
      <Countertop />
      <BackWall detailed={detailed} />
      <UpperCabinets />
      <HerbPot />
      {detailed && (
        <>
          <StoveCorner />
          <KnifeBlock />
          <Fridge />
        </>
      )}
    </group>
  );
}
