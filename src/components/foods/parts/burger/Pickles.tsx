import { FoodMaterial } from '../shared/FoodMaterial';
import type { PartProps } from '../shared/partState';
import { ringPositions } from '../shared/arrange';

/** Dill pickle slices: small green discs with a paler centre, spread in a ring. */
export function Pickles({ height, count }: PartProps) {
  const h = height;
  return (
    <group>
      {ringPositions(count, 0.6, 0.4).map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position-y={h / 2} castShadow>
            <cylinderGeometry args={[0.26, 0.26, h, 24]} />
            <FoodMaterial color="#6e8a2c" roughness={0.4} />
          </mesh>
          <mesh position-y={h + 0.002} rotation-x={-Math.PI / 2}>
            <circleGeometry args={[0.2, 24]} />
            <FoodMaterial color="#b9c66b" roughness={0.35} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
