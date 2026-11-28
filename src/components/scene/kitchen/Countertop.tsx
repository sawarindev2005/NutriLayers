import { RoundedBox } from '@react-three/drei';
import { KitchenMaterial } from './KitchenMaterial';

/** top of the cutting board = y 0 (where the food sits); the marble counter is just below it */
export const BOARD_HEIGHT = 0.35;
export const COUNTER_TOP = -BOARD_HEIGHT;

/**
 * White marble counter (a huge flat box) + a wooden cutting board under the food.
 * RoundedBox (drei) = a box with soft, rounded edges — real objects rarely have sharp corners.
 */
export function Countertop() {
  return (
    <group>
      {/* marble counter: wide and deep so the camera never sees its edges */}
      <mesh position={[0, COUNTER_TOP - 0.6, 0]} receiveShadow>
        <boxGeometry args={[80, 1.2, 32]} />
        <KitchenMaterial color="#f5f6f6" roughness={0.2} texture="marble" repeat={[5, 2]} bumpScale={0.15} />
      </mesh>

      {/* cutting board (end-grain look) */}
      <RoundedBox args={[7.6, BOARD_HEIGHT, 5.8]} radius={0.12} smoothness={4} position={[0, -BOARD_HEIGHT / 2, 0.2]} receiveShadow castShadow>
        <KitchenMaterial color="#b98a5c" roughness={0.6} texture="wood" repeat={[1, 1]} bumpScale={0.4} />
      </RoundedBox>
    </group>
  );
}
