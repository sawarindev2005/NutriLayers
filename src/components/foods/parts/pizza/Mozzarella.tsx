import { useDisposable } from '../../../../lib/hooks';
import { FoodMaterial } from '../shared/FoodMaterial';
import type { PartProps } from '../shared/partState';
import { createWedgeGeometry, PIZZA_SHIFT_X } from './wedge';

/** Melted mozzarella: a wedge with a gently bubbly top (vertices pushed up with sine waves). */
export function Mozzarella({ height, index }: PartProps) {
  const geometry = useDisposable(() => {
    const g = createWedgeGeometry(height, 0.28, 48, 1);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      if (pos.getY(i) > height * 0.99) {
        const x = pos.getX(i);
        const z = pos.getZ(i);
        const bubbles = Math.max(0, Math.sin(x * 7 + index) * Math.cos(z * 9)) * height * 0.8;
        pos.setY(i, pos.getY(i) + bubbles);
      }
    }
    g.computeVertexNormals();
    return g;
  }, [height, index]);

  return (
    <mesh geometry={geometry} position-x={PIZZA_SHIFT_X} castShadow receiveShadow>
      <FoodMaterial color="#f7e2a1" roughness={0.45} sheen={0.05} texture="cheese" repeat={[2, 2]} bumpScale={0.5} clearcoat={0.3} />
    </mesh>
  );
}
