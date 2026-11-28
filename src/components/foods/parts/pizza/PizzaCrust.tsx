import { useDisposable } from '../../../../lib/hooks';
import { FoodMaterial } from '../shared/FoodMaterial';
import type { PartProps } from '../shared/partState';
import { createWedgeGeometry, HALF_ANGLE, PIZZA_R, PIZZA_SHIFT_X } from './wedge';

/**
 * Pizza crust: a flat wedge of dough + a puffy rim along the outer edge.
 * The rim is a TORUS (doughnut) cut to a 45° arc (`arc` = last TorusGeometry argument).
 */
export function PizzaCrust({ height }: PartProps) {
  const h = height;
  const base = useDisposable(() => createWedgeGeometry(h, 0, 32), [h]);
  const rimTube = 0.17;

  return (
    <group position-x={PIZZA_SHIFT_X}>
      <mesh geometry={base} castShadow receiveShadow>
        <FoodMaterial color="#e6b673" roughness={0.85} />
      </mesh>
      {/* rotation-y turns the arc so it is centred on +X like the wedge */}
      <group rotation-y={HALF_ANGLE} position-y={h * 0.75}>
        <mesh rotation-x={Math.PI / 2} castShadow receiveShadow>
          <torusGeometry args={[PIZZA_R - rimTube * 0.6, rimTube, 14, 40, HALF_ANGLE * 2]} />
          <FoodMaterial color="#c98940" roughness={0.7} />
        </mesh>
      </group>
    </group>
  );
}
