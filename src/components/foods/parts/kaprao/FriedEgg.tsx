import * as THREE from 'three';
import { useDisposable } from '../../../../lib/hooks';
import { FoodMaterial } from '../shared/FoodMaterial';
import type { PartProps } from '../shared/partState';

/**
 * Thai-style fried egg (ไข่ดาว): an irregular white with a crispy golden edge
 * and a glossy dome of yolk. "count" mode: 2 eggs = 2 side by side.
 */
export function FriedEgg({ height, count }: PartProps) {
  const white = useDisposable(() => {
    const g = new THREE.CylinderGeometry(0.62, 0.66, height * 0.3, 48, 1);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const a = Math.atan2(z, x);
      const k = 1 + 0.1 * Math.sin(a * 3) + 0.06 * Math.sin(a * 7 + 1);
      pos.setX(i, x * k);
      pos.setZ(i, z * k);
    }
    g.translate(0, height * 0.15, 0);
    g.computeVertexNormals();
    return g;
  }, [height]);

  const offsets = count === 1 ? [[0, 0]] : Array.from({ length: count }, (_, i) => [(i - (count - 1) / 2) * 1.1, i * 0.25]);

  return (
    <group>
      {offsets.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]} rotation-y={i * 2.1}>
          {/* crispy brown frill, slightly larger and under the white */}
          <mesh geometry={white} scale={[1.1, 0.5, 1.1]} castShadow receiveShadow>
            <FoodMaterial color="#c58a3e" roughness={0.7} texture="crust" repeat={[4, 1]} bumpScale={1} />
          </mesh>
          <mesh geometry={white} position-y={height * 0.04} castShadow receiveShadow>
            <FoodMaterial color="#fbf7ee" roughness={0.35} texture="eggWhite" bumpScale={0.4} clearcoat={0.3} />
          </mesh>
          {/* yolk: a squashed half-sphere (phi/theta args cut a sphere in half) */}
          <mesh position={[0.08, height * 0.32, -0.05]} scale={[1, 0.62, 1]} castShadow>
            <sphereGeometry args={[0.28, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <FoodMaterial color="#f5a114" roughness={0.18} sheen={0.08} clearcoat={1} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
