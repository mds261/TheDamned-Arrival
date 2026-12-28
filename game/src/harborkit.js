// Parts for the harbour of Blackwater: the lighthouse, ships, containers, cranes and everything that
// gathers on a quay. Static pieces go into the world's batch; moving ones come back as groups.
import * as THREE from 'three';
import { V, lerp, clamp, noise2 } from './util.js';
import { Batch, flat } from './gfx.js';
import { mat4 } from './kit.js';

const PI = Math.PI,
  C = (r, g, b) => new THREE.Color(r, g, b),
  cyl = (a, b, h, n = 14, open = false) => new THREE.CylinderGeometry(a, b, h, n, 1, open),
  col = (c, k = 1) => new THREE.Color(c).multiplyScalar(k);

// Paint that the salt has been at: streaks under every edge, scabs where the plate holds water.
const RUST = col(0x7a3d1e),
  SCALE = col(0x2c1a12);
function rust(g, c, off) {
  const p = g.attributes.position,
    out = new Float32Array(p.count * 3),
    base = new THREE.Color(c),
    t = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) + p.getZ(i) * 1.13 + off * 40,
      y = p.getY(i),
      run = noise2(x * 1.7, y * 0.16 + off * 9),
      scab = noise2(x * 0.55 + 7, y * 0.6 + off * 5),
      k = clamp((run - 0.5) * 2.4) * 0.75 + clamp((scab - 0.56) * 5);
    t.copy(base).multiplyScalar(0.78 + run * 0.4).lerp(RUST, clamp(k) * 0.85).lerp(SCALE, clamp(k - 0.75) * 0.7);
    t.toArray(out, i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(out, 3));
  return 'paint';
}
// A batch seen through a transform, so a model can be written around its own origin.
export class Local {
  constructor(B, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) {
    this.B = B;
    this.M = mat4(x, y, z, ry, rx, rz);
    this.off = Math.abs(x * 3.7 + z * 1.3) % 1;
  }
  put(mat, g, c = 0xffffff) {
    const q = g.clone().applyMatrix4(this.M);
    q.boundingBox = null;
    if (mat === 'worn') mat = rust(q, c, this.off);
    this.B.add(mat, q, c);
  }
  box(mat, x, y, z, w, h, d, c, ry = 0, rx = 0, rz = 0) {
    const g = new THREE.BoxGeometry(w, h, d),
      uv = g.attributes.uv,
      D = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
    for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) uv.setXY(f * 4 + i, (uv.getX(f * 4 + i) * D[f][0]) / 1.8 + this.off, (uv.getY(f * 4 + i) * D[f][1]) / 1.8);
    this.put(mat, g.applyMatrix4(mat4(x, y + h / 2, z, ry, rx, rz)), c);
  }
  geo(mat, g, x, y, z, c, ry = 0, rx = 0, rz = 0, s = 1) {
    this.put(mat, g.clone().applyMatrix4(mat4(x, y, z, ry, rx, rz, s)), c);
  }
  // a straight bar from one point to another
  bar(mat, a, b, r, c, n = 6) {
    const L = a.distanceTo(b),
      g = cyl(r, r, L, n).applyMatrix4(new THREE.Matrix4().compose(a.clone().lerp(b, 0.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()), V(1, 1, 1)));
    this.put(mat, g, c);
  }
  rope(a, b, sag = 1, r = 0.035, c = 0x6a5a40, mat = 'sheet') {
    const p = [];
    for (let i = 0; i <= 8; i++) {
      const q = a.clone().lerp(b, i / 8);
      q.y -= Math.sin((i / 8) * PI) * sag;
      p.push(q);
    }
    this.put(mat, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 14, r, 5), c);
  }
}
// a group of its own, for things that move
export function moving(W, f, x = 0, y = 0, z = 0, ry = 0) {
  const g = new THREE.Group(),
    B = new Batch(g, Infinity);
  f(new Local(B), g);
  B.build();
  g.position.set(x, y, z);
  g.rotation.y = ry;
  W.scene.add(g);
  return g;
}

/* ---------- pressed steel ---------- */
const ribs = {};
function corrugated(L, H, n = 22, deep = 0.045, both = 0) {
  const key = [L, H, n, both].join();
  if (ribs[key]) return ribs[key];
  const P = [],
    T = [],
    step = L / n,
    prof = [[0, 0], [0.3, 0], [0.42, 1], [0.78, 1], [0.9, 0]];
  const pts = [];
  for (let i = 0; i < n; i++) for (const [t, d] of prof) pts.push([-L / 2 + (i + t) * step, -d * deep]);
  pts.push([L / 2, 0]);
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, z0] = pts[i],
      [x1, z1] = pts[i + 1];
    const rows = Math.max(4, Math.min(9, Math.round(H * 1.6)));
    for (let r = 0; r < rows; r++) {
      const a = (r / rows) * H,
        b = ((r + 1) / rows) * H,
        A = [x0, a, z0],
        B = [x1, a, z1],
        D = [x1, b, z1],
        E = [x0, b, z0];
      for (const q of both ? [A, B, D, A, D, E, A, D, B, A, E, D] : [A, B, D, A, D, E]) (P.push(...q), T.push(q[0] / 2.4, q[1] / 2.4));
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2));
  g.computeVertexNormals();
  return (ribs[key] = g);
}
export const BOXES = [0x7c2f22, 0x23485a, 0x355a3c, 0x8a6a2a, 0x59606a, 0x6a3a5a, 0xa8a294, 0x1f2f45];
export const BL = 6.06,
  BW = 2.44,
  BH = 2.6;
