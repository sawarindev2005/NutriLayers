import { useCallback } from 'react';
import * as THREE from 'three';
import { useDisposable } from '../../../../lib/hooks';
import { FoodMaterial } from '../shared/FoodMaterial';
import { ScatterInstances } from '../shared/ScatterInstances';
import type { PartProps } from '../shared/partState';

const R = 1.35;

/** height of the dome at distance r from the centre (smooth bell shape, 0 at the edge) */
function domeY(r: number, h: number) {
  const t = Math.min(r / R, 1);
  return h * Math.pow(Math.cos((t * Math.PI) / 2), 0.9);
}

/**
 * A mound of jasmine rice: a smooth white dome (lathe) covered with
 * a few hundred individual grains (instanced, so it is still one draw call).
 * "scale" mode: more rice = a bigger mound.
 */
export function RiceMound({ height, scale }: PartProps) {
  const h = height;
  const dome = useDisposable(() => {
    const pts: THREE.Vector2[] = [new THREE.Vector2(0, 0)];
    for (let i = 24; i >= 0; i--) {
      const r = (i / 24) * R;
      pts.push(new THREE.Vector2(r, domeY(r, h / scale) * 0.96));
    }
    return new THREE.LatheGeometry(pts, 48);
  }, [h, scale]);

  const placeGrain = useCallback(
    (_i: number, random: () => number, obj: THREE.Object3D) => {
      const r = Math.sqrt(random()) * R * 0.97;
      const a = random() * Math.PI * 2;
      obj.position.set(Math.cos(a) * r, domeY(r, h / scale), Math.sin(a) * r);
      obj.rotation.set(random() * Math.PI, random() * Math.PI, random() * Math.PI);
      obj.scale.set(0.028, 0.028, 0.075); // long thin grain
    },
    [h, scale],
  );

  return (
    // the whole mound grows uniformly; grains are placed on the un-scaled dome
    <group scale={[scale, scale, scale]}>
      <mesh geometry={dome} castShadow receiveShadow>
        <FoodMaterial color="#efeadd" roughness={0.8} texture="rice" repeat={[3, 3]} bumpScale={0.3} />
      </mesh>
      <ScatterInstances count={420} seed={5} place={placeGrain} deps={[placeGrain]} castShadow={false}>
        <sphereGeometry args={[1, 6, 4]} />
        <FoodMaterial color="#fbf8ef" roughness={0.6} />
      </ScatterInstances>
    </group>
  );
}
