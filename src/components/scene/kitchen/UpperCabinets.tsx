import { RoundedBox } from '@react-three/drei';
import { KitchenMaterial } from './KitchenMaterial';
import { COUNTER_TOP } from './Countertop';
import { WALL_Z } from './BackWall';

const DOOR_W = 3.6;
const DOOR_H = 5.6;
const DEPTH = 3.2;
const BOTTOM = COUNTER_TOP + 5.6; // underside of the wall cabinets
const GREY = '#a5a9ad';
const GREY_LIGHT = '#b4b8bc';

/**
 * One "shaker" cabinet door: a flat panel + a slightly raised frame around it
 * (4 thin boxes) + a small black bar handle. `glass` swaps the panel for see-through glass.
 */
function Door({ x, glass = false }: { x: number; glass?: boolean }) {
  const frame = 0.32; // width of the raised frame
  const z = DEPTH / 2 + 0.06; // front face of the cabinet body
  return (
    <group position={[x, BOTTOM + DOOR_H / 2, z]}>
      {glass ? (
        <>
          <mesh position-z={-0.02}>
            <planeGeometry args={[DOOR_W - frame * 2, DOOR_H - frame * 2]} />
            <meshStandardMaterial color="#dfe6ea" transparent opacity={0.35} roughness={0.05} />
          </mesh>
          {/* white jars on a glass shelf inside */}
          {[-0.8, 0.6].map((jx) => (
            <mesh key={jx} position={[jx, -0.6, -1]}>
              <cylinderGeometry args={[0.45, 0.45, 1.3, 20]} />
              <KitchenMaterial color="#f4f4f2" roughness={0.3} />
            </mesh>
          ))}
        </>
      ) : (
        <mesh position-z={-0.03}>
          <boxGeometry args={[DOOR_W - frame * 2, DOOR_H - frame * 2, 0.06]} />
          <KitchenMaterial color={GREY} roughness={0.5} />
        </mesh>
      )}
      {/* raised frame */}
      {[
        [0, DOOR_H / 2 - frame / 2, DOOR_W, frame],
        [0, -DOOR_H / 2 + frame / 2, DOOR_W, frame],
        [-DOOR_W / 2 + frame / 2, 0, frame, DOOR_H],
        [DOOR_W / 2 - frame / 2, 0, frame, DOOR_H],
      ].map(([fx, fy, w, h], i) => (
        <mesh key={i} position={[fx, fy, 0]}>
          <boxGeometry args={[w, h, 0.12]} />
          <KitchenMaterial color={GREY_LIGHT} roughness={0.45} />
        </mesh>
      ))}
      {/* handle near the bottom edge (upper cabinets open from below) */}
      <mesh position={[0, -DOOR_H / 2 + 0.6, 0.12]} rotation-z={Math.PI / 2}>
        <capsuleGeometry args={[0.06, 1.1, 4, 8]} />
        <KitchenMaterial color="#1f2326" roughness={0.3} metalness={0.6} />
      </mesh>
    </group>
  );
}

/**
 * A row of grey wall cabinets above the window, like the reference photo:
 * mostly solid doors, one glass door, and a gap on the left for the range hood.
 */
export function UpperCabinets() {
  // door centres from left to right (the hood sits around x = -17)
  const xs = [-10.8, -7.2, -3.6, 0, 3.6, 7.2, 10.8, 14.4, 18];
  const glassAt = 3.6;
  return (
    <group position-z={WALL_Z + DEPTH / 2}>
      {/* cabinet carcass behind the doors */}
      <RoundedBox args={[xs.length * DOOR_W, DOOR_H + 0.2, DEPTH]} radius={0.05} position={[(xs[0] + xs[xs.length - 1]) / 2, BOTTOM + DOOR_H / 2, 0]}>
        <KitchenMaterial color={GREY_LIGHT} roughness={0.5} />
      </RoundedBox>
      {xs.map((x) => (
        <Door key={x} x={x} glass={x === glassAt} />
      ))}
    </group>
  );
}
