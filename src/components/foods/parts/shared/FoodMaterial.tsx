import { useMemo, useRef, type Ref } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getFoodTexture, type TextureName } from '../../../../lib/proceduralTextures';
import { usePartState } from './partState';

interface FoodMaterialProps {
  color: string;
  /** 0 = mirror-like / glossy, 1 = matte */
  roughness?: number;
  metalness?: number;
  /** soft "subsurface" look for things like cheese and tomato (fake: a faint self-glow) */
  sheen?: number;
  side?: THREE.Side;
  flatShading?: boolean;
  vertexColors?: boolean;
  /** procedural surface detail (see lib/proceduralTextures.ts) */
  texture?: TextureName;
  /** how many times the texture repeats over the surface [u, v] */
  repeat?: [number, number];
  /** strength of the fake bumps from the texture's height map */
  bumpScale?: number;
  /** 0…1: a thin glossy "wet" layer on top (sauce, egg yolk, glazed plate). Uses the physical material. */
  clearcoat?: number;
  /** for meshes with several material slots, e.g. attach="material-1" (ExtrudeGeometry sides) */
  attach?: string;
}

/** how strongly a part glows / how opaque it is, per visual state */
const TARGETS = {
  idle: { glow: 0, opacity: 1 },
  hovered: { glow: 0.12, opacity: 1 },
  selected: { glow: 0.28, opacity: 1 },
  dimmed: { glow: 0, opacity: 0.45 },
} as const;

/**
 * The one material used by every food part.
 *
 * It is a PBR material (reacts to lights realistically): `MeshStandardMaterial`,
 * or `MeshPhysicalMaterial` when `clearcoat` is set (adds a glossy top layer).
 * Optional procedural textures add surface detail (`map`) and fake bumps (`bumpMap`).
 *
 * Plus a small animation in `useFrame` (runs every frame, ~60 times/s):
 *   - selected/hovered → raise `emissiveIntensity` (the part glows softly in its own colour)
 *   - dimmed            → lower `opacity` (other parts fade out)
 * We move values a little each frame (lerp) so the change looks smooth.
 */
export function FoodMaterial({
  color,
  roughness = 0.7,
  metalness = 0,
  sheen = 0,
  side = THREE.FrontSide,
  flatShading = false,
  vertexColors = false,
  texture,
  repeat = [1, 1],
  bumpScale = 1,
  clearcoat = 0,
  attach,
}: FoodMaterialProps) {
  const ref = useRef<THREE.MeshStandardMaterial>(null);
  const state = usePartState();
  const [ru, rv] = repeat;
  // textures are cached and shared app-wide, so we never dispose them here
  const tex = useMemo(() => (texture ? getFoodTexture(texture, [ru, rv]) : null), [texture, ru, rv]);

  useFrame((_, delta) => {
    const m = ref.current;
    if (!m) return;
    const target = TARGETS[state];
    // frame-rate independent smoothing: ~95% of the way in 0.25 s
    const k = 1 - Math.exp(-delta * 12);
    const glow = target.glow + sheen;
    if (Math.abs(m.emissiveIntensity - glow) > 0.001) m.emissiveIntensity += (glow - m.emissiveIntensity) * k;
    if (Math.abs(m.opacity - target.opacity) > 0.001) {
      m.opacity += (target.opacity - m.opacity) * k;
    } else {
      m.opacity = target.opacity;
    }
    // transparency is slower to render and can sort badly, so only turn it on while fading
    const shouldBeTransparent = m.opacity < 0.999;
    if (m.transparent !== shouldBeTransparent) {
      m.transparent = shouldBeTransparent;
      m.depthWrite = !shouldBeTransparent;
      m.needsUpdate = true; // tells three.js to recompile the shader for the new setting
    }
  });

  const common = {
    color,
    emissive: color,
    emissiveIntensity: sheen,
    roughness,
    metalness,
    side,
    flatShading,
    vertexColors,
    map: tex?.map ?? null,
    bumpMap: tex?.bump ?? null,
    bumpScale: tex ? bumpScale : 1,
    ...(attach ? { attach } : {}),
  };

  return clearcoat > 0 ? (
    <meshPhysicalMaterial
      ref={ref as Ref<THREE.MeshPhysicalMaterial>}
      {...common}
      clearcoat={clearcoat}
      clearcoatRoughness={0.15}
    />
  ) : (
    <meshStandardMaterial ref={ref} {...common} />
  );
}
