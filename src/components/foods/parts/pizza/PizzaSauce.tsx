import { useDisposable } from '../../../../lib/hooks';
import { FoodMaterial } from '../shared/FoodMaterial';
import type { PartProps } from '../shared/partState';
import { createWedgeGeometry, PIZZA_SHIFT_X } from './wedge';

/** Tomato sauce: a thin, glossy red wedge just inside the crust ("scale" mode = thicker sauce). */
export function PizzaSauce({ height }: PartProps) {
  const geometry = useDisposable(() => createWedgeGeometry(height, 0.22), [height]);
  return (
    <mesh geometry={geometry} position-x={PIZZA_SHIFT_X} receiveShadow>
      <FoodMaterial color="#b8321d" roughness={0.3} clearcoat={0.6} />
    </mesh>
  );
}
