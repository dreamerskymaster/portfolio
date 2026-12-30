/**
 * True when the browser can create a WebGL context.
 *
 * Globe3D, Starfield and Bokeh are three.js scenes. Without WebGL (hardware
 * acceleration off, WebGL blocked by an enterprise policy, iOS Lockdown Mode)
 * `THREE.WebGLRenderer` throws, and the error boundary replaces the whole page.
 * Probed once per page load and cached; the probe context is released.
 */
let webglSupported: boolean | undefined;

export const supportsWebGL = (): boolean => {
  if (webglSupported === undefined) {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      webglSupported = !!gl;
      gl?.getExtension('WEBGL_lose_context')?.loseContext();
    } catch {
      webglSupported = false;
    }
  }
  return webglSupported;
};
