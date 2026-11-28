/**
 * Can this browser draw 3D? We try to create a WebGL context on a throw-away canvas.
 * Add `?nowebgl` to the URL to preview the fallback screen on any device.
 */
export function hasWebGL(): boolean {
  if (new URLSearchParams(window.location.search).has('nowebgl')) return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl');
    // free the test context right away (browsers allow only a limited number of contexts)
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return gl !== null;
  } catch {
    return false;
  }
}
