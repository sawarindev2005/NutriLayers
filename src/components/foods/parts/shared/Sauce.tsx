import * as THREE from 'three';
import { useDisposable } from '../../../../lib/hooks';
import { FoodMaterial } from './FoodMaterial';
import type { PartProps } from './partState';

/**
 * A thin, glossy, slightly blobby puddle of sauce ("scale" mode: more sauce = wider).
 * Reused by several menus; the colour can be changed with a wrapper (see `partRegistry.ts`).
 */
export function Sauce({ height, scale, color = '#b81f1b', radius = 0.85 }: PartProps & { color?: string; radius?: number }) {
  const h = height;
  const geometry = useDisposable(() => {
    const g = new THREE.CylinderGeometry(radius, radius, h, 64, 1);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const a = Math.atan2(z, x);
      const k = 1 + 0.09 * Math.sin(a * 5) + 0.05 * Math.sin(a * 11 + 2);
      pos.setX(i, x * k);
      pos.setZ(i, z * k);
    }
    g.translate(0, h / 2, 0);
    g.computeVertexNormals();
    return g;
  }, [h, radius]);

  return (
    <mesh geometry={geometry} scale={[scale, 1, scale]} receiveShadow>
      <FoodMaterial color={color} roughness={0.2} clearcoat={0.8} />
    </mesh>
  );
}
