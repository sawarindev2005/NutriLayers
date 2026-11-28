import { useMemo } from 'react';
import { getFoodTexture } from '../../../lib/proceduralTextures';
import { KitchenMaterial } from './KitchenMaterial';
import { COUNTER_TOP } from './Countertop';

export const WALL_Z = -13;

/** the long window: centre height above the counter and size */
// sits low, just above the counter (like the reference photo), so it shows up behind the food
export const WINDOW = { y: COUNTER_TOP + 2.8, width: 22, height: 3.4 };

/**
 * Back wall in the style of a modern white & grey kitchen:
 *  - large-format grey stone tiles
 *  - a long, low horizontal window with a garden view (a picture drawn in code, shown "unlit"
 *    with MeshBasicMaterial so it looks bright like daylight)
 *  - a black angled range hood on the left
 */
export function BackWall({ detailed }: { detailed: boolean }) {
  const view = useMemo(() => getFoodTexture('windowView').map, []);
  const frame = '#2b2e31';
  const { y, width, height } = WINDOW;

  return (
    <group>
      {/* stone-tiled wall: 80 wide × 26 tall; each texture repeat = 12 × 12 units (2 × 4 tiles) */}
      <mesh position={[0, COUNTER_TOP + 13, WALL_Z]} receiveShadow>
        <planeGeometry args={[80, 26]} />
        <KitchenMaterial color="#b9bcbf" roughness={0.55} texture="stoneTiles" repeat={[6.67, 2.17]} bumpScale={0.5} />
      </mesh>

      {/* long window */}
      <group position={[0, y, WALL_Z + 0.05]}>
        <mesh>
          <planeGeometry args={[width, height]} />
          <meshBasicMaterial map={view} />
        </mesh>
        {/* thin dark aluminium frame */}
        {[
          [0, height / 2 + 0.1, width + 0.4, 0.2],
          [0, -height / 2 - 0.1, width + 0.4, 0.2],
          [-width / 2 - 0.1, 0, 0.2, height + 0.4],
          [width / 2 + 0.1, 0, 0.2, height + 0.4],
          [-width / 6, 0, 0.12, height],
          [width / 6, 0, 0.12, height],
        ].map(([x, yy, w, h], i) => (
          <mesh key={i} position={[x, yy, 0.08]}>
            <boxGeometry args={[w, h, 0.16]} />
            <KitchenMaterial color={frame} roughness={0.4} metalness={0.4} />
          </mesh>
        ))}
      </group>

      {detailed && <RangeHood />}
    </group>
  );
}

/** Black glass angled range hood (left side), hanging under the cabinets. */
function RangeHood() {
  return (
    <group position={[-17, COUNTER_TOP + 7.2, WALL_Z + 1.9]}>
      {/* slanted glass front: a thin box tilted towards the wall */}
      <mesh rotation-x={-0.75} castShadow>
        <boxGeometry args={[7, 3.6, 0.18]} />
        <meshStandardMaterial color="#121416" roughness={0.12} metalness={0.3} />
      </mesh>
      {/* body behind the glass */}
      <mesh position={[0, 0.7, -0.9]}>
        <boxGeometry args={[6.8, 1.6, 1.6]} />
        <meshStandardMaterial color="#1b1d1f" roughness={0.4} metalness={0.5} />
      </mesh>
    </group>
  );
}
