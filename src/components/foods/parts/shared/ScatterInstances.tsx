import { useLayoutEffect, useRef, type ReactNode } from 'react';
import * as THREE from 'three';
import { createRandom } from '../../../../lib/random';

/**
 * Draws `count` copies of ONE shape with a single InstancedMesh (fast: 1 draw call).
 * `place(i, random, obj)` sets the position / rotation / scale of copy `i`
 * by changing the helper object `obj`; we then copy its matrix into the instance list.
 *
 * Children = the geometry + material of one copy, e.g.
 *   <ScatterInstances count={50} seed={3} place={...}>
 *     <sphereGeometry args={[1, 8, 6]} />
 *     <FoodMaterial color="#fff" />
 *   </ScatterInstances>
 */
export function ScatterInstances({
  count,
  seed,
  place,
  deps = [],
  castShadow = true,
  children,
}: {
  count: number;
  seed: number;
  place: (i: number, random: () => number, obj: THREE.Object3D) => void;
  /** values that change where things are placed (e.g. height, scale) */
  deps?: unknown[];
  castShadow?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const random = createRandom(seed);
    const obj = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      obj.position.set(0, 0, 0);
      obj.rotation.set(0, 0, 0);
      obj.scale.set(1, 1, 1);
      place(i, random, obj);
      obj.updateMatrix();
      mesh.setMatrixAt(i, obj.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere(); // so mouse picking knows where the copies are
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, seed, ...deps]);

  if (count <= 0) return null;
  return (
    // key={count}: an InstancedMesh's size is fixed when created, so a new count = a new mesh
    <instancedMesh key={count} ref={ref} args={[undefined, undefined, count]} castShadow={castShadow} receiveShadow>
      {children}
    </instancedMesh>
  );
}
