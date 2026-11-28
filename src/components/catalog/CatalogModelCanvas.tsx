import { Bounds, ContactShadows, OrbitControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { usePrefersReducedMotion } from '../../lib/hooks';
import { Lights } from '../scene/Lights';
import { CATALOG_MODELS } from '../foods/catalog/catalogRegistry';
import { MissingPart } from '../foods/parts/shared/MissingPart';

/**
 * A small 3D viewer for ONE catalog food (used inside the detail dialog).
 * There is only ever one of these on screen — browsers allow a limited number of
 * WebGL contexts, so we never create one canvas per card.
 *
 * <Bounds fit> (drei) moves the camera so the model fills the view, whatever its size.
 */
export default function CatalogModelCanvas({ model, label }: { model: string; label: string }) {
  const reducedMotion = usePrefersReducedMotion();
  const Model = CATALOG_MODELS[model];

  return (
    <Canvas
      shadows={{ type: THREE.PCFShadowMap }}
      dpr={[1, 2]}
      camera={{ position: [3.5, 3, 4.5], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
      aria-label={label}
      onCreated={({ gl }) => {
        // dev only: `__NUTRI_CATALOG_GL__.info.memory` in the console shows GPU objects in use
        if (import.meta.env.DEV) (window as unknown as { __NUTRI_CATALOG_GL__: unknown }).__NUTRI_CATALOG_GL__ = gl;
      }}
    >
      <Lights />
      {/* key={model}: a new food = a fresh subtree, old geometries are disposed */}
      <Bounds key={model} fit clip observe margin={1.05}>
        {Model ? <Model /> : <MissingPart height={0.5} count={1} scale={1} index={0} />}
      </Bounds>
      <ContactShadows position-y={0} opacity={0.4} scale={8} blur={2.4} far={3} resolution={256} color="#4a2f16" />
      {/* drag to rotate; slowly spins by itself unless the user prefers reduced motion */}
      <OrbitControls makeDefault autoRotate={!reducedMotion} autoRotateSpeed={1.2} enablePan={false} maxPolarAngle={Math.PI * 0.48} />
    </Canvas>
  );
}
