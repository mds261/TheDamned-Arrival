// The fields around the safehouse: a burial ground, a holding camp, a rail yard, a substation, a farm and
// a playground, joined by dirt tracks. The ring close to the fence and the two sides the siege comes from
// (|x| 44 to 56, z 62 to 96) are left open on purpose.
import * as THREE from 'three';
import { V, rng } from './util.js';
import * as K from './kit.js';
import { bench, cable, cross, sandbags, candles } from './dressing.js';

const PI = Math.PI;
const cyl = (a, b, h, n = 10) => new THREE.CylinderGeometry(a, b, h, n);
const glow = (r, g, b) => new THREE.Color(r, g, b);

export function outskirts(W) {
  // its own random numbers, so the rest of the city stays exactly as it was
  const R = W.R;
  W.R = rng(5309);
  tracks(W);
  burial(W);
  camp(W);
  railyard(W);
  substation(W);
  farm(W);
  playground(W);
  wilds(W);
  loot(W);
  W.R = R;
}

// boxes placed in the frame of an object that stands at x, z and faces ry
function frame(W, x, z, ry) {
  const s = Math.sin(ry),
    c = Math.cos(ry),
    at = (u, v) => [x + c * u + s * v, z - s * u + c * v];
  return {
    at,
    box(mat, u, y, v, w, h, d, col, rx = 0, rz = 0) {
      const [px, pz] = at(u, v);
      W.B.box(mat, px, y, pz, w, h, d, col, ry, rx, rz);
    },
    geo(mat, g, u, y, v, o = {}) {
      const [px, pz] = at(u, v);
      W.B.geo(mat, g, px, y, pz, { ...o, ry: ry + (o.ry || 0) });
    },
    col(u, v, w, d, h, o = {}) {
      const [px, pz] = at(u, v);
      return W.col(px, pz, w, d, h, { ...o, rot: ry });
    }
  };
}
// a broken wall: pieces of uneven height, solid where they stand higher than a step
function ruin(W, mat, x0, z0, x1, z1, h, c, { t = 0.45, gaps = [], low = 0.35 } = {}) {
  const L = Math.hypot(x1 - x0, z1 - z0),
    n = Math.max(1, Math.round(L / 1.15)),
    ry = Math.atan2(-(z1 - z0), x1 - x0),
    seed = W.R() * 9;
  for (let i = 0; i < n; i++) {
    const k = (i + 0.5) / n;
    if (gaps.some(([a, b]) => k * L > a && k * L < b)) continue;
    const y = h * Math.max(low, Math.min(1, 0.72 + 0.38 * Math.sin(seed + i * 0.8) + W.R.range(-0.12, 0.12))),
      x = x0 + (x1 - x0) * k,
      z = z0 + (z1 - z0) * k;
    const tone = new THREE.Color(c).multiplyScalar(W.R.range(0.82, 1.05));
    W.B.box(mat, x, -0.1, z, L / n + 0.02, y + 0.1, t, tone, ry);
    W.col(x, z, L / n, t, y, { rot: ry });
    if (mat !== 'wood') crumble(W, mat, x, z, y, L / n, t, ry, tone, seed * 31 + i * 7);
  }
}
// its own dice, so that adding these pieces moves nothing else on the map
function crumble(W, mat, x, z, y, w, t, ry, tone, seed) {
  const r = (k) => {
      const v = Math.sin(seed * 12.9898 + k * 78.233) * 43758.5453;
      return v - Math.floor(v);
    },
    ux = Math.cos(ry),
    uz = -Math.sin(ry);
  for (let j = 0; j < 3; j++) {
    const u = (r(j) - 0.5) * w * 0.7,
      h = 0.1 + r(j + 3) * 0.3;
    W.B.box(mat, x + ux * u, y - 0.02, z + uz * u, 0.18 + r(j + 6) * 0.22, h, t * 0.92, tone, ry, 0, (r(j + 9) - 0.5) * 0.12);
  }
  for (let j = 0; j < 4; j++) {
    const u = (r(j + 12) - 0.5) * w,
      out = (j % 2 ? 1 : -1) * (t / 2 + 0.1 + r(j + 16) * 0.55),
      s = 0.12 + r(j + 20) * 0.2;
    W.B.box(mat, x + ux * u - uz * out, -0.03, z + uz * u + ux * out, s * 1.6, s * 0.7, s, tone, r(j + 24) * 3, (r(j + 28) - 0.5) * 0.5, (r(j + 32) - 0.5) * 0.5);
  }
}
function postRail(W, x0, z0, x1, z1, { gap = [], c = 0x5c4a38 } = {}) {
  const L = Math.hypot(x1 - x0, z1 - z0),
    n = Math.round(L / 2.6),
    ry = Math.atan2(-(z1 - z0), x1 - x0);
  for (let i = 0; i < n; i++) {
    const k = (i + 0.5) / n,
      x = x0 + (x1 - x0) * k,
      z = z0 + (z1 - z0) * k;
    if (gap.includes(i) || W.R() < 0.14) continue;
    const f = frame(W, x, z, ry);
    f.box('wood', -1.3, 0, 0, 0.12, 1.15, 0.12, c, W.R.range(-0.08, 0.08));
    for (const y of [0.42, 0.85]) f.box('wood', 0, y, 0.05, 2.6, 0.1, 0.05, c, 0, W.R.range(-0.04, 0.04));
    f.col(0, 0, 2.6, 0.2, 1.1);
  }
}
function tent(W, x, z, ry, c = 0x4f5340) {
  const e = new THREE.ExtrudeGeometry(new THREE.Shape([[-1.9, 0], [1.9, 0], [1.7, 1.3], [0, 2.3], [-1.7, 1.3]].map((a) => new THREE.Vector2(...a))), { depth: 4.2, bevelEnabled: false });
  e.translate(0, 0, -2.1);
  const uv = e.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.25, uv.getY(i) * 0.25);
  const cloth = new THREE.Color(c).multiplyScalar(0.62);
  W.B.geo('canvas', e, x, 0, z, { ry, c: cloth });
  const f = frame(W, x, z, ry);
  // ridge and hem seams, sewn-on patches, a rolled door flap
  f.box('dark', 0, 2.29, 0, 0.09, 0.05, 4.3, 0x23221c);
  for (const s of [-1, 1]) {
    f.box('dark', s * 1.71, 1.27, 0, 0.05, 0.06, 4.26, 0x2a281f);
    for (let k = 0; k < 2; k++) {
      const h = Math.abs(Math.sin(x * 3.1 + z * 1.7 + s * 2 + k * 5)),
        u = 0.45 + h * 0.8;
      f.box('sheet', s * u, 2.3 - u * 0.588 - 0.005, -1.5 + h * 2.2 + k * 0.9, 0.55, 0.025, 0.4 + h * 0.3, k ? 0x4a4636 : 0x3c4038, 0, -s * 0.533);
    }
  }
  f.geo('sheet', cyl(0.09, 0.09, 1.2, 8).rotateZ(PI / 2), 0, 1.76, 2.15, { c: cloth });
  f.box('dark', 0, 0, 2.12, 1.1, 1.7, 0.02, 0x0b0c0b);
  for (const s of [-1, 1]) for (const v of [-1.9, 1.9]) f.box('dark', s * 2.25, 0, v, 0.03, 1.4, 0.03, 0x2a2822, 0, s * 0.5);
  f.col(0, 0, 3.7, 4.2, 2.1);
}
function pole(W, x, z, h = 8) {
  W.B.geo('wood', cyl(0.11, 0.17, h, 7), x, h / 2, z, { c: 0x4d4034 });
  W.B.box('wood', x, h - 0.9, z, 0.12, 0.12, 2.1, 0x4d4034);
  for (const s of [-0.9, 0.9]) W.B.geo('plaster', cyl(0.05, 0.07, 0.18, 6), x, h - 0.7, z + s, { c: 0xb8c0b8 });
  W.col(x, z, 0.35, 0.35, h);
}
function rocks(W, x, z, n, r) {
  for (let i = 0; i < n; i++) {
    const a = W.R() * 7,
      d = Math.sqrt(W.R()) * r,
      s = W.R.range(0.25, 0.8),
      g = new THREE.IcosahedronGeometry(s, 2);
    // knock the ball out of shape and give it hard edges, so it reads as broken rock
    const p = g.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const u = (v) => Math.round((v / s) * 40),
        m = 0.88 + 0.2 * Math.sin(u(p.getX(k)) * 1.7 + u(p.getY(k)) * 3.1 + u(p.getZ(k)) * 5.3 + i * 2);
      p.setXYZ(k, p.getX(k) * m, p.getY(k) * m, p.getZ(k) * m);
    }
    g.computeVertexNormals();
    g.scale(1, 0.75, W.R.range(0.7, 1.2));
    W.B.geo('stone', g, x + Math.cos(a) * d, s * 0.14, z + Math.sin(a) * d, { ry: a, c: 0x55514a });
    if (s > 0.55) W.col(x + Math.cos(a) * d, z + Math.sin(a) * d, s * 1.3, s * 1.3, s * 0.75);
  }
}
function log(W, x, z, ry, L = 4) {
  const f = frame(W, x, z, ry);
  // the scanned trunk is 3 m long and thin, so it is scaled to the log it replaces
  if (!W.placeModel('dead_tree_trunk', x, z, ry, L / 3.05)) f.geo('wood', cyl(0.26, 0.32, L, 9).rotateZ(PI / 2), 0, 0.27, 0, { c: 0x55473a });
  f.col(0, 0, L, 0.6, 0.55);
}
function workLight(W, x, z, ry) {
  const f = frame(W, x, z, ry),
    [lx, lz] = f.at(0, 0.7);
  f.geo('metal', cyl(0.03, 0.04, 2.6, 7), 0, 1.3, 0, { c: 0x6f746a });
  f.box('dark', 0, 0, 0, 0.5, 0.26, 0.4, 0x363c37);
  f.box('paint', 0, 2.5, 0, 0.56, 0.32, 0.16, 0x9d753e);
  f.box('lit', 0, 2.54, 0.09, 0.44, 0.22, 0.01, glow(4, 2.6, 1.5));
  W.g.light(V(lx, 2.4, lz), 0xffcf9d, 80, 15, 0.03);
  W.col(x, z, 0.5, 0.4, 1);
}

