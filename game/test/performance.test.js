import test from 'node:test';
import assert from 'node:assert/strict';
import { diagnostics, FrameSample, summarize, presetFor } from '../src/performance.js';

test('reports wall-time FPS, median, nearest-rank p95 and worst frame without reordering input', () => {
  assert.deepEqual(summarize([]), { samples: 0 });
  const values = [500, 30, ...Array(18).fill(10)];
  assert.deepEqual(summarize(values), { samples: 20, fps: 20000 / 710, medianMs: 10, p95Ms: 30, maxMs: 500 });
  assert.equal(values[0], 500);
  assert.equal(summarize([16, 32]).medianMs, 24);
});

test('the rolling window evicts old stalls and reset forgets prior timestamps', () => {
  const sample = new FrameSample();
  sample.tick(0);
  for (let i = 0; i <= 600; i++) sample.tick(800 + i * 10);
  assert.deepEqual(summarize(sample.frames), { samples: 600, fps: 100, medianMs: 10, p95Ms: 10, maxMs: 10 });
  sample.reset();
  sample.tick(9900);
  assert.equal(sample.frames.length, 0);
});

function fixture() {
  let t = 0;
  const panel = {};
  const meter = diagnostics(panel, () => t);
  const r = { domElement: { width: 840, height: 480 }, info: { render: { calls: 87 } } };
  const game = { mode: 'play', W: { id: 'city' }, S: { night: false }, P: {}, g: { r } };
  const tick = (now, visible = true) => meter.frame(t = now, game, visible);
  return { panel, meter, game, tick, time: (now) => { t = now; } };
}

test('prefetch, overlapping setup, first render and player control use separate clocks', () => {
  const { meter, tick, time, game, panel } = fixture();
  const fetched = meter.time('downloadsMs');
  time(50);
  meter.begin('story', false, 'low', false);
  time(60);
  const decoded = meter.time('skinDecodeMs');
  time(75);
  fetched();
  time(90);
  decoded();
  game.movie = {};
  tick(100);
  assert.equal(meter.snapshot().firstControlMs, undefined);
  assert.equal(panel.hidden, true);
  game.movie = null;
  tick(400);
  tick(420);
  const s = meter.snapshot();
  assert.equal(s.downloadsMs, 75);
  assert.equal(s.skinDecodeMs, 30);
  assert.equal(s.firstRenderMs, 50);
  assert.equal(s.firstControlMs, 350);
  assert.equal(s.fps, 50);
  assert.equal(s.calls, 87);
  assert.match(panel.textContent, /840 × 480/);
  meter.begin('story', true, 'low', true);
  assert.equal(meter.snapshot().firstRenderMs, undefined);
  tick(500);
  assert.equal(meter.snapshot().firstControlMs, 80);
  assert.equal(meter.snapshot().samples, 0);
  assert.equal(meter.snapshot().downloadsMs, 75);
});

test('pauses, background tabs and downed states never contribute idle intervals', () => {
  const { meter, tick, game, panel } = fixture();
  meter.begin('hold', false, 'medium', false);
  tick(0);
  tick(16);
  tick(50, false);
  tick(900);
  game.mode = 'pause';
  tick(910);
  game.mode = 'play';
  tick(5000);
  game.P.down = true;
  tick(5200);
  assert.equal(panel.hidden, true);
  game.P.down = false;
  tick(9000);
  tick(9032);
  assert.equal(meter.snapshot().samples, 2);
  assert.equal(meter.snapshot().medianMs, 24);
  assert.equal(panel.hidden, false);
  meter.reset();
  assert.equal(meter.snapshot().samples, 0);
  assert.equal(meter.snapshot().firstControlMs, 0);
});

test('normal play and online invites never opt in or touch the DOM', async () => {
  const { enableDiagnostics } = await import('../src/performance.js');
  try {
    for (const search of ['', '?join=ABCDEF', '?perf=0', '?perf=true']) {
      globalThis.location = { search };
      assert.equal(enableDiagnostics(), null);
    }
  } finally {
    delete globalThis.location;
  }
});

test('automatic quality starts shared-memory chips on Low and separate cards on Medium', () => {
  for (const chip of [
    'ANGLE (Intel, Intel(R) Iris(R) Xe Graphics (0x00009A49) Direct3D11 vs_5_0 ps_5_0, D3D11)',
    'ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001638) Direct3D11 vs_5_0 ps_5_0, D3D11)',
    'ANGLE (AMD, AMD Radeon 780M Graphics (0x000015BF) Direct3D11 vs_5_0 ps_5_0, D3D11)',
    'Mali-G78', 'ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device), SwiftShader driver)'
  ]) assert.equal(presetFor(chip), 'low', chip);
  for (const chip of [
    'ANGLE (NVIDIA, NVIDIA GeForce RTX 3060 (0x00002503) Direct3D11 vs_5_0 ps_5_0, D3D11)',
    'ANGLE (AMD, AMD Radeon RX 6600 XT (0x000073FF) Direct3D11 vs_5_0 ps_5_0, D3D11)',
    'ANGLE (Intel, Intel(R) Arc(TM) A770 Graphics (0x000056A0) Direct3D11 vs_5_0 ps_5_0, D3D11)',
    'ANGLE (Apple, ANGLE Metal Renderer: Apple M2, Unspecified Version)', ''
  ]) assert.equal(presetFor(chip), 'medium', chip);
});
