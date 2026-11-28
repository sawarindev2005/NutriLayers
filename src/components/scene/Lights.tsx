import { Environment, Lightformer } from '@react-three/drei';
import { useMediaQuery } from '../../lib/hooks';

/**
 * Lighting setup (no HDR files from the internet — everything is built in code):
 *
 * - <Environment> + <Lightformer>: we place a few glowing panels ("softboxes", a window)
 *   around an invisible room and render them ONCE into an environment map.
 *   Every material then picks up soft light and believable reflections from it —
 *   that is what makes sauce, cheese and steel look shiny instead of plastic.
 * - directionalLight "key": the main sun-like light that casts the shadows
 * - hemisphereLight: a weak sky/ground fill so shadows are never pitch black
 */
export function Lights() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const shadowSize = isDesktop ? 2048 : 1024; // sharper shadows where the GPU can afford it

  return (
    <>
      <Environment resolution={256} frames={1} environmentIntensity={0.75}>
        {/* big soft daylight panel above the counter */}
        <Lightformer form="rect" intensity={2.2} color="#ffffff" position={[0, 6, 2]} rotation-x={Math.PI / 2} scale={[8, 4, 1]} />
        {/* kitchen window on the left: cooler daylight */}
        <Lightformer form="rect" intensity={1.6} color="#e9f2ff" position={[-6, 3, 1]} rotation-y={Math.PI / 2} scale={[4, 3, 1]} />
        {/* soft bounce from the right (light walls) */}
        <Lightformer form="rect" intensity={0.8} color="#f4f6f8" position={[6, 2, -1]} rotation-y={-Math.PI / 2} scale={[4, 3, 1]} />
        {/* thin rim strip behind the food → bright edges */}
        <Lightformer form="rect" intensity={1.2} color="#ffffff" position={[0, 2.5, -6]} scale={[8, 0.6, 1]} />
      </Environment>

      <hemisphereLight args={['#f6f9ff', '#8c9096', 0.45]} />
      <directionalLight
        key={shadowSize}
        position={[4, 7, 5]}
        intensity={2.0}
        color="#fffaf2"
        castShadow
        // shadow map = a depth picture taken from the light; bigger = sharper but slower
        shadow-mapSize={[shadowSize, shadowSize]}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={6}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-radius={6}
      />
    </>
  );
}
