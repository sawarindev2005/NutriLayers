import type { ReactNode } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { useDisposable } from '../../../lib/hooks';
import { createRandom } from '../../../lib/random';
import { FoodMaterial } from '../parts/shared/FoodMaterial';

/**
 * Small building blocks shared by the catalog models.
 * Every catalog model sits on y = 0 and is roughly 2–3 units wide
 * (the viewer zooms to fit automatically, so exact size does not matter).
 */

/**
 * A "blob": a sphere whose surface is pushed in/out with smooth noise.
 * Great for organic things: potatoes, chicken pieces, fillets.
 * scale = [x, y, z] stretch, bumpiness = how lumpy (0 = perfect ellipsoid).
 */
export function useBlobGeometry(scale: [number, number, number], bumpiness = 0.08, seed = 1, detail = 48) {
  const [sx, sy, sz] = scale;
  return useDisposable(() => {
    const g = new THREE.SphereGeometry(1, detail, Math.round(detail * 0.66));
    // turn the sphere so its two "poles" (where the texture pinches together) point along X —
    // the narrow ends of a fillet — instead of up at the camera
    g.rotateZ(Math.PI / 2);
    const random = createRandom(seed);
    // a few random sine "waves" in different directions = cheap smooth noise
    const waves = Array.from({ length: 5 }, () => ({
      dir: new THREE.Vector3(random() - 0.5, random() - 0.5, random() - 0.5).normalize(),
      freq: 2 + random() * 4,
      phase: random() * 6,
    }));
    const pos = g.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      let n = 0;
      for (const w of waves) n += Math.sin(v.dot(w.dir) * w.freq + w.phase);
      v.multiplyScalar(1 + (n / waves.length) * bumpiness);
      pos.setXYZ(i, v.x * sx, v.y * sy, v.z * sz);
    }
    g.computeVertexNormals();
    return g;
  }, [sx, sy, sz, bumpiness, seed, detail]);
}

/** A small round bowl (lathe). Children are placed inside, starting at y = `floor`. */
export function SmallBowl({ color = '#f4efe6', children, radius = 1.6 }: { color?: string; children?: ReactNode; radius?: number }) {
  const geometry = useDisposable(() => {
    const r = radius;
    const pts: THREE.Vector2[] = [new THREE.Vector2(0, 0), new THREE.Vector2(r * 0.45, 0), new THREE.Vector2(r * 0.5, 0.08)];
    for (let i = 0; i <= 10; i++) {
      const a = (i / 10) * (Math.PI / 2);
      pts.push(new THREE.Vector2(r * 0.5 + Math.sin(a) * r * 0.5, 0.08 + (1 - Math.cos(a)) * r * 0.55));
    }
    pts.push(new THREE.Vector2(r * 0.94, r * 0.63));
    for (let i = 10; i >= 0; i--) {
      const a = (i / 10) * (Math.PI / 2);
      pts.push(new THREE.Vector2(r * 0.46 + Math.sin(a) * r * 0.44, 0.18 + (1 - Math.cos(a)) * r * 0.42));
    }
    pts.push(new THREE.Vector2(0, 0.18));
    return new THREE.LatheGeometry(pts, 56);
  }, [radius]);
  return (
    <group>
      <mesh geometry={geometry} castShadow receiveShadow>
        <FoodMaterial color={color} roughness={0.3} clearcoat={0.6} side={THREE.DoubleSide} />
      </mesh>
      {children}
    </group>
  );
}

/** A small flat plate to put a piece of food on. */
export function SmallPlate({ color = '#f6f2ea', radius = 1.7 }: { color?: string; radius?: number }) {
  return (
    <mesh position-y={0.04} receiveShadow>
      <cylinderGeometry args={[radius, radius * 0.85, 0.08, 56]} />
      <FoodMaterial color={color} roughness={0.3} clearcoat={0.6} />
    </mesh>
  );
}

/**
 * A noodle "nest": several tubes that follow wobbly circular paths.
 * TubeGeometry sweeps a circle along a 3D curve (here a CatmullRom spline through random points).
 */
export function NoodleNest({ color, strands = 18, thickness = 0.035, seed = 3 }: { color: string; strands?: number; thickness?: number; seed?: number }) {
  const geometry = useDisposable(() => {
    const random = createRandom(seed);
    const tubes: THREE.BufferGeometry[] = [];
    for (let s = 0; s < strands; s++) {
      const pts: THREE.Vector3[] = [];
      const turns = 1.5 + random() * 1.5;
      const r0 = 0.3 + random() * 0.6;
      const phase = random() * Math.PI * 2;
      for (let i = 0; i <= 40; i++) {
        const t = i / 40;
        const a = phase + t * turns * Math.PI * 2;
        const r = r0 + Math.sin(t * 9 + s) * 0.12;
        pts.push(new THREE.Vector3(Math.cos(a) * r, 0.1 + t * 0.35 + Math.sin(a * 2 + s) * 0.06, Math.sin(a) * r));
      }
      tubes.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, thickness, 6, false));
    }
    // merge all strands into ONE geometry → one draw call
    const merged = mergeGeometries(tubes)!;
    tubes.forEach((t) => t.dispose());
    return merged;
  }, [strands, thickness, seed]);
  return (
    <mesh geometry={geometry} castShadow receiveShadow>
      <FoodMaterial color={color} roughness={0.35} clearcoat={0.3} />
    </mesh>
  );
}
