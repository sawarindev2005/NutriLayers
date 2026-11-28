import * as THREE from 'three';
import { useDisposable } from '../../../../lib/hooks';
import { FoodMaterial } from '../shared/FoodMaterial';
import type { PartProps } from '../shared/partState';

/** a cheap, repeatable "noise": a few sine waves mixed together (-1..1) */
function bumpy(angle: number, y: number) {
  return Math.sin(angle * 7) * 0.4 + Math.sin(angle * 13 + 1.3) * 0.3 + Math.sin(angle * 23 + y * 9) * 0.3;
}

/**
 * Beef patty: a flat cylinder whose vertices are pushed in/out a little
 * so it looks hand-formed instead of a perfect machine-made disc.
 */
export function Patty({ height, index }: PartProps) {
  const h = height;
  const geometry = useDisposable(() => {
    const g = new THREE.CylinderGeometry(1.1, 1.12, h, 56, 4);
    const pos = g.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const r = Math.hypot(v.x, v.z);
      if (r > 1e-4) {
        const angle = Math.atan2(v.z, v.x);
        const k = 1 + bumpy(angle, v.y) * 0.025 * (r / 1.1);
        v.x *= k;
        v.z *= k;
      }
      // lumpy top surface
      if (v.y > h / 2 - 1e-4) v.y += Math.sin(v.x * 9) * Math.cos(v.z * 8) * 0.012;
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    g.translate(0, h / 2, 0); // CylinderGeometry is centred → move it so it sits on y = 0
    g.computeVertexNormals(); // recompute lighting directions after moving vertices
    return g;
  }, [h]);

  return (
    <mesh geometry={geometry} rotation-y={index * 1.3} castShadow receiveShadow>
      <FoodMaterial color="#6a3d25" roughness={0.85} texture="seared" repeat={[3, 1]} bumpScale={1.2} />
    </mesh>
  );
}
