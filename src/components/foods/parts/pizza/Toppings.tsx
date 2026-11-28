import { useMemo } from 'react';
import { createRandom } from '../../../../lib/random';
import { FoodMaterial } from '../shared/FoodMaterial';
import type { PartProps } from '../shared/partState';
import { PIZZA_SHIFT_X, randomPointInWedge } from './wedge';

/**
 * Spread `count` toppings over the slice. Seeded, so adding one more pepperoni
 * keeps the others where they were.
 */
function useWedgePositions(count: number, seed: number, rMin: number, rMax: number, margin: number) {
  return useMemo(() => {
    const random = createRandom(seed);
    return Array.from({ length: count }, () => randomPointInWedge(random, rMin, rMax, margin));
  }, [count, seed, rMin, rMax, margin]);
}

/** Pepperoni: dark-red discs with a slightly lighter, curled-up top. */
export function Pepperoni({ height, count }: PartProps) {
  const spots = useWedgePositions(count, 11, 0.55, 2.2, 0.17);
  return (
    <group position-x={PIZZA_SHIFT_X}>
      {spots.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]} rotation={[0.08 * Math.sin(i * 3), i, 0.08 * Math.cos(i * 2)]}>
          <mesh position-y={height / 2} castShadow receiveShadow>
            <cylinderGeometry args={[0.17, 0.16, height, 24]} />
            <FoodMaterial color="#a32d1c" roughness={0.45} texture="skin" bumpScale={0.6} clearcoat={0.4} />
          </mesh>
          <mesh position-y={height + 0.001} rotation-x={-Math.PI / 2}>
            <circleGeometry args={[0.13, 24]} />
            <FoodMaterial color="#c2462c" roughness={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** Green pepper rings: thin TORUS shapes (a doughnut is a perfect pepper ring). */
export function GreenPepper({ height, count }: PartProps) {
  const spots = useWedgePositions(count, 23, 0.6, 2.2, 0.16);
  return (
    <group position-x={PIZZA_SHIFT_X}>
      {spots.map(([x, z], i) => (
        <mesh key={i} position={[x, height / 2, z]} rotation={[-Math.PI / 2, 0, i * 0.7]} scale={[1, 0.75, 1]} castShadow>
          <torusGeometry args={[0.15, 0.025, 6, 24]} />
          <FoodMaterial color="#3f8f2f" roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
}

/** Black olive slices: small dark rings. */
export function Olives({ height, count }: PartProps) {
  const spots = useWedgePositions(count, 37, 0.5, 2.2, 0.12);
  return (
    <group position-x={PIZZA_SHIFT_X}>
      {spots.map(([x, z], i) => (
        <mesh key={i} position={[x, height / 2, z]} rotation-x={-Math.PI / 2} castShadow>
          <torusGeometry args={[0.07, 0.035, 8, 18]} />
          <FoodMaterial color="#2b2622" roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}