function tracks(W) {
  const o = { y: 0.03, tint: 0x6f6251, wet: 1 };
  // a ring road, and a spur to each place
  for (const [x0, z0, x1, z1] of [[-60, 46, -56.6, 104], [56.6, 46, 60, 104], [-60, 104, 60, 107.4], [-56.6, 46, -7, 49], [7, 46, 56.6, 49], [-4, 107.4, 0, 120], [-74, 104, -60, 107.4], [60, 104, 74, 107.4]])
    W.ground('ground', x0, z0, x1, z1, o);
  for (const [x, z, r, n] of [[-58, 58, 2.4, 14], [58, 97, 2.4, 14], [-20, 105, 2.4, 14], [30, 48, 2.6, 16]]) W.rubble(x, z, r, n, 'stone');
}

/* ---------- north-west: where the prison buried its dead ---------- */
function burial(W) {
  const B = W.B,
    R = W.R;
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 8; j++) {
      if (R() < 0.12 || (i === 3 && j > 5)) continue;
      const x = -102 + j * 4.9 + R.range(-0.5, 0.5),
        z = 53 + i * 4.6 + R.range(-0.5, 0.5),
        ry = R.range(-0.18, 0.18),
        f = frame(W, x, z, ry);
      if (R() < 0.35) cross(W, x, z, ry, R.range(1, 1.5), R.range(-0.16, 0.16));
      else {
        const w = R.range(0.55, 0.8),
          h = R.range(0.7, 1.15),
          tone = new THREE.Color(0x8d8b84).multiplyScalar(R.range(0.65, 1));
        const g = K.extrude([[-w / 2, 0], [w / 2, 0], [w / 2, h * 0.75], [w * 0.25, h], [-w * 0.25, h], [-w / 2, h * 0.75]], 0.16);
        f.geo('stone', g, 0, 0, 0, { c: tone, rx: R.range(-0.12, 0.1) });
      }
      f.col(0, 0, 0.8, 0.3, 1);
      // the mound, or the hole where something climbed out
      if (R() < 0.3) {
        f.box('dark', 0, 0.02, 1.4, 0.9, 0.02, 1.9, 0x040404);
        for (let k = 0; k < 7; k++) f.geo('ground', new THREE.IcosahedronGeometry(R.range(0.12, 0.3), 0), R.range(-0.95, 0.95), 0.05, 1.4 + R.range(-1.2, 1.2), { c: 0xb0a090 });
      } else f.geo('ground', new THREE.SphereGeometry(1, 9, 5, 0, 7, 0, 1.4).scale(0.5, 0.2, 1), 0, 0, 1.4, { c: 0xb0a090 });
    }
  // a chapel that lost its roof long before any of this
  const c = 0x8c8980;
  ruin(W, 'stone', -103, 84, -88, 84, 5.4, c, { gaps: [[9.4, 12]] });
  ruin(W, 'stone', -103, 95, -88, 95, 5.4, c);
  ruin(W, 'stone', -103, 84, -103, 95, 7, c, { low: 0.7 });
  ruin(W, 'stone', -88, 84, -88, 95, 5.8, c, { gaps: [[4, 7]] });
  B.box('stone', -85.6, 0, 96.8, 4, 13, 4, c);
  W.col(-85.6, 96.8, 4, 4, 13);
  B.geo('stone', new THREE.ConeGeometry(3.1, 5.5, 4).rotateY(PI / 4), -85.6, 15.7, 96.8, { c: 0x4c4b48 });
  for (const s of [-1, 1]) {
    B.box('dark', -85.6 + s * 2.01, 9, 96.8, 0.03, 2.6, 1.2, 0x060606);
    B.box('dark', -85.6, 9, 96.8 + s * 2.01, 1.2, 2.6, 0.03, 0x060606);
  }
  B.box('stone', -101.2, 0, 89.5, 1.2, 1, 2.4, 0x9a968c);
  W.col(-101.2, 89.5, 1.2, 2.4, 1);
  candles(W, -101.2, 1, 89.5, 9, 0.7);
  W.g.light(V(-100, 1.8, 89.5), 0xffa04e, 16, 11, 0.25);
  for (const z of [87, 92]) for (const x of [-97.5, -94]) bench(W, x, z, PI / 2);
  // the gate and its railings
  for (const [x, z] of [[-63.2, 62], [-63.2, 67]]) {
    B.box('stone', x, 0, z, 0.8, 2.7, 0.8, 0x827f76);
    B.geo('stone', K.finial(1, 0.35), x, 2.7, z, { c: 0x827f76 });
    W.col(x, z, 0.8, 0.8, 2.7);
  }
  for (const [z0, z1] of [[50, 61.6], [67.4, 80]])
    for (let z = z0; z < z1; z += 0.42) if (R() < 0.86) B.box('metal', -63.2, 0, z, 0.035, 1.75, 0.035, 0x26282a, 0, R.range(-0.06, 0.06));
  W.col(-63.2, 55.8, 0.15, 11.6, 1.7);
  W.col(-63.2, 73.7, 0.15, 12.6, 1.7);
  W.sign('PRISON BURIAL GROUND', -62.7, 1.75, 64.5 - 2.9, 1.5, 0.45, PI / 2, '#22241f');
  W.lamp(-61, 69, PI / 2, 0.8);
  for (const [x, z] of [[-80, 81], [-70, 83], [-99, 79]]) W.tree(x, z, R.range(6, 9));
  // two spades and a cart: someone was still working
  B.box('wood', -72, 0.5, 60.5, 1.3, 0.35, 2.2, 0x6a563e, 0.5);
  W.col(-72, 60.5, 1.3, 2.2, 0.85, { rot: 0.5 });
  for (const s of [-0.75, 0.75]) B.geo('wood', new THREE.TorusGeometry(0.42, 0.05, 6, 16).rotateY(PI / 2), -72 + s * Math.cos(0.5), 0.44, 60.5 - s * Math.sin(0.5), { ry: 0.5, c: 0x4d3d2c });
}

