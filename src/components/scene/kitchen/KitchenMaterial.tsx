import { useMemo } from 'react';
import type * as THREE from 'three';
import { getFoodTexture, type TextureName } from '../../../lib/proceduralTextures';

/**
 * Material for the kitchen background. Like FoodMaterial but without the
 * select/hover animation (the kitchen is just scenery).
 */
export function KitchenMaterial({
  color,
  roughness = 0.6,
  metalness = 0,
  texture,
  repeat = [1, 1],
  bumpScale = 0.5,
  emissive,
  emissiveIntensity = 0,
  side,
}: {
  color: string;
  roughness?: number;
  metalness?: number;
  texture?: TextureName;
  repeat?: [number, number];
  bumpScale?: number;
  emissive?: string;
  emissiveIntensity?: number;
  side?: THREE.Side;
}) {
  const [ru, rv] = repeat;
  const tex = useMemo(() => (texture ? getFoodTexture(texture, [ru, rv]) : null), [texture, ru, rv]);
  return (
    <meshStandardMaterial
      color={color}
      roughness={roughness}
      metalness={metalness}
      map={tex?.map ?? null}
      bumpMap={tex?.bump ?? null}
      bumpScale={bumpScale}
      emissive={emissive ?? '#000000'}
      emissiveIntensity={emissiveIntensity}
      side={side}
    />
  );
}
