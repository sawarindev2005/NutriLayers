import { FoodMaterial } from './FoodMaterial';
import type { PartProps } from './partState';

/**
 * Shown when a JSON "part" name is not in `partRegistry.ts` (a typo, or a component
 * you forgot to register). A pink box is easy to spot while developing.
 */
export function MissingPart({ height }: PartProps) {
  return (
    <mesh position-y={height / 2}>
      <boxGeometry args={[1.6, height, 1.6]} />
      <FoodMaterial color="#ff3ea5" roughness={0.6} />
    </mesh>
  );
}