// long side along x. `open` leaves the doors standing out from the +x end.
export function container(q, c, open = 0) {
  const paint = col(c),
    dark = col(c, 0.55),
    side = corrugated(BL - 0.24, BH - 0.32, 22, 0.045, open ? 1 : 0),
    end = corrugated(BW - 0.24, BH - 0.32, 8);
  for (const s of [1, -1]) {
    q.geo('worn', side, 0, 0.16, (s * BW) / 2 - s * 0.03, paint, s > 0 ? 0 : PI);
    q.box('worn', 0, 0, s * (BW / 2 - 0.08), BL, 0.17, 0.16, dark);
    q.box('worn', 0, BH - 0.17, s * (BW / 2 - 0.08), BL, 0.17, 0.16, dark);
    for (const e of [1, -1]) {
      q.box('worn', e * (BL / 2 - 0.08), 0, s * (BW / 2 - 0.08), 0.17, BH, 0.17, dark);
      for (const y of [0, BH - 0.13]) q.box('metal', e * (BL / 2 - 0.09), y, s * (BW / 2 - 0.09), 0.2, 0.13, 0.2, 0x55585a);
    }
  }
  q.box('worn', 0, BH - 0.07, 0, BL - 0.1, 0.05, BW - 0.1, col(c, 0.8));
  q.box('wood', 0, 0.12, 0, BL - 0.1, 0.05, BW - 0.1, 0x5a4a3a);
  q.geo('worn', end, -BL / 2 + 0.05, 0.16, 0, paint, -PI / 2);
  for (const s of [1, -1]) {
    const a = open ? 1.9 : 0,
      L = BW / 2 - 0.1,
      hz = s * (BW / 2 - 0.08),
      hx = BL / 2 + 0.01,
      cx = hx + Math.sin(a) * L * 0.5,
      cz = hz - s * Math.cos(a) * L * 0.5;
    q.box('worn', cx, 0.15, cz, 0.06, BH - 0.32, L, paint, s * a);
    for (const k of [0.3, 0.72]) {
      const bx = hx + Math.sin(a) * L * k + 0.05 * Math.cos(a),
        bz = hz - s * Math.cos(a) * L * k + s * 0.05 * Math.sin(a);
      q.geo('metal', cyl(0.022, 0.022, BH - 0.3, 6), bx, BH / 2, bz, 0x8a8c8c);
    }
  }
}

