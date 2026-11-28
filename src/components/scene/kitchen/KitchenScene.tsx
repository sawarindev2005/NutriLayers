import { BackWall } from './BackWall';
import { Countertop } from './Countertop';
import { HerbPot, KnifeBlock, OilAndMill } from './CounterProps';
import { PotRail, Shelf } from './ShelfAndPots';

/**
 * The chef's-kitchen backdrop. Everything is built from basic shapes + procedural textures.
 *
 * Tricks that keep the FOOD the star:
 *  - fog (set in FoodCanvas) softly fades the far wall into the cream background colour
 *  - background props are matte and muted; the food is glossier and more saturated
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
      <HerbPot />
      {detailed && (
        <>
          <Shelf />
          <PotRail />
          <KnifeBlock />
          <OilAndMill />
        </>
      )}
    </group>
  );
}
