import { useCallback } from 'react';
import * as THREE from 'three';
import { useDisposable } from '../../../lib/hooks';
import { FoodMaterial } from '../parts/shared/FoodMaterial';
import { ScatterInstances } from '../parts/shared/ScatterInstances';
import { NoodleNest, SmallBowl, SmallPlate, useBlobGeometry } from './shared';

/**
 * Carbohydrate foods. One configurable `GrainBowl` covers the four rice/oat bowls;
 * the others are small dedicated shapes.
 */

/** a bowl filled with a mound of grains (instanced) */
function GrainBowl({
  grainColor,
  moundColor,
  bowlColor,
  grainScale,
  moundHeight = 0.75,
  grains = 380,
}: {
  grainColor: string;
  moundColor: string;
  bowlColor?: string;
  grainScale: [number, number, number];
  moundHeight?: number;
  grains?: number;
}) {
  const R = 1.25;
  const domeY = (r: number) => 0.55 + moundHeight * Math.cos(Math.min(r / R, 1) * (Math.PI / 2));
  const mound = useDisposable(() => {
    const pts: THREE.Vector2[] = [new THREE.Vector2(0, 0.3)];
    for (let i = 20; i >= 0; i--) pts.push(new THREE.Vector2((i / 20) * R, domeY((i / 20) * R) - 0.02));
    return new THREE.LatheGeometry(pts, 40);
  }, [moundHeight]); // domeY() only depends on moundHeight
  const place = useCallback(
    (_i: number, random: () => number, obj: THREE.Object3D) => {
      const r = Math.sqrt(random()) * R * 0.97;
      const a = random() * Math.PI * 2;
      obj.position.set(Math.cos(a) * r, domeY(r), Math.sin(a) * r);
      obj.rotation.set(random() * Math.PI, random() * Math.PI, random() * Math.PI);
      obj.scale.set(...grainScale);
    },
    [moundHeight, grainScale[0], grainScale[1], grainScale[2]],
  );
  return (
    <SmallBowl color={bowlColor}>
      <mesh geometry={mound} receiveShadow>
        <FoodMaterial color={moundColor} roughness={0.8} texture="rice" repeat={[3, 3]} bumpScale={0.3} />
      </mesh>
      <ScatterInstances count={grains} seed={5} place={place} deps={[place]} castShadow={false}>
        <sphereGeometry args={[1, 6, 4]} />
        <FoodMaterial color={grainColor} roughness={0.55} />
      </ScatterInstances>
    </SmallBowl>
  );
}

export const WhiteRice = () => <GrainBowl grainColor="#fbf8ef" moundColor="#efeadd" grainScale={[0.028, 0.028, 0.08]} />;
export const BrownRice = () => <GrainBowl grainColor="#b98a55" moundColor="#a87b4b" grainScale={[0.03, 0.03, 0.08]} />;
export const StickyRice = () => (
  // sticky rice: rounder, more translucent-looking grains in a woven-colour bowl
  <GrainBowl grainColor="#fdfbf4" moundColor="#f1ede2" bowlColor="#c9a56a" grainScale={[0.038, 0.034, 0.06]} moundHeight={0.95} />
);
export const Oatmeal = () => (
  // oatmeal: low creamy mound + flat oat flakes
  <GrainBowl grainColor="#d9c08e" moundColor="#e3d2ad" grainScale={[0.07, 0.015, 0.06]} moundHeight={0.3} grains={160} />
);

/**
 * Bread slice: a 2D outline (THREE.Shape: flat bottom, round "mushroom" top) EXTRUDED
 * into 3D with bevelled edges. ExtrudeGeometry has two material slots:
 * material-0 = the flat faces (soft crumb), material-1 = the sides (brown crust).
 */
