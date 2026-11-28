import * as THREE from 'three';
import { useDisposable } from '../../../../lib/hooks';
import { FoodMaterial } from './FoodMaterial';

/**
 * A wide salad bowl (LatheGeometry: a 2D outline spun around Y).
 * The bowl walls go much higher than `height` (the flat inner floor), so food sits inside it.
 */
export function Bowl({ height }: { height: number }) {
  const geometry = useDisposable(() => {
    const pts: THREE.Vector2[] = [new THREE.Vector2(0, 0), new THREE.Vector2(0.9, 0), new THREE.Vector2(0.95, 0.12)];
    // outer wall: a quarter-ellipse
    for (let i = 0; i <= 12; i++) {
      const a = (i / 12) * (Math.PI / 2);
      pts.push(new THREE.Vector2(0.95 + Math.sin(a) * 1.35, 0.12 + (1 - Math.cos(a)) * 1.0));
    }
    // rim + inner wall back to the floor
    pts.push(new THREE.Vector2(2.22, 1.12));
    for (let i = 12; i >= 0; i--) {
      const a = (i / 12) * (Math.PI / 2);
      pts.push(new THREE.Vector2(0.9 + Math.sin(a) * 1.22, height + (1 - Math.cos(a)) * (1.08 - height)));
    }
    pts.push(new THREE.Vector2(0, height));
    return new THREE.LatheGeometry(pts, 72);
  }, [height]);

  return (
    <mesh geometry={geometry} receiveShadow castShadow>
      <FoodMaterial color="#2f6f6a" roughness={0.4} side={THREE.DoubleSide} clearcoat={0.6} />
    </mesh>
  );
}
