// Close-up props built with real edges: sandbags that sag, broken masonry and the army's armoured trucks.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import * as K from './kit.js';
import { MAT } from './gfx.js';
import { V, noise2, lerp } from './util.js';

const PI = Math.PI;
// Props draw from their own numbers: the world's generator also places loot and spawns, which saves refer to.
function dice(seed) {
  let s = (seed * 48271 + 11) % 2147483647;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

// Project the surface scan on from the nearest axis, in metres. Expects separate triangles.
function boxUV(g, metres) {
  const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const x = Math.abs(n.getX(i)), y = Math.abs(n.getY(i)), z = Math.abs(n.getZ(i));
    const flat = y >= x && y >= z, side = !flat && x > z;
    uv[i * 2] = (side ? p.getZ(i) : p.getX(i)) / metres;
    uv[i * 2 + 1] = (flat ? p.getZ(i) : p.getY(i)) / metres;
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}

const scaleUV = (g, k = 0.33) => { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * k, uv.getY(i) * k); return g; };
// a slab with softened edges, centred on its own middle
function slab(w, h, d, e = 0.02) {
  const W = w / 2 - e, H = h / 2 - e, D = Math.max(0.002, d - 2 * e);
  const s = new THREE.Shape().moveTo(-W, -H).lineTo(W, -H).lineTo(W, H).lineTo(-W, H);
  return scaleUV(new THREE.ExtrudeGeometry(s, { depth: D, bevelEnabled: true, bevelSize: e, bevelThickness: e, bevelSegments: 2 }).translate(0, 0, -D / 2));
}

/* ---------- sandbags ---------- */
let bags;
function bag(seed) {
  const N = 26, M = 18, rows = [], r = dice(seed), lean = r() - 0.5, off = r() * 40;
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * 2 - 1, a = Math.abs(t), end = Math.pow(1 - Math.pow(a, 3), 0.62);
    // the mouth is gathered and tied, the other end is a sewn corner
    const w = 0.035 + 0.15 * end, h = 0.012 + 0.098 * end, row = [];
    for (let j = 0; j < M; j++) {
      const q = (j / M) * PI * 2 - PI / 2, c = Math.cos(q), s = Math.sin(q);
      const pucker = 0.2 * Math.pow(a, 5) * Math.sin(q * 8 + off), crease = 0.05 * Math.sin(t * 13 + Math.sin(q * 2 + off) * 2.2 + off) * (0.4 + a);
      const fold = 1 + pucker + crease + 0.3 * (noise2(t * 3 + off, Math.cos(q) * 1.6 + 9 + off) - 0.5);
      const y = Math.sign(s) * Math.pow(Math.abs(s), 0.8) * h * fold;
      row.push([t * 0.315, (y < 0 ? y * 0.82 : y) - a * a * 0.018, Math.sign(c) * Math.pow(Math.abs(c), 0.72) * w * fold + lean * 0.05 * t * t]);
    }
    rows.push(row);
  }
  // damp and soil gather underneath, in the creases and round the tie
  const colour = (p) => new THREE.Color(1, 1, 1).multiplyScalar(lerp(0.34, 1.05, Math.min(1, Math.max(0, p[1] * 5.5 + 0.5))) * (0.62 + 0.62 * noise2(p[0] * 9 + off, p[2] * 9 + p[1] * 7 + off)) * (1 - 0.75 * Math.pow(Math.abs(p[0]) / 0.315, 6)));
  const g = K.loft(rows, { closed: true, caps: true, colour }), uv = g.attributes.uv, p = g.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) * 3.4, (p.getZ(i) + p.getY(i)) * 3.4);
  return g;
}
export function sandbags(W, x, z, ry, n = 5, rows = 3) {
  bags ||= [1, 2, 3, 4, 5].map(bag);
  const dx = Math.cos(ry), dz = -Math.sin(ry), r = dice(Math.round(Math.abs(x * 91 + z * 37)) + n);
  for (let k = 0; k < rows; k++) for (let i = 0; i < n - (k % 2); i++) {
    const u = (i - (n - 1 - (k % 2)) / 2) * 0.62, yaw = W.R.range(-0.12, 0.12), shade = W.R.range(0.7, 1.05), out = (r() - 0.5) * 0.06;
    const M = K.mat4(x + dx * u + dz * out, 0.088 + k * 0.172, z + dz * u - dx * out, ry + yaw + (r() > 0.5 ? PI : 0), 0, (r() - 0.5) * 0.1);
    const g = bags[(r() * 5) | 0].clone().applyMatrix4(M), c = g.attributes.color, tint = new THREE.Color(0x7d6a4a).multiplyScalar(shade * (0.7 + 0.15 * k));
    for (let j = 0; j < c.count; j++) c.setXYZ(j, c.getX(j) * tint.r, c.getY(j) * tint.g, c.getZ(j) * tint.b);
    W.B.add('canvas', g);
  }
  W.col(x, z, n * 0.62, 0.45, rows * 0.19 + 0.05, { rot: ry });
}

