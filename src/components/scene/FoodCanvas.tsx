import { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { CameraControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { FoodModel } from '../foods/FoodModel';
import { useAppStore } from '../../store/useAppStore';
import { Lights } from './Lights';
import { CameraRig } from './CameraRig';

/**
 * The 3D viewport.
 *
 * <Canvas> creates the WebGL renderer, a scene and a camera for us.
 * Everything inside it is three.js objects written as JSX:
 *   <mesh> = a visible object, <group> = an invisible container that moves its children.
 */
export default function FoodCanvas({ onReady }: { onReady?: () => void }) {
  const select = useAppStore((s) => s.select);
  // remember where the pointer went down, to tell a click from a camera drag
  const downAt = useRef<[number, number]>([0, 0]);

  return (
    <Canvas
      shadows={{ type: THREE.PCFShadowMap }}
      dpr={[1, 2]} // render at up to 2× pixel density (sharp on retina, capped for speed)
      camera={{ position: [4.2, 3.2, 5.2], fov: 35, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: true }} // alpha: transparent → the CSS gradient shows behind
      onCreated={({ gl }) => {
        // dev only: lets you type `__NUTRI_GL__.info.memory` in the browser console
        // to check that geometries are freed after switching menus (no memory leak)
        if (import.meta.env.DEV) (window as unknown as { __NUTRI_GL__: unknown }).__NUTRI_GL__ = gl;
        onReady?.();
      }}
      onPointerDown={(e) => (downAt.current = [e.clientX, e.clientY])}
      // clicking empty space (not a drag) clears the selection
      onPointerMissed={(e) => {
        const [x, y] = downAt.current;
        if (Math.hypot(e.clientX - x, e.clientY - y) < 5) select(null);
      }}
      aria-label="3D food model"
    >
      <Lights />
      <FoodModel />

      {/* soft blurred shadow on an invisible floor (computed in real time, no image files) */}
      <ContactShadows position-y={-0.001} opacity={0.45} scale={9} blur={2.6} far={4} resolution={512} color="#5a3b1c" />

      {/* mouse / touch: drag = rotate, wheel / pinch = zoom, right-drag / two fingers = pan */}
      <CameraControls
        makeDefault
        smoothTime={0.45}
        minDistance={2.5}
        maxDistance={16}
        maxPolarAngle={Math.PI * 0.49}
      />
      <CameraRig />
    </Canvas>
  );
}