/* ---------- hulls ---------- */
// t runs from stern to bow along +z, s from keel to deck. `hole(z, y, side)` cuts plates away.
export function hull(q, L, beam, depth, o = {}) {
  const n = o.n || 34,
    m = o.m || 9,
    keel = o.keel ?? 0,
    half = (t, s) => {
      const k = t > 0.5 ? Math.pow(Math.abs(t * 2 - 1), o.bow || 2.6) : Math.pow(Math.abs(t * 2 - 1), o.stern || 6) * (o.square ?? 0.55),
        flare = Math.pow(s, o.full || 0.3);
      return (beam / 2) * Math.max(0.012, 1 - k * (1.12 - s * 0.14)) * flare;
    },
    at = (t, s, side) => {
      const sheer = (o.sheer ?? 0.12) * depth * Math.pow(Math.abs(t * 2 - 1), 2.4) * (t > 0.5 ? 1.5 : 0.8),
        rake = t > 0.5 ? Math.pow(t * 2 - 1, 5) * s * (o.rake ?? 2.4) : 0;
      return V(side * half(t, s), keel + s * (depth + sheer), (t - 0.5) * L + rake);
    };
  const plates = {};
  for (const side of [1, -1])
    for (let i = 0; i < n; i++)
      for (let j = 0; j < m; j++) {
        const t0 = i / n,
          t1 = (i + 1) / n,
          s0 = j / m,
          s1 = (j + 1) / m,
          a = at(t0, s0, side),
          b = at(t1, s0, side),
          c = at(t1, s1, side),
          d = at(t0, s1, side),
          y = (a.y + c.y) / 2,
          z = (a.z + c.z) / 2;
        if (o.hole?.(z, y, side, i, j)) continue;
        const tone = o.paint ? o.paint(y, z, side) : 0x555555,
          P = (plates[tone] ||= { p: [], u: [] });
        const quad = side > 0 ? [a, c, b, a, d, c] : [a, b, c, a, c, d];
        for (const v of quad) (P.p.push(v.x, v.y, v.z), P.u.push(v.z / 3, v.y / 3));
        if (o.both) for (const v of quad.slice().reverse()) (P.p.push(v.x * 0.985, v.y, v.z), P.u.push(v.z / 3, v.y / 3));
      }
  if (!o.hole)
    for (let j = 0; j < m; j++) {
      const a = at(0, j / m, -1),
        b = at(0, j / m, 1),
        c = at(0, (j + 1) / m, 1),
        d = at(0, (j + 1) / m, -1),
        P = (plates[o.paint ? o.paint((a.y + c.y) / 2, a.z, 1) : 0x555555] ||= { p: [], u: [] });
      for (const v of [a, c, b, a, d, c, a, b, c, a, c, d]) (P.p.push(v.x, v.y, v.z), P.u.push(v.x / 3, v.y / 3));
    }
  for (const [tone, P] of Object.entries(plates)) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P.p, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(P.u, 2));
    g.computeVertexNormals();
    q.put(o.mat || 'worn', g, +tone);
  }
  return at;
}
// frames of a hull that is not plated yet, or not any more
export function frames(q, at, list, r = 0.12, c = 0x5a3a2c, top = 1) {
  for (const t of list)
    for (const side of [1, -1]) {
      const p = [];
      for (let j = 0; j <= 8; j++) p.push(at(t, Math.max(0.02, (j / 8) * top), side));
      q.put('metal', new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 10, r, 5), c);
    }
}
export function fishingBoat(q, c = 0x2a4a56, lit = 1) {
  hull(q, 9.5, 3.1, 1.7, { keel: -0.7, n: 18, m: 6, bow: 2.2, sheer: 0.35, rake: 1, both: 1, paint: (y) => (y < 0.05 ? 0x5a1a14 : y > 0.95 ? 0xc8c0ac : c) });
  q.box('wood', 0, 0.28, -0.4, 2.5, 0.08, 7.4, 0x8a7a66);
  q.box('paint', 0, 0.35, -1.7, 1.7, 1.9, 2, 0xb8b2a0);
  q.box('paint', 0, 2.25, -1.6, 2.05, 0.1, 2.5, 0x54302a);
  for (const s of [-1, 1]) q.box(lit ? 'lit' : 'glass', s * 0.86, 1.3, -1.7, 0.03, 0.55, 1.2, lit ? C(1.5, 0.75, 0.28) : 0xffffff);
  q.box(lit ? 'lit' : 'glass', 0, 1.3, -0.69, 1.3, 0.55, 0.03, lit ? C(1.5, 0.75, 0.28) : 0xffffff);
  q.geo('wood', cyl(0.05, 0.08, 5.2, 8), 0, 2.9, 0.4, 0x6a5a46);
  q.bar('metal', V(0, 4.2, 0.4), V(0, 2.6, 3.4), 0.035, 0x77797a);
  for (const s of [-1, 1]) q.bar('dark', V(0, 5.4, 0.4), V(s * 1.4, 1.1, -0.6), 0.012, 0x101010, 4);
  q.bar('dark', V(0, 5.4, 0.4), V(0, 1.6, 4.5), 0.012, 0x101010, 4);
  q.geo('metal', cyl(0.32, 0.32, 1.2, 12), 0, 0.75, 2.1, 0x59493c, 0, 0, PI / 2);
  for (const [x, z] of [[0.8, 0.9], [-0.7, 1.2], [0.6, -3.4]]) q.box('wood', x, 0.36, z, 0.55, 0.32, 0.4, 0x7a6a50, x);
  for (let i = 0; i < 6; i++) q.geo('dark', new THREE.TorusGeometry(0.24, 0.09, 6, 12), (i % 2 ? 1 : -1) * 1.5, 0.45, -3 + i * 1.1, 0x0c0c0d, PI / 2);
}

