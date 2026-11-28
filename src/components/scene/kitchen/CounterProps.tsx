import { useCallback } from 'react';
import * as THREE from 'three';
import { useDisposable } from '../../../lib/hooks';
import { ScatterInstances } from '../../foods/parts/shared/ScatterInstances';
import { KitchenMaterial } from './KitchenMaterial';
import { COUNTER_TOP } from './Countertop';

/** Terracotta pot with a bushy herb (instanced leaves) — back left of the counter. */
export function HerbPot() {
  const pot = useDisposable(() => {
    const pts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.9, 0),
      new THREE.Vector2(1.2, 1.9),
      new THREE.Vector2(1.4, 2.0),
      new THREE.Vector2(1.4, 2.4),
      new THREE.Vector2(1.25, 2.4),
      new THREE.Vector2(1.2, 2.1),
      new THREE.Vector2(0, 2.1),
    ];
    return new THREE.LatheGeometry(pts, 32);
  }, []);

  const placeLeaf = useCallback((_i: number, random: () => number, obj: THREE.Object3D) => {
    // leaves on the surface of a rough ball above the pot
    const theta = random() * Math.PI * 2;
    const phi = Math.acos(1 - random() * 1.6);
    const r = 1.3 + random() * 0.4;
    obj.position.set(Math.sin(phi) * Math.cos(theta) * r, 3.4 + Math.cos(phi) * r * 0.9, Math.sin(phi) * Math.sin(theta) * r);
    obj.lookAt(0, 3.4, 0);
    obj.rotateZ(random() * Math.PI);
    obj.scale.set(0.22, 0.4, 0.05);
  }, []);

  return (
    <group position={[-7, COUNTER_TOP, -11]}>
      <mesh geometry={pot} castShadow receiveShadow>
        <KitchenMaterial color="#b4643d" roughness={0.85} texture="skin" bumpScale={0.3} />
      </mesh>
      <ScatterInstances count={140} seed={77} place={placeLeaf}>
        <sphereGeometry args={[1, 8, 6]} />
        <KitchenMaterial color="#3f7a32" roughness={0.6} />
      </ScatterInstances>
    </group>
  );
}

/** Wooden knife block with dark handles — back right of the counter. */
export function KnifeBlock() {
  return (
    <group position={[9, COUNTER_TOP, -12]} rotation-y={-0.4}>
      <mesh position={[0, 1.6, 0]} rotation-x={-0.35} castShadow receiveShadow>
        <boxGeometry args={[2.2, 3.4, 2]} />
        <KitchenMaterial color="#7a5233" roughness={0.6} texture="wood" repeat={[1, 1]} bumpScale={0.3} />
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

/** Olive-oil bottle and a pepper mill — small details that say "chef's kitchen". */
export function OilAndMill() {
  const bottle = useDisposable(() => {
    const pts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.65, 0),
      new THREE.Vector2(0.7, 0.1),
      new THREE.Vector2(0.7, 2.6),
      new THREE.Vector2(0.3, 3.3),
      new THREE.Vector2(0.22, 4.2),
      new THREE.Vector2(0, 4.2),
    ];
    return new THREE.LatheGeometry(pts, 28);
  }, []);
  return (
    <group position={[-12.5, COUNTER_TOP, -8]}>
      <mesh geometry={bottle} castShadow>
        <meshStandardMaterial color="#6f7d1c" roughness={0.08} metalness={0} transparent opacity={0.85} />
      </mesh>
      <mesh position={[0, 4.35, 0]}>
        <cylinderGeometry args={[0.26, 0.26, 0.35, 12]} />
        <KitchenMaterial color="#2b2622" roughness={0.5} />
      </mesh>
      {/* pepper mill: two wooden cylinders + steel knob */}
      <group position={[1.8, 0, 0.6]}>
        <mesh position-y={1.3} castShadow>
          <cylinderGeometry args={[0.45, 0.55, 2.6, 20]} />
          <KitchenMaterial color="#5a3a22" roughness={0.45} texture="wood" bumpScale={0.2} />
        </mesh>
        <mesh position-y={2.9}>
          <sphereGeometry args={[0.45, 20, 12]} />
          <KitchenMaterial color="#5a3a22" roughness={0.45} />
        </mesh>
        <mesh position-y={3.4}>
          <sphereGeometry args={[0.14, 12, 8]} />
          <KitchenMaterial color="#cfd3d7" metalness={0.9} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}
