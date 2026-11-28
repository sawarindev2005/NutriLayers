import { RoundedBox } from '@react-three/drei';
import { useCallback } from 'react';
import * as THREE from 'three';
import { FoodMaterial } from '../parts/shared/FoodMaterial';
import { ScatterInstances } from '../parts/shared/ScatterInstances';
import { SmallPlate, useBlobGeometry } from './shared';

/**
 * Protein foods. Meats and fish are "blobs" (noisy squashed spheres) with
 * different shapes, colours and textures; a few use slices to show the inside.
 */

export function ChickenBreast() {
  const g = useBlobGeometry([1.35, 0.32, 0.8], 0.07, 11);
  return (
    <group>
      <SmallPlate />
      <mesh geometry={g} position-y={0.36} rotation-y={0.4} castShadow receiveShadow>
        <FoodMaterial color="#d9a467" roughness={0.55} texture="seared" repeat={[2, 1]} bumpScale={0.8} clearcoat={0.2} />
      </mesh>
    </group>
  );
}

export function ChickenThigh() {
  const g = useBlobGeometry([0.95, 0.42, 0.75], 0.14, 21);
  return (
    <group>
      <SmallPlate />
      <mesh geometry={g} position-y={0.45} castShadow receiveShadow>
        <FoodMaterial color="#c98a4c" roughness={0.5} texture="seared" repeat={[2, 2]} bumpScale={0.6} clearcoat={0.35} />
      </mesh>
    </group>
  );
}