/* ---------- rubble ---------- */
const shards = {};
// A lump cut by flat planes breaks like masonry: broad faces, sharp edges, chipped corners.
function shard(seed, detail) {
  const g = new THREE.IcosahedronGeometry(1, detail), p = g.attributes.position, r = dice(seed + 77), cuts = [], v = V();
  for (let i = 0; i < 8; i++) {
    const a = r() * PI * 2, y = r() * 2 - 1, c = Math.sqrt(1 - y * y);
    cuts.push([V(Math.cos(a) * c, y, Math.sin(a) * c), 0.42 + r() * 0.36]);
  }
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    for (const [n, d] of cuts) { const over = v.dot(n) - d; if (over > 0) v.addScaledVector(n, -over); }
    v.multiplyScalar(1.3 + 0.1 * noise2(v.x * 5 + seed * 3 + 30, v.y * 5 + v.z * 4 + 30));
    p.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
}
export function rubble(W, x, z, r, n, mat = 'concrete') {
  const R = W.R;
  for (let i = 0; i < n; i++) {
    const a = R() * 7, d = Math.sqrt(R()) * r, s = R.range(0.06, 0.34) * (1.18 - (d / r) * 0.6), sx = R.range(0.65, 1.18), sz = R.range(0.5, 0.87);
    const brick = i % 6 === 0, tone = R.range(0.36, 0.95), detail = s > 0.17 ? 2 : 1, id = detail * 10 + (i % 7);
    const g = brick ? new THREE.BoxGeometry(0.21, 0.065, 0.1).toNonIndexed() : (shards[id] ||= shard(id, detail)).clone().scale(s * sx, s * 0.58, s * sz);
    g.rotateY(R() * 7).rotateX(R.range(-0.36, 0.36)).rotateZ(R.range(-0.31, 0.31));
    g.computeVertexNormals();
    boxUV(g, (MAT[mat].userData.m || 3) * 0.45);
    g.translate(x + Math.cos(a) * d, brick ? 0.04 : s * 0.2, z + Math.sin(a) * d);
    W.B.add(mat, g, new THREE.Color(brick ? 0x7a4634 : 0x74736c).multiplyScalar(lerp(0.5, 0.95, tone)));
  }
}