/* ---------- the light ---------- */
export const TOWER = { x: 0, z: 95, h: 16.6, y: 18.7 };
export function lighthouse(W) {
  const { x, z, h } = TOWER,
    q = new Local(W.B, x, 0, z),
    N = 28,
    rad = (y) => lerp(3.35, 2.35, Math.pow(clamp(y / h), 0.8));
  // courses of dressed stone, painted in bands that the salt has been taking back
  const rows = 9;
  for (let i = 0; i < rows; i++) {
    const a = (i / rows) * h,
      b = ((i + 1) / rows) * h,
      g = cyl(rad(b), rad(a), b - a, N, true),
      uv = g.attributes.uv;
    for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * 7, (uv.getY(k) * (b - a)) / 2.4 + a / 2.4);
    q.geo('stone', g, 0, (a + b) / 2, 0, i % 4 > 1 ? 0x8a2a20 : 0xc9c4b6);
  }
  for (const [y, r, t] of [[0.25, 3.7, 0.5], [0.75, 3.5, 0.28], [5.4, rad(5.4) + 0.05, 0.14], [11, rad(11) + 0.05, 0.14], [h - 0.35, 2.75, 0.3]]) q.geo('stone', cyl(r - 0.1, r, t, N), 0, y, 0, 0x8d897e);
  // door and slit windows climbing the stair inside
  q.box('stone', 2.5, 0, -2.6, 1.7, 2.9, 0.7, 0x8d897e, -0.75);
  q.box('wood', 2.72, 0, -2.86, 1.15, 2.35, 0.2, 0x3d4a44, -0.75);
  for (let i = 0; i < 6; i++) {
    const a = -PI / 2 + 0.9 + i * 1.15,
      y = 3.4 + i * 2,
      r = rad(y);
    q.box('stone', Math.cos(a) * r, y - 0.15, Math.sin(a) * r, 0.75, 1.5, 0.3, 0x8d897e, -a + PI / 2);
    q.box('lit', Math.cos(a) * (r + 0.12), y, Math.sin(a) * (r + 0.12), 0.36, 1.1, 0.14, i % 3 ? C(1.9, 0.95, 0.3) : C(0.03, 0.035, 0.04), -a + PI / 2);
  }
  // gallery on its corbels
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * PI * 2;
    q.box('stone', Math.cos(a) * 2.85, h - 1.05, Math.sin(a) * 2.85, 1.3, 0.75, 0.26, 0x9a958a, -a, 0, 0.32);
  }
  q.geo('stone', cyl(4.05, 3.85, 0.4, N), 0, h, 0, 0xa7a295);
  q.geo('metal', cyl(4.0, 4.0, 0.05, N), 0, h + 0.21, 0, 0x4d5254);
  const top = h + 0.2;
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * PI * 2,
      gap = Math.abs(a - PI * 1.5) < 0.16;
    if (!gap) q.geo('metal', cyl(0.028, 0.028, 1.1, 6), Math.cos(a) * 3.88, top + 0.55, Math.sin(a) * 3.88, 0x6d1d16);
  }
  for (const y of [0.4, 0.75, 1.1]) q.geo('metal', new THREE.TorusGeometry(3.88, y > 1 ? 0.045 : 0.024, 6, 48).rotateX(PI / 2), 0, top + y, 0, 0x6d1d16);
  // lamp room
  q.geo('metal', cyl(1.95, 2.05, 0.75, 20), 0, top + 0.37, 0, 0x2b3a38);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * PI * 2;
    q.box('metal', Math.cos(a) * 1.86, top + 0.72, Math.sin(a) * 1.86, 0.08, 2.5, 0.08, 0x22302e, -a);
  }
  for (const y of [0.75, 1.95, 3.2]) q.geo('metal', new THREE.TorusGeometry(1.86, 0.055, 6, 36).rotateX(PI / 2), 0, top + y, 0, 0x22302e);
  const dome = new THREE.LatheGeometry([[2.35, 0], [2.3, 0.2], [2.0, 0.55], [1.45, 0.98], [0.75, 1.3], [0.35, 1.42], [0.3, 1.75], [0.42, 1.95], [0.3, 2.15], [0.06, 2.3], [0.04, 3.4], [0.0, 3.42]].map((p) => new THREE.Vector2(...p)), 26);
  q.geo('metal', dome, 0, top + 3.2, 0, 0x3f6b5c);
  q.bar('metal', V(-0.6, top + 6.1, 0), V(0.7, top + 6.1, 0), 0.03, 0x1c1f1f);
  q.box('metal', 0.55, top + 6.02, 0, 0.42, 0.24, 0.02, 0x1c1f1f);
  // the great lens: rings of cut glass round a burning core, turned with the beam
  const lens = moving(
    W,
    (k) => {
      k.geo('metal', cyl(0.5, 0.75, 0.7, 14), 0, 0.35, 0, 0x7a6a3a);
      for (let i = 0; i < 9; i++) {
        const t = i / 8,
          r = 0.62 + Math.sin(t * PI) * 0.42;
        k.geo('glass', new THREE.TorusGeometry(r, 0.09, 4, 24).rotateX(PI / 2), 0, 0.85 + t * 1.55, 0, 0xffffff);
        if (i % 2 === 0) k.geo('lit', new THREE.TorusGeometry(r - 0.06, 0.03, 4, 24).rotateX(PI / 2), 0, 0.92 + t * 1.55, 0, C(3.2, 2.5, 1.3));
      }
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * PI * 2;
        k.bar('metal', V(Math.cos(a) * 0.72, 0.8, Math.sin(a) * 0.72), V(Math.cos(a) * 0.72, 2.45, Math.sin(a) * 0.72), 0.025, 0xa08a4a, 5);
      }
      for (const s of [1, -1]) {
        for (let i = 0; i < 5; i++) k.geo('glass', new THREE.TorusGeometry(0.16 + i * 0.13, 0.045, 5, 26), 0, 1.6, s * (1.02 - i * 0.05), 0xffffff);
        k.geo('lit', new THREE.CircleGeometry(0.13, 18), 0, 1.6, s * 1.07, C(7, 5.6, 3), s > 0 ? 0 : PI);
      }
    },
    x,
    top + 0.25,
    z
  );
  const pane = new THREE.Mesh(cyl(1.84, 1.84, 2.45, 24, true).translate(x, top + 1.97, z), new THREE.MeshStandardMaterial({ color: 0x9fb8b4, roughness: 0.04, metalness: 0.3, transparent: true, opacity: 0.13, side: 2, depthWrite: false, envMapIntensity: 2 }));
  pane.layers.set(1);
  W.scene.add(pane);
  // solid parts: the shaft, the gallery floor, the lamp room and a rail that bodies feel and bullets do not
  W.col(x, z, 5.6, 5.6, h - 0.2);
  W.col(x, z, 7.4, 7.4, top, { y0: h - 0.35 });
  W.col(x, z, 3.6, 3.6, top + 4, { y0: top - 0.1 });
  for (const s of [-1, 1]) {
    W.col(x + s * 3.85, z, 0.2, 7.8, top + 1.2, { y0: top, thin: 1 });
    W.col(x, z + s * 3.85, 7.8, 0.2, top + 1.2, { y0: top, thin: 1 });
  }
  W.ladder(x, z - 3.62, 0, 0, top, x, z - 2.9);
  for (let y = 3; y < h - 1.5; y += 1.6) q.geo('metal', new THREE.TorusGeometry(0.62, 0.025, 5, 14, PI).rotateX(PI / 2), 0, y, -3.62, 0x8a7a3a, 0, 0, 0);
  return { lens, top };
}

