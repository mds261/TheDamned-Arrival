// Geometry kit: every car, lamp, window, roof and ornament in the city is lofted or extruded here.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { V, clamp, lerp, smooth, noise2 } from './util.js';

const PI = Math.PI;
const v2 = (a) => a.map((p) => new THREE.Vector2(p[0], p[1]));
const col = (c) => new THREE.Color(c);
export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const mat4 = (x, y, z, ry = 0, rx = 0, rz = 0, s = 1) =>
  new THREE.Matrix4().compose(
    V(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')),
    Array.isArray(s) ? V(...s) : V(s, s, s)
  );

// Shapes carry their UVs in metres, so one extrusion works with any tiling surface.
export function extrude(pts, depth, { holes = [], bevel = 0, seg = 1, curve = 6 } = {}) {
  const s = pts.isShape || pts.type === 'Shape' ? pts : new THREE.Shape(v2(pts));
  for (const h of holes) s.holes.push(h);
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: seg, curveSegments: curve });
  g.translate(0, 0, -depth / 2);
  g.userData.metres = true;
  return g;
}

// Skin a list of cross-sections (each the same number of points) into one smooth surface.
export function loft(rows, { closed = false, caps = false, colour } = {}) {
  const n = rows[0].length, P = [], I = [], C = [], T = [];
  rows.forEach((r, i) => r.forEach((p, j) => { P.push(p[0], p[1], p[2]); T.push(p[2] * 0.5 + p[0] * 0.2, p[1] * 0.5 + p[0] * 0.2); if (colour) { const c = colour(p, i, j); C.push(c.r, c.g, c.b); } }));
  const m = closed ? n : n - 1;
  for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < m; j++) { const a = i * n + j, b = i * n + ((j + 1) % n), c = a + n, d = b + n; I.push(a, c, b, b, c, d); }
  if (caps) for (const [i, f] of [[0, 1], [rows.length - 1, 0]]) { const o = P.length / 3, r = rows[i], k = [0, 1, 2].map((q) => r.reduce((s, p) => s + p[q], 0) / n); r.forEach((p) => { P.push(...p); T.push(p[0] * 0.5, p[1] * 0.5); if (colour) { const c = colour(p, i, 0); C.push(c.r, c.g, c.b); } }); P.push(...k); T.push(0, 0); if (colour) { const c = colour(k, i, 0); C.push(c.r, c.g, c.b); } for (let j = 0; j < n; j++) { const a = o + j, b = o + ((j + 1) % n); f ? I.push(a, b, o + n) : I.push(b, a, o + n); } }
  // rows may run either way round: make the faces point away from the middle of the shape
  const mid = [0, 1, 2].map((q) => { let s = 0; for (let i = q; i < P.length; i += 3) s += P[i]; return (s * 3) / P.length; }); let vol = 0;
  for (let i = 0; i < I.length; i += 3) { const [a, b, c] = [I[i], I[i + 1], I[i + 2]].map((v) => [P[v * 3] - mid[0], P[v * 3 + 1] - mid[1], P[v * 3 + 2] - mid[2]]); vol += a[0] * (b[1] * c[2] - b[2] * c[1]) + a[1] * (b[2] * c[0] - b[0] * c[2]) + a[2] * (b[0] * c[1] - b[1] * c[0]); }
  if (vol < 0) for (let i = 0; i < I.length; i += 3) [I[i + 1], I[i + 2]] = [I[i + 2], I[i + 1]];
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); if (colour) g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}

