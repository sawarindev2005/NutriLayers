import { KitchenMaterial } from './KitchenMaterial';
import { COUNTER_TOP } from './Countertop';
import { WALL_Z } from './BackWall';

/**
 * Tall stainless-steel side-by-side fridge at the right end of the counter,
 * with a black water dispenser and two long vertical handles.
 */
export function Fridge() {
  const W = 8.5;
  const H = 34;
  const D = 6.5;
  const front = D / 2 + 0.01;
  return (
    <group position={[25, COUNTER_TOP + H / 2 - 18, WALL_Z + D / 2 + 0.3]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[W, H, D]} />
        <KitchenMaterial color="#c9cdd1" metalness={0.85} roughness={0.32} texture="steel" repeat={[1, 3]} bumpScale={0.05} />
      </mesh>
      {/* gap between the two doors */}
      <mesh position={[0, 0, front]}>
        <planeGeometry args={[0.08, H]} />
        <meshBasicMaterial color="#3b3f43" />
      </mesh>
      {/* dispenser panel */}
      <mesh position={[-W / 4, 5, front + 0.01]}>
        <planeGeometry args={[2.2, 3.4]} />
        <meshStandardMaterial color="#141618" roughness={0.2} />
      </mesh>
      {/* handles */}
      {[-0.45, 0.45].map((x) => (
        <mesh key={x} position={[x, 3, front + 0.45]}>
          <cylinderGeometry args={[0.12, 0.12, 12, 10]} />
          <KitchenMaterial color="#d8dbde" metalness={0.9} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
}
