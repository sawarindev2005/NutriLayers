import { FoodMaterial } from '../shared/FoodMaterial';
import type { PartProps } from '../shared/partState';
import { ringPositions } from '../shared/arrange';

/**
 * Round tomato slices ("count" mode: `count` slices placed around the centre).
 * Each slice = red cylinder + lighter flesh disc on top + little seed pockets.
 */
export function TomatoSlices({ height, count }: PartProps) {
  const h = height;
  return (
    <group>
      {ringPositions(count, 0.48).map(([x, z], i) => (
        <group key={i} position={[x, 0, z]} rotation-y={i * 0.9}>
          <mesh position-y={h / 2} castShadow receiveShadow>
            <cylinderGeometry args={[0.52, 0.52, h, 32]} />
            <FoodMaterial color="#d63a28" roughness={0.35} sheen={0.05} clearcoat={0.5} />
          </mesh>
          <mesh position-y={h + 0.002} rotation-x={-Math.PI / 2}>
            <circleGeometry args={[0.44, 32]} />
            <FoodMaterial color="#ee5f45" roughness={0.3} sheen={0.06} clearcoat={0.6} />
          </mesh>
          {/* 4 seed pockets */}
          {[0, 1, 2, 3].map((s) => (
            <mesh
              key={s}
              position={[Math.cos((s * Math.PI) / 2) * 0.22, h + 0.004, Math.sin((s * Math.PI) / 2) * 0.22]}
              rotation={[-Math.PI / 2, 0, (s * Math.PI) / 2]}
              scale={[1, 0.6, 1]}
            >
              <circleGeometry args={[0.11, 16]} />
              <FoodMaterial color="#f7b48a" roughness={0.3} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}
