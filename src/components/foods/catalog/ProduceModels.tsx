import { RoundedBox } from '@react-three/drei';
import { useCallback } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { useDisposable } from '../../../lib/hooks';
import { FoodMaterial } from '../parts/shared/FoodMaterial';
import { ScatterInstances } from '../parts/shared/ScatterInstances';
import { SmallBowl, SmallPlate } from './shared';

/** Fat sources and vegetables. */

// ---------------- fats ----------------

/** avocado half: dark skin shell + pale-green cut face + brown stone */
export function AvocadoHalf() {
  return (
    <group>
      <SmallPlate />
      {/* lying cut-side UP: the lower half of a stretched sphere (thetaStart = PI/2 → bottom half) */}
      <group position-y={0.62}>
        <mesh scale={[0.8, 0.55, 1.05]} castShadow>
          <sphereGeometry args={[1, 40, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
          <FoodMaterial color="#2f4a1c" roughness={0.6} texture="skin" bumpScale={1} side={THREE.DoubleSide} />
        </mesh>
        {/* pale-green flesh on the cut face, with a thin yellow rim */}
        <mesh rotation-x={-Math.PI / 2} scale={[0.79, 1.04, 1]} position-y={0.001}>
          <circleGeometry args={[1, 40]} />
          <FoodMaterial color="#d6e48c" roughness={0.45} clearcoat={0.3} />
        </mesh>
        <mesh rotation-x={-Math.PI / 2} scale={[0.79, 1.04, 1]} position-y={0.002}>
          <ringGeometry args={[0.86, 0.97, 40]} />
          <FoodMaterial color="#a9c255" roughness={0.45} />
        </mesh>
        {/* the stone: half a sphere sticking out of the flesh */}
        <mesh position={[0, 0, 0.18]} scale={[0.3, 0.3, 0.33]} castShadow>
          <sphereGeometry args={[1, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <FoodMaterial color="#7a4a2a" roughness={0.35} clearcoat={0.5} />
        </mesh>
      </group>
    </group>
  );
}

/** olive oil in a dipping dish + two green olives */
export function OliveOil() {
  return (
    <group>
      <SmallBowl radius={1.4}>
        <mesh position-y={0.42} rotation-x={-Math.PI / 2}>
          <circleGeometry args={[0.95, 40]} />
          <FoodMaterial color="#c9a227" roughness={0.05} clearcoat={1} />
        </mesh>
      </SmallBowl>
      {[
        [1.3, 0.25, 0.6],
        [1.6, 0.25, 0.1],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} scale={[0.22, 0.25, 0.3]} castShadow>
          <sphereGeometry args={[1, 20, 14]} />
          <FoodMaterial color="#7d8b2a" roughness={0.25} clearcoat={0.6} />
        </mesh>
      ))}
    </group>
  );
}

/** a pile of nuts (instanced) in a small bowl; shape/colour decide peanut vs almond */
function NutPile({ color, scale, count, texture }: { color: string; scale: [number, number, number]; count: number; texture?: 'skin' }) {
  const place = useCallback(
    (_i: number, random: () => number, obj: THREE.Object3D) => {
      const r = Math.sqrt(random()) * 0.75;
      const a = random() * Math.PI * 2;
      obj.position.set(Math.cos(a) * r, 0.35 + (1 - r / 0.75) * 0.35 + random() * 0.12, Math.sin(a) * r);
      obj.rotation.set(random() * 6, random() * 6, random() * 6);
      obj.scale.set(...scale);
    },
    [scale[0], scale[1], scale[2]],
  );
  return (
    <SmallBowl radius={1.5}>
      <ScatterInstances count={count} seed={19} place={place} deps={[place]}>
        <sphereGeometry args={[1, 12, 8]} />
        <FoodMaterial color={color} roughness={0.5} texture={texture} bumpScale={0.6} />
      </ScatterInstances>
    </SmallBowl>
  );
}
export const Peanuts = () => <NutPile color="#c99258" scale={[0.09, 0.08, 0.15]} count={70} />;
export const Almonds = () => <NutPile color="#8a5230" scale={[0.12, 0.06, 0.19]} count={45} texture="skin" />;

export function Butter() {
  return (
    <group>
      <SmallPlate />
      <RoundedBox args={[1.6, 0.6, 0.9]} radius={0.05} position-y={0.38} castShadow receiveShadow>
        <FoodMaterial color="#f6e08a" roughness={0.4} texture="cheese" bumpScale={0.2} clearcoat={0.3} />
      </RoundedBox>
      {/* a cut pat */}
      <RoundedBox args={[0.45, 0.6, 0.9]} radius={0.05} position={[1.25, 0.38, 0.25]} rotation-y={0.4} castShadow>
        <FoodMaterial color="#f6e08a" roughness={0.4} clearcoat={0.3} />
      </RoundedBox>
    </group>
  );
}

/** coconut milk in a bowl + half a coconut shell */
export function CoconutMilk() {
  return (
    <group>
      <SmallBowl radius={1.4}>
        <mesh position-y={0.55} rotation-x={-Math.PI / 2}>
          <circleGeometry args={[1.05, 40]} />
          <FoodMaterial color="#fbf8f1" roughness={0.2} clearcoat={0.5} />
        </mesh>
      </SmallBowl>
      <group position={[1.5, 0.45, 0.5]} rotation-x={Math.PI}>
        <mesh scale={0.55} castShadow>
          <sphereGeometry args={[1, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <FoodMaterial color="#6b4227" roughness={0.9} texture="skin" bumpScale={1.5} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <mesh position={[1.5, 0.451, 0.5]} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[0.42, 0.55, 28]} />
        <FoodMaterial color="#f7f2e6" roughness={0.6} />
      </mesh>
    </group>
  );
}

/** cheddar wedge: a slice of a cylinder (thetaLength) */
export function CheddarWedge() {
  return (
    <group>
      <SmallPlate />
      <mesh position-y={0.5} rotation-y={-0.5} castShadow receiveShadow>
        <cylinderGeometry args={[1.3, 1.3, 0.85, 24, 1, false, 0, Math.PI / 3]} />
        <FoodMaterial color="#f2a31f" roughness={0.5} texture="cheese" bumpScale={0.4} />
      </mesh>
    </group>
  );
}

// ---------------- vegetables ----------------

export function Broccoli() {
  const place = useCallback((_i: number, random: () => number, obj: THREE.Object3D) => {
    // florets on the upper half of a dome
    const theta = random() * Math.PI * 2;
    const phi = Math.acos(1 - random() * 0.9);
    obj.position.set(Math.sin(phi) * Math.cos(theta) * 0.8, 1.25 + Math.cos(phi) * 0.5, Math.sin(phi) * Math.sin(theta) * 0.8);
    const s = 0.16 + random() * 0.1;
    obj.scale.set(s, s, s);
  }, []);
  return (
    <group>
      <SmallPlate />
      <mesh position-y={0.7}>
        <cylinderGeometry args={[0.45, 0.25, 1.2, 14]} />
        <FoodMaterial color="#8fb15a" roughness={0.6} texture="skin" bumpScale={0.4} />
      </mesh>
      <ScatterInstances count={70} seed={23} place={place}>
        <icosahedronGeometry args={[1, 1]} />
        <FoodMaterial color="#3d7a2a" roughness={0.75} texture="crumb" bumpScale={1.5} />
      </ScatterInstances>
    </group>
  );
}

/** a curved leaf blade (bent plane), shared by the leafy greens */
function useLeafGeometry(length: number, width: number) {
  return useDisposable(() => {
    const g = new THREE.PlaneGeometry(width, length, 6, 12);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const t = (y + length / 2) / length; // 0 at stem → 1 at tip
      pos.setX(i, x * Math.sin(Math.PI * Math.min(1, t * 1.1 + 0.05)));
      pos.setZ(i, x * x * 0.8 + Math.sin(y * 10) * Math.abs(x) * 0.15);
    }
    g.computeVertexNormals();
    return g;
  }, [length, width]);
}

function LeafBunch({ leaves, leafColor, stemColor, leafSize, stemLength }: { leaves: number; leafColor: string; stemColor: string; leafSize: [number, number]; stemLength: number }) {
  const leaf = useLeafGeometry(leafSize[0], leafSize[1]);
  return (
    <group>
      <SmallPlate />
      {Array.from({ length: leaves }, (_, i) => {
        const a = (i / leaves) * 0.9 - 0.45;
        return (
          <group key={i} position={[-0.9, 0.15 + (i % 3) * 0.05, a * 0.8]} rotation-y={a}>
            <mesh position-x={stemLength / 2} rotation-z={Math.PI / 2}>
              <cylinderGeometry args={[0.04, 0.06, stemLength, 8]} />
              <FoodMaterial color={stemColor} roughness={0.5} />
            </mesh>
            <mesh geometry={leaf} position-x={stemLength + leafSize[0] / 2 - 0.1} rotation={[-Math.PI / 2, 0, -Math.PI / 2]} castShadow>
              <FoodMaterial color={leafColor} roughness={0.5} texture="leaf" bumpScale={0.6} side={THREE.DoubleSide} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
export const ChineseKale = () => <LeafBunch leaves={5} leafColor="#2f6b3a" stemColor="#8fb36a" leafSize={[1.1, 0.75]} stemLength={0.9} />;
export const MorningGlory = () => <LeafBunch leaves={8} leafColor="#3f8a33" stemColor="#7fae55" leafSize={[0.8, 0.3]} stemLength={1.3} />;

/** spinach (cooked): a dark-green heap of wilted leaves in a bowl */
export function Spinach() {
  const place = useCallback((_i: number, random: () => number, obj: THREE.Object3D) => {
    const r = Math.sqrt(random()) * 0.85;
    const a = random() * Math.PI * 2;
    obj.position.set(Math.cos(a) * r, 0.4 + (1 - r / 0.85) * 0.35 + random() * 0.1, Math.sin(a) * r);
    obj.rotation.set((random() - 0.5) * 1.2, random() * 6, (random() - 0.5) * 1.2);
    obj.scale.set(0.22, 0.03, 0.32);
  }, []);
  return (
    <SmallBowl radius={1.5}>
      <ScatterInstances count={60} seed={29} place={place}>
        <sphereGeometry args={[1, 10, 6]} />
        <FoodMaterial color="#2c5a22" roughness={0.4} clearcoat={0.3} />
      </ScatterInstances>
    </SmallBowl>
  );
}

/** carrot: a tapered LATHE (spun outline) + leafy top */
export function Carrot() {
  const body = useDisposable(() => {
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20; // 0 = tip, 1 = top
      pts.push(new THREE.Vector2(0.01 + 0.33 * Math.pow(t, 0.6), t * 2.6));
    }
    pts.push(new THREE.Vector2(0, 2.6));
    return new THREE.LatheGeometry(pts, 24);
  }, []);
  return (
    <group>
      <SmallPlate />
      <group position={[-1.1, 0.42, 0]} rotation-z={-Math.PI / 2 + 0.05}>
        <mesh geometry={body} castShadow>
          <FoodMaterial color="#ef7d22" roughness={0.5} texture="skin" repeat={[1, 4]} bumpScale={0.8} />
        </mesh>
        {[-0.3, 0, 0.3].map((r) => (
          <mesh key={r} position-y={2.95} rotation-z={r}>
            <cylinderGeometry args={[0.03, 0.05, 0.7, 6]} />
            <FoodMaterial color="#4f8f2f" roughness={0.6} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** yardlong beans: a coiled bundle of long thin tubes */
export function LongBeans() {
  const geometry = useDisposable(() => {
    const parts: THREE.TubeGeometry[] = [];
    for (let s = 0; s < 6; s++) {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 30; i++) {
        const t = i / 30;
        const a = t * Math.PI * 2.4 + s * 0.4;
        const r = 0.7 + Math.sin(t * 7 + s) * 0.08;
        pts.push(new THREE.Vector3(Math.cos(a) * r, 0.15 + t * 0.25 + s * 0.04, Math.sin(a) * r));
      }
      parts.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.05, 6));
    }
    // one geometry for all pods → one draw call
    const g = mergeGeometries(parts)!;
    parts.forEach((p) => p.dispose());
    return g;
  }, []);
  return (
    <group>
      <SmallPlate />
      <mesh geometry={geometry} castShadow receiveShadow>
        <FoodMaterial color="#5a9a35" roughness={0.45} clearcoat={0.3} />
      </mesh>
    </group>
  );
}

/** half a cabbage: a pale-green dome + cut face with concentric leaf rings */
export function Cabbage() {
  return (
    <group>
      <SmallPlate />
      {/* cut-side UP: bottom half of a sphere, the flat cut face on top shows the leaf layers */}
      <group position-y={0.85}>
        <mesh scale={[1, 0.78, 1]} castShadow>
          <sphereGeometry args={[1, 40, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
          <FoodMaterial color="#b8d38a" roughness={0.5} texture="leaf" bumpScale={0.8} side={THREE.DoubleSide} />
        </mesh>
        {[1, 0.82, 0.64, 0.46, 0.28].map((r, i) => (
          <mesh key={r} position-y={0.002 + 0.001 * i} rotation-x={-Math.PI / 2}>
            <ringGeometry args={[i === 4 ? 0 : r - 0.15, r, 40]} />
            <FoodMaterial color={i % 2 ? '#eef3d8' : '#d3e3a2'} roughness={0.5} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** Thai pumpkin: green-grey lobed skin (vertices pushed by cos(8·angle)) + an orange cut wedge */
export function Pumpkin() {
  const body = useDisposable(() => {
    const g = new THREE.SphereGeometry(1, 48, 32);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const lobes = 1 + 0.08 * Math.cos(Math.atan2(z, x) * 8);
      pos.setXYZ(i, x * lobes, pos.getY(i) * 0.65, z * lobes);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  return (
    <group>
      <SmallPlate />
      <mesh geometry={body} position={[-0.3, 0.72, 0]} castShadow receiveShadow>
        <FoodMaterial color="#5d6b3a" roughness={0.55} texture="skin" bumpScale={0.6} />
      </mesh>
      <mesh position={[-0.3, 1.45, 0]}>
        <cylinderGeometry args={[0.07, 0.1, 0.3, 8]} />
        <FoodMaterial color="#6b5a33" roughness={0.8} />
      </mesh>
      <mesh position={[0.75, 0.3, 1.0]} rotation-y={-1.6} castShadow>
        <cylinderGeometry args={[0.7, 0.7, 0.45, 16, 1, false, 0, Math.PI / 4]} />
        <FoodMaterial color="#f39a2b" roughness={0.5} />
      </mesh>
    </group>
  );
}
