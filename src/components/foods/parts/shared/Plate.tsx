import * as THREE from 'three';
import { useDisposable } from '../../../../lib/hooks';
import { FoodMaterial } from './FoodMaterial';

/**
 * A white plate made with LatheGeometry.
 *
 * LATHE = draw a 2D outline (x = distance from centre, y = height) and spin it
 * around the Y axis, like a pottery wheel. Great for plates, bowls and buns.
 */
export function Plate({ height }: { height: number }) {
  const geometry = useDisposable(() => {
    const R = 2.3;
    const pts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(R * 0.55, 0),
      new THREE.Vector2(R * 0.6, height * 0.4),
      new THREE.Vector2(R * 0.62, height * 0.85), // top of the flat well
      new THREE.Vector2(R * 0.95, height * 1.6), // rim rising
      new THREE.Vector2(R, height * 1.9),
      new THREE.Vector2(R * 0.98, height * 2.05),
      new THREE.Vector2(R * 0.6, height * 1.0), // inner rim back down to the well
      new THREE.Vector2(0, height),
    ];
    return new THREE.LatheGeometry(pts, 72);
  }, [height]);

  return (
    <mesh geometry={geometry} receiveShadow castShadow>
      <FoodMaterial color="#f7f4ee" roughness={0.3} side={THREE.DoubleSide} clearcoat={0.7} />
    </mesh>
  );
}
