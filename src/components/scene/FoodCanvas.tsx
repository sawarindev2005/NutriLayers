import { Canvas } from '@react-three/fiber';
import { CameraControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { FoodModel } from '../foods/FoodModel';
import { Lights } from './Lights';
import { CameraRig } from './CameraRig';

/**
 * The 3D viewport.
 *
 * <Canvas> creates the WebGL renderer, a scene and a camera for us.
 * Everything inside it is three.js objects written as JSX:
 *   <mesh> = a visible object, <group> = an invisible container that moves its children.
 */
export default function FoodCanvas() {
  return (
    <Canvas
      shadows={{ type: THREE.PCFShadowMap }}
      dpr={[1, 2]} // render at up to 2× pixel density (sharp on retina, capped for speed)
      camera={{ position: [4.2, 3.2, 5.2], fov: 35, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: true }} // alpha: transparent → the CSS gradient shows behind
    >
      <Lights />
      <FoodModel />

      {/* soft blurred shadow on an invisible floor (computed in real time, no image files) */}
      <ContactShadows position-y={-0.001} opacity={0.45} scale={9} blur={2.6} far={4} resolution={512} color="#5a3b1c" />

      {/* mouse / touch: drag = rotate, wheel / pinch = zoom, right-drag / two fingers = pan */}
      <CameraControls makeDefault minDistance={2.5} maxDistance={14} maxPolarAngle={Math.PI * 0.49} />
      <CameraRig />
    </Canvas>
  );
}