/* ---------- on the quay ---------- */
export function palisade(W, L) {
  const g = new THREE.Group(),
    B = new Batch(g, Infinity),
    q = new Local(B),
    R = W.R,
    n = Math.round(L / 0.33);
  for (let i = 0; i < n; i++) {
    const h = R.range(2.5, 3.25),
      x = -L / 2 + (i + 0.5) * (L / n);
    if (i % 9 === 4) {
      q.geo('worn', corrugated(L / n - 0.02, 2.5, 3), x, 0.05, 0.04, 0x4c5a5c);
      q.geo('worn', corrugated(L / n - 0.02, 2.5, 3), x, 0.05, -0.04, 0x4c5a5c, PI);
      continue;
    }
    const wood = col([0x8a7a66, 0x6f6254, 0x9a8b74, 0x5c5248][(R() * 4) | 0], R.range(0.75, 1.05));
    q.box('wood', x, 0, R.range(-0.03, 0.03), L / n - 0.025, h, 0.09, wood, 0, 0, R.range(-0.025, 0.025));
    const tip = new THREE.ConeGeometry(0.17, 0.32, 4);
    q.geo('wood', tip, x, h + 0.14, 0, wood, PI / 4);
  }
  for (const y of [0.55, 1.9]) q.box('wood', 0, y, 0.12, L, 0.18, 0.12, 0x5a4c3c);
  for (let x = -L / 2 + 0.4; x < L / 2; x += 2.6) {
    q.box('metal', x, 0, 0.2, 0.14, 2.9, 0.14, 0x454a4c);
    q.bar('metal', V(x, 2.3, 0.2), V(x, 0.05, 1.05), 0.045, 0x454a4c);
  }
  for (let i = 0; i < Math.round(L * 1.4); i++) q.geo('metal', new THREE.TorusGeometry(0.075, 0.018, 4, 8), -L / 2 + i / 1.4 + 0.2, 1.38 + Math.sin(i * 0.9) * 0.05, -0.11, 0x6a4a34, i % 2 ? 0.5 : -0.5, i % 2 ? 0.9 : 0);
  B.build();
  return g;
}
export function bollard(W, x, z) {
  const q = new Local(W.B, x, 0, z);
  q.geo('metal', new THREE.LatheGeometry([[0.26, 0], [0.26, 0.06], [0.16, 0.12], [0.14, 0.42], [0.24, 0.52], [0.25, 0.6], [0.16, 0.68], [0, 0.7]].map((p) => new THREE.Vector2(...p)), 14), 0, 0, 0, 0x2a2624);
  W.col(x, z, 0.4, 0.4, 0.7);
}
export function pots(W, x, z, n = 5, ry = 0) {
  const q = new Local(W.B, x, 0, z, ry);
  for (let i = 0; i < n; i++) {
    const X = (i % 3) * 0.86 - 0.8,
      y = ((i / 3) | 0) * 0.5;
    for (const [w, h, d, a, b, c] of [[0.8, 0.04, 0.55, 0, 0, 0], [0.8, 0.04, 0.55, 0, 0.44, 0]]) q.box('wood', X + a, y + b, c, w, h, d, 0x6d5f4c);
    for (const s of [-1, 1]) for (const t of [-1, 0, 1]) q.box('wood', X + t * 0.37, y, s * 0.26, 0.04, 0.46, 0.03, 0x6d5f4c);
    for (let k = 0; k < 6; k++) q.bar('sheet', V(X - 0.38 + k * 0.15, y + 0.03, 0.26), V(X - 0.3 + k * 0.13, y + 0.44, 0.26), 0.008, 0x3f5a4a, 3);
  }
  W.col(x, z, 2.5, 0.6, n > 3 ? 0.95 : 0.5, { rot: ry });
}
let netTex;
function netMat(W) {
  if (netTex) return netTex;
  const t = W.fenceTex();
  return (netTex = new THREE.MeshStandardMaterial({ map: t, alphaTest: 0.3, side: 2, color: 0x4e5a3e, roughness: 1 }));
}
// a net hung between two points and pooling at the foot
export function net(W, x, z, w, h, ry = 0, y = 0, c) {
  const g = new THREE.PlaneGeometry(w, h, 16, 10),
    p = g.attributes.position,
    uv = g.attributes.uv,
    s = x * 3.1 + z;
  for (let i = 0; i < p.count; i++) {
    const X = p.getX(i),
      t = (p.getY(i) + h / 2) / h,
      sag = Math.sin(((X + w / 2) / w) * PI) * 0.35 * t;
    p.setXYZ(i, X * (1 - 0.12 * (1 - t)), y + t * h - sag, (noise2(X * 1.3 + s, t * 3) - 0.5) * 0.7 * (1.2 - t));
    uv.setXY(i, uv.getX(i) * w * 2.2, uv.getY(i) * h * 2.2);
  }
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, c ? Object.assign(netMat(W).clone(), { color: new THREE.Color(c) }) : netMat(W));
  m.position.set(x, 0, z);
  m.rotation.y = ry;
  m.castShadow = true;
  W.scene.add(m);
  return m;
}
export function buoy(W, x, z, c = 0x9a2418) {
  const g = moving(
    W,
    (q) => {
      q.geo('worn', cyl(1.0, 0.8, 0.9, 16), 0, 0.1, 0, c);
      q.geo('dark', new THREE.TorusGeometry(1, 0.13, 7, 20).rotateX(PI / 2), 0, 0.3, 0, 0x0c0c0d);
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * PI * 2;
        q.bar('metal', V(Math.cos(a) * 0.8, 0.5, Math.sin(a) * 0.8), V(Math.cos(a) * 0.25, 2.6, Math.sin(a) * 0.25), 0.04, c);
      }
      for (const [y, r] of [[1.3, 0.6], [2, 0.42]]) q.geo('metal', new THREE.TorusGeometry(r, 0.025, 5, 16).rotateX(PI / 2), 0, y, 0, c);
      q.geo('metal', cyl(0.12, 0.26, 0.36, 12), 0, 1.7, 0, 0x8a7440);
      q.geo('lit', new THREE.SphereGeometry(0.13, 10, 8), 0, 2.75, 0, C(6, 0.5, 0.2));
    },
    x,
    0,
    z
  );
  W.floats.push({ g, a: 0.12, y: 0, p: x });
  return g;
}
export function gantry(W, x, z, span = 34, h = 13) {
  const q = new Local(W.B, x, 0, z),
    paint = 0xa8741c,
    pale = 0xc08a2c;
  for (const s of [-1, 1]) {
    for (const d of [-1, 1]) {
      q.bar('worn', V((s * span) / 2, 0.8, d * 4), V((s * span) / 2 - s * 0.6, h, d * 1.6), 0.34, paint, 8);
      q.box('metal', (s * span) / 2, 0, d * 4, 0.9, 0.8, 1.9, 0x2b2c2c);
      for (const k of [-0.55, 0.55]) q.geo('metal', cyl(0.34, 0.34, 0.3, 14), (s * span) / 2, 0.34, d * 4 + k, 0x55585a, 0, 0, PI / 2);
      W.col(x + (s * span) / 2, z + d * 4, 1, 2, 4);
    }
    q.bar('worn', V((s * span) / 2 - s * 0.2, 4, -3.4), V((s * span) / 2 - s * 0.2, 4, 3.4), 0.2, paint, 8);
    q.bar('worn', V((s * span) / 2 - s * 0.2, 4, -3.4), V((s * span) / 2 - s * 0.5, h - 1, 2), 0.12, paint, 6);
    q.bar('worn', V((s * span) / 2 - s * 0.2, 4, 3.4), V((s * span) / 2 - s * 0.5, h - 1, -2), 0.12, paint, 6);
    q.box('metal', (s * span) / 2, 0, 0, 0.18, 0.14, 26, 0x5d5a55);
  }
  for (const d of [-1.6, 1.6]) {
    q.box('worn', 0, h, d, span + 9, 0.35, 0.4, pale);
    q.box('worn', 0, h + 1.5, d, span + 9, 0.3, 0.3, pale);
    for (let i = 0; i < (span + 8) / 1.5; i++) {
      const X = -(span + 8) / 2 + i * 1.5;
      q.bar('worn', V(X, h + 0.3, d), V(X + (i % 2 ? 1.5 : 0), h + 1.6, d), 0.06, paint, 4);
    }
  }
  q.box('paint', span / 2 - 4, h - 2.5, 2.9, 2.2, 2.2, 2, 0x6a6e64);
  q.box('lit', span / 2 - 5.12, h - 1.9, 2.9, 0.04, 1.1, 1.6, C(0.8, 0.95, 0.7));
  W.sign('BLACKWATER PORT', x, h + 1, z + 2.02, 9, 1.5, 0, '#8a5c16', '#efe3c2');
}
// steel hook, spreader and a box, for the trap that lets it fall
export function hanging(W, x, y, z) {
  return moving(
    W,
    (q) => {
      container(q, 0x8a2a1c);
      q.box('metal', 0, BH + 0.05, 0, BL, 0.22, 0.5, 0xb08a20);
      for (const s of [-1, 1]) {
        q.box('metal', s * (BL / 2 - 0.2), BH, 0, 0.3, 0.3, BW, 0xb08a20);
        q.bar('dark', V((s * BL) / 2 - s * 0.6, BH + 0.2, 0), V(0, BH + 2.4, 0), 0.025, 0x0c0c0c, 5);
      }
      q.bar('dark', V(0, BH + 2.4, 0), V(0, BH + 13, 0), 0.03, 0x0c0c0c, 5);
    },
    x,
    y,
    z
  );
}
const fishGeo = (() => {
  let g;
  return () => {
    if (g) return g;
    const b = new THREE.SphereGeometry(1, 9, 6).scale(0.21, 0.052, 0.036),
      p = b.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getX(i) < -0.12) p.setY(i, p.getY(i) * (1 + (-0.12 - p.getX(i)) * 24));
    b.computeVertexNormals();
    return (g = b);
  };
})();
export function stall(W, x, z, ry = 0, kind = 0) {
  const q = new Local(W.B, x, 0, z, ry),
    R = W.R;
  q.box('metal', 0, 0.78, 0, 3.4, 0.06, 1.25, 0x8a9294, 0, 0.1);
  for (const s of [-1, 1]) for (const d of [-1, 1]) q.box('metal', s * 1.6, 0, d * 0.5, 0.06, 0.82, 0.06, 0x4c5254);
  q.box('sheet', 0, 0.84, 0, 3.2, 0.1, 1.1, 0xaebcc0, 0, 0.1);
  if (kind < 2)
    for (let i = 0; i < 16; i++) q.geo('paint', fishGeo(), -1.4 + (i % 8) * 0.4 + R.range(-0.05, 0.05), 0.98 - ((i / 8) | 0) * 0.055, -0.22 + ((i / 8) | 0) * 0.48, [0x7f8e96, 0x9a7a6a, 0x5d747c][(i + kind) % 3], R.range(-0.4, 0.4) + (i % 2) * PI, R.range(-0.2, 0.2), 0, R.range(0.8, 1.35));
  else for (let i = 0; i < 5; i++) q.box('wood', -1.2 + i * 0.6, 0.9, R.range(-0.2, 0.2), 0.5, 0.2, 0.36, 0x7a6b52, R.range(-0.3, 0.3));
  for (const s of [-1, 1]) q.geo('metal', cyl(0.03, 0.03, 2.5, 6), s * 1.68, 1.25, -0.62, 0x4c5254);
  for (let i = 0; i < 7; i++) q.box('sheet', -1.5 + i * 0.5, 2.44, 0.05, 0.5, 0.03, 1.7, i % 2 ? 0xa9a28e : [0x6d2a22, 0x2a4c58, 0x3e5a3c][kind % 3], 0, 0.16);
  W.col(x, z, 3.4, 1.2, 0.95, { rot: ry });
}
export function hook(W, x, y, z, fish = 1) {
  const q = new Local(W.B, x, y, z, W.R() * 6);
  q.bar('dark', V(0, 0, 0), V(0, 1.1, 0), 0.012, 0x0c0c0c, 4);
  q.geo('metal', new THREE.TorusGeometry(0.08, 0.016, 5, 10, PI * 1.4), 0, -0.05, 0, 0x8a8c8c);
  if (fish) q.geo('paint', fishGeo(), 0, -0.65, 0, 0x55666e, 0, 0, PI / 2 + 0.1, [3, 4, 4.5]);
}

