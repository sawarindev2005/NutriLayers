import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import type { CameraControls } from '@react-three/drei';
import * as THREE from 'three';
import { usePrefersReducedMotion } from '../../lib/hooks';
import { useAppStore, useCurrentFood, useFoodLayout } from '../../store/useAppStore';

/**
 * Moves the camera gently when the view changes:
 *  - nothing selected → look at the middle of the whole food
 *  - exploded         → step back a bit so all floating layers fit
 *  - part selected    → look at that layer and move a little closer
 *
 * `CameraControls` (drei) animates by itself when the last argument is `true`.
 */
export function CameraRig() {
  const controls = useThree((s) => s.controls) as unknown as CameraControls | null;
  const size = useThree((s) => s.size); // canvas size in pixels
  const food = useCurrentFood();
  const layout = useFoodLayout();
  const exploded = useAppStore((s) => s.exploded);
  const selectedId = useAppStore((s) => s.selectedId);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!controls) return;
    const animate = !reducedMotion;
    const selected = layout.layers.find((l) => l.ingredient.id === selectedId);

    let targetY: number;
    let distance = food.cameraDistance;
    if (selected) {
      targetY = (exploded ? selected.explodedY : selected.assembledY) + selected.height / 2;
      // only a little closer ("lean in"), so the neighbouring layers stay in view
      distance = food.cameraDistance * 0.9;
    } else if (exploded) {
      targetY = layout.explodedHeight / 2;
      distance = food.cameraDistance + layout.explodedHeight * 0.9;
    } else {
      targetY = layout.assembledHeight / 2;
      distance = food.cameraDistance;
    }
    // tall, narrow screens (phones) see less sideways → step back so the food still fits
    const aspect = size.width / Math.max(size.height, 1);
    if (aspect < 1) distance *= 0.75 / Math.max(aspect, 0.45);

    controls.moveTo(0, targetY, 0, animate);
    controls.dollyTo(distance, animate);
  }, [controls, layout, exploded, selectedId, food.cameraDistance, reducedMotion, size.width, size.height]);

  // Viewing angle. With the kitchen on we shoot low, like food photography (~15° above the
  // counter), so the window and wall show up behind the dish. Only re-applied when the menu
  // or the backdrop changes, so it never fights the user's own orbiting.
  const kitchen = useAppStore((s) => s.kitchen);
  useEffect(() => {
    if (!controls) return;
    const polar = kitchen ? THREE.MathUtils.degToRad(75) : THREE.MathUtils.degToRad(64); // 0° = straight down
    controls.rotatePolarTo(polar, !reducedMotion);
  }, [controls, kitchen, food.id, reducedMotion]);

  return null;
}
