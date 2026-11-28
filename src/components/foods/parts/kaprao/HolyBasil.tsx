import { useCallback } from 'react';
import * as THREE from 'three';
import { FoodMaterial } from '../shared/FoodMaterial';
import { ScatterInstances } from '../shared/ScatterInstances';
import type { PartProps } from '../shared/partState';

/**
 * Holy basil leaves: flattened, pointy spheres (scale x thin, z long) in deep green,
 * lying at random angles. One unit (5 leaves, USDA portion) = 5 leaves drawn.
 */
export function HolyBasil({ height, count }: PartProps) {
  const leaves = count * 5;
  const place = useCallback(
    (_i: number, random: () => number, obj: THREE.Object3D) => {
      const r = Math.sqrt(random()) * 0.85;
      const a = random() * Math.PI * 2;
      obj.position.set(Math.cos(a) * r, height * (0.3 + random() * 0.6), Math.sin(a) * r);
      obj.rotation.set((random() - 0.5) * 0.8, random() * Math.PI * 2, (random() - 0.5) * 0.8);
      const s = 0.8 + random() * 0.4;
      obj.scale.set(0.09 * s, 0.015, 0.17 * s);
    },
    [height],
  );
  return (
    <ScatterInstances count={leaves} seed={9} place={place} deps={[place]}>
      <sphereGeometry args={[1, 10, 6]} />
      <FoodMaterial color="#2f6a2b" roughness={0.45} />
    </ScatterInstances>
  );
}

/** Red bird's-eye chillies: small capsules, one per unit. */
export function Chili({ height, count }: PartProps) {
  const place = useCallback(
    (_i: number, random: () => number, obj: THREE.Object3D) => {
      const r = 0.2 + Math.sqrt(random()) * 0.6;
      const a = random() * Math.PI * 2;
      obj.position.set(Math.cos(a) * r, height * 0.5, Math.sin(a) * r);
      obj.rotation.set(Math.PI / 2, 0, random() * Math.PI * 2); // lie flat, random direction
    },
    [height],
  );
  return (
    <ScatterInstances count={count} seed={17} place={place} deps={[place]}>
      <capsuleGeometry args={[0.035, 0.2, 4, 10]} />
      <FoodMaterial color="#d0261b" roughness={0.3} />
    </ScatterInstances>
  );
}
