import * as THREE from 'three';
import { useDisposable } from '../../../../lib/hooks';
import { FoodMaterial } from '../shared/FoodMaterial';
import type { PartProps } from '../shared/partState';

/**
 * A square cheese slice that "melts" over the patty:
 * a thin box with many segments whose corners are bent downward.
 */
export function CheeseSlice({ height, index }: PartProps) {
  const h = height;
  const geometry = useDisposable(() => {
    const size = 2.0;
    const g = new THREE.BoxGeometry(size, h, size, 20, 1, 20);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const r = Math.hypot(x, z);
      // further than 0.95 from the centre → droop down (quadratic = smooth bend)
      if (r > 0.95) pos.setY(i, pos.getY(i) - (r - 0.95) ** 2 * 0.9);
    }
    g.translate(0, h / 2, 0);
    g.computeVertexNormals();
    return g;
  }, [h]);

  return (
    <mesh geometry={geometry} rotation-y={Math.PI / 4 + index * 0.4} castShadow receiveShadow>
      {/* low roughness = a bit shiny, like melted cheese */}
      <FoodMaterial color="#f5ad24" roughness={0.4} sheen={0.06} texture="cheese" bumpScale={0.4} clearcoat={0.25} />
    </mesh>
  );
}