export function BreadSlice() {
  const geometry = useDisposable(() => {
    const s = new THREE.Shape();
    s.moveTo(-1, -1);
    s.lineTo(1, -1);
    s.lineTo(1, 0.35);
    s.bezierCurveTo(1.25, 0.6, 1.2, 1.15, 0.6, 1.2);
    s.bezierCurveTo(0.3, 1.35, -0.3, 1.35, -0.6, 1.2);
    s.bezierCurveTo(-1.2, 1.15, -1.25, 0.6, -1, 0.35);
    s.lineTo(-1, -1);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.28, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 3, curveSegments: 24 });
    g.rotateX(-Math.PI / 2); // lay it flat
    g.translate(0, 0.06, 0);
    return g;
  }, []);
  return (
    <group>
      <SmallPlate />
      <mesh geometry={geometry} position-y={0.1} rotation-y={0.3} castShadow receiveShadow>
        <FoodMaterial attach="material-0" color="#c79a66" roughness={0.9} texture="crumb" repeat={[0.6, 0.6]} bumpScale={1} />
        <FoodMaterial attach="material-1" color="#7a4a26" roughness={0.6} texture="crust" bumpScale={0.6} />
      </mesh>
    </group>
  );
}

export const RiceNoodles = () => (
  <SmallBowl>
    <group position-y={0.35}>
      <NoodleNest color="#f4f0e6" strands={22} thickness={0.04} />
    </group>
  </SmallBowl>
);

export const Spaghetti = () => (
  <group>
    <SmallPlate />
    <group position-y={0.08} scale={[1.1, 0.9, 1.1]}>
      <NoodleNest color="#efc56a" strands={26} thickness={0.03} seed={9} />
    </group>
  </group>
);

/** boiled potato: peeled pale-yellow lumps, one cut in half */
export function Potato() {
  const whole = useBlobGeometry([0.85, 0.6, 0.7], 0.08, 4);
  return (
    <group>
      <SmallPlate />
      <mesh geometry={whole} position={[-0.45, 0.62, 0]} castShadow receiveShadow>
        <FoodMaterial color="#e8cf7e" roughness={0.6} texture="skin" bumpScale={0.4} />
      </mesh>
      <mesh geometry={whole} position={[0.75, 0.5, 0.3]} scale={0.75} rotation-y={1.3} castShadow receiveShadow>
        <FoodMaterial color="#ecd58a" roughness={0.6} texture="skin" bumpScale={0.4} />
      </mesh>
    </group>
  );
}

/** baked sweet potato: long tapered reddish-brown skin, split to show the orange flesh */
export function SweetPotato() {
  const body = useBlobGeometry([1.4, 0.48, 0.55], 0.06, 8);
  return (
    <group>
      <SmallPlate />
      <mesh geometry={body} position-y={0.55} castShadow receiveShadow>
        <FoodMaterial color="#8b3f2f" roughness={0.75} texture="skin" bumpScale={0.6} />
      </mesh>
      {/* the split: an orange strip along the top */}
      <mesh position={[0, 1.0, 0]} scale={[1.15, 0.12, 0.3]}>
        <sphereGeometry args={[1, 32, 12]} />
        <FoodMaterial color="#f08a3a" roughness={0.5} clearcoat={0.3} />
      </mesh>
    </group>
  );
}

/** corn on the cob: rows of instanced kernels around a cylinder core */
export function CornCob() {
  const rows = 14;
  const perRow = 26;
  const place = useCallback((i: number, random: () => number, obj: THREE.Object3D) => {
    const row = i % rows;
    const k = Math.floor(i / rows);
    const t = k / (perRow - 1); // 0 … 1 along the cob
    const taper = 0.42 * Math.sqrt(Math.sin(Math.PI * (0.08 + t * 0.84)));
    const a = (row / rows) * Math.PI * 2 + (k % 2) * (Math.PI / rows);
    obj.position.set((t - 0.5) * 2.4, Math.cos(a) * taper, Math.sin(a) * taper);
    obj.lookAt(obj.position.x, Math.cos(a) * 5, Math.sin(a) * 5);
    const s = 0.075 + random() * 0.01;
    obj.scale.set(s, s * 0.85, s * 0.8);
  }, []);
  return (
    <group>
      <SmallPlate />
      <group position-y={0.55} rotation-y={0.4}>
        <mesh rotation-z={Math.PI / 2}>
          <cylinderGeometry args={[0.33, 0.33, 2.4, 16]} />
          <FoodMaterial color="#e9d48a" roughness={0.8} />
        </mesh>
        <ScatterInstances count={rows * perRow} seed={2} place={place}>
          <sphereGeometry args={[1, 8, 6]} />
          <FoodMaterial color="#f2c230" roughness={0.35} clearcoat={0.4} />
        </ScatterInstances>
      </group>
    </group>
  );
}