/* ---------- south-west: where people waited for a bus that did not come ---------- */
// a shirt or a sheet: folded, narrower or wider as it falls, with a ragged hem
function washing(W, x, z, w, c, ry, lean, i, top) {
  const shirt = i % 2 === 1,
    h = shirt ? 0.78 : 1.05,
    g = new THREE.PlaneGeometry(w, h, 12, 8),
    p = g.attributes.position;
  for (let k = 0; k < p.count; k++) {
    let u = p.getX(k),
      v = p.getY(k) - h / 2; // 0 at the line, -h at the hem
    const d = -v / h,
      fold = Math.sin((u / w) * 17 + i * 2.1) * 0.055 * (0.35 + d) + Math.sin((u / w) * 7 + i) * 0.03 * d;
    if (shirt) u *= d < 0.3 ? 1.25 : 0.72;
    else v += d * d * Math.sin((u / w) * 23 + i * 3) * 0.05;
    if (shirt && d < 0.3 && Math.abs(u) > w * 0.42) v -= 0.12;
    p.setXYZ(k, u, v - Math.abs(u / w) * 0.05, fold);
  }
  g.computeVertexNormals();
  W.B.geo('sheet', g, x, top - 0.02, z, { ry, rz: lean * 0.5, c });
}
function camp(W) {
  const B = W.B,
    R = W.R;
  for (const [x, z, r] of [[-100, 112, 0.1], [-93, 111, -0.1], [-86, 113, 0.15], [-100, 122, PI], [-92, 123, PI + 0.1], [-101, 133, PI / 2], [-83, 137, -0.4], [-74, 113, 0.2]]) tent(W, x, z, r, R.pick([0x7a7f64, 0x8d8872, 0x6b7a86, 0x98836a]));
  for (const [x, z] of [[-92, 117.4], [-80, 124]]) {
    for (let i = 0; i < 9; i++) B.geo('stone', new THREE.IcosahedronGeometry(0.16, 0), x + Math.cos(i * 0.7) * 0.6, 0.08, z + Math.sin(i * 0.7) * 0.6, { c: 0x5a5852 });
    W.fire(x, 0.1, z, 0.75);
    W.col(x, z, 1, 1, 0.35);
    log(W, x + 1.9, z, PI / 2 + 0.2, 2.2);
    log(W, x - 0.3, z + 1.9, 0.1, 2.2);
  }
  // washing still on the line
  for (const [a, b] of [[V(-97, 2.1, 115.5), V(-89.5, 2.1, 114.6)], [V(-88, 2.1, 126), V(-80.5, 2.1, 129)]]) {
    cable(W, a, b, 0.25, 0.012);
    for (const p of [a, b]) {
      B.box('wood', p.x, 0, p.z, 0.09, 2.2, 0.09, 0x5a4a3a);
      W.col(p.x, p.z, 0.16, 0.16, 2);
    }
    for (let i = 1; i < 6; i++) {
      const p = a.clone().lerp(b, i / 6 + R.range(-0.04, 0.04));
      washing(W, p.x, p.z, R.range(0.45, 0.9), R.pick([0x6a655a, 0x444b54, 0x55302b, 0x74746c]), Math.atan2(-(b.z - a.z), b.x - a.x), R.range(-0.08, 0.08), i, 2.1 - (i / 6) * (1 - i / 6));
    }
  }
  for (let i = 0; i < 4; i++) {
    const f = frame(W, -105.6, 116 + i * 1.5, PI / 2);
    f.box('paint', 0, 0, 0, 1.2, 2.3, 1.2, 0x35566a);
    f.box('dark', 0, 0.15, 0.61, 0.8, 1.9, 0.02, 0x1d2f3a);
    f.col(0, 0, 1.2, 1.2, 2.3);
  }
  // the watchtower that looked in, not out
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.box('wood', -69 + sx * 1.3, 0, 128 + sz * 1.3, 0.2, 5.2, 0.2, 0x5a4a38);
  W.col(-69, 128, 2.9, 2.9, 0.4);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) W.col(-69 + sx * 1.3, 128 + sz * 1.3, 0.3, 0.3, 5);
  B.box('wood', -69, 5, 128, 3.4, 0.16, 3.4, 0x6a563e);
  for (const [x, z, w, d] of [[0, -1.6, 3.4, 0.1], [0, 1.6, 3.4, 0.1], [-1.6, 0, 0.1, 3.4], [1.6, 0, 0.1, 3.4]]) B.box('wood', -69 + x, 5.2, 128 + z, w, 0.95, d, 0x5e4c36);
  B.box('sheet', -69, 7.5, 128, 4, 0.08, 4, 0x3b3f33, 0, 0.12);
  for (const sx of [-1.5, 1.5]) for (const sz of [-1.5, 1.5]) B.box('wood', -69 + sx, 5.2, 128 + sz, 0.1, 2.3, 0.1, 0x5a4a38);
  W.g.light(V(-70.6, 6.4, 127), 0xffe0b0, 90, 22, 0.04);
  W.halos.push([-70.6, 6.4, 127, 1.4, 1, 0.8, 0.5, 0.5]);
  W.sign('HOLDING AREA C\nWAIT TO BE CALLED', -71.5, 2.2, 108.6, 2.6, 1.1, PI, '#1d3a2c');
  B.box('metal', -71.5, 0, 108.7, 0.08, 2.4, 0.08, 0x55585a);
  W.car(-78, 105.5, 1.5, 0x6a6a62, { type: 'van' });
  W.car(-68, 118, 2.7, 0x3f1d1a, { type: 'van', flip: 1 });
  W.car(-94, 141, 1.4, 0x5b5f60, {});
  for (const [x, z, s] of [[-96, 118, 0.9], [-88, 119.5, 0.8], [-78, 119, 1], [-76, 131, 0.9], [-98, 128, 0.8]]) W.crate(x, z, s, R() * 3);
  sandbags(W, -64.4, 111, PI / 2, 7);
  sandbags(W, -64.4, 119, PI / 2, 6);
  for (const x of [-86, -82]) bench(W, x, 121, 0);
  workLight(W, -83, 116.5, 0.5);
}

