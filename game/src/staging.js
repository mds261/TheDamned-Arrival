// What the first night points at: the trail of flares to Ines, her light over the roofs, two passages
// under fallen floors, someone standing at the end of the metro, and growths that gain a street a night.
import * as THREE from 'three';
import { V, rng, noise2, dist2 } from './util.js';
import { Batch } from './gfx.js';
import { car, put } from './city.js';
import { bench, cable, candles, cocoon, sandbags } from './dressing.js';
import { ray } from './sea.js';
import * as K from './kit.js';

const PI = Math.PI,
  red = new THREE.Color(7, 0.7, 0.2);

// Runs after everything whose place in a list is kept in saves, with its own dice, so neither moves.
export function staging(W) {
  const R = W.R;
  W.R = rng(909);
  trail(W);
  passage(W, 25.5, 4.2, 'TRIAGE\nWALKING WOUNDED');
  passage(W, -47.5, 5.2, 'NO SHELTER\nPAST THIS POINT');
  watcher(W);
  spread(W);
  beacon(W);
  W.R = R;
}

function trail(W) {
  // the convoy that got off the bridge and no further
  car(W, -57, -5.1, 1.45, 0x6a6a62, { type: 'van', medic: 1 });
  car(W, -50.2, 5.3, 1.72, 0x283a3e, { type: 'van' });
  car(W, -33, -5.2, 1.3, 0x3f1d1a, {});
  for (const [x, z, r] of [[-61, 2.7, 1.2], [-60.4, -2.9, 1.9], [-45, -6, 0.4], [-5.9, 9.6, 0.5]]) W.barrier(x, z, r, 1);
  sandbags(W, -46.5, -4.6, 1.5, 4);
  for (const [x, y, l] of [[-58, 7.4, 0.8], [-44, 6.7, 0], [-27, 7.2, 0.8]]) cable(W, V(x, y + 0.7, -10), V(x + 2, y, 10), 1.3, 0.024, l);
  // dropped luggage, thinning out toward the people who made it
  for (let i = 0; i < 26; i++) {
    const t = i / 26,
      x = t < 0.6 ? -58 + t * 92 : W.R.range(-4.8, 4.8),
      z = t < 0.6 ? W.R.range(-5, 5) : 8 + (t - 0.6) * 110;
    W.B.box('dark', x, 0, z, W.R.range(0.4, 0.62), W.R.range(0.2, 0.42), 0.22, W.R.pick([0x3a2418, 0x23303a, 0x4a4436]), W.R.range(0, 6));
  }
  // red flares, always one more in sight, turning south at the crossroads
  for (const [x, z] of [[-57, 1.5], [-36, -1.6], [-25, 1.4], [-12.5, 0.4], [-3.4, 6.5], [1.6, 14], [-1.8, 21.5], [-1.4, 38.5], [1.6, 47], [-3.4, 60.6], [3.4, 60.6]]) W.flare(x, z);
  W.sign('SAINT 09\nFOLLOW THE FLARES', -7.6, 2.3, 7.7, 2.6, 0.95, -PI * 0.68, '#7a1410', '#f0e4d0', 0.75);
  for (const u of [-1, 1]) W.B.box('metal', -7.52 + u * 0.72, 0, 7.75 + u * 0.88, 0.07, 2.8, 0.07, 0x33362c);
}