/** roasted pork tenderloin: a browned log + two slices showing the pale-pink inside */
export function PorkTenderloin() {
  const log = useBlobGeometry([1.2, 0.4, 0.42], 0.04, 31);
  return (
    <group>
      <SmallPlate />
      <mesh geometry={log} position={[-0.25, 0.44, -0.2]} castShadow receiveShadow>
        <FoodMaterial color="#9a5a33" roughness={0.55} texture="seared" bumpScale={0.5} />
      </mesh>
      {[0, 1].map((i) => (
        <group key={i} position={[0.8 + i * 0.35, 0.12 + i * 0.02, 0.55]} rotation={[-Math.PI / 2 + 0.2, 0, 0.3]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.4, 0.4, 0.14, 28]} />
            <FoodMaterial color="#9a5a33" roughness={0.55} />
          </mesh>
          <mesh position-y={0.071}>
            <circleGeometry args={[0.36, 28]} />
            <FoodMaterial color="#efc9b0" roughness={0.6} texture="skin" bumpScale={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** grilled sirloin steak with grill marks + one cut slice showing a pink centre */
export function Steak() {
  const g = useBlobGeometry([1.3, 0.3, 0.9], 0.06, 41);
  return (
    <group>
      <SmallPlate />
      <mesh geometry={g} position-y={0.34} castShadow receiveShadow>
        <FoodMaterial color="#5e3320" roughness={0.6} texture="seared" repeat={[2, 2]} bumpScale={1} clearcoat={0.2} />
      </mesh>
      <group position={[1.05, 0.2, 0.75]} rotation={[0, -0.6, Math.PI / 2 - 0.15]}>
        <RoundedBox args={[0.5, 0.18, 0.9]} radius={0.05} castShadow>
          <FoodMaterial color="#c9605a" roughness={0.5} texture="skin" bumpScale={0.3} />
        </RoundedBox>
      </group>
    </group>
  );
}

export function SalmonFillet() {
  const g = useBlobGeometry([1.4, 0.32, 0.6], 0.04, 51);
  return (
    <group>
      <SmallPlate />
      <mesh geometry={g} position-y={0.36} castShadow receiveShadow>
        {/* the salmon texture holds the real colours → white base colour */}
        <FoodMaterial color="#ffffff" roughness={0.45} texture="salmon" repeat={[1, 1]} bumpScale={0.4} clearcoat={0.3} />
      </mesh>
    </group>
  );
}

export function TilapiaFillet() {
  const g = useBlobGeometry([1.4, 0.18, 0.6], 0.05, 61);
  return (
    <group>
      <SmallPlate />
      <mesh geometry={g} position-y={0.22} rotation-y={0.5} castShadow receiveShadow>
        <FoodMaterial color="#eee3cf" roughness={0.55} texture="crust" repeat={[2, 1]} bumpScale={0.4} />
      </mesh>
    </group>
  );
}

/** cooked shrimp: a curled body made of shrinking torus segments + a tail fan */
function OneShrimp() {
  const segments = 6;
  return (
    <group>
      {Array.from({ length: segments }, (_, i) => {
        const t = i / segments;
        return (
          <mesh key={i} rotation-z={-t * Math.PI * 1.2} castShadow>
            <torusGeometry args={[0.42, 0.17 * (1 - t * 0.55), 12, 8, (Math.PI * 1.2) / segments + 0.05]} />
            <FoodMaterial color={i % 2 ? '#f39a6b' : '#f7b48a'} roughness={0.35} clearcoat={0.5} />
          </mesh>
        );
      })}
      {/* tail */}
      <mesh position={[0.22, -0.4, 0]} rotation-z={-0.4} scale={[1, 0.6, 0.25]}>
        <coneGeometry args={[0.18, 0.35, 12]} />
        <FoodMaterial color="#e2603a" roughness={0.4} />
      </mesh>
    </group>
  );
}

export function Shrimp() {
  return (
    <group>
      <SmallPlate />
      {[
        [-0.6, 0.2, 0, 0],
        [0.4, 0.2, -0.4, 1.8],
        [0.55, 0.2, 0.6, 3.6],
      ].map(([x, y, z, r], i) => (
        // lying on its side: rotate the curled shrimp flat
        <group key={i} position={[x, y, z]} rotation={[Math.PI / 2, 0, r]}>
          <OneShrimp />
        </group>
      ))}
    </group>
  );
}

/** a whole hard-boiled egg + one cut half showing the yolk */
export function BoiledEgg() {
  return (
    <group>
      <SmallPlate />
      <mesh position={[-0.5, 0.55, -0.2]} scale={[0.5, 0.65, 0.5]} rotation-z={1.3} castShadow>
        <sphereGeometry args={[1, 32, 24]} />
        <FoodMaterial color="#f8f1e4" roughness={0.35} clearcoat={0.3} />
      </mesh>
      {/* half: sphere with only the lower half (thetaStart/thetaLength) lying on its back */}
      <group position={[0.55, 0.42, 0.35]} rotation-x={Math.PI}>
        <mesh scale={[0.5, 0.65, 0.5]} rotation-x={Math.PI / 2} castShadow>
          <sphereGeometry args={[1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <FoodMaterial color="#fbf7ee" roughness={0.4} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <mesh position={[0.55, 0.43, 0.35]} rotation-x={-Math.PI / 2} scale={[0.5, 0.65, 1]}>
        <circleGeometry args={[0.98, 32]} />
        <FoodMaterial color="#fbf7ee" roughness={0.45} />
      </mesh>
      <mesh position={[0.55, 0.44, 0.35]} rotation-x={-Math.PI / 2} scale={[0.5, 0.65, 1]}>
        <circleGeometry args={[0.5, 32]} />
        <FoodMaterial color="#f2b632" roughness={0.6} texture="crumb" bumpScale={0.3} />
      </mesh>
    </group>
  );
}

export function Tofu() {
  const cubes: [number, number, number, number][] = [
    [-0.6, 0.32, -0.1, 0.2],
    [0.3, 0.32, -0.45, -0.3],
    [0.45, 0.32, 0.45, 0.6],
  ];
  return (
    <group>
      <SmallPlate />
      {cubes.map(([x, y, z, r], i) => (
        <RoundedBox key={i} args={[0.75, 0.55, 0.75]} radius={0.06} smoothness={3} position={[x, y, z]} rotation-y={r} castShadow receiveShadow>
          <FoodMaterial color="#f1e7cc" roughness={0.6} texture="crumb" repeat={[0.5, 0.5]} bumpScale={0.3} />
        </RoundedBox>
      ))}
    </group>
  );
}

/** squid rings (torus) scattered on a plate */
export function SquidRings() {
  const place = useCallback((_i: number, random: () => number, obj: THREE.Object3D) => {
    const r = Math.sqrt(random()) * 1.1;
    const a = random() * Math.PI * 2;
    obj.position.set(Math.cos(a) * r, 0.16 + random() * 0.12, Math.sin(a) * r);
    obj.rotation.set(Math.PI / 2 + (random() - 0.5) * 0.6, (random() - 0.5) * 0.6, random() * Math.PI);
    const s = 0.8 + random() * 0.4;
    obj.scale.set(s, s * 0.85, s);
  }, []);
  return (
    <group>
      <SmallPlate />
      <ScatterInstances count={9} seed={13} place={place}>
        <torusGeometry args={[0.28, 0.08, 10, 28]} />
        <FoodMaterial color="#f3e6e2" roughness={0.35} clearcoat={0.4} />
      </ScatterInstances>
    </group>
  );
}
