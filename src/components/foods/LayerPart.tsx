import type { LayerLayout } from '../../lib/layout';
import { PART_COMPONENTS } from './partRegistry';
import { MissingPart } from './parts/shared/MissingPart';

/**
 * One ingredient layer of the food.
 * Decides how many copies to draw from `unitMode` and places the layer at its Y.
 */
export function LayerPart({ layer }: { layer: LayerLayout }) {
  const { ingredient, units } = layer;
  const Part = PART_COMPONENTS[ingredient.part] ?? MissingPart;

  return (
    <group position-y={layer.assembledY}>
      {ingredient.unitMode === 'stack' ? (
        // "stack": one copy per unit, each one `thickness` higher than the previous
        Array.from({ length: units }, (_, i) => (
          <group key={i} position-y={i * ingredient.thickness}>
            <Part height={ingredient.thickness} count={1} scale={1} index={i} />
          </group>
        ))
      ) : (
        <Part height={layer.height} count={units} scale={layer.scale} index={0} />
      )}
    </group>
  );
}