// a street with the floor above it brought down: open at both ends, narrow at the fall
function passage(W, z, h, words) {
  const B = W.B,
    west = z > 0,
    x0 = west ? -20 : 10,
    cx = x0 + 5,
    out = west ? 1 : -1, // toward the main street
    edge = cx + out * 5;
  B.box('concrete', cx - out * 1.6, h, z, 6.8, 0.4, 7, 0x8a8a86);
  W.col(cx - out * 1.6, z, 6.8, 7, h + 0.4, { y0: h });
  // the last bay hinged down against one wall
  B.box('concrete', cx + out * 3.3, 1.75, z + 2.2, 3, 0.32, 4.3, 0x7c7a74, 0, 0.92);
  W.col(cx + out * 3.3, z + 2.45, 3, 2, 3.6);
  for (let i = 0; i < 6; i++) B.box('metal', cx + out * (1.7 + i * 0.6), h - 0.12, z - 3 + i * 1.1, 0.03, 0.03, 1.1, 0x5a3a2a, W.R.range(-0.5, 0.5), W.R.range(0.2, 0.9));
  for (const s of [-1, 1]) B.box('wood', cx - out * 1.6 + s * 2.9, 0, z - 3.25, 0.18, h, 0.18, 0x5a4636);
  W.rubble(cx + out * 3.2, z + 1.6, 1.7, 26, 'concrete');
  // what the people under it left behind
  for (const u of [-2.6, 0.2]) {
    const x = cx - out * 1.6 + u;
    B.box('metal', x, 0.3, z + 2.7, 1.9, 0.06, 0.85, 0x3a3e38);
    B.box('sheet', x, 0.36, z + 2.7, 1.8, 0.13, 0.8, west ? 0x7c7566 : 0x4e4a3e);
    B.box('sheet', x - 0.7, 0.49, z + 2.7, 0.32, 0.1, 0.6, 0x8a8470);
    for (const a of [-0.85, 0.85]) B.box('metal', x + a, 0, z + 2.7, 0.05, 0.32, 0.8, 0x2a2d28);
    W.col(x, z + 2.7, 1.9, 0.85, 0.6);
  }
  for (const u of [-2.2, -0.4, 1.1]) {
    B.geo('metal', new THREE.CylinderGeometry(0.02, 0.02, 1.9, 5), cx - out * 1.6 + u, 0.95, z + 3.2, { c: 0x8a8d88 });
    B.box('glass', cx - out * 1.6 + u, 1.6, z + 3.2, 0.13, 0.24, 0.06, west ? 0x8a2018 : 0x889088);
  }
  if (!west) bench(W, cx + 1, z - 2.9, 0);
  candles(W, cx - out * 3.8, 0.02, z - 2.9, 7, 0.35);
  // battery emergency light: red at the way in, a failing white one over the beds
  B.box('dark', edge - out * 0.5, 2.7, z - 3.35, 0.4, 0.26, 0.16, 0x2a2c2a);
  B.box('lit', edge - out * 0.5, 2.62, z - 3.3, 0.3, 0.1, 0.12, red);
  W.g.light(V(edge, 2.5, z - 2.5), 0xff2a14, 26, 12, 0.12);
  B.box('lit', cx - out * 2, h - 0.09, z, 1.5, 0.07, 0.16, new THREE.Color(3, 3.4, 3.3));
  W.g.light(V(cx - out * 2, h - 0.7, z), 0xcfe8e6, 24, 9, 0.85);
  W.sign(words, edge + out * 0.12, 3.5, z - 2.1, 2.4, 0.9, out * PI / 2, '#d8d0bc', '#7a1410', 0.5);
  W.roofs.push([cx - out * 1.6 - 3.4, z - 3.5, cx - out * 1.6 + 3.4, z + 3.5]);
}

// Someone stands under the far red light. Each time it fails they are closer. Nothing is ever there.
function watcher(W) {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 160;
  const x = c.getContext('2d');
  x.fillStyle = '#000';
  x.beginPath();
  x.ellipse(32, 15, 8, 12, 0, 0, 7);
  x.fill();
  x.beginPath();
  x.moveTo(26, 24), x.lineTo(38, 24), x.lineTo(50, 36), x.lineTo(56, 92), x.lineTo(60, 112), x.lineTo(52, 94), x.lineTo(45, 60), x.lineTo(47, 158);
  x.lineTo(36, 158), x.lineTo(32, 104), x.lineTo(28, 158), x.lineTo(17, 158), x.lineTo(19, 60), x.lineTo(12, 94), x.lineTo(4, 112), x.lineTo(8, 92), x.lineTo(14, 36);
  x.fill();
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 2.5).translate(0, 1.25, 0), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), alphaTest: 0.5, side: 2 }));
  m.visible = false;
  W.scene.add(m);
  W.watcher = { m, x: 122, gone: 0, was: 0 };
  // tarps across half the platform, so the hall is never seen whole
  for (const [px, s] of [[84.5, -1], [113.5, 1]]) {
    const g = new THREE.PlaneGeometry(4.2, 4.6, 10, 8),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 4.4) * 0.12 + noise2(p.getX(i) * 2, p.getY(i)) * 0.16);
    g.computeVertexNormals();
    put(W, 'sheet', g, K.mat4(px, 3.5, s < 0 ? -5.2 : -2.6, PI / 2 + 0.12), 0x59605a);
    W.B.box('metal', px, 5.8, s < 0 ? -5.2 : -2.6, 0.06, 0.06, 4.6, 0x33362c);
  }
}