/* ---------- armoured truck ---------- */
let truckParts;
function buildTruck() {
  const out = [], BODY = 'body', M4 = K.mat4;
  const put = (m, g, x = 0, y = 0, z = 0, c = 0xffffff, rx = 0, ry = 0, rz = 0) => out.push([m, g.clone().applyMatrix4(M4(x, y, z, ry, rx, rz)), c]);
  const cyl = (a, b, h, n = 10) => new THREE.CylinderGeometry(a, b, h, n);
  // side profile given as [z, y], extruded across the truck; `taper` leans the flanks in towards the top
  const hull = (pts, w, taper = 0, e = 0.045) => {
    const g = scaleUV(new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((p) => new THREE.Vector2(...p))), { depth: w - 2 * e, bevelEnabled: true, bevelSize: e, bevelThickness: e, bevelSegments: 3 }));
    g.translate(0, 0, -w / 2 + e).rotateY(-PI / 2);
    const p = g.attributes.position, lo = Math.min(...pts.map((q) => q[1])), hi = Math.max(...pts.map((q) => q[1]));
    if (taper) { for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * (1 - (taper * (p.getY(i) - lo)) / (hi - lo))); g.computeVertexNormals(); }
    return g;
  };
  const bolt = cyl(0.016, 0.02, 0.02, 6), bolts = (n, f) => { for (let i = 0; i < n; i++) f(i / (n - 1)); };
  const steel = 0x3a3d36, black = 0x151614;

  // ladder frame, tanks and axles
  for (const s of [-1, 1]) {
    put('metal', slab(0.14, 0.24, 5.7), s * 0.48, 0.74, 0, 0x2a2c28);
    put('metal', cyl(0.27, 0.27, 0.95, 16), s * 0.86, 0.78, 0.62, 0x3c3f38, PI / 2);
    for (const z of [0.3, 0.94]) put('dark', new THREE.TorusGeometry(0.275, 0.014, 5, 18), s * 0.86, 0.78, z, black);
  }
  for (const z of [2.1, -0.7, -2]) { put('metal', cyl(0.07, 0.07, 1.9, 8), 0, 0.56, z, 0x26282a, 0, 0, PI / 2); put('metal', new THREE.SphereGeometry(0.19, 10, 7), 0, 0.56, z, 0x26282a); }

  // hull: armoured tub, leaning crew cabin, long bonnet
  put(BODY, hull([[-3, 1.02], [-3.04, 1.86], [1.42, 1.86], [1.42, 1.02], [0.9, 0.86], [-2.6, 0.86]], 2.3), 0, 0, 0);
  put(BODY, hull([[-3.02, 1.88], [-2.78, 2.72], [0.62, 2.76], [1.26, 1.88]], 2.24, 0.16), 0, 0, 0);
  put(BODY, hull([[1.38, 1.02], [1.38, 1.9], [2.5, 1.78], [2.92, 1.62], [3.02, 1.02]], 1.62, 0.07, 0.07), 0, 0, 0);
  for (const s of [-1, 1]) {
    // flank: doors with a real gap around them, hinges, handles, belt of bolts
    for (const [z, w] of [[0.55, 1.0], [-0.72, 1.12]]) {
      put('dark', slab(w + 0.05, 0.82, 0.03, 0.008), s * 1.146, 1.42, z, 0x0a0a09, 0, PI / 2);
      put(BODY, slab(w, 0.77, 0.05, 0.016), s * 1.156, 1.42, z, 0xffffff, 0, PI / 2);
      for (const y of [1.2, 1.64]) put('metal', cyl(0.022, 0.022, 0.13, 8), s * 1.19, y, z + w / 2 - 0.01, steel);
      put('metal', slab(0.17, 0.035, 0.03, 0.01), s * 1.2, 1.5, z - w / 2 + 0.16, 0x1f211e, 0, PI / 2);
    }
    bolts(26, (t) => put('metal', bolt, s * 1.165, 1.845, lerp(-2.92, 1.3, t), steel, 0, 0, PI / 2));
    // leaning ballistic windows in bolted frames
    for (const [z, w] of [[0.32, 0.74], [-0.72, 0.84], [-1.86, 0.84]]) {
      put('metal', slab(w + 0.14, 0.54, 0.05, 0.016), s * 1.03, 2.32, z, 0x33362e, 0, (s * PI) / 2, 0);
      out.at(-1)[1] = slab(w + 0.14, 0.54, 0.05, 0.016).applyMatrix4(new THREE.Matrix4().makeRotationX(-0.2)).applyMatrix4(M4(s * 1.035, 2.32, z, (s * PI) / 2));
      out.push(['glass', slab(w, 0.4, 0.02, 0.006).applyMatrix4(new THREE.Matrix4().makeRotationX(-0.2)).applyMatrix4(M4(s * 1.062, 2.32, z, (s * PI) / 2)), 0xffffff]);
    }
    // running board, stowage and jerrycans
    put('metal', slab(0.26, 0.05, 2.5, 0.012), s * 1.2, 0.9, 0.02, 0x2c2f2a);
    put(BODY, slab(0.9, 0.5, 0.2, 0.025), s * 1.24, 1.44, -2.05, 0xffffff, 0, PI / 2);
    for (const dz of [-0.24, 0.24]) put('metal', slab(0.06, 0.1, 0.03, 0.01), s * 1.355, 1.5, -2.05 + dz, 0x20221f, 0, PI / 2);
    // bent fenders over each axle
    for (const [z, a0, a1] of [[2.1, 0.12, 0.92], [-0.7, 0.2, 0.74], [-2, 0.26, 0.86]]) {
      const arc = [], N = 9;
      for (let i = 0; i <= N; i++) { const a = lerp(a0, a1, i / N) * PI; arc.push([Math.cos(a) * 0.74, Math.sin(a) * 0.7]); }
      const back = arc.map(([u, v]) => [u * 0.95, v * 0.95]).reverse();
      put(BODY, scaleUV(K.extrude([...arc, ...back], 0.42, { bevel: 0.008 })).rotateY(-PI / 2), s * 1.0, 0.54, z);
    }
    put('dark', slab(0.4, 0.42, 0.02, 0.006), s * 1.0, 0.62, -2.74, 0x0d0d0c, 0.08);
    // lamps in round bezels behind a brush guard
    put('metal', cyl(0.13, 0.11, 0.1, 18), s * 0.62, 1.42, 2.98, steel, PI / 2);
    put('glass', new THREE.SphereGeometry(0.105, 14, 8, 0, PI * 2, 0, PI / 2), s * 0.62, 1.42, 3.0, 0xffffff, PI / 2);
    for (const y of [1.36, 1.48]) put('metal', cyl(0.009, 0.009, 0.28, 5), s * 0.62, y, 3.1, 0x1c1e1b, 0, 0, PI / 2);
    put('lit', slab(0.2, 0.07, 0.03, 0.008), s * 0.98, 1.08, -3.07, new THREE.Color(1.8, 0.042, 0.01));
    put('metal', new THREE.TorusGeometry(0.07, 0.02, 6, 12, PI), s * 0.55, 0.86, 3.24, 0x55584f, PI / 2);
    // mirrors
    put('metal', cyl(0.012, 0.012, 0.42, 6), s * 1.26, 2.08, 1.12, 0x20221f, 0, 0, s * 1.1);
    put('dark', slab(0.17, 0.32, 0.06, 0.02), s * 1.42, 2.2, 1.12, black);
    // rolled tarpaulin
    put('canvas', new THREE.CapsuleGeometry(0.13, 1.3, 4, 10), s * 0.66, 2.86, -1.98, 0x4a4636, PI / 2);
    for (const z of [-2.4, -1.98, -1.56]) put('dark', new THREE.TorusGeometry(0.137, 0.012, 5, 14), s * 0.66, 2.86, z, 0x1a1712);
  }
  // windscreen: two panes, a post and wipers, on the slope of the cabin
  const slope = -Math.atan2(0.64, 0.88);
  for (const s of [-1, 1]) {
    put('metal', slab(1.0, 0.82, 0.04, 0.014), s * 0.5, 2.33, 0.965, 0x2f322b, slope);
    put('glass', slab(0.86, 0.62, 0.02, 0.006), s * 0.5, 2.35, 0.985, 0xffffff, slope);
    put('dark', slab(0.02, 0.5, 0.02, 0.005), s * 0.42, 2.25, 1.07, black, slope, 0, s * 0.5);
  }
  // bonnet louvres, slatted grille, bumper and winch
  for (let i = 0; i < 6; i++) put('dark', slab(0.72, 0.03, 0.05, 0.008), 0, 1.895 - i * 0.0125, 1.72 + i * 0.12, 0x10110f, 0.1);
  put('dark', slab(0.92, 0.5, 0.04, 0.01), 0, 1.32, 3.0, 0x060606);
  for (let i = 0; i < 9; i++) put(BODY, slab(0.045, 0.52, 0.06, 0.01), -0.42 + i * 0.105, 1.32, 3.035);
  put('metal', slab(2.34, 0.28, 0.2, 0.035), 0, 0.9, 3.12, 0x2d302a);
  put('metal', cyl(0.1, 0.1, 0.5, 14), 0, 1.09, 3.14, 0x5a5c55, 0, 0, PI / 2);
  bolts(8, (t) => put('metal', bolt, lerp(-1.05, 1.05, t), 0.98, 3.23, 0x6a6c64, PI / 2));

  // rear: hatch, ladder, spare wheel
  put('dark', slab(1.34, 1.14, 0.03, 0.008), -0.24, 1.44, -3.05, 0x0a0a09);
  put(BODY, slab(1.28, 1.08, 0.06, 0.018), -0.24, 1.44, -3.075);
  for (let i = 0; i < 5; i++) put('dark', slab(0.7, 0.034, 0.03, 0.006), -0.24, 1.66 + i * 0.075, -3.115, 0x0d0e0c, 0.5);
  put('metal', slab(2.3, 0.16, 0.28, 0.02), 0, 0.86, -3.12, 0x2d302a);
  for (const x of [0.62, 0.98]) put('metal', cyl(0.016, 0.016, 1.75, 6), x, 1.86, -3.12, steel);
  for (let i = 0; i < 6; i++) put('metal', cyl(0.013, 0.013, 0.36, 6), 0.8, 1.12 + i * 0.29, -3.12, steel, 0, 0, PI / 2);

  // roof ring, gun shield, machine gun, hatch, aerials
  put('metal', cyl(0.56, 0.6, 0.12, 26), 0, 2.79, -0.62, 0x35382f);
  bolts(13, (t) => put('metal', bolt, Math.cos(t * 5.8) * 0.53, 2.86, -0.62 + Math.sin(t * 5.8) * 0.53, 0x6a6c64));
  put(BODY, slab(0.5, 0.46, 0.035, 0.012), 0.36, 3.06, -0.08, 0xffffff, -0.16, 0.34);
  put(BODY, slab(0.5, 0.46, 0.035, 0.012), -0.36, 3.06, -0.08, 0xffffff, -0.16, -0.34);
  put('metal', slab(0.1, 0.15, 0.72, 0.02), 0, 3.05, -0.22, 0x1c1d1b);
  put('metal', cyl(0.022, 0.028, 0.95, 10), 0, 3.07, 0.58, 0x1c1d1b, PI / 2);
  put('metal', cyl(0.038, 0.038, 0.16, 10), 0, 3.07, 0.98, 0x1c1d1b, PI / 2);
  put('metal', slab(0.15, 0.2, 0.28, 0.015), 0.16, 3.0, -0.3, 0x4a4d38);
  for (const s of [-1, 1]) put('dark', cyl(0.006, 0.012, 1.5, 5), s * 0.86, 3.4, -2.86, 0x101010, -0.07, 0, s * -0.05);

  // wheels: rounded shoulders, two rows of lugs, dished hub
  const prof = [[0.3, -0.17], [0.46, -0.19], [0.53, -0.165], [0.548, -0.1], [0.55, 0], [0.548, 0.1], [0.53, 0.165], [0.46, 0.19], [0.3, 0.17]].map((p) => new THREE.Vector2(...p));
  const tyre = new THREE.LatheGeometry(prof, 28).rotateZ(PI / 2), lug = new THREE.BoxGeometry(0.17, 0.035, 0.062);
  const hub = new THREE.LatheGeometry([[0, 0.06], [0.09, 0.06], [0.11, 0.03], [0.2, 0.0], [0.27, 0.05], [0.31, 0.07], [0.315, 0.0]].reverse().map((p) => new THREE.Vector2(...p)), 20);
  const wheel = (x, y, z, s) => {
    put('dark', tyre, x, y, z, 0x121211);
    for (let i = 0; i < 24; i++) for (const k of [-1, 1]) {
      const a = ((i + (k > 0 ? 0.5 : 0)) / 24) * PI * 2;
      out.push(['dark', lug.clone().applyMatrix4(new THREE.Matrix4().makeRotationY(k * 0.35)).translate(k * 0.092, 0.553, 0).rotateX(a).translate(x, y, z), 0x1b1a18]);
    }
    put(BODY, hub, x + s * 0.12, y, z, 0xb0b0b0, 0, 0, (-s * PI) / 2);
    for (let i = 0; i < 8; i++) put('metal', bolt, x + s * 0.145, y + Math.sin(i * 0.785) * 0.15, z + Math.cos(i * 0.785) * 0.15, 0x77786f, 0, 0, PI / 2);
  };
  for (const s of [-1, 1]) for (const z of [2.1, -0.7, -2]) wheel(s * 1.02, 0.56, z, s);
  return out;
}
export function truck(W, x, z, ry, c = 0x4a4d3c) {
  truckParts ||= buildTruck();
  const M = K.mat4(x, 0, z, ry), paint = new THREE.Color(c).multiplyScalar(1.15);
  for (const [m, g, tint] of truckParts) W.B.add(m === 'body' ? 'worn' : m, g.clone().applyMatrix4(M), m === 'body' ? paint : new THREE.Color(tint));
}

