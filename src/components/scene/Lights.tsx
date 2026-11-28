/**
 * Lighting setup (no HDR files from the internet — all lights are built in code):
 * - hemisphereLight: soft sky (warm) / ground (cool) fill light from all directions
 * - directionalLight "key": the main sun-like light that casts the shadows
 * - directionalLight "rim": a light from behind that outlines the food's edges
 */
export function Lights() {
  return (
    <>
      <hemisphereLight args={['#fff6e6', '#a7b8a0', 1.1]} />
      <directionalLight
        position={[4, 7, 5]}
        intensity={2.2}
        color="#fff1dc"
        castShadow
        // shadow map = a depth picture taken from the light; bigger = sharper but slower
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={6}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-radius={6}
      />
      <directionalLight position={[-5, 3, -4]} intensity={0.9} color="#ffd9b0" />
    </>
  );
}