/* ---------- north-east: the yard where the last trains were made up ---------- */
function boxcar(W, x, z, ry, c, open) {
  const f = frame(W, x, z, ry);
  f.box('dark', 0, 0.75, 0, 2.3, 0.35, 10.6, 0x15171a);
  f.box('rust', 0, 1.1, 0, 2.7, 2.7, 10.8, c);
  f.geo('metal', K.extrude([[-1.4, 0], [1.4, 0], [0.8, 0.35], [-0.8, 0.35]], 10.9).translate(0, 0, -5.45), 0, 3.8, 0, { c: 0x34363a });
  for (const s of [-1, 1]) {
    for (let v = -5; v <= 5; v += 1.25) f.box('rust', s * 1.38, 1.1, v, 0.06, 2.65, 0.09, c);
    f.box(open ? 'dark' : 'rust', s * 1.4, 1.2, 0, 0.05, 2.4, 2.3, open ? 0x050505 : 0xa8a296);
    if (open) f.box('rust', s * 1.46, 1.2, 2.3, 0.07, 2.4, 2.2, 0xa8a296);
    for (const v of [-4, -2.9, 2.9, 4]) f.geo('metal', cyl(0.42, 0.42, 0.14, 14).rotateZ(PI / 2), s * 0.75, 0.55, v, { c: 0x2c2d2f });
  }
  f.col(0, 0, 2.8, 10.9, 4);
}
export function tankWagon(W, x, z, ry) {
  const f = frame(W, x, z, ry);
  f.box('dark', 0, 0.75, 0, 2.1, 0.3, 9.4, 0x15171a);
  f.geo('worn', cyl(1.3, 1.3, 8.4, 24).rotateX(PI / 2), 0, 2.3, 0, { c: 0x8a2416 });
  // welded seams, saddles and the ladder up to the hatch
  for (const v of [-2.7, -1.35, 1.35, 2.7]) f.geo('metal', cyl(1.325, 1.325, 0.07, 24).rotateX(PI / 2), 0, 2.3, v, { c: 0x2a2624 });
  for (const v of [-3.2, 3.2]) f.box('metal', 0, 0.9, v, 2.2, 0.5, 0.35, 0x222426);
  for (const s of [-1, 1]) {
    for (const v of [0.62, 0.98]) f.box('metal', s * 1.36, 0.9, v, 0.05, 2.5, 0.05, 0x55585a);
    for (let y = 1.15; y < 3.3; y += 0.32) f.box('metal', s * 1.36, y, 0.8, 0.04, 0.04, 0.36, 0x55585a);
  }
  for (const v of [-4.2, 4.2]) f.geo('worn', new THREE.SphereGeometry(1.3, 24, 12).scale(1, 1, 0.35), 0, 2.3, v, { c: 0x8a2416 });
  f.geo('worn', cyl(1.32, 1.32, 0.9, 24).rotateX(PI / 2), 0, 2.3, 0, { c: 0xc9a227 });
  f.geo('metal', cyl(0.4, 0.45, 0.5, 12), 0, 3.75, 0, { c: 0x3a3c3e });
  for (const s of [-1, 1]) for (const v of [-3.4, -2.4, 2.4, 3.4]) f.geo('metal', cyl(0.42, 0.42, 0.14, 14).rotateZ(PI / 2), s * 0.75, 0.55, v, { c: 0x2c2d2f });
  f.col(0, 0, 2.6, 9.3, 3.5);
}
function railyard(W) {
  const B = W.B,
    R = W.R;
  W.ground('ballast', 64, 51, 105, 100, { y: 0.02, wet: 0.7 });
  for (const x of [68, 77, 86, 96]) {
    for (const s of [-0.72, 0.72]) B.box('metal', x + s, 0.1, 75, 0.08, 0.13, 48, 0x6f6a64);
    for (let z = 51.5; z < 99; z += 1.1) B.box('wood', x, 0.02, z, 2.3, 0.1, 0.24, 0x3a3027, R.range(-0.03, 0.03));
  }
  boxcar(W, 68, 60, 0, 0xd8b0a0);
  boxcar(W, 68, 86, 0, 0x9fb0a4, 1);
  boxcar(W, 86, 58, 0, 0x9fb0a4);
  boxcar(W, 86, 70, 0, 0xd8b0a0, 1);
  boxcar(W, 96, 92, 0, 0xb4aca0);
  // one came off the rails
  boxcar(W, 80.5, 79, 0.5, 0xd8b0a0, 1);
  tankWagon(W, 77, 57, 0);
  tankWagon(W, 96, 66, 0);
  for (const x of [68, 77, 86, 96]) {
    B.box('paint', x, 0.5, 51.4, 2.2, 0.5, 0.5, 0x7a1e16);
    W.col(x, 51.4, 2.3, 0.6, 1.1);
  }
  // the gantry crane; what hangs from it is in breakables.js
  for (const x of [71.6, 91]) {
    for (const s of [-1, 1]) B.box('worn', x, 0, 90 + s * 1.1, 0.35, 7.4, 0.35, 0xb08824, 0, s * -0.09);
    B.box('worn', x, 2.4, 90, 0.25, 0.25, 2.2, 0xb08824);
    for (const [y, s] of [[3.45, 1], [5.05, -1]]) B.box('worn', x, y, 90, 0.11, 0.11, 2.2, 0xb08824, 0, s * 0.64);
    W.col(x, 90, 0.6, 2.8, 7);
  }
  for (const s of [-0.45, 0.45]) B.box('worn', 81.3, 7.3, 90 + s, 20.4, 0.55, 0.18, 0xb08824);
  B.box('dark', 82, 7.7, 90, 1.5, 0.7, 1.5, 0x26282a);
  W.building(99, 73, 105, 81, 5, { faces: 'w', st: 'brick' });
  W.lamp(73, 66, PI / 2, 1);
  W.lamp(91.4, 78, -PI / 2, 0.8);
  workLight(W, 73, 97, 2.6);
  workLight(W, 101, 60, -1.2);
  for (const [x, z, s] of [[72.6, 72, 1], [73.4, 73.1, 0.8], [90.6, 84, 1.1], [91, 63, 0.9], [81.6, 64, 0.9]]) W.crate(x, z, s, R() * 3);
  // sleepers and rail stacked for repairs
  for (let k = 0; k < 3; k++) for (let i = 0; i < 5 - k; i++) B.box('wood', 72.4 + (k % 2) * 0.1, k * 0.2, 81 + (i + k / 2) * 0.34, 2.4, 0.18, 0.28, 0x4a3d30);
  W.col(72.4, 81.8, 2.4, 1.8, 0.6);
  W.sign('LINE CLOSED\nBY ORDER', 64.2, 2, 98, 2.2, 1, -PI / 2, '#7a1410', '#e8d8c8');
  B.box('metal', 64.3, 0, 98, 0.08, 2.4, 0.08, 0x55585a);
}