/* ---------- street barricades, crates and luggage ---------- */
// Emits into the batch through a local frame: x along the prop, z towards the street.
const placer = (W, x, z, ry) => { const base = K.mat4(x, 0, z, ry); return (m, g, px, py, pz, c, rx = 0, qy = 0, rz = 0) => W.B.add(m, g.clone().applyMatrix4(K.mat4(px, py, pz, qy, rx, rz)).applyMatrix4(base), new THREE.Color(c)); };

export function barricade(W, x, z, ry) {
  const put = placer(W, x, z, ry), r = dice(Math.round(Math.abs(x * 53 + z * 131)) + 3), wood = (k) => new THREE.Color(k).multiplyScalar(0.8 + r() * 0.5);
  // a dresser heaved onto its back edge
  const lean = -0.1 - r() * 0.08, D = (m, g, px, py, pz, c) => { const a = px * Math.cos(lean) - py * Math.sin(lean), b = px * Math.sin(lean) + py * Math.cos(lean); put(m, g, a - 0.56, b + 0.02, pz, c, 0, 0, lean); };
  D('wood', slab(1.1, 0.82, 0.46, 0.012), 0, 0.45, 0, wood(0x54402e));
  for (const y of [0.05, 0.86]) D('wood', slab(1.18, 0.05, 0.52, 0.014), 0, y, 0, wood(0x4a3626));
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) {
    const open = r() < 0.2 ? 0.09 : 0;
    D('dark', slab(0.5, 0.225, 0.02, 0.004), s * 0.266, 0.2 + i * 0.25, 0.23, 0x070605);
    D('wood', slab(0.48, 0.205, 0.04, 0.012), s * 0.266, 0.2 + i * 0.25, 0.245 + open, wood(0x6b5138));
    D('metal', new THREE.SphereGeometry(0.02, 8, 6), s * 0.266, 0.2 + i * 0.25, 0.28 + open, 0x8a7650);
  }
  // a table tipped on its side behind the tyres, legs to the enemy
  const T = 1.33;
  put('wood', slab(1.15, 0.78, 0.045, 0.012), 0.52, 0.47, -0.16, wood(0x6a4e34), T - PI / 2, 0.1, 0.05);
  for (const s of [-1, 1]) for (const y of [0.2, 0.74]) put('wood', new THREE.CylinderGeometry(0.022, 0.036, 0.62, 8), 0.52 + s * 0.48, y + 0.05, -0.46, wood(0x4c3826), T, 0.1);
  // car tyres and loose boards
  const tyre = new THREE.TorusGeometry(0.235, 0.098, 9, 20);
  put('dark', tyre, 0.62, 0.1, 0.24, 0x191918, PI / 2); put('dark', tyre, 0.68, 0.29, 0.2, 0x1d1c1b, PI / 2 + 0.05); put('dark', tyre, 1.0, 0.3, 0.3, 0x171716, 0.28, 0.5);
  for (let i = 0; i < 5; i++) put('wood', slab(1.5 + r() * 0.7, 0.13, 0.028, 0.006), -0.2 + r() * 0.6, 0.5 + r() * 0.42, 0.32 + i * 0.03, wood(0x75614a), -0.15, (r() - 0.5) * 0.2, (r() - 0.5) * 1.1);
  put('rust', scaleUV(corrugated(), 0.4), 0.3, 0.56, -0.36, 0x8d8074, -0.2, 0.06, 0.09);
  // a chair thrown on top
  const C = (g, px, py, pz, c) => put('wood', g.applyMatrix4(K.mat4(px, py, pz)), -0.42, 1.2, 0.02, c, 2.5, 0.7, 0.3), seat = wood(0x5e4530);
  C(slab(0.42, 0.035, 0.42, 0.01), 0, 0, 0, seat);
  for (const a of [-1, 1]) { C(new THREE.CylinderGeometry(0.016, 0.02, 0.44, 7), a * 0.18, -0.22, 0.18, seat); C(new THREE.CylinderGeometry(0.018, 0.02, 0.92, 7), a * 0.18, 0.02, -0.19, seat); }
  for (const y of [0.24, 0.42]) C(slab(0.36, 0.08, 0.02, 0.006), 0, y, -0.19, seat);
  W.col(x, z, 2.2, 0.8, 0.95, { rot: ry });
}
function corrugated() {
  const g = new THREE.PlaneGeometry(1.7, 0.95, 60, 1), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 42) * 0.018);
  g.computeVertexNormals(); const back = g.clone(), I = back.index; for (let i = 0; i < I.count; i += 3) { const a = I.getX(i); I.setX(i, I.getX(i + 1)); I.setX(i + 1, a); } back.computeVertexNormals();
  return mergeGeometries([g, back]);
}

