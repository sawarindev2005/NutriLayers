import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import type { CameraControls } from '@react-three/drei';
import { useCurrentFood, useFoodLayout } from '../../store/useAppStore';

/**
 * Points the camera at the middle of the food.
 * `CameraControls` (from drei) can move smoothly with `moveTo(x, y, z, true)`.
 */
export function CameraRig() {
  const controls = useThree((s) => s.controls) as unknown as CameraControls | null;
  const food = useCurrentFood();
  const layout = useFoodLayout();

  useEffect(() => {
    if (!controls) return;
    controls.moveTo(0, layout.assembledHeight / 2, 0, true);
    controls.dollyTo(food.cameraDistance, true);
  }, [controls, layout.assembledHeight, food.cameraDistance]);

  return null;
}