/* ---------- cars ---------- */
const WHEEL = (() => {
  let tyre, rim;
  return () => {
    if (!tyre) {
      tyre = new THREE.LatheGeometry(v2([[0.2, -0.1], [0.3, -0.115], [0.335, -0.085], [0.345, 0], [0.335, 0.085], [0.3, 0.115], [0.2, 0.1]]), 20).rotateZ(PI / 2);
      const s = new THREE.Shape(); s.absarc(0, 0, 0.215, 0, PI * 2); for (let i = 0; i < 10; i++) { const a = (i / 10) * PI * 2, h = new THREE.Path(); h.absellipse(Math.cos(a) * 0.142, Math.sin(a) * 0.142, 0.046, 0.02, 0, PI * 2, false, a); s.holes.push(h); }
      const face = new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.006, bevelSegments: 1, curveSegments: 10 }).translate(0, 0, 0.055), lip = new THREE.TorusGeometry(0.212, 0.013, 6, 24).translate(0, 0, 0.088).toNonIndexed(), cap = new THREE.CylinderGeometry(0.042, 0.05, 0.03, 14).rotateX(PI / 2).translate(0, 0, 0.09).toNonIndexed(), nuts = Array.from({ length: 5 }, (_, i) => new THREE.CylinderGeometry(0.009, 0.009, 0.02, 6).rotateX(PI / 2).translate(Math.cos(i * 1.2566) * 0.072, Math.sin(i * 1.2566) * 0.072, 0.086).toNonIndexed());
      rim = mergeGeometries([face, lip, cap, ...nuts]).rotateY(PI / 2);
    }
    return { tyre, rim };
  };
})();
const CARS = {
  sedan: { L: 4.5, W: 0.86, hood: 0.8, belt: 0.92, boot: 0.97, roof: 1.42, cowl: 0.72, back: -1.62, ws: 0.16, rs: -1.05, axle: 1.36 },
  hatch: { L: 3.9, W: 0.83, hood: 0.84, belt: 0.95, boot: 0.98, roof: 1.47, cowl: 0.72, back: -1.78, ws: 0.2, rs: -1.42, axle: 1.2 },
  wagon: { L: 4.6, W: 0.87, hood: 0.82, belt: 0.94, boot: 0.98, roof: 1.46, cowl: 0.75, back: -2.08, ws: 0.18, rs: -1.8, axle: 1.38 },
  van: { L: 5.0, W: 0.95, hood: 1.02, belt: 1.18, boot: 1.2, roof: 2.12, cowl: 1.5, back: -2.38, ws: 0.95, rs: -2.32, axle: 1.52 },
};
// Emits [material, geometry, colour] parts in car space: +z is the front.
export function carParts(type = 'sedan', paint = 0x3b4148, { police = false, medic = false, rust = 0.35, lights = false, seed = 1 } = {}) {
  const K = CARS[type], out = [], H = K.L / 2, r = 0.42, wy = 0.34, base = col(medic ? 0x9a9a94 : paint), white = col(0xb9b9b2), rustC = col(0x4a2817);
  const put = (m, g, x = 0, y = 0, z = 0, c = 0xffffff, rx = 0, ry = 0, rz = 0) => out.push([m, g.clone().applyMatrix4(mat4(x, y, z, ry, rx, rz)), col(c)]);
  const tone = (p) => { const door = police && Math.abs(p[2] + 0.1) < 1.05 && Math.abs(p[0]) > 0.5 && p[1] < K.belt + 0.02, n = noise2(p[2] * 3 + seed * 7 + 40, p[1] * 5 + p[0] * 2 + 40), low = smooth(0.75, 0.2, p[1]); const c = (door || medic ? white : base).clone().multiplyScalar(0.75 + 0.45 * n); return c.lerp(rustC, clamp((n - 0.62 + low * 0.3) * 2.4) * rust); };
  const top = (z) => (z > K.cowl ? lerp(K.belt + 0.01, K.hood, Math.pow((z - K.cowl) / (H - K.cowl), 1.6)) : z < K.back + 0.2 ? K.boot : lerp(K.boot, K.belt, smooth(K.back, K.cowl, z)));
  const wide = (z) => { const e = Math.abs(z) / H; return K.W * (1 - 0.13 * Math.pow(e, 5) - 0.02 * e); };
  const Z = []; for (let i = 0; i <= 64; i++) Z.push(lerp(-H, H, i / 64));
  const arch = (z) => { let y = 0; for (const a of [K.axle, -K.axle]) { const d = Math.abs(z - a); if (d < r) y = Math.max(y, wy + Math.sqrt(r * r - d * d)); } return y; };
  const rows = Z.map((z) => {
    const w = wide(z), t = top(z), e = smooth(0.9, 1, Math.abs(z) / H), a = arch(z), sill = 0.24 + e * 0.12, lo = Math.max(sill, a), cr = 0.045 * (1 - e);
    const half = [[w * 0.86, sill], [w * 0.985, Math.max(sill + 0.05, a)], [w * 1.01, Math.max(sill + 0.2, a + 0.02)], [w * 1.005, Math.max(lerp(sill, t, 0.62), a + 0.03)], [w * 0.985, t - 0.085 - e * 0.03], [w * 0.93, t - 0.02 - e * 0.05], [w * 0.62, t + cr * 0.6 - e * 0.03], [0, t + cr - e * 0.02]]; half[0][1] = lo;
    return [...half.map(([x, y]) => [x, y, z]), ...half.slice(0, -1).reverse().map(([x, y]) => [-x, y, z])];
  });
  const skin = police || medic ? 'paint' : 'worn';
  out.push([skin, loft(rows, { caps: true, colour: tone }), null]);
  // shut lines, bonnet creases and wipers follow the pressed metal
  const skinY = (u, z) => { const w = wide(z), e = smooth(0.9, 1, Math.abs(z) / H), a = Math.abs(u), cr = 0.045 * (1 - e), t = top(z); return a < w * 0.62 ? lerp(t + cr - e * 0.02, t + cr * 0.6 - e * 0.03, a / (w * 0.62)) : lerp(t + cr * 0.6 - e * 0.03, t - 0.02 - e * 0.05, (a - w * 0.62) / (w * 0.31)); };
  const seam = (list, d = 0.008, m = 'dark', c = 0x050505, up = 0.001) => { for (let i = 1; i < list.length; i++) { const A = V(list[i - 1][0], skinY(...list[i - 1]) + up, list[i - 1][1]), Bv = V(list[i][0], skinY(...list[i]) + up, list[i][1]), v = Bv.clone().sub(A), g = new THREE.CylinderGeometry(d / 2, d / 2, v.length() * 1.02, 5); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), v.normalize())); A.lerp(Bv, 0.5); put(m, g, A.x, A.y, A.z, c); } };
  const span = (a, b, n, f) => Array.from({ length: n + 1 }, (_, i) => f(lerp(a, b, i / n)));
  if (type !== 'van') {
    for (const s of [1, -1]) { seam(span(K.cowl + 0.1, H - 0.2, 7, (z) => [s * wide(z) * 0.86, z])); }
    seam(span(-0.86, 0.86, 8, (u) => [u * wide(H - 0.2), H - 0.2])); seam(span(-0.86, 0.86, 8, (u) => [u * wide(K.cowl + 0.1), K.cowl + 0.1]), 0.03);
    if (type === 'sedan') seam(span(-0.86, 0.86, 8, (u) => [u * wide(K.back - 0.06), K.back - 0.06]));
    for (const s of [1, -1]) put('dark', box(0.5, 0.012, 0.018), s * 0.3 - 0.06, K.belt + 0.075, K.cowl - 0.05, 0x080808, 0, 0.1, 0.05);
  }
  // greenhouse: a glass shell, a painted roof skin and pillars
  const gz = type === 'van' ? [0.05, 0.5, K.ws, lerp(K.ws, K.cowl, 0.5), K.cowl] : [K.back, lerp(K.back, K.rs, 0.5), K.rs, lerp(K.rs, K.ws, 0.33), lerp(K.rs, K.ws, 0.66), K.ws, lerp(K.ws, K.cowl, 0.5), K.cowl], lift = (z) => (z < K.rs ? smooth(K.back - 0.12, K.rs + 0.05, z) : z > K.ws ? smooth(K.cowl + 0.12, K.ws - 0.05, z) : 1), hw = (z) => wide(z) * 0.93;
  const sec = (z, k = 0) => { const l = lift(z), y0 = top(z) - 0.03, y1 = lerp(y0, K.roof, l) + k, w0 = hw(z) + k, w1 = lerp(w0, wide(z) * 0.72 + k, l); const h = [[w0, y0], [lerp(w0, w1, 0.5) + 0.012, lerp(y0, y1, 0.52)], [w1, y1 - 0.055 * l], [w1 * 0.86, y1 - 0.012], [0, y1 + 0.02]]; return [...h.map(([x, y]) => [x, y, z]), ...h.slice(0, -1).reverse().map(([x, y]) => [-x, y, z])]; };
  out.push(['glass', loft(gz.map((z) => sec(z)), { caps: true }), col(0xffffff)]);
  const rz = [K.rs - 0.05, ...[0.2, 0.5, 0.8].map((t) => lerp(K.rs, K.ws, t)), K.ws + 0.05]; out.push([skin, loft(rz.map((z) => sec(clamp(z, K.rs, K.ws), 0.014).slice(2, 7).map((p) => [p[0], p[1], z])), { colour: tone }), null]);
  if (type === 'van') { const q = [K.back, lerp(K.back, K.rs, 0.5), K.rs, -1.6, -0.8, 0.12]; out.push(['paint', loft(q.map((z) => sec(z, 0.012)), { caps: true, colour: tone }), null]); for (const s of [1, -1]) put('glass', box(0.62, 0.5, 0.02), s * 0.36, 1.72, K.back - 0.05); put('dark', box(0.02, 1.5, 0.03), 0, 1.3, K.back - 0.09, 0x080808); }
  const strut = (z0, z1, w = 0.07) => { for (const s of [1, -1]) { const a = sec(z0, 0.012)[0], b = sec(z1, 0.012)[2], A = V(a[0] * s, a[1], z0), Bv = V(b[0] * s, b[1], z1), d = Bv.clone().sub(A), g = box(0.018, d.length() + 0.05, w * 0.72); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize())); g.translate(...A.add(Bv).multiplyScalar(0.5).toArray()); out.push(['paint', g, base.clone().multiplyScalar(medic ? 1 : 0.8)]); } };
  strut(K.cowl, K.ws, 0.08); strut(lerp(K.rs, K.ws, 0.5), lerp(K.rs, K.ws, 0.5), 0.09); if (type !== 'van') strut(K.back + 0.05, K.rs, 0.16); if (type === 'van' || type === 'wagon') { if (type !== 'van') strut(-1.2, -1.2, 0.1); if (medic) for (const s of [1, -1]) put('paint', box(0.012, 0.16, 4.1), s * (K.W + 0.02), 0.92, -0.2, 0x8a100c); }
  // trim: wrapped bumpers, arch lips, sills
  const bow = []; for (let i = 0; i <= 10; i++) { const u = i / 5 - 1; bow.push([u * K.W, 0.05 - 0.17 * Math.pow(Math.abs(u), 5)]); }
  const bumper = extrude([[-K.W, -0.42], ...bow, [K.W, -0.42], [K.W * 0.92, -0.42], [K.W * 0.86, -0.16], [-K.W * 0.86, -0.16], [-K.W * 0.92, -0.42]], 0.17, { bevel: 0.022, seg: 2 }).rotateX(PI / 2);
  for (const s of [1, -1]) { for (const z of [K.axle, -K.axle]) put('dark', new THREE.TorusGeometry(r + 0.004, 0.02, 6, 22, PI).rotateY(PI / 2), s * wide(z), wy, z, 0x121314); put('dark', box(0.05, 0.1, K.axle * 2 - r * 2), s * wide(0) * 0.995, 0.25, 0, 0x131415); put('metal', box(0.014, 0.018, K.L * 0.5), s * wide(0) * 0.985, K.belt - 0.06, -0.35, 0x6a6d70); }
  for (const [z, s] of [[H, 1], [-H, -1]]) { put('dark', bumper, 0, 0.42, z, 0x1a1b1d, 0, s > 0 ? 0 : PI); put('metal', box(K.W * 1.5, 0.018, 0.02), 0, 0.47, z + s * 0.078, 0x55585a); put('dark', box(0.46, 0.13, 0.016), 0, 0.42, z + s * 0.09, 0x0a0a0a); put('sheet', box(0.42, 0.095, 0.016), 0, 0.42, z + s * 0.097, 0x8f8b74); }
  put('dark', box(K.W * 1.05, 0.15, 0.04), 0, K.hood - 0.13, H - 0.01, 0x08090a); for (let i = 0; i < 4; i++) put('metal', box(K.W * 1.05, 0.012, 0.05), 0, K.hood - 0.19 + i * 0.04, H, 0x777777);
  const hl = lights ? new THREE.Color(9, 8, 6) : col(0x777a78); for (const s of [1, -1]) {
    put('metal', box(0.38, 0.17, 0.05), s * K.W * 0.66, K.hood - 0.13, H - 0.012, 0x4a4d50); put(lights ? 'lit' : 'glass', box(0.27, 0.125, 0.03), s * K.W * 0.62, K.hood - 0.13, H + 0.008, hl); put('dark', box(0.055, 0.125, 0.03), s * K.W * 0.83, K.hood - 0.13, H + 0.008, 0x7a3c0c); for (let i = 0; i < 6; i++) put('metal', box(0.004, 0.12, 0.004), s * K.W * 0.62 - 0.11 + i * 0.044, K.hood - 0.13, H + 0.025, 0x8a8d90); put('lit', box(0.24, 0.11, 0.05), s * K.W * 0.7, K.boot - 0.2, -H + 0.015, lights ? new THREE.Color(3, 0.1, 0.05) : new THREE.Color(0.09, 0.006, 0.004)); put('lit', box(0.1, 0.09, 0.05), s * K.W * 0.45, K.boot - 0.2, -H + 0.01, new THREE.Color(0.16, 0.07, 0.01));
    put('dark', box(0.13, 0.1, 0.09), s * (K.W + 0.08), K.belt + 0.05, K.cowl - 0.25, 0x111213); for (const z of [K.axle, -K.axle]) { const { tyre, rim } = WHEEL(); put('dark', tyre, s * (K.W - 0.13), wy, z, 0x0e0e0f); put('metal', rim, s * (K.W - 0.13) + (s > 0 ? 0 : 0), wy, z, 0x6e7072, 0, s > 0 ? 0 : PI); put('dark', new THREE.CylinderGeometry(0.4, 0.4, 0.2, 12), s * (K.W - 0.24), wy + 0.02, z, 0x040405, 0, 0, PI / 2); }
    const dz = [lerp(K.rs, K.ws, 0.5), K.cowl - 0.12, Math.max(K.back + 0.35, -K.axle + r + 0.04)]; for (const z of dz) put('dark', box(0.012, K.belt - 0.36, 0.012), s * (wide(z) * 1.006), (K.belt + 0.28) / 2, z, 0x060606); put('dark', box(0.012, 0.012, dz[1] - dz[2]), s * (wide(0) * 1.006), 0.3, (dz[1] + dz[2]) / 2, 0x060606); for (const z of [dz[0] + 0.14, dz[2] + 0.14]) put('metal', box(0.03, 0.03, 0.14), s * (wide(z) + 0.012), K.belt - 0.15, z, 0x555555); put('dark', box(0.02, 0.05, K.L * 0.55), s * (wide(0) + 0.008), 0.55, 0, 0x101010);
  }
  if (police || medic) { put('dark', box(0.76, 0.05, 0.24), 0, K.roof + 0.05, medic ? 0.5 : -0.35, 0x111111); for (const s of [1, -1]) put('lit', box(0.3, 0.075, 0.17), s * 0.19, K.roof + 0.11, medic ? 0.5 : -0.35, medic || s > 0 ? new THREE.Color(2.2, 0.06, 0.03) : new THREE.Color(0.06, 0.2, 2.4)); }
  if (medic) for (const s of [1, -1]) for (const [h, d] of [[0.42, 0.14], [0.14, 0.42]]) put('paint', box(0.02, h, d), s * (K.W * 0.86 + 0.028), 1.66, -1.1, 0x8a100c, 0, 0, s * 0.13);
  return out;
}

