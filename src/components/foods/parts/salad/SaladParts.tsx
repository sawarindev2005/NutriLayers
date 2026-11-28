import { useCallback } from 'react';
import * as THREE from 'three';
import { useDisposable } from '../../../../lib/hooks';
import { FoodMaterial } from '../shared/FoodMaterial';
import { ScatterInstances } from '../shared/ScatterInstances';
import { scatterInDisc } from '../shared/arrange';
import type { PartProps } from '../shared/partState';

/**
 * All salad-bowl parts. Each one is small, so they share a file;
 * they are still separate components (one per ingredient) in `partRegistry.ts`.
 */

/** Romaine: curved leaf blades (a bent PlaneGeometry) arranged in a rosette. "scale" = more leaves. */
export function RomaineBed({ height, scale }: PartProps) {
  const leaf = useDisposable(() => {
    const g = new THREE.PlaneGeometry(0.55, 1.3, 6, 12);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i); // along the leaf: -0.65 … 0.65
      const taper = 1 - ((y + 0.65) / 1.3) ** 2 * 0.55; // narrower tip
      pos.setX(i, x * taper);
      // cup the leaf across its width + curl it along its length + ruffle the edge
      pos.setZ(i, x * x * 1.2 + (y * y) * 0.35 + Math.sin(y * 18) * Math.abs(x) * 0.12);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  const n = Math.round(12 * scale);
  return (
    <group>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2 + (i % 2) * 0.3;
        const r = 0.45 + (i % 3) * 0.18;
        return (
          <mesh
            key={i}
            geometry={leaf}
            position={[Math.cos(a) * r, height * (0.35 + (i % 3) * 0.15), Math.sin(a) * r]}
            rotation={[-Math.PI / 2 + 0.35, 0, -a + Math.PI / 2]}
            castShadow
            receiveShadow
          >
            <FoodMaterial color={i % 3 === 0 ? '#86c45a' : i % 3 === 1 ? '#5aa33d' : '#3f8a33'} roughness={0.5} side={THREE.DoubleSide} texture="leaf" bumpScale={0.6} />
          </mesh>
        );
      })}
    </group>
  );
}

/** Grated carrot: lots of thin orange sticks (instanced). */
export function CarrotShreds({ height, scale }: PartProps) {
  const place = useCallback(
    (_i: number, random: () => number, obj: THREE.Object3D) => {
      const r = Math.sqrt(random()) * 0.9;
      const a = random() * Math.PI * 2;
      obj.position.set(Math.cos(a) * r, height * random(), Math.sin(a) * r);
      obj.rotation.set(Math.PI / 2 + (random() - 0.5) * 0.6, 0, random() * Math.PI * 2);
    },
    [height],
  );
  return (
    <ScatterInstances count={Math.round(70 * scale)} seed={21} place={place} deps={[place]}>
      <boxGeometry args={[0.03, 0.32, 0.03]} />
      <FoodMaterial color="#f08a24" roughness={0.45} />
    </ScatterInstances>
  );
}

