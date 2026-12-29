// Opt-in local diagnostics. Frame intervals are wall time, never simulation dt.
const CAPACITY = 600;

export function summarize(frames) {
  if (!frames.length) return { samples: 0 };
  const ordered = frames.slice().sort((a, b) => a - b);
  const n = ordered.length;
  return {
    samples: n,
    fps: (1000 * n) / ordered.reduce((sum, v) => sum + v, 0),
    medianMs: (ordered[(n - 1) >> 1] + ordered[n >> 1]) / 2,
    p95Ms: ordered[Math.ceil(0.95 * n) - 1],
    maxMs: ordered[n - 1]
  };
}

export class FrameSample {
  constructor() {
    this.reset();
  }
  reset() {
    this.frames = [];
    this.index = 0;
    this.previous = null;
  }
  tick(now) {
    if (this.previous != null && now > this.previous) {
      this.frames[this.index] = now - this.previous;
      this.index = (this.index + 1) % CAPACITY;
    }
    this.previous = now;
  }
}

export function diagnostics(panel, clock = () => performance.now()) {
  const sample = new FrameSample();
  const setup = {};
  let launch, displayAt, lastFrame;
  function reset() {
    sample.reset();
    lastFrame = null;
    displayAt = 0;
  }
  function snapshot() {
    return { ...setup, ...launch, ...lastFrame, ...summarize(sample.frames) };
  }
  function pause() {
    sample.previous = null;
    panel.hidden = true;
  }
  return {
    reset, snapshot, pause,
    // Setup is shared by subsequent launches on the same page. Stages can overlap.
    time(name) {
      const start = clock();
      return () => { setup[name] = clock() - start; };
    },
    begin(mode, resume, preset, reused) {
      reset();
      pause();
      launch = { mode, resume, preset, reused, launchAtMs: clock() };
    },
    frame(now, game, visible) {
      if (!visible) return pause();
      const elapsed = clock() - launch.launchAtMs;
      launch.firstRenderMs ??= elapsed;
      if (game.mode !== 'play' || game.movie || game.autoW || game.P.dead || game.P.down) return pause();
      launch.firstControlMs ??= elapsed;
      const r = game.g.r;
      sample.tick(now);
      lastFrame = {
        width: r.domElement.width, height: r.domElement.height,
        calls: r.info.render.calls, map: game.W.id, night: game.S.night
      };
      if (now < displayAt && !panel.hidden) return;
      displayAt = now + 500;
      const s = snapshot();
      const stats = s.samples
        ? s.fps.toFixed(1) + ' FPS   ' + s.medianMs.toFixed(1) + ' ms median   ' + s.p95Ms.toFixed(1) + ' ms p95'
        : 'Sampling frames…';
      panel.textContent = stats + '\n' + s.width + ' × ' + s.height + '   ' + s.calls + ' draws   ' + s.preset;
      panel.hidden = false;
    }
  };
}

export function enableDiagnostics() {
  if (new URLSearchParams(location.search).get('perf') !== '1') return null;
  const panel = document.createElement('div');
  panel.id = 'perf';
  panel.hidden = true;
  document.body.append(panel);
  const meter = diagnostics(panel);
  document.addEventListener('visibilitychange', meter.pause);
  window.__arrivalPerf = { snapshot: meter.snapshot, reset: meter.reset };
  return meter;
}

// Automatic quality, from the name the browser gives the graphics chip. Chips that share the computer's own memory
// start on Low, cards of their own on Medium. High is always the player's choice.
export function presetFor(chip = '') {
  if (/swiftshader|llvmpipe|basic render|intel|mali|adreno|powervr|videocore|radeon(\(tm\))?( vega \d+| \d{3}m)? graphics/i.test(chip) && !/\barc\b.*\b[ab]\d{3}\b/i.test(chip)) return 'low';
  return 'medium';
}
export function chipName() {
  const gl = document.createElement('canvas').getContext('webgl2'),
    info = gl?.getExtension('WEBGL_debug_renderer_info'),
    name = gl ? gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER) : '';
  gl?.getExtension('WEBGL_lose_context')?.loseContext();
  return name;
}
