import { useCurrentFood, useFoodLayout } from '../../store/useAppStore';
import { BASE_COMPONENTS } from './partRegistry';
import { LayerPart } from './LayerPart';

/**
 * Draws the current food from DATA: it does not know what a burger is.
 * It asks `computeLayout` (via useFoodLayout) where each layer goes
 * and renders one `LayerPart` per ingredient.
 */
export function FoodModel() {
  const food = useCurrentFood();
  const layout = useFoodLayout();
  const Base = food.base ? BASE_COMPONENTS[food.base.part] : null;

  return (
    // `key={food.id}`: a new menu = a brand-new subtree, so React unmounts the old one
    // and R3F disposes its geometries/materials.
    <group key={food.id}>
      {Base && food.base && <Base height={food.base.thickness} />}
      {layout.layers.map((layer) => (
        <LayerPart key={layer.ingredient.id} layer={layer} />
      ))}
    </group>
  );
}