// Boards nailed over a frame, with gaps between them. (x, y, z) is the middle of the base.
export function crate(W, x, y, z, w, h, d, ry = 0, c = 0xa89880) {
  const base = K.mat4(x, y, z, ry), r = dice(Math.round(Math.abs(x * 71 + z * 29 + y * 17)) + 5), tone = (k) => new THREE.Color(c).multiplyScalar(k * (0.75 + r() * 0.45));
  const put = (g, px, py, pz, k, qy = 0, rz = 0) => W.B.add('wood', g.applyMatrix4(K.mat4(px, py, pz, qy, 0, rz)).applyMatrix4(base), tone(k));
  W.B.add('dark', new THREE.BoxGeometry(w - 0.07, h - 0.05, d - 0.07).translate(0, h / 2, 0).applyMatrix4(base), new THREE.Color(0x0b0907));
  const n = Math.max(3, Math.round(h / 0.17)), bh = h / n;
  for (const [L, off, turn] of [[w, d / 2, 0], [d, w / 2, PI / 2]]) for (const s of [-1, 1]) {
    const at = (u, v, out, g, k, rz = 0) => (turn ? put(g, s * (off - 0.02 + out), v, u, k, turn, rz) : put(g, u, v, s * (off - 0.02 + out), k, 0, rz));
    for (let i = 0; i < n; i++) at(0, bh * (i + 0.5), 0, slab(L - 0.03, bh - 0.014, 0.026, 0.005), 0.85);
    for (const e of [-1, 1]) at(e * (L / 2 - 0.05), h / 2, 0.022, slab(0.09, h, 0.026, 0.006), 0.66);
    at(0, h / 2, 0.02, slab(Math.hypot(L - 0.2, h - 0.05), 0.08, 0.024, 0.005), 0.6, Math.atan2(h - 0.12, L - 0.2) * (turn ? -s : s));
  }
  const m = Math.max(3, Math.round(d / 0.17)), bd = d / m;
  for (let i = 0; i < m; i++) put(slab(w, 0.026, bd - 0.014, 0.005), 0, h - 0.006, -d / 2 + bd * (i + 0.5), 0.9);
}

