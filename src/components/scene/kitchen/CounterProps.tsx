import { RoundedBox } from '@react-three/drei';
import { useCallback } from 'react';
import * as THREE from 'three';
import { useDisposable } from '../../../lib/hooks';
import { ScatterInstances } from '../../foods/parts/shared/ScatterInstances';
import { KitchenMaterial } from './KitchenMaterial';
import { COUNTER_TOP } from './Countertop';
import { WALL_Z } from './BackWall';

/** Small potted plant in a white pot by the window — the one green accent in the room. */
export function HerbPot() {
  const pot = useDisposable(() => {
    const pts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.95, 0),
      new THREE.Vector2(1.15, 1.9),
      new THREE.Vector2(1.2, 2.1),
      new THREE.Vector2(1.05, 2.1),
      new THREE.Vector2(1.0, 1.85),
      new THREE.Vector2(0, 1.85),
    ];
    return new THREE.LatheGeometry(pts, 40);
  }, []);

  const placeLeaf = useCallback((_i: number, random: () => number, obj: THREE.Object3D) => {
    // leaves on the surface of a rough ball above the pot
    const theta = random() * Math.PI * 2;
    const phi = Math.acos(1 - random() * 1.6);
    const r = 1.1 + random() * 0.35;
    obj.position.set(Math.sin(phi) * Math.cos(theta) * r, 3.0 + Math.cos(phi) * r * 0.9, Math.sin(phi) * Math.sin(theta) * r);
    obj.lookAt(0, 3.0, 0);
    obj.rotateZ(random() * Math.PI);
    obj.scale.set(0.2, 0.38, 0.05);
  }, []);

  return (
    <group position={[5, COUNTER_TOP, WALL_Z + 2.2]}>
      <mesh geometry={pot} castShadow receiveShadow>
        <KitchenMaterial color="#f2f2f0" roughness={0.35} />
      </mesh>
      <ScatterInstances count={130} seed={77} place={placeLeaf}>
        <sphereGeometry args={[1, 8, 6]} />
        <KitchenMaterial color="#3f7a32" roughness={0.6} />
      </ScatterInstances>
    </group>
  );
}

/** Wooden knife block with dark handles. */
export function KnifeBlock() {
  return (
    <group position={[13, COUNTER_TOP, WALL_Z + 3]} rotation-y={-0.4}>
      <mesh position={[0, 1.6, 0]} rotation-x={-0.35} castShadow receiveShadow>
        <boxGeometry args={[2.2, 3.4, 2]} />
        <KitchenMaterial color="#8a6040" roughness={0.6} texture="wood" repeat={[1, 1]} bumpScale={0.3} />
      </mesh>
      {[-0.6, 0, 0.6].map((x, i) => (
        <mesh key={x} position={[x, 3.8 + i * 0.1, -0.8]} rotation-x={-0.35} castShadow>
          <cylinderGeometry args={[0.16, 0.18, 1.6, 10]} />
          <KitchenMaterial color="#1f1c1a" roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Left corner, near the stove (like the reference photo): wooden boards leaning on the wall,
 * a white utensil crock with wooden spoons, and a pepper mill.
 */
export function StoveCorner() {
  return (
    <group position={[-22, COUNTER_TOP, WALL_Z + 1.6]}>
      {/* two cutting boards leaning against the wall */}
      {[
        [0, 4.2, 2.6, '#b98a5c'],
        [1.4, 3.4, 2.2, '#a8784a'],
      ].map(([x, h, w, color], i) => (
        <RoundedBox
          key={i}
          args={[w as number, h as number, 0.25]}
          radius={0.1}
          position={[x as number, (h as number) / 2 - 0.1, -0.3 + i * 0.3]}
          rotation-x={-0.18}
          castShadow
        >
          <KitchenMaterial color={color as string} roughness={0.6} texture="wood" bumpScale={0.3} />
        </RoundedBox>
      ))}
      {/* utensil crock */}
      <group position={[3.6, 0, 1.2]}>
        <mesh position-y={1.1} castShadow>
          <cylinderGeometry args={[0.75, 0.7, 2.2, 28]} />
          <KitchenMaterial color="#f2f2f0" roughness={0.3} />
        </mesh>
        {[-0.25, 0.05, 0.3].map((x, i) => (
          <group key={x} position={[x, 2.6, (i - 1) * 0.2]} rotation-z={(i - 1) * 0.15}>
            <mesh>
              <cylinderGeometry args={[0.07, 0.07, 2.4, 8]} />
              <KitchenMaterial color="#b98a5c" roughness={0.5} />
            </mesh>
            <mesh position-y={1.3} scale={[0.25, 0.4, 0.08]}>
              <sphereGeometry args={[1, 12, 8]} />
              <KitchenMaterial color="#b98a5c" roughness={0.5} />
            </mesh>
          </group>
        ))}
      </group>
      {/* pepper mill: wooden body + steel knob */}
      <group position={[5.4, 0, 2.2]}>
        <mesh position-y={1.3} castShadow>
          <cylinderGeometry args={[0.45, 0.55, 2.6, 20]} />
          <KitchenMaterial color="#3a3d40" roughness={0.35} />
        </mesh>
        <mesh position-y={2.9}>
          <sphereGeometry args={[0.45, 20, 12]} />
          <KitchenMaterial color="#3a3d40" roughness={0.35} />
        </mesh>
        <mesh position-y={3.4}>
          <sphereGeometry args={[0.14, 12, 8]} />
          <KitchenMaterial color="#cfd3d7" metalness={0.9} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}
