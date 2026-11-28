import { useCallback } from 'react';
import * as THREE from 'three';
import { FoodMaterial } from '../shared/FoodMaterial';
import { ScatterInstances } from '../shared/ScatterInstances';
import type { PartProps } from '../shared/partState';

/**
 * Stir-fried minced meat: many small lumpy chunks (low-detail icosahedrons with
 * flat shading look like crumbly meat) piled into a low heap.
 * Two InstancedMeshes = two shades for a more natural look.
 * `colors` changes the meat: chicken is pale golden, pork/beef would be darker.
 */
export function MincedMeat({ height, scale, colors }: PartProps & { colors: [string, string] }) {
  const R = 0.95 * scale;
  const place = useCallback(
    (_i: number, random: () => number, obj: THREE.Object3D) => {
      const r = Math.sqrt(random()) * R;
      const a = random() * Math.PI * 2;
      const edge = (r / R) ** 2; // 0 in the middle → 1 at the rim
      const pile = height * (1 - edge) * 0.75; // a heap: taller in the middle
      // chunks near the rim also sit lower, so the heap drapes over the rice dome below
      obj.position.set(Math.cos(a) * r, 0.05 + random() * pile - edge * height * 0.6, Math.sin(a) * r);
      obj.rotation.set(random() * 6, random() * 6, random() * 6);
      const s = 0.045 + random() * 0.045;
      obj.scale.set(s, s * 0.8, s * 1.1);
    },
    [height, R],
  );
  const n = Math.round(200 * scale * scale);

  return (
    <group>
      <ScatterInstances count={n} seed={3} place={place} deps={[place]}>
        <icosahedronGeometry args={[1, 0]} />
        <FoodMaterial color={colors[0]} roughness={0.75} flatShading />
      </ScatterInstances>
      <ScatterInstances count={Math.round(n * 0.6)} seed={4} place={place} deps={[place]}>
        <icosahedronGeometry args={[1, 0]} />
        <FoodMaterial color={colors[1]} roughness={0.7} flatShading />
      </ScatterInstances>
    </group>
  );
}

/** minced chicken stir-fried with soy/oyster sauce: light golden-brown */
export function MincedChicken(props: PartProps) {
  return <MincedMeat {...props} colors={['#b98552', '#d3a66b']} />;
}