// roots and sacs from the cathedral: a stretch further down the main street after every night
function spread(W) {
  W.growth = [-76, -50, -22].map((z, k) => {
    const group = new THREE.Group(),
      B = new Batch(group),
      side = { B, R: W.R, scene: group, cocG: null };
    for (let i = 0; i < 16; i++) {
      const s = i % 2 ? 1 : -1,
        x = s * (k ? W.R.range(8.2, 9.9) : W.R.range(8, 9.6)),
        a = z + W.R.range(-12, 11),
        pts = [];
      for (let j = 0; j <= 6; j++) pts.push(V(x + s * Math.min(1.4, j * 0.1) + W.R.range(-0.4, 0.4) - s * (j < 2 ? 1.2 : 0), Math.max(0.05, (j - 1.6) * 1.05), a + W.R.range(-0.8, 0.8) + j * W.R.range(-0.5, 0.5)));
      B.add('flesh', new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 18, W.R.range(0.05, 0.17), 5), new THREE.Color(0x7a443e));
    }
    for (let i = 0; i < 5; i++) cocoon(side, (i % 2 ? 1 : -1) * 9.3, W.R.range(3.4, 5.6), z + W.R.range(-11, 10), W.R.range(0.45, 0.8), 2);
    B.build();
    group.visible = false;
    W.scene.add(group);
    const lights = [-1, 1].map((s) => W.g.light(V(s * 7.6, 1.4, z + s * 4), 0xa03cff, 15, 10, 0.3));
    for (const l of lights) l.on = false;
    return { group, lights };
  });
}

function beacon(W) {
  const m = (W.beacon = ray()),
    at = V(13.2, 13.5, 94);
  m.position.copy(at);
  W.scene.add(m);
  W.g.light(at.clone().add(V(0, 0.4, 0)), 0xffb469, 30, 16, 0);
}

// once a frame: only what this player sees, so nothing here is sent to anyone
export function direct(W, t, dt, game) {
  if (!W.beacon) return;
  const { S, P } = game,
    p = P.p,
    b = W.beacon,
    a = t * 0.5,
    out = !S.night && !S.done && game.inz < 0 && p.z < 58;
  b.visible = out;
  if (out) {
    b.lookAt(b.position.x + Math.sin(a) * 70, 6, b.position.z + Math.cos(a) * 70);
    b.scale.set(3, 3, 70);
    b.material.uniforms.uK.value = S.home ? 0.3 : 0.6;
  }
  const n = S.fallen || S.done || S.mode !== 'story' ? 0 : Math.min(3, S.nights || 0);
  W.growth.forEach((g, i) => {
    g.group.visible = i < n;
    for (const l of g.lights) l.on = i < n;
  });
  // the radio at Saint 09 carries down the street until someone answers it
  if (S.mode === 'story' && S.crossed && !S.home && !S.night && (W.callT = (W.callT ?? 4) - dt) < 0) {
    W.callT = 9;
    game.a.play('radio', V(p.x + (0 - p.x) * 0.3, 2, p.z + (64 - p.z) * 0.3));
  }
  const w = W.watcher;
  w.gone = Math.max(0, w.gone - dt);
  const metro = p.x > 60 && p.x < 100 && Math.abs(p.z) < 8.5 && !S.night && !w.gone && !game.boss,
    lit = noise2(t * 1.7, 41) > 0.42;
  if (!metro) w.x = 122;
  else if (dist2(p, w.m.position.set(w.x, 0, -1.2)) < 15 || P.aim > 0.5) {
    w.gone = 150;
    game.a.play('whisper', p);
  } else if (!lit && w.was && game.opt.motion) w.x = Math.max(p.x + 13, w.x - 5);
  w.was = lit;
  w.m.visible = metro && lit && !w.gone;
  if (w.m.visible) w.m.rotation.y = Math.atan2(p.x - w.x, p.z + 1.2);
  if (W.sosL) W.sosL.i = lit ? 40 : 2;
}