/* ---------- street lamps ---------- */
export function lampParts(double = false) {
  const out = [], c = 0x23272a, put = (m, g, x, y, z, cc = c, rx = 0, ry = 0, rz = 0) => out.push([m, g.clone().applyMatrix4(mat4(x, y, z, ry, rx, rz)), col(cc)]);
  put('metal', new THREE.LatheGeometry(v2([[0.3, 0], [0.3, 0.12], [0.24, 0.16], [0.22, 0.5], [0.26, 0.56], [0.16, 0.66], [0.12, 1.0], [0.15, 1.06], [0.085, 1.16], [0.062, 3.9], [0.1, 3.96], [0.1, 4.04], [0.055, 4.12], [0.045, 4.7], [0.0, 4.9]]), 10), 0, 0, 0);
  for (let i = 0; i < 4; i++) { const a = (i / 4) * PI * 2 + PI / 4; put('metal', box(0.05, 0.3, 0.12), Math.cos(a) * 0.23, 0.05, Math.sin(a) * 0.23, c, 0, -a + PI / 2); }
  for (const s of double ? [1, -1] : [1]) {
    const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push(V(0, 3.95 + Math.sin(t * 2.5) * 0.62, s * t * 0.95)); } put('metal', new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 14, 0.028, 6), 0, 0, 0);
    const sc = []; for (let i = 0; i <= 14; i++) { const t = i / 14, a = t * 7.5, q = 0.2 * (1 - t * 0.8); sc.push(V(0, 4.1 + Math.sin(a) * q, s * (0.36 + Math.cos(a) * q))); } put('metal', new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sc), 18, 0.014, 5), 0, 0, 0);
    const y = 3.62, z = s * 0.95; put('metal', new THREE.CylinderGeometry(0.02, 0.02, 0.5, 5), 0, y + 0.66, z); put('metal', new THREE.ConeGeometry(0.27, 0.24, 6), 0, y + 0.42, z); put('metal', new THREE.ConeGeometry(0.06, 0.18, 6), 0, y + 0.6, z); put('metal', new THREE.CylinderGeometry(0.25, 0.25, 0.04, 6), 0, y + 0.29, z); put('metal', new THREE.CylinderGeometry(0.13, 0.08, 0.06, 6), 0, y - 0.2, z);
    for (let i = 0; i < 6; i++) { const a = (i / 6) * PI * 2 + PI / 6, g = box(0.018, 0.5, 0.018).rotateZ(0.2).translate(0.18, 0, 0).rotateY(a); put('metal', g, 0, y + 0.05, z); }
    out.push(['lamp', new THREE.CylinderGeometry(0.21, 0.115, 0.44, 6, 1, true).translate(0, y + 0.05, z), null]);
  }
  return out;
}