/* ---------- south-east: it still hums, a little ---------- */
function pylon(W, x, z, h = 19) {
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) W.B.box('metal', x + sx * 1.05, 0, z + sz * 1.05, 0.16, h, 0.16, 0x4b5054, 0, sz * -0.055, sx * 0.055);
  for (let y = 2; y < h; y += 2.4) for (const r of [0, PI / 2]) W.B.box('metal', x, y, z, 2.6 * (1 - y / h) + 0.3, 0.09, 0.09, 0x4b5054, r, 0, 0.5 * (y % 4.8 > 2.4 ? 1 : -1));
  for (const y of [h - 5, h - 2.4]) W.B.box('metal', x, y, z, 7.4, 0.16, 0.16, 0x4b5054);
  W.col(x, z, 2.3, 2.3, 6);
}
function substation(W) {
  const B = W.B,
    R = W.R;
  W.ground('concrete', 68, 110, 102, 140, { y: 0.02, tint: 0x67655f, wet: 1 });
  for (const [x, z] of [[76, 118], [76, 126], [76, 134], [88, 118], [88, 134]]) {
    B.box('metal', x, 0, z, 2.8, 0.25, 2.2, 0x55585a);
    B.box('paint', x, 0.25, z, 2.2, 1.9, 1.5, 0x48564f);
    for (let i = -4; i <= 4; i++) for (const s of [-1, 1]) B.box('metal', x + i * 0.24, 0.45, z + s * 0.92, 0.05, 1.4, 0.3, 0x3e4a44);
    for (const u of [-0.7, 0, 0.7])
      for (let k = 0; k < 4; k++) B.geo('plaster', cyl(0.07 + (k % 2) * 0.07, 0.1, 0.16, 8), x + u, 2.25 + k * 0.17, z, { c: 0x8a5a44 });
    W.col(x, z, 2.6, 2.1, 2.2);
  }
  for (const x of [70, 82, 94]) {
    for (const z of [112, 138]) {
      B.box('metal', x, 0, z, 0.22, 6.2, 0.22, 0x5a5f62);
      W.col(x, z, 0.35, 0.35, 6);
    }
    B.box('metal', x, 6.1, 125, 0.2, 0.25, 26.4, 0x5a5f62);
    for (const z of [118, 125, 132]) cable(W, V(x, 6, z), V(x === 94 ? 88 : 76, 2.9, z + 1), 0.4, 0.02);
  }
  pylon(W, 96, 144, 19);
  pylon(W, 62, 136, 19);
  for (const u of [-3.4, 0, 3.4]) cable(W, V(96 + u, 16.4, 144), V(62 + u, 16.4, 136), 2.6, 0.03);
  // chain-link fence with the gate torn off
  const link = (x, z, L, r) => {
    const m = W.fenceMesh(L, 2.6);
    const o = m.isObject3D ? m : new THREE.Mesh(m, W.fMat);
    o.position.set(x, 0, z);
    o.rotation.y = r;
    W.scene.add(o);
    W.col(x, z, L, 0.12, 2.6, { rot: r, thin: 1 });
  };
  link(76.5, 109.6, 16, 0);
  link(97, 109.6, 11, 0);
  link(67.4, 118, 16, PI / 2);
  link(67.4, 134, 11, PI / 2);
  W.sign('DANGER\n11 000 VOLTS', 82.4, 1.3, 109.45, 1.4, 0.9, PI, '#b8921a', '#141414');
  // water tower: seen from everywhere in the field
  for (const a of [0, 1, 2, 3]) {
    const s = a * (PI / 2) + PI / 4;
    B.box('metal', 104 - 6 + Math.cos(s) * 2.6, 0, 101 + 3.6 + Math.sin(s) * 2.6, 0.26, 11, 0.26, 0x5d4a40);
    W.col(98 + Math.cos(s) * 2.6, 104.6 + Math.sin(s) * 2.6, 0.4, 0.4, 10);
  }
  B.geo('rust', cyl(3.4, 3.4, 4.4, 20), 98, 13.2, 104.6, { c: 0xcfc4bc });
  B.geo('rust', new THREE.ConeGeometry(3.7, 1.6, 20), 98, 16.2, 104.6, { c: 0x9a8f88 });
  for (const y of [11.1, 13.2, 15.3]) B.geo('metal', new THREE.TorusGeometry(3.42, 0.06, 5, 28).rotateX(PI / 2), 98, y, 104.6, { c: 0x3c302a });
  B.geo('metal', cyl(0.2, 0.2, 11, 8), 98, 5.5, 104.6, { c: 0x5d4a40 });
  W.crate(71, 121, 0.9, 0.4);
  W.crate(93, 128, 1, 1.2);
  W.building(97, 121, 103, 129, 4.6, { faces: 'w', st: 'concrete' });
  workLight(W, 82, 114, 0.2);
  W.g.light(V(88, 2.4, 126), 0x7fc4ff, 26, 12, 0.6);
}

