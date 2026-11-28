import * as THREE from 'three';
import { useDisposable } from '../../../lib/hooks';
import { KitchenMaterial } from './KitchenMaterial';
import { COUNTER_TOP } from './Countertop';
import { WALL_Z } from './BackWall';

/** Wooden wall shelf with jars of spices/grains in different colours. */
export function Shelf() {
  const jars = [
    { x: -3.6, h: 2.4, r: 0.75, fill: '#e9c46a' }, // lentils
    { x: -1.8, h: 1.8, r: 0.6, fill: '#8a3b12' }, // paprika
    { x: -0.3, h: 2.8, r: 0.7, fill: '#f4ede0' }, // rice
    { x: 1.3, h: 2.0, r: 0.55, fill: '#3f5d2a' }, // dried herbs
    { x: 2.8, h: 2.5, r: 0.7, fill: '#c97b2c' }, // pasta
  ];
  return (
    <group position={[11, COUNTER_TOP + 7, WALL_Z + 1]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[10, 0.35, 2]} />
        <KitchenMaterial color="#9a6a40" roughness={0.6} texture="wood" repeat={[2, 0.4]} bumpScale={0.3} />
      </mesh>
      {jars.map((j, i) => (
        <group key={i} position={[j.x, 0.18, 0]}>
          {/* contents */}
          <mesh position-y={j.h * 0.4}>
            <cylinderGeometry args={[j.r * 0.9, j.r * 0.9, j.h * 0.75, 20]} />
            <KitchenMaterial color={j.fill} roughness={0.8} texture="skin" repeat={[2, 2]} />
          </mesh>
          {/* glass: a slightly see-through, very smooth cylinder */}
          <mesh position-y={j.h / 2}>
            <cylinderGeometry args={[j.r, j.r, j.h, 20, 1, true]} />
            <meshStandardMaterial color="#ffffff" transparent opacity={0.18} roughness={0.05} depthWrite={false} />
          </mesh>
          {/* lid */}
          <mesh position-y={j.h + 0.12}>
            <cylinderGeometry args={[j.r * 0.95, j.r * 0.95, 0.25, 20]} />
            <KitchenMaterial color="#c4c8cc" metalness={0.8} roughness={0.35} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** A steel rail with a frying pan, a saucepan and a ladle hanging from hooks. */
export function PotRail() {
  // frying pan: LATHE profile (2D outline spun around an axis) of a shallow dish
  const panGeometry = useDisposable(() => {
    const pts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(1.5, 0),
      new THREE.Vector2(1.9, 0.5),
      new THREE.Vector2(1.95, 0.55),
      new THREE.Vector2(1.84, 0.5),
      new THREE.Vector2(1.44, 0.08),
      new THREE.Vector2(0, 0.08),
    ];
    return new THREE.LatheGeometry(pts, 40);
  }, []);
  const potGeometry = useDisposable(() => {
    const pts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(1.2, 0),
      new THREE.Vector2(1.25, 0.1),
      new THREE.Vector2(1.25, 1.6),
      new THREE.Vector2(1.18, 1.6),
      new THREE.Vector2(1.18, 0.08),
      new THREE.Vector2(0, 0.08),
    ];
    return new THREE.LatheGeometry(pts, 40);
  }, []);

  const steel = <KitchenMaterial color="#cfd3d7" metalness={0.95} roughness={0.25} texture="steel" bumpScale={0.05} />;
  const copper = <KitchenMaterial color="#c8794a" metalness={0.95} roughness={0.3} />;

  return (
    <group position={[11, COUNTER_TOP + 12.5, WALL_Z + 0.9]}>
      {/* rail */}
      <mesh rotation-z={Math.PI / 2}>
        <cylinderGeometry args={[0.1, 0.1, 11, 12]} />
        {steel}
      </mesh>
      {/* hooks: half a torus each */}
      {[-3.5, 0, 3.5].map((x) => (
        <mesh key={x} position={[x, -0.25, 0]} rotation-z={Math.PI}>
          <torusGeometry args={[0.22, 0.04, 8, 16, Math.PI]} />
          {steel}
        </mesh>
      ))}
      {/* frying pan: hangs by its handle, facing the camera */}
      <group position={[-3.5, -0.45, 0.2]}>
        <mesh position={[0, -1.6, 0]}>
          <cylinderGeometry args={[0.12, 0.09, 3, 10]} />
          <KitchenMaterial color="#2b2622" roughness={0.6} />
        </mesh>
        <mesh geometry={panGeometry} position={[0, -5, 0.05]} rotation-x={Math.PI / 2}>
          <KitchenMaterial color="#2f2f31" metalness={0.6} roughness={0.45} side={THREE.DoubleSide} />
        </mesh>
      </group>
      {/* copper saucepan */}
      <group position={[0, -0.45, 0.25]}>
        <mesh position={[0, -1.1, 0]}>
          <cylinderGeometry args={[0.1, 0.08, 2, 10]} />
          {copper}
        </mesh>
        <mesh geometry={potGeometry} position={[0, -3.4, 0.6]} rotation-x={Math.PI / 2}>
          <KitchenMaterial color="#c8794a" metalness={0.95} roughness={0.3} side={THREE.DoubleSide} />
        </mesh>
      </group>
      {/* ladle: long handle + half-sphere bowl */}
      <group position={[3.5, -0.45, 0.15]}>
        <mesh position={[0, -1.8, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 3.6, 8]} />
          {steel}
        </mesh>
        <mesh position={[0, -3.8, 0.3]} rotation-x={-Math.PI / 2.4}>
          <sphereGeometry args={[0.6, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
          <KitchenMaterial color="#cfd3d7" metalness={0.95} roughness={0.25} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}