/* ---------- facades ---------- */
export function archShape(w, h, kind = 'point', k = 0) { // origin at bottom centre; k grows the outline
  const a = w / 2 + k, s = new THREE.Shape(); s.moveTo(-a, -k * 0.6); s.lineTo(a, -k * 0.6);
  if (kind === 'point') { const sp = h - w * 0.86; s.lineTo(a, sp); s.quadraticCurveTo(a * 0.96, sp + (h - sp) * 0.66, 0, h + k * 1.35); s.quadraticCurveTo(-a * 0.96, sp + (h - sp) * 0.66, -a, sp); }
  else if (kind === 'round') { const sp = h - w * 0.3; s.lineTo(a, sp); s.quadraticCurveTo(a * 0.72, h + k * 1.2, 0, h + k); s.quadraticCurveTo(-a * 0.72, h + k * 1.2, -a, sp); }
  else { s.lineTo(a, h + k); s.lineTo(-a, h + k); }
  s.closePath(); return s;
}
const flatShape = (s, n = 5) => { const g = new THREE.ShapeGeometry(s, n); g.userData.metres = true; return g; };
const winCache = {};
export function windowSet(w, h, kind) { // surround, sill, glass and leading, facing +z with the wall at z = 0
  const id = [w.toFixed(2), h.toFixed(2), kind].join(); if (winCache[id]) return winCache[id];
  const ring = archShape(w, h, kind, 0.17); ring.holes.push(archShape(w, h, kind)); const outer = extrude(ring, 0.2, { curve: 4 }); outer.translate(0, 0, 0.06);
  const lip = archShape(w, h, kind, 0.06); lip.holes.push(archShape(w, h, kind, -0.04)); const inner = extrude(lip, 0.1, { curve: 4 }); inner.translate(0, 0, 0.03);
  const bars = []; const bar = (x, y, bw, bh) => bars.push(box(bw, bh, 0.05).translate(x, y, 0.05)); const cut = kind === 'point' ? h - w * 0.5 : h; bar(0, cut / 2, 0.055, cut); for (const y of kind === 'point' ? [0.33, 0.62] : [0.5, 0.78]) bar(0, h * y, w, 0.045); if (w > 1) for (const q of [-0.25, 0.25]) bar(w * q, h * 0.36, 0.028, h * 0.72);
  if (kind === 'point') for (const s of [-1, 1]) { const c = []; for (let i = 0; i <= 6; i++) { const t = i / 6; c.push(V(s * (w / 2) * (1 - t * 0.98), h - w * 0.86 + Math.sin(t * 1.6) * w * 0.52, 0.05)); } bars.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c.map((p) => V(p.x * 0.5 + s * -0.0 + (s * w) / 4 * 0, p.y, p.z))), 6, 0.022, 4)); }
  const sill = extrude([[-w / 2 - 0.3, -0.2], [w / 2 + 0.3, -0.2], [w / 2 + 0.3, -0.06], [w / 2 + 0.24, 0], [-w / 2 - 0.24, 0], [-w / 2 - 0.3, -0.06]], 0.34); sill.translate(0, 0, 0.14);
  return (winCache[id] = { stone: [outer, sill], trim: [inner], glass: [flatShape(archShape(w, h, kind)).translate(0, 0, 0.012)], bars });
}
export const PROFILE = {
  cornice: [[0, 0], [0.12, 0.02], [0.14, 0.14], [0.26, 0.2], [0.3, 0.3], [0.46, 0.38], [0.5, 0.52], [0.56, 0.56], [0.56, 0.66], [0, 0.72]],
  course: [[0, 0], [0.09, 0.03], [0.15, 0.12], [0.15, 0.2], [0, 0.26]],
  plinth: [[0, 0], [0.16, 0], [0.16, 0.62], [0.08, 0.72], [0, 0.74]],
};
export function moulding(profile, len) { const g = extrude(PROFILE[profile], len); g.rotateY(-PI / 2); const uv = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i), p.getY(i) + p.getZ(i)); return g; } // runs along x, projects to +z
export function hipRoof(w, d, h, inset) { const a = w / 2, b = d / 2, i = inset; const g = loft([[[-a, 0, -b], [a, 0, -b], [a, 0, b], [-a, 0, b]], [[-a + i, h, -b + i], [a - i, h, -b + i], [a - i, h, b - i], [-a + i, h, b - i]]].map((r) => [...r, r[0]]).map((r) => r.reverse())).toNonIndexed(); g.computeVertexNormals(); const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv; for (let k = 0; k < p.count; k++) uv.setXY(k, Math.abs(n.getX(k)) > Math.abs(n.getZ(k)) ? p.getZ(k) : p.getX(k), p.getY(k)); g.userData.metres = true; return g; }