/* ---------- south: a farm, and the mast that carries Ines ---------- */
function farm(W) {
  const B = W.B,
    R = W.R,
    c = 0x7e5a49;
  ruin(W, 'brick', -7, 122, 7, 122, 3.6, c, { gaps: [[6, 8.2], [10.6, 12]] });
  ruin(W, 'brick', -7, 132, 7, 132, 3.6, c, { gaps: [[2.4, 4]] });
  ruin(W, 'brick', -7, 122, -7, 132, 4.4, c, { low: 0.6 });
  ruin(W, 'brick', 7, 122, 7, 132, 3.2, c, { gaps: [[5.6, 7.4]] });
  ruin(W, 'plaster', 1.5, 122.4, 1.5, 128, 2.6, 0x8a8577, { t: 0.2 });
  W.ground('concrete', -7, 122, 7, 132, { y: 0.03, tint: 0x74695c });
  B.box('brick', -6.2, 0, 127, 1.5, 7.6, 1.9, 0x6e4c3e);
  W.col(-6.2, 127, 1.5, 1.9, 7);
  W.fire(-5.1, 0.1, 127, 0.5);
  for (const [x, z, r] of [[-2, 129.6, 0.2], [4.6, 125, 1.3]]) {
    B.box('wood', x, 0.72, z, 1.7, 0.08, 0.95, 0x6d553c, r);
    for (const s of [-0.7, 0.7]) B.box('wood', x + Math.cos(r) * s, 0, z - Math.sin(r) * s, 0.09, 0.72, 0.7, 0x5b4632, r);
    W.col(x, z, 1.7, 0.95, 0.8, { rot: r });
  }
  // the field: long grass to lie in, bales, and someone watching it
  W.tall.push([10, 110, 26, 121], [12, 132, 30, 146], [-30, 126, -12, 144]);
  for (const a of W.tall.slice(-3)) for (let i = 0; i < Math.round((a[2] - a[0]) * (a[3] - a[1]) * 5); i++) W.grass.push([R.range(a[0], a[2]), R.range(a[1], a[3]), 1.25 * R.range(0.6, 1.2)]);
  for (const [x, z, r] of [[14, 126, 0.4], [18, 128.4, 1.9], [23, 124, 0.9], [-16, 121, 2.2], [-22, 122.6, 0.3]]) {
    B.geo('plaster', cyl(0.85, 0.85, 1.3, 16).rotateZ(PI / 2), x, 0.83, z, { ry: r, c: 0x8d7440 });
    W.col(x, z, 1.3, 1.6, 1.6, { rot: r });
  }
  for (const [x, z] of [[20, 138], [-21, 135]]) {
    B.box('wood', x, 0, z, 0.09, 2.1, 0.09, 0x5a4a38);
    B.box('wood', x, 1.45, z, 1.6, 0.08, 0.08, 0x5a4a38);
    B.box('sheet', x, 0.8, z, 0.62, 0.8, 0.2, 0x3f3530);
    for (const s of [-0.55, 0.55]) B.box('sheet', x + s, 1.32, z, 0.6, 0.22, 0.14, 0x3f3530);
    B.geo('sheet', new THREE.SphereGeometry(0.17, 9, 7), x, 1.88, z, { c: 0x9a8a66 });
    B.geo('sheet', new THREE.ConeGeometry(0.3, 0.3, 9), x, 2.13, z, { c: 0x2b2622 });
  }
  postRail(W, -34, 121, -34, 146, { gap: [4] });
  postRail(W, 33, 121, 33, 146, { gap: [3] });
  postRail(W, 10, 121.6, 31, 121.6, { gap: [4] });
  W.car(9.8, 114, 0.7, 0x3c4a34, { type: 'wagon' });
  // the mast
  const mx = -16,
    mz = 114;
  for (let k = 0; k < 3; k++) {
    const a = (k * 2 * PI) / 3;
    B.geo('metal', cyl(0.05, 0.07, 27, 6), mx + Math.cos(a) * 0.5, 13.5, mz + Math.sin(a) * 0.5, { c: 0x7a2a20 });
    cable(W, V(mx, 22, mz), V(mx + Math.cos(a + 0.5) * 11, 0.1, mz + Math.sin(a + 0.5) * 9), 0.7, 0.02);
    B.box('concrete', mx + Math.cos(a + 0.5) * 11, 0, mz + Math.sin(a + 0.5) * 9, 0.7, 0.4, 0.7, 0x77756e);
  }
  for (let y = 0.6; y < 27; y += 1.1) B.geo('metal', new THREE.TorusGeometry(0.5, 0.03, 4, 3).rotateX(PI / 2), mx, y, mz, { ry: (y * 7) % 2, c: y % 8 < 4 ? 0x8a2f24 : 0x9a968c });
  W.col(mx, mz, 1.2, 1.2, 9);
  for (const y of [9, 18, 27]) W.halos.push([mx, y, mz, 1.3, 1.4, 0.12, 0.08, 0.7]);
  W.g.light(V(mx, 9, mz), 0xff2a1a, 18, 14, 0.1);
  B.box('metal', -12.6, 0, 112.6, 2.6, 2.3, 2, 0x4c5650);
  B.box('dark', -12.6, 0.1, 113.62, 0.9, 1.9, 0.03, 0x1c211f);
  for (const u of [-0.8, 0.8]) B.box('lit', -12.6 + u, 1.7, 113.62, 0.09, 0.09, 0.02, glow(0.3, 3, 0.6));
  W.col(-12.6, 112.6, 2.6, 2, 2.3);
}

