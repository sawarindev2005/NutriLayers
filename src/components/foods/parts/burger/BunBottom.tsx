import * as THREE from 'three';
import { useDisposable } from '../../../../lib/hooks';
import { FoodMaterial } from '../shared/FoodMaterial';
import type { PartProps } from '../shared/partState';

const R = 1.1;

/** Bottom bun: a rounded disc (LatheGeometry) with a golden crust and a light crumb on top. */
export function BunBottom({ height }: PartProps) {
  const h = height;
  const geometry = useDisposable(() => {
    const pts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(R * 0.9, 0),
      new THREE.Vector2(R * 0.99, h * 0.2),
      new THREE.Vector2(R, h * 0.6),
      new THREE.Vector2(R * 0.98, h * 0.92),
      new THREE.Vector2(R * 0.95, h),
      new THREE.Vector2(0, h),
    ];
    return new THREE.LatheGeometry(pts, 64);
  }, [h]);

  return (
    <group>
      <mesh geometry={geometry} castShadow receiveShadow>
        <FoodMaterial color="#c47a34" roughness={0.6} />
      </mesh>
      <mesh position-y={h + 0.003} rotation-x={-Math.PI / 2} receiveShadow>
        <circleGeometry args={[R * 0.95, 48]} />
        <FoodMaterial color="#efd09a" roughness={0.9} />
      </mesh>
    </group>
  );
}
