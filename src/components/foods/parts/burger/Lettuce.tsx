import * as THREE from 'three';
import { useDisposable } from '../../../../lib/hooks';
import { FoodMaterial } from '../shared/FoodMaterial';
import type { PartProps } from '../shared/partState';

/**
 * Lettuce leaf: a flat ring (disc with a tiny hole) whose surface is waved
 * up and down with sine functions, stronger towards the edge → frilly leaf.
 */
export function Lettuce({ height, index }: PartProps) {
  const h = height;
  const geometry = useDisposable(() => {
    const R = 1.32;
    // RingGeometry has both angle segments (72) and ring segments (8) → enough vertices to bend
    const g = new THREE.RingGeometry(0.02, R, 72, 8);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const r = Math.hypot(x, y);
      const a = Math.atan2(y, x);
      const edge = (r / R) ** 1.6; // 0 at centre → 1 at edge
      const wobble = 1 + 0.07 * Math.sin(a * 11 + index * 2);
      pos.setXY(i, x * wobble, y * wobble);
      // ring lies in the XY plane; Z becomes "up" after we rotate it flat
      pos.setZ(i, (Math.sin(a * 9 + index) * 0.07 + Math.sin(a * 4 + 1) * 0.03) * edge);
    }
    g.computeVertexNormals();
    return g;
  }, [index]);

  return (
    <mesh geometry={geometry} rotation-x={-Math.PI / 2} position-y={h * 0.5} castShadow receiveShadow>
      {/* DoubleSide: a leaf is thin, so we must see both its faces */}
      <FoodMaterial color={index % 2 ? '#7cc24a' : '#62ad38'} roughness={0.55} side={THREE.DoubleSide} texture="leaf" bumpScale={0.6} />
    </mesh>
  );
}