/* ---------- stone ornament ---------- */
export function finial(h = 1.6, r = 0.3) { const pts = [[0, 0], [r, 0], [r * 0.9, h * 0.08], [r * 0.5, h * 0.14], [r * 0.6, h * 0.2], [r * 0.12, h * 0.86], [r * 0.3, h * 0.9], [0.0, h]]; return new THREE.LatheGeometry(v2(pts.map(([a, b]) => [Math.max(a, 0.001), b])), 6); }
export function urn() { return new THREE.LatheGeometry(v2([[0.001, 0], [0.34, 0], [0.34, 0.1], [0.14, 0.16], [0.12, 0.3], [0.3, 0.46], [0.42, 0.72], [0.36, 0.86], [0.44, 0.94], [0.4, 1], [0.001, 0.9]]), 12); }
export function gargoyle() { // crouching beast leaning out over +z
  const parts = [], blob = (x, y, z, a, b, c, rx = 0) => parts.push(new THREE.SphereGeometry(1, 8, 6).scale(a, b, c).rotateX(rx).translate(x, y, z)); blob(0, 0.32, 0, 0.24, 0.24, 0.42, -0.35); blob(0, 0.52, 0.42, 0.13, 0.13, 0.3, -0.4); blob(0, 0.66, 0.68, 0.14, 0.13, 0.18); blob(0, 0.59, 0.86, 0.08, 0.07, 0.12);
  for (const s of [-1, 1]) { blob(s * 0.2, 0.2, 0.28, 0.08, 0.2, 0.1); blob(s * 0.24, 0.18, -0.22, 0.11, 0.2, 0.2); parts.push(new THREE.ConeGeometry(0.045, 0.24, 5).rotateX(-0.7).translate(s * 0.1, 0.82, 0.6)); const w = new THREE.Shape(v2([[0, 0], [0.5, 0.62], [0.42, 0.22], [0.62, 0.2], [0.44, -0.04], [0.5, -0.2], [0.1, -0.12]])); parts.push(new THREE.ExtrudeGeometry(w, { depth: 0.03, bevelEnabled: false }).scale(s, 1, 1).rotateY(s * 0.7).translate(s * 0.14, 0.45, -0.1)); }
  return parts;
}
export function wingGeo(side = 1, span = 1.5, h = 1.9) { const g = []; for (let r = 0; r < 3; r++) for (let i = 0; i < 9 - r; i++) { const t = i / (8 - r), L = lerp(0.42, h * (0.62 - r * 0.17), Math.sin(0.35 + t * 1.5)), s = new THREE.Shape(v2([[-0.07, 0], [0.07, 0], [0.075, -L * 0.8], [0, -L], [-0.075, -L * 0.8]])); g.push(new THREE.ExtrudeGeometry(s, { depth: 0.022, bevelEnabled: false }).rotateZ(0.12 + t * 0.75).translate(0.1 + t * span * (0.62 - r * 0.1), 0.3 + Math.sin(t * 2.1) * 0.52 - r * 0.1, -0.1 - r * 0.028 - t * 0.12)); } return g.map((q) => (side < 0 ? q.scale(-1, 1, 1) : q)); }
export function chandelier(r = 1.5, n = 12) { const iron = [new THREE.TorusGeometry(r, 0.045, 6, 28).rotateX(PI / 2), new THREE.TorusGeometry(r * 0.55, 0.035, 6, 20).rotateX(PI / 2).translate(0, 0.5, 0)], wax = [], flame = []; for (let i = 0; i < 4; i++) { const a = (i / 4) * PI * 2, P = [V(Math.cos(a) * r, 0, Math.sin(a) * r), V(Math.cos(a) * r * 0.55, 0.5, Math.sin(a) * r * 0.55), V(0, 2.1, 0)]; iron.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 8, 0.02, 4)); } iron.push(new THREE.CylinderGeometry(0.02, 0.02, 12, 5).translate(0, 8.1, 0)); const c = (R, y, a) => { const x = Math.cos(a) * R, z = Math.sin(a) * R; iron.push(new THREE.CylinderGeometry(0.09, 0.04, 0.07, 7).translate(x, y + 0.05, z)); wax.push(new THREE.CylinderGeometry(0.035, 0.04, 0.24, 6).translate(x, y + 0.19, z)); flame.push([x, y + 0.36, z]); }; for (let i = 0; i < n; i++) c(r, 0, (i / n) * PI * 2 + 0.13); for (let i = 0; i < n / 2; i++) c(r * 0.55, 0.5, (i / n) * PI * 4); return { iron, wax, flame }; }
// Organic mound with stretched strands, used for brood sacs and nests.
export function sacGeo(r = 0.85, seed = 1, strands = 9) {
  const g = new THREE.SphereGeometry(r, 30, 22), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / r, y = p.getY(i) / r, z = p.getZ(i) / r, n = noise2(x * 2.3 + seed * 9 + 30, y * 2.3 + z * 1.9 + 30), v = Math.abs(noise2(x * 4 + seed * 5 + 60, y * 4 + z * 4 + 60) - 0.5), f = 0.86 + 0.34 * n + 0.12 * smooth(0.1, 0, v); p.setXYZ(i, x * r * f, y * r * f * 1.25, z * r * f); } g.computeVertexNormals(); const ropes = [];
  for (let i = 0; i < strands; i++) { const a = (i / strands) * PI * 2 + noise2(i * 3.3 + 9, seed) * 0.8, up = i % 3 ? 1 : -1, R = r * (1.5 + noise2(i * 1.7, seed + 4)), pts = [V(Math.cos(a) * r * 0.55, up * r * 0.75, Math.sin(a) * r * 0.55), V(Math.cos(a) * r * 1.02, up * r * 1.15, Math.sin(a) * r * 1.02), V(Math.cos(a) * R, up * r * (1.9 + (i % 2) * 0.7), Math.sin(a) * R)]; ropes.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 9, r * (0.05 + 0.03 * (i % 3)), 5)); } return { g, ropes };
}
