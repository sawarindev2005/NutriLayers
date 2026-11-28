import { KitchenMaterial } from './KitchenMaterial';
import { COUNTER_TOP } from './Countertop';

export const WALL_Z = -16;

/**
 * Back wall with white subway tiles, a bright window on the left
 * (an EMISSIVE plane = it glows by itself, it is not a real light) and a stainless range hood.
 */
export function BackWall({ detailed }: { detailed: boolean }) {
  return (
    <group>
      {/* tiled wall: 70 wide × 26 tall */}
      <mesh position={[0, COUNTER_TOP + 13, WALL_Z]} receiveShadow>
        <planeGeometry args={[80, 26]} />
        <KitchenMaterial color="#f7f4ee" roughness={0.3} texture="tiles" repeat={[6.6, 2.2]} bumpScale={0.6} />
      </mesh>

      {/* window: glowing panes + white frame and mullions */}
      <group position={[-12, COUNTER_TOP + 10.5, WALL_Z + 0.05]}>
        <mesh>
          <planeGeometry args={[10, 8]} />
          <KitchenMaterial color="#fffaf0" emissive="#fff4dc" emissiveIntensity={1.6} roughness={1} />
        </mesh>
        {[
          [0, 4.1, 10.6, 0.4],
          [0, -4.1, 10.6, 0.4],
          [-5.1, 0, 0.4, 8.6],
          [5.1, 0, 0.4, 8.6],
          [0, 0, 0.25, 8],
          [0, 0, 10, 0.25],
        ].map(([x, y, w, h], i) => (
          <mesh key={i} position={[x, y, 0.15]}>
            <boxGeometry args={[w, h, 0.3]} />
            <KitchenMaterial color="#f2ede4" roughness={0.5} />
          </mesh>
        ))}
        {/* window sill */}
        <mesh position={[0, -4.5, 0.5]}>
          <boxGeometry args={[11.4, 0.3, 1.1]} />
          <KitchenMaterial color="#efe9df" roughness={0.5} />
        </mesh>
      </group>

      {detailed && <RangeHood />}
    </group>
  );
}

/** Stainless-steel range hood: a sloped box (trapezoid via a 4-sided cylinder) + chimney */
function RangeHood() {
  return (
    <group position={[2, COUNTER_TOP + 15, WALL_Z + 2.2]}>
      {/* CylinderGeometry with 4 radial segments = a pyramid-like box; rotate 45° so faces point forward */}
      <mesh rotation-y={Math.PI / 4} castShadow>
        <cylinderGeometry args={[2.4, 4.6, 2.6, 4, 1]} />
        <KitchenMaterial color="#d9dcdf" metalness={0.9} roughness={0.32} texture="steel" repeat={[1, 2]} bumpScale={0.1} />
      </mesh>
      <mesh position={[0, -1.5, 0]}>
        <boxGeometry args={[6.6, 0.4, 4.4]} />
        <KitchenMaterial color="#cfd3d6" metalness={0.9} roughness={0.28} texture="steel" bumpScale={0.1} />
      </mesh>
      <mesh position={[0, 4, -0.6]}>
        <boxGeometry args={[2.6, 6, 2.2]} />
        <KitchenMaterial color="#d6d9dc" metalness={0.9} roughness={0.35} texture="steel" repeat={[1, 3]} bumpScale={0.1} />
      </mesh>
    </group>
  );
}
