import { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { CameraControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { FoodModel } from '../foods/FoodModel';
import { useMediaQuery } from '../../lib/hooks';
import { useAppStore } from '../../store/useAppStore';
import { Lights } from './Lights';
import { CameraRig } from './CameraRig';
import { KitchenScene } from './kitchen/KitchenScene';

/** how far left/right the camera may orbit when the kitchen is shown (so you never see behind the set) */
const KITCHEN_AZIMUTH = (75 * Math.PI) / 180;

/**
 * The 3D viewport.
 *
 * <Canvas> creates the WebGL renderer, a scene and a camera for us.
 * Everything inside it is three.js objects written as JSX:
 *   <mesh> = a visible object, <group> = an invisible container that moves its children.
 */
export default function FoodCanvas({ onReady }: { onReady?: () => void }) {
  const select = useAppStore((s) => s.select);
  const kitchen = useAppStore((s) => s.kitchen);
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  // remember where the pointer went down, to tell a click from a camera drag
  const downAt = useRef<[number, number]>([0, 0]);

  return (
    <Canvas
      shadows={{ type: THREE.PCFShadowMap }}
      dpr={[1, 2]} // render at up to 2× pixel density (sharp on retina, capped for speed)
      camera={{ position: [4.2, 3.2, 5.2], fov: 35, near: 0.1, far: 120 }}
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

      {kitchen && (
        <>
          {/* FOG: far things fade into this colour → depth + the food stands out */}
          <fog attach="fog" args={['#eef0f2', 16, 46]} />
          <KitchenScene detailed={isDesktop} />
        </>
      )}

      {/* soft blurred shadow right under the food (computed in real time, no image files) */}
      {/* keep these props CONSTANT: changing scale/resolution makes drei build new render
          targets and a new plane without freeing the old ones (a GPU memory leak) */}
      <ContactShadows position-y={0.002} opacity={0.5} scale={8} blur={2.4} far={4} resolution={512} color="#262a2e" />

      {/* mouse / touch: drag = rotate, wheel / pinch = zoom, right-drag / two fingers = pan */}
      <CameraControls
        makeDefault
        smoothTime={0.45}
        minDistance={2.5}
        maxDistance={kitchen ? 13 : 16}
        maxPolarAngle={Math.PI * (kitchen ? 0.45 : 0.49)}
        minAzimuthAngle={kitchen ? -KITCHEN_AZIMUTH : -Infinity}
        maxAzimuthAngle={kitchen ? KITCHEN_AZIMUTH : Infinity}
      />
      <CameraRig />
    </Canvas>
  );
}
