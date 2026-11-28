import { useLayoutEffect, useRef } from 'react';
import * as THREE from 'three';
import { useDisposable } from '../../../../lib/hooks';
import { createRandom } from '../../../../lib/random';
import { FoodMaterial } from '../shared/FoodMaterial';
import type { PartProps } from '../shared/partState';

const R = 1.12; // radius of the bun
const BASE = 0.08; // the dome starts a little above the bottom (soft side edge)

/** outline point of the dome at angle a (0 = side edge, PI/2 = top centre) */
function domePoint(a: number, h: number) {
  // pow(cos, 0.55) makes the dome "puffier" than a plain half-sphere
  const x = R * Math.pow(Math.cos(a), 0.55);
  const y = h * BASE + h * (1 - BASE) * Math.sin(a);
  return new THREE.Vector2(x, y);
}

/**
 * Top bun: a puffy golden dome (LatheGeometry) + white & black sesame seeds.
 */
export function BunTop({ height }: PartProps) {
  const h = height;

  const domeGeometry = useDisposable(() => {
    const pts = [new THREE.Vector2(0, 0), new THREE.Vector2(R * 0.97, 0)];
    for (let i = 0; i <= 24; i++) pts.push(domePoint((i / 24) * (Math.PI / 2), h));
    return new THREE.LatheGeometry(pts, 64);
  }, [h]);

  return (
    <group>
      <mesh geometry={domeGeometry} castShadow receiveShadow>
        <FoodMaterial color="#d08a3e" roughness={0.5} texture="crust" repeat={[4, 2]} bumpScale={0.8} />
      </mesh>
      {/* soft crumb on the cut side (facing down) */}
      <mesh position-y={0.002} rotation-x={Math.PI / 2}>
        <circleGeometry args={[R * 0.96, 48]} />
        <FoodMaterial color="#f0d39d" roughness={0.9} texture="crumb" repeat={[3, 3]} bumpScale={1.2} />
      </mesh>
      <SesameSeeds h={h} color="#f6ecd2" seed={1} count={70} />
      <SesameSeeds h={h} color="#2b2320" seed={2} count={30} />
    </group>
  );
}

/**
 * Many small seeds drawn with ONE InstancedMesh.
 *
 * INSTANCING: instead of 100 separate meshes (100 draw calls = slow), we send the
 * seed shape to the GPU once and give it a list of 100 positions/rotations (matrices).
 */
function SesameSeeds({ h, color, seed, count }: { h: number; color: string; seed: number; count: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const random = createRandom(seed);
    const helper = new THREE.Object3D(); // used only to build each matrix
    for (let i = 0; i < count; i++) {
      const a = 0.3 + random() * 1.15; // stay off the very edge and the very top
      const phi = random() * Math.PI * 2;
      const p = domePoint(a, h);
      const pos = new THREE.Vector3(p.x * Math.cos(phi), p.y, p.x * Math.sin(phi));
      // surface normal of the dome ≈ direction "out" of an ellipsoid
      const normal = new THREE.Vector3(pos.x / (R * R), (pos.y - h * BASE) / (h * h), pos.z / (R * R)).normalize();
      helper.position.copy(pos).addScaledVector(normal, 0.008);
      helper.lookAt(pos.clone().add(normal)); // +Z of the seed now points out of the bun
      helper.rotateZ(random() * Math.PI); // random spin around the normal
      helper.scale.set(0.032, 0.058, 0.014); // tear-drop-ish flat seed
      helper.updateMatrix();
      mesh.setMatrixAt(i, helper.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [h, seed, count]);

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} castShadow>
      <sphereGeometry args={[1, 8, 6]} />
      <FoodMaterial color={color} roughness={0.5} />
    </instancedMesh>
  );
}