/* ---------- ships that no longer sail ---------- */
export function hospitalShip(W, x, z, L = 66, beam = 17) {
  const q = new Local(W.B, x, 0, z),
    R = W.R,
    door = (zz, y, side) => side < 0 && Math.abs(zz) < 4 && y < 4.4 + Math.sin(zz * 2.1) * 0.6;
  hull(q, L, beam, 9.4, {
    keel: -3,
    n: 46,
    m: 11,
    full: 0.2,
    hole: door,
    both: 1,
    paint: (y, zz) => (y < 0.3 ? 0x571d17 : y > 3.1 && y < 3.95 ? 0x2d5b49 : (zz * 7) % 5 < 0.35 ? 0xa09a8c : 0xcfcabd)
  });
  // bent plate round the breach
  for (let i = 0; i < 16; i++) {
    const a = (i / 15) * PI,
      Z = Math.cos(a) * 4.1,
      y = Math.sin(a) * 4.5;
    q.box('worn', -beam / 2 + R.range(-0.35, 0.15), y - 0.3, Z, 0.07, R.range(0.6, 1.3), R.range(0.5, 1), 0xa39c8d, R.range(-0.5, 0.5), 0, a - PI / 2 + R.range(-0.4, 0.4));
  }
  // weather deck, houses, bridge
  const D = 6.5;
  q.box('wood', 0, D - 0.12, -2, beam - 1.6, 0.14, L * 0.78, 0x8b7d68);
  const house = (zz, w, h, d, y, c = 0xd2cdc0) => {
    q.box('paint', 0, y, zz, w, h, d, c);
    q.box('paint', 0, y + h, zz, w + 0.7, 0.14, d + 0.7, 0x9d988b);
    for (const s of [-1, 1]) for (let k = -d / 2 + 1; k < d / 2 - 0.5; k += 1.7) q.box(R() < 0.35 ? 'lit' : 'glass', s * (w / 2 + 0.02), y + 0.9, zz + k, 0.06, 0.85, 0.85, R() < 0.5 ? C(1.4, 0.8, 0.35) : C(0.5, 0.85, 0.75));
  };
  house(-6, 11, 2.7, 30, D);
  house(-1, 9.6, 2.6, 18, D + 2.85);
  house(5, 9, 2.7, 6, D + 5.6);
  for (let k = -3.6; k <= 3.6; k += 1.2) q.box('glass', k, D + 6.6, 8.04, 1, 1.05, 0.05, 0xffffff);
  const fun = cyl(1.55, 1.75, 6, 20).scale(1, 1, 1.45);
  q.geo('worn', fun, 0, D + 8.2, -6, 0xcfcabd, 0, -0.08);
  q.geo('worn', cyl(1.6, 1.6, 1.1, 20).scale(1, 1, 1.45), 0, D + 10.6, -6.2, 0x16181a, 0, -0.08);
  for (const s of [-1, 1]) for (const [w, h] of [[0.7, 2.3], [2.3, 0.7]]) q.box('lit', s * 1.68, D + 8 - h / 2, -6, 0.06, h, w, C(0.75, 0.05, 0.04));
  for (const s of [-1, 1]) for (const zz of [-24, 20]) for (const [w, h] of [[1, 3], [3, 1]]) q.box('paint', s * (beam / 2 + 0.03 - Math.abs(zz) * 0.01), 5 - h / 2, zz, 0.08, h, w, 0xa3221a);
  // lifeboats, one still hanging by a single fall
  for (const s of [-1, 1])
    for (let i = 0; i < 4; i++) {
      const Z = -17 + i * 6.5,
        fall = s < 0 && i === 2;
      const b = new Local(W.B, x + s * (beam / 2 - 0.4), D + (fall ? 0.6 : 1.7), z + Z, 0, fall ? 0.6 : 0, 0);
      hull(b, 5, 1.7, 0.95, { n: 10, m: 4, bow: 2.2, stern: 2.2, square: 1, rake: 0.1, paint: () => 0xb9b3a4 });
      b.box('canvas', 0, 0.9, 0, 1.5, 0.12, 4.2, 0x6a705a);
      for (const k of [-2.1, 2.1]) {
        q.bar('metal', V(s * (beam / 2 - 1.3), D, Z + k), V(s * (beam / 2 - 1.2), D + 3.1, Z + k), 0.07, 0xb7b1a2);
        q.bar('metal', V(s * (beam / 2 - 1.2), D + 3.1, Z + k), V(s * (beam / 2 - 0.3), D + 3.3, Z + k), 0.06, 0xb7b1a2);
      }
    }
  for (const [zz, h] of [[18, 12], [-26, 9]]) {
    q.geo('metal', cyl(0.1, 0.2, h, 8), 0, D + h / 2, zz, 0xb09a6a);
    q.bar('metal', V(-2.6, D + h * 0.7, zz), V(2.6, D + h * 0.7, zz), 0.06, 0xb09a6a);
    for (const s of [-1, 1]) q.bar('dark', V(0, D + h - 0.4, zz), V(s * (beam / 2 - 1), D, zz - 3), 0.018, 0x101010, 4);
  }
  q.rope(V(0, D + 11.7, 18), V(0, D + 10.8, -6), 1.2, 0.015, 0x101010, 'dark');
  for (const s of [-1, 1]) for (const y of [0.45, 0.9]) q.bar('metal', V(s * (beam / 2 - 0.7), D + y, -26), V(s * (beam / 2 - 0.7), D + y, 20), 0.022, 0xc9c4b6, 4);
  W.sign('SAINT  BRANNOC', x - beam / 2 + 0.05, 5.2, z + 13, 9, 1.05, -PI / 2, '#cfcabd', '#1d2a28');
  return D;
}
export function wreck(W, x, z, ry) {
  const q = new Local(W.B, x, -0.5, z, ry, 0, 0.13),
    R = W.R;
  const at = hull(q, 34, 9.4, 6, {
    keel: -1.2,
    n: 30,
    m: 9,
    full: 0.24,
    both: 1,
    hole: (zz, y, side, i, j) => (side > 0 && Math.abs(zz + 2) < 5 && y < 3.6) || (y > 2 && noise2(zz * 0.35 + 7, y * 0.7 + side * 4) > 0.56) || (zz > 9 && zz < 12.4),
    paint: (y, zz) => (noise2(zz * 0.6, y) > 0.5 ? 0x5d3322 : y < 1 ? 0x2f3a30 : 0x3d3a36)
  });
  frames(q, at, Array.from({ length: 15 }, (_, i) => 0.08 + i * 0.058), 0.11, 0x4a2c20, 0.98);
  q.box('wood', 0, 4.1, -11, 7.4, 0.14, 7, 0x5a5044, 0, 0.05);
  q.box('worn', 0, 4.2, -12, 5.2, 2.4, 4, 0x54483c);
  for (let i = 0; i < 5; i++) q.box('glass', -2 + i, 5.3, -9.98, 0.7, 0.7, 0.05, 0xffffff);
  q.bar('metal', V(0.4, 3, -5), V(3.4, 11.5, -2), 0.13, 0x5a3a2c, 8);
  q.bar('dark', V(3.4, 11.5, -2), V(0, 5, 14), 0.02, 0x0c0c0c, 4);
  for (let i = 0; i < 40; i++) {
    const t = R(),
      side = R() < 0.5 ? 1 : -1,
      p = at(0.1 + t * 0.8, R() * 0.45 + 0.1, side);
    q.geo('stone', new THREE.IcosahedronGeometry(R.range(0.08, 0.26), 0), p.x * 1.01, p.y, p.z, 0x6d7466, R() * 6);
  }
  return at;
}
export { corrugated, cyl, col as tone, C as glow };