export function suitcase(W, x, z, ry) {
  const put = placer(W, x, z, ry), hide = 0x7a4a2a;
  put('wood', slab(0.56, 0.38, 0.19, 0.035), 0, 0.2, 0, hide);
  put('dark', slab(0.568, 0.388, 0.012, 0.004), 0, 0.2, 0, 0x0d0906);
  for (const s of [-1, 1]) {
    put('dark', slab(0.035, 0.392, 0.204, 0.01), s * 0.15, 0.2, 0, 0x23150c);
    put('metal', slab(0.045, 0.035, 0.02, 0.006), s * 0.15, 0.3, 0.1, 0x9a8a5e);
    for (const y of [0.04, 0.36]) for (const k of [-1, 1]) put('metal', new THREE.SphereGeometry(0.03, 8, 6), s * 0.255, y, k * 0.07, 0x7d7050);
  }
  put('dark', new THREE.TorusGeometry(0.06, 0.012, 6, 12, PI), 0, 0.39, 0, 0x1c120a);
}

/* ---------- corner shop ---------- */
// Dresses the pharmacy's blank walls, which keep their own collisions, so everything here stays close to them.
export function chemist(W) {
  const green = 0x2c5a4c, stone = 0xb4b0a4, r = dice(41);
  const wall = (x, z, ry) => { const F = K.mat4(x, 0, z, ry); return (m, g, u, y, out, c, rx = 0, qy = 0, rz = 0) => W.B.add(m, g.clone().applyMatrix4(K.mat4(u, y, out, qy, rx, rz)).applyMatrix4(F), new THREE.Color(c)); };
  const pier = (at, u, h = 4.1) => { at('stone', slab(0.46, h, 0.16, 0.02), u, h / 2, 0.06, stone); at('stone', slab(0.58, 0.5, 0.24, 0.03), u, 0.25, 0.08, 0x8f8b80); at('stone', slab(0.6, 0.2, 0.26, 0.04), u, h - 0.28, 0.09, stone); };
  // a timber display window: panelled stall, mullions, small lights above
  const bay = (at, u, w, shut) => {
    at('wood', slab(w, 0.72, 0.12, 0.02), u, 0.36, 0.08, green);
    for (let i = 0; i < 3; i++) at('wood', slab(w / 3 - 0.16, 0.42, 0.05, 0.02), u + (i - 1) * (w / 3 - 0.02), 0.38, 0.14, 0x376a5a);
    at('stone', slab(w + 0.06, 0.09, 0.24, 0.02), u, 0.78, 0.12, stone);
    at('glass', slab(w - 0.1, 1.98, 0.03, 0.005), u, 1.82, 0.05, 0xffffff);
    for (const y of [0.88, 2.24, 2.82]) at('wood', slab(w, 0.1, 0.12, 0.02), u, y, 0.1, green);
    for (let i = 0; i <= 3; i++) at('wood', slab(0.09, 2, 0.12, 0.018), u - w / 2 + 0.045 + (i * (w - 0.09)) / 3, 1.84, 0.1, green);
    for (let i = 0; i < 9; i++) at('wood', slab(0.035, 0.5, 0.06, 0.008), u - w / 2 + ((i + 0.5) * w) / 9, 2.53, 0.09, green);
    if (shut) for (let i = 0; i < 4; i++) at('wood', slab(w + 0.1, 0.24, 0.04, 0.008), u, 1.08 + i * 0.37, 0.19 + i * 0.004, 0x8a7a64, 0, 0, (r() - 0.5) * 0.16);
  };
  const west = wall(10, 18.1, -PI / 2), w = (z) => z - 18.1; // u runs along the street
  for (const z of [10.3, 13.05, 15.8, 22.45, 25.85]) pier(west, w(z));
  bay(west, w(11.68), 2.2, false); bay(west, w(14.42), 2.2, true); bay(west, w(24.15), 2.85, false);
  west('stone', K.moulding('course', 16.4), 0, 2.98, 0.04, stone); west('stone', K.moulding('cornice', 16.8), 0, 4.06, 0.04, stone);
  west('wood', slab(5.6, 0.95, 0.08, 0.02), w(19.12), 3.6, 0.03, green);
  // the open front: jambs, and a shutter jammed in its box
  west('metal', slab(6.3, 0.34, 0.3, 0.04), w(19.12), 2.86, 0.02, 0x5a5f5c);
  for (let i = 0; i < 6; i++) west('metal', slab(6.1, 0.085, 0.03, 0.012), w(19.12), 2.64 - i * 0.082, -0.04, 0x707672, 0.25);
  for (const z of [16.12, 22.12]) west('metal', slab(0.09, 2.8, 0.14, 0.02), w(z), 1.4, -0.02, 0x4c504e);
  const north = wall(17, 10, PI);
  for (const u of [-6.7, -3.35, 0, 3.35, 6.7]) pier(north, u);
  bay(north, -1.67, 2.7, true); bay(north, 5.02, 2.7, false);
  for (const u of [-5.02, 1.67]) {
    north('brick', slab(2.7, 2.7, 0.06, 0.01), u, 1.5, 0.02, 0xa08a7c); north('stone', slab(2.8, 0.14, 0.2, 0.02), u, 0.1, 0.06, 0x8f8b80);
    north('metal', slab(1.5, 0.5, 0.06, 0.012), u, 2.42, 0.07, 0x343836); for (let i = 0; i < 6; i++) north('metal', slab(1.4, 0.05, 0.05, 0.01), u, 2.24 + i * 0.072, 0.11, 0x5b615e, 0.5);
  }
  north('stone', K.moulding('course', 14), 0, 2.98, 0.04, stone); north('stone', K.moulding('cornice', 14.6), 0, 4.06, 0.04, stone);
  // a striped awning with a scalloped edge
  const N = 14, L = 7;
  for (let i = 0; i < N; i++) {
    const g = new THREE.PlaneGeometry(L / N, 1.75, 1, 5), p = g.attributes.position, c = i % 2 ? 0xa8a390 : 0x1f5a4a, u = w(19) - L / 2 + ((i + 0.5) * L) / N;
    for (let k = 0; k < p.count; k++) { const t = 0.5 - p.getY(k) / 1.75; p.setXYZ(k, p.getX(k), -t * 0.62 - 0.1 * Math.sin(t * PI), t * 1.6); }
    g.computeVertexNormals();
    west('canvas', g, u, 3.02, 0.12, c); west('canvas', new THREE.CircleGeometry(L / N / 2, 8, PI, PI), u, 2.4, 1.72, c);
  }
  for (const z of [15.6, 22.4]) west('metal', new THREE.CylinderGeometry(0.018, 0.018, 1.75, 6), w(z), 2.7, 0.9, 0x3a3e3c, 1.2);
}
