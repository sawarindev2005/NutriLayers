import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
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
}

/** how strongly a part glows / how opaque it is, per visual state */
const TARGETS = {
  idle: { glow: 0, opacity: 1 },
  hovered: { glow: 0.12, opacity: 1 },
  selected: { glow: 0.28, opacity: 1 },
  dimmed: { glow: 0, opacity: 0.28 },
} as const;

/**
 * The one material used by every food part.
 *
 * It is a normal `MeshStandardMaterial` (PBR: reacts to lights realistically),
 * plus a small animation in `useFrame` (runs every frame, ~60 times/s):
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
}: FoodMaterialProps) {
  const ref = useRef<THREE.MeshStandardMaterial>(null);
  const state = usePartState();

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

  return (
    <meshStandardMaterial
      ref={ref}
      color={color}
      emissive={color}
      emissiveIntensity={sheen}
      roughness={roughness}
      metalness={metalness}
      side={side}
      flatShading={flatShading}
      vertexColors={vertexColors}
    />
  );
}