/* ---------- between the farm and the substation: a playground and the bus that stopped there ---------- */
function playground(W) {
  const B = W.B;
  W.ground('concrete', 38, 110, 54, 124, { y: 0.02, tint: 0x6b5a4c });
  const s = frame(W, 43, 114, 0.1);
  for (const u of [-2, 2]) for (const v of [-0.8, 0.8]) s.box('paint', u, 0, v, 0.1, 2.6, 0.1, 0x7a3b2a, v > 0 ? -0.3 : 0.3);
  s.box('paint', 0, 2.42, 0, 4.4, 0.1, 0.1, 0x7a3b2a);
  for (const [u, t] of [[-1, 0.12], [0.9, -0.05]]) {
    for (const q of [-0.22, 0.22]) s.box('metal', u + q, 0.55, 0, 0.02, 1.9, 0.02, 0x55585a, t);
    s.box('wood', u, 0.5, t * -1.2, 0.55, 0.05, 0.24, 0x5a3a2a);
  }
  for (const u of [-2, 2]) s.col(u, 0, 0.25, 1.7, 2.4);
  const d = frame(W, 49, 118, 0.7);
  d.box('paint', 0, 0, 0, 1, 1.7, 1, 0x2f5a6a);
  d.box('paint', 0, 0.85, 1.9, 0.75, 0.07, 3.1, 0xa9a48f, 0.55);
  d.col(0, 0, 1, 1, 1.7);
  d.col(0, 1.9, 0.75, 2.6, 0.9);
  B.geo('paint', cyl(1.5, 1.5, 0.12, 18), 42, 0.42, 120, { c: 0x4a2f1c });
  for (let i = 0; i < 6; i++) B.geo('metal', cyl(0.03, 0.03, 0.8, 5), 42 + Math.cos(i * 1.05) * 1.2, 0.85, 120 + Math.sin(i * 1.05) * 1.2, { c: 0x8a8a84 });
  W.col(42, 120, 2.6, 2.6, 0.5);
  bench(W, 46.4, 123, PI);
  bench(W, 39.2, 117, PI / 2);
  W.lamp(38, 111, -PI / 2, 0.7);
  // a bear nobody came back for
  B.geo('sheet', new THREE.SphereGeometry(0.15, 9, 7).scale(1, 1.2, 0.9), 46, 0.62, 122.95, { c: 0x6a4a30 });
  B.geo('sheet', new THREE.SphereGeometry(0.11, 9, 7), 46, 0.86, 122.95, { c: 0x6a4a30 });
  // the bus
  const f = frame(W, 42, 102.2, 1.42);
  f.box('paint', 0, 0.55, 0, 2.5, 1.2, 10.6, 0x9a7a1c);
  f.box('glass', 0, 1.75, 0, 2.42, 0.85, 10.3, 0x11171b);
  f.box('paint', 0, 2.6, 0, 2.5, 0.3, 10.6, 0x8a6c18);
  for (const q of [-1, 1]) {
    for (let v = -5.2; v <= 5.2; v += 1.3) f.box('paint', q * 1.24, 1.7, v, 0.05, 0.95, 0.12, 0x9a7a1c);
    f.box('dark', q * 1.26, 0.95, 0, 0.02, 0.1, 10.4, 0x141414);
    for (const v of [-3.4, 3.4]) f.geo('dark', cyl(0.5, 0.5, 0.3, 16).rotateZ(PI / 2), q * 1.05, 0.5, v, { c: 0x101010 });
  }
  f.box('dark', 0, 0.35, 0, 2.2, 0.2, 10, 0x101010);
  f.col(0, 0, 2.5, 10.6, 2.9);
}

