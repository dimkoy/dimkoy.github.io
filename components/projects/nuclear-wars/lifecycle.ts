/** Shared plumbing of the landing's WebGL canvases (NuclearSky, UnitShowcase). */

/**
 * Runs `load` (a three.js module and its models) and then `setup` with the result; returns the cleanup for a React
 * effect. Without WebGL nothing is loaded; a failed load — offline, a missing file — or a throw in `setup` leaves the
 * page with its static fallback.
 */
export function lazyThree<M>(load: () => Promise<M>, setup: (module: M) => () => void): () => void {
  if (!hasWebGL()) return () => {};
  let cancelled = false;
  let cleanup = () => {};
  load()
    .then((module) => {
      if (!cancelled) cleanup = setup(module);
    })
    .catch(() => {
      // The static fallback stays.
    });
  return () => {
    cancelled = true;
    cleanup();
  };
}

/** requestAnimationFrame loop handing `step` the seconds since the last frame, capped so a stall isn't a jump. */
export function rafLoop(step: (dt: number) => void) {
  let frame = 0;
  let last = 0;
  const tick = (now: number) => {
    step(Math.min((now - last) / 1000, 0.05));
    last = now;
    frame = requestAnimationFrame(tick);
  };
  return {
    start() {
      cancelAnimationFrame(frame);
      last = performance.now();
      frame = requestAnimationFrame(tick);
    },
    stop() {
      cancelAnimationFrame(frame);
    },
  };
}

let webgl: boolean | undefined;
/** Probed on a throwaway canvas, so three.js never gets to log a failed context. */
function hasWebGL() {
  if (webgl === undefined) {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    webgl = !!gl;
  }
  return webgl;
}