/** Cucumber slices: dark-green skin ring + pale flesh. 1 unit (½ cup) = 6 slices. */
export function CucumberSlices({ height, count }: PartProps) {
  const spots = scatterInDisc(count * 6, 1.15, 0.3, 31);
  return (
    <group>
      {spots.map(([x, z], i) => (
        <group key={i} position={[x, (i % 3) * 0.04, z]} rotation={[0.25 * Math.sin(i), 0, 0.25 * Math.cos(i)]}>
          <mesh position-y={height / 2} castShadow>
            <cylinderGeometry args={[0.17, 0.17, height, 24]} />
            <FoodMaterial color="#3d7a2c" roughness={0.4} />
          </mesh>
          <mesh position-y={height + 0.001} rotation-x={-Math.PI / 2}>
            <circleGeometry args={[0.145, 24]} />
            <FoodMaterial color="#dcebb6" roughness={0.35} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** Cherry tomatoes: shiny red spheres, one per unit. */
export function CherryTomatoes({ height, count }: PartProps) {
  const spots = scatterInDisc(count, 1.1, 0.4, 41);
  const r = height / 2;
  return (
    <group>
      {spots.map(([x, z], i) => (
        <group key={i} position={[x, r, z]}>
          <mesh scale={[1, 0.92, 1]} castShadow receiveShadow>
            <sphereGeometry args={[r, 24, 16]} />
            <FoodMaterial color="#e0352b" roughness={0.2} sheen={0.04} clearcoat={0.8} />
          </mesh>
          {/* tiny green star where the stem was */}
          <mesh position-y={r * 0.9} rotation-x={-Math.PI / 2}>
            <circleGeometry args={[r * 0.28, 5]} />
            <FoodMaterial color="#4f8a2c" roughness={0.6} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** Grilled chicken strips with darker grill marks, fanned out side by side. 1 unit (½ breast) = 4 strips. */
export function ChickenStrips({ height, count }: PartProps) {
  return (
    <group rotation-y={0.5}>
      {Array.from({ length: count * 4 }, (_, i) => {
        const row = Math.floor(i / 4); // each ½ breast = one row of 4 strips
        const col = i % 4;
        return (
          <group key={i} position={[(col - 1.5) * 0.27, row * 0.06, row * 0.75 - (count - 1) * 0.37]} rotation-y={(col - 1.5) * 0.08}>
            <mesh position-y={height / 2} castShadow receiveShadow>
              <boxGeometry args={[0.24, height, 0.7]} />
              <FoodMaterial color="#d9a467" roughness={0.6} texture="seared" repeat={[1, 2]} bumpScale={0.8} />
            </mesh>
            {[-0.2, 0, 0.2].map((z) => (
              <mesh key={z} position={[0, height + 0.002, z]} rotation-x={-Math.PI / 2}>
                <planeGeometry args={[0.24, 0.05]} />
                <FoodMaterial color="#8a5a2b" roughness={0.8} />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
}

/** Avocado slices: half-torus "crescents" (green flesh) with a darker skin line. 1 unit = 3 slices. */
export function AvocadoSlices({ height, count }: PartProps) {
  const slices = count * 3;
  return (
    <group>
      {Array.from({ length: slices }, (_, i) => {
        const a = (i / slices) * Math.PI * 2 + 1.1;
        const r = 0.65 + (i % 2) * 0.2;
        return (
          <group key={i} position={[Math.cos(a) * r, height / 2, Math.sin(a) * r]} rotation={[-Math.PI / 2, 0, a + i]}>
            {/* arc = PI → half a doughnut = crescent; flattened so it lies like a slice */}
            <mesh scale={[1, 1, 0.75]} castShadow>
              <torusGeometry args={[0.26, 0.085, 10, 20, Math.PI]} />
              <FoodMaterial color="#c9da78" roughness={0.4} />
            </mesh>
            {/* thin dark skin along the outer curve */}
            <mesh scale={[1, 1, 0.6]}>
              <torusGeometry args={[0.335, 0.025, 6, 20, Math.PI]} />
              <FoodMaterial color="#3e5b20" roughness={0.5} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/** Italian dressing drizzle: glossy flattened droplets. "scale" = more dressing. */
export function DressingDrizzle({ height, scale }: PartProps) {
  const place = useCallback(
    (_i: number, random: () => number, obj: THREE.Object3D) => {
      const r = Math.sqrt(random()) * 1.05;
      const a = random() * Math.PI * 2;
      obj.position.set(Math.cos(a) * r, height * 0.5, Math.sin(a) * r);
      const s = 0.025 + random() * 0.03;
      obj.scale.set(s * 1.5, s * 0.5, s);
      obj.rotation.y = random() * Math.PI;
    },
    [height],
  );
  return (
    // scale³ = volume → number of droplets grows with the amount of dressing
    <ScatterInstances count={Math.round(30 * scale ** 3)} seed={51} place={place} deps={[place]}>
      <sphereGeometry args={[1, 12, 8]} />
      <FoodMaterial color="#f0c870" roughness={0.1} sheen={0.04} />
    </ScatterInstances>
  );
}