/* ---------- everything in between ---------- */
function wilds(W) {
  const R = W.R;
  for (let x = -96; x <= 96; x += 24) pole(W, x, 108.8 + (x % 48 ? 0 : 0.3));
  for (let x = -96; x < 96; x += 24) for (const s of [-0.9, 0.9]) cable(W, V(x, 7.4, 108.8 + s), V(x + 24, 7.4, 108.8 + s), 0.9, 0.018);
  for (const [x, z] of [[-40, 54], [-36, 104], [-44, 118], [-52, 128], [-46, 140], [-60, 145], [-38, 131], [40, 134], [48, 142], [56, 146], [36, 128], [30, 104], [58, 54], [-68, 98], [-76, 101], [-104, 101], [105, 146], [-12, 147], [6, 145]]) {
    if (x > 57 && z < 60) continue;
    W.tree(x, z, R.range(6, 10));
  }
  W.tall.push([-54, 112, -38, 126], [-52, 132, -40, 146], [38, 128, 54, 144]);
  for (const a of W.tall.slice(-3)) for (let i = 0; i < Math.round((a[2] - a[0]) * (a[3] - a[1]) * 5); i++) W.grass.push([R.range(a[0], a[2]), R.range(a[1], a[3]), 1.25 * R.range(0.6, 1.2)]);
  for (const [x, z, r] of [[-47, 108.5, 0.4], [-40, 123.6, 1.3], [44, 131, 0.8], [34, 100, 2.2], [-34, 98, 0.9]]) log(W, x, z, r, R.range(3, 5));
  for (const [x, z] of [[-42, 114], [-56, 139], [52, 127], [58, 142], [-37, 142], [36, 146], [-30, 108], [60, 118]]) rocks(W, x, z, 6, 2.4);
  // a hunter's hut in the trees
  ruin(W, 'wood', -51, 114, -46.5, 114, 2.5, 0x5e4c38, { t: 0.16, low: 0.85, gaps: [[1.6, 2.8]] });
  ruin(W, 'wood', -51, 119, -46.5, 119, 2.5, 0x5e4c38, { t: 0.16, low: 0.85 });
  ruin(W, 'wood', -51, 114, -51, 119, 2.5, 0x5e4c38, { t: 0.16, low: 0.85 });
  ruin(W, 'wood', -46.5, 114, -46.5, 119, 2.5, 0x5e4c38, { t: 0.16, low: 0.85 });
  W.B.box('sheet', -48.75, 2.6, 116.5, 5.6, 0.1, 6, 0x33352c, 0, 0.1);
  W.g.light(V(-48.75, 1.9, 116.5), 0xffa050, 14, 7, 0.2);
  // wrecks along the ring road, with room to pass
  W.car(-36, 47.6, 1.45, 0x3b4148, {});
  W.car(-20, 48.2, 1.75, 0x5a2b22, { flip: 1 });
  W.car(27, 46.6, 1.6, 0x23282a, { type: 'wagon' });
  W.car(-58.4, 88, 0.1, 0x2f363d, {});
  W.car(58.4, 60, 3, 0x6a6a62, { type: 'hatch' });
  W.car(18, 105.6, 1.5, 0x283a3e, {});
  W.truck(-40, 106, 1.45, 0x505442);
  for (const [x, z, r] of [[-24, 46, 0.1], [23, 49.4, 0.2], [-57, 72, 1.5], [57.4, 78, 1.6], [-10, 104.4, 0], [6, 107.6, 0.2]]) W.barrier(x, z, r, R() < 0.5);
  // cars somebody meant to come back for
  for (const [x, z, r] of [[-66, 106.4, 1.5], [52.4, 105.4, 1.65], [-62, 92, 0.12], [5.4, 33.5, 0.04], [-5.4, -41, 3.2]])
    if (W.placeModel('covered_car', x, z, r)) W.col(x, z, 1.8, 4.3, 1.4, { rot: r });
  W.flare(-30, 47.4);
  W.flare(57.6, 70);
  W.flare(-6, 105.6);
  // gaps in the old streets
  const B = W.B;
  for (const [x, z, r] of [[-1.6, 14, 0.7], [2.6, -28, 2.2], [-1.4, -52, 0.4], [-30, -31, 1.9], [38, 13, 0.3], [-66, 1.4, 1.2], [76, -1.2, 0.8], [26, 1.5, 1.7]]) {
    const f = frame(W, x, z, r);
    // a barricade somebody pulled together from furniture
    f.box('wood', -0.7, 0, 0, 1.1, 0.95, 0.5, 0x5e4a36, 0, 0.08);
    f.box('wood', 0.55, 0, 0.15, 0.9, 0.5, 0.9, 0x6b5540, 0.2);
    f.box('wood', 0.5, 0.52, 0.1, 1.3, 0.08, 0.7, 0x4f3e2e, 0.1, -0.18);
    f.box('sheet', -0.2, 0.9, 0, 1.5, 0.12, 0.7, 0x4a4840, 0.1, 0.12);
    f.box('metal', 1.15, 0, -0.35, 0.05, 1.1, 0.05, 0x55585a, 0.3);
    f.col(0, 0, 2.2, 0.8, 0.95);
  }
  for (const [x, z] of [[0.6, 2.8], [-3, -64], [-13, -78], [15, -77], [40, 16], [-70, -2.6]]) for (let i = 0; i < 9; i++) B.box(R.pick(['wood', 'sheet', 'dark']), x + R.range(-2, 2), 0.01, z + R.range(-2, 2), R.range(0.15, 0.6), R.range(0.02, 0.14), R.range(0.1, 0.4), R.pick([0x5a4a3a, 0x6a6458, 0x3a3c3e, 0x7a6a50]), R() * 3);
}

// added after every older crate, because saves remember loot by its place in the list
function loot(W) {
  for (const [zone, type, list] of [
    ['yard', 'crate', [[-90, 86.4, 0.4], [-74, 56, 1], [73.6, 85.6, 0.2], [100, 86, 1.5]]],
    ['church', 'bag', [[-101.8, 92.6, 0.3]]],
    ['street', 'bag', [[-96, 114.6, 0.3], [-79, 135, 1.2], [45, 121.4, 0.6], [38.5, 105.4, 0.2], [3.4, 130.4, 0.8]]],
    ['med', 'locker', [[-104.4, 126, 1.57]]],
    ['army', 'ammo', [[-66.6, 112.4, 0.2], [-71.2, 130.4, 0.9], [88.5, 64.6, 0.3], [84, 137, 0.4]]],
    ['garden', 'crate', [[-48, 117.8, 0.1], [15, 119.4, 0.6], [-20, 124.6, 1.1]]],
    ['metro', 'locker', [[98, 82.4, 0]]],
    ['fuel', 'crate', [[92, 122, 0.2], [80, 129, 0.9]]]
  ])
    for (const [x, z, r] of list) W.addLoot(x, z, zone, type, r);
  for (const [x, z, t, b] of [
    [-90.2, 90, 'Gravedigger’s tally', 'Forty-one down by noon, forty-one up by midnight. I have started chaining the lids. They are patient about chains.'],
    [-84, 119, 'Camp C, a list', 'Row 4: family of three, called. Row 5: two brothers, called. Row 6: nobody came back to say where they were called to.'],
    [90, 61, 'Wagon label', 'CONTENTS UNDER PRESSURE. Someone has written underneath: SO ARE WE.'],
    [41, 106, 'Bus driver’s log', '16:05. Waiting for the last six children. 16:40. Still waiting. I will not start this engine without them.']
  ])
    (W.fieldNotes ||= []).push({ x, z, t, b, got: false });
}
