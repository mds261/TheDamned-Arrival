// Offline sculpting tools for the game's characters. Node only, no dependencies.
// Bodies come from the MakeHuman base mesh, morph targets and rig weights (CC0).
import fs from 'node:fs';
import path from 'node:path';

export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
export const smax = (a, b, k) => -smin(-a, -b, k);
const hash = (x, y, z) => { let h = (x * 374761393 + y * 668265263 + z * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export function noise(x, y, z) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z); let u = x - i, v = y - j, w = z - k; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); w = w * w * (3 - 2 * w);
  const l = (a, b, t) => a + (b - a) * t;
  return l(l(l(hash(i, j, k), hash(i + 1, j, k), u), l(hash(i, j + 1, k), hash(i + 1, j + 1, k), u), v), l(l(hash(i, j, k + 1), hash(i + 1, j, k + 1), u), l(hash(i, j + 1, k + 1), hash(i + 1, j + 1, k + 1), u), v), w) * 2 - 1;
}
export const fbm = (x, y, z, o = 4) => { let s = 0, a = 0.5; for (let i = 0; i < o; i++) { s += a * noise(x, y, z); x = x * 2.03 + 7.1; y = y * 2.03 + 3.7; z = z * 2.03 + 1.3; a *= 0.5; } return s; };
export const ridge = (x, y, z, o = 3) => { let s = 0, a = 0.5; for (let i = 0; i < o; i++) { s += a * (1 - Math.abs(noise(x, y, z)) * 2); x = x * 2.1 + 5; y = y * 2.1 + 9; z = z * 2.1 + 2; a *= 0.5; } return s; };

/* ---------- rig ---------- */
const S = (f) => ['L', 'R'].flatMap(f);
export const BONES = [['hips', null], ['spine', 'hips'], ['chest', 'spine'], ['neck', 'chest'], ['head', 'neck'], ['jaw', 'head'],
  ...S((s) => [['clav' + s, 'chest'], ['arm' + s, 'clav' + s], ['fore' + s, 'arm' + s], ['hand' + s, 'fore' + s]]),
  ...S((s) => [['thigh' + s, 'hips'], ['shin' + s, 'thigh' + s], ['foot' + s, 'shin' + s], ['toe' + s, 'foot' + s]]),
  ...S((s) => [1, 2, 3, 4, 5].flatMap((f) => [[`f${f}a${s}`, 'hand' + s], [`f${f}b${s}`, `f${f}a${s}`]])),
  ...['F', 'B', 'L', 'R'].flatMap((q) => [['sk' + q + '0', 'hips'], ['sk' + q + '1', 'sk' + q + '0']]),
  ['cp0', 'chest'], ['cp1', 'cp0'], ['cp2', 'cp1']];
export const BI = Object.fromEntries(BONES.map(([n], i) => [n, i]));
export const PAR = BONES.map(([, p]) => (p ? BI[p] : -1));
function mapBone(n) {
  const s = n.endsWith('.L') ? 'L' : n.endsWith('.R') ? 'R' : '', b = n.replace(/\.[LR]$/, '');
  let m;
  if ((m = /^finger(\d)-(\d)/.exec(b))) return `f${m[1]}${m[2] === '1' ? 'a' : 'b'}${s}`;
  if (/^(wrist|metacarpal)/.test(b)) return 'hand' + s; if (/^lowerarm/.test(b)) return 'fore' + s; if (/^upperarm/.test(b)) return 'arm' + s; if (/^(clavicle|shoulder)/.test(b)) return 'clav' + s;
  if (/^upperleg/.test(b)) return 'thigh' + s; if (/^lowerleg/.test(b)) return 'shin' + s; if (/^foot/.test(b)) return 'foot' + s; if (/^toe/.test(b)) return 'toe' + s;
  if (/^(root|pelvis)/.test(b)) return 'hips'; if (/^spine0[45]/.test(b)) return 'spine'; if (/^(spine|breast)/.test(b)) return 'chest'; if (/^neck/.test(b)) return 'neck';
  if (/^(jaw|special04|oris0[1267]|tongue)/.test(b)) return 'jaw'; return 'head';
}
// column-major 3x3 helpers
const v3 = { sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len: (a) => Math.hypot(...a), nrm: (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]] };
export { v3 };
const I3 = [1, 0, 0, 0, 1, 0, 0, 0, 1];
export const mv = (m, v) => [m[0] * v[0] + m[3] * v[1] + m[6] * v[2], m[1] * v[0] + m[4] * v[1] + m[7] * v[2], m[2] * v[0] + m[5] * v[1] + m[8] * v[2]];
export const mtv = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
const mm = (a, b) => { const o = []; for (let c = 0; c < 3; c++) o.push(...mv(a, b.slice(c * 3, c * 3 + 3))); return o; };
function arc(a, b) { // shortest rotation a -> b
  a = v3.nrm(a); b = v3.nrm(b); const c = v3.dot(a, b), v = v3.cross(a, b), k = 1 / (1 + c), [x, y, z] = v;
  return [x * x * k + c, x * y * k + z, x * z * k - y, x * y * k - z, y * y * k + c, y * z * k + x, x * z * k + y, y * z * k - x, z * z * k + c];
}

/* ---------- body ---------- */
let base;
export function loadBase(data) {
  if (base) return base;
  const V = [], T = [], G = {}; let g = '';
  for (const l of fs.readFileSync(path.join(data, '3dobjs/base.obj'), 'utf8').split('\n')) {
    if (l[0] === 'v' && l[1] === ' ') V.push(l.slice(2).trim().split(/\s+/).map(Number)); else if (l.startsWith('vt')) T.push(l.slice(3).trim().split(/\s+/).map(Number).slice(0, 2));
    else if (l.startsWith('g ')) g = l.slice(2).trim(); else if (l.startsWith('f ')) (G[g] ||= []).push(l.slice(2).trim().split(/\s+/).map((q) => q.split('/').slice(0, 2).map((x) => x - 1)));
  }
  const sk = JSON.parse(fs.readFileSync(path.join(data, 'rigs/default.mhskel'))), W = JSON.parse(fs.readFileSync(path.join(data, 'rigs/default_weights.mhw'))).weights;
  const w = V.map(() => ({})); for (const b in W) { const q = mapBone(b); for (const [i, x] of W[b]) w[i][q] = (w[i][q] || 0) + x; }
  return (base = { V, T, G, sk, w, data });
}
export function morph(B, list) {
  const P = B.V.map((v) => [...v]);
  for (const [n, a] of list) { if (!a) continue; for (const l of fs.readFileSync(path.join(B.data, 'targets', n + '.target'), 'utf8').split('\n')) { if (!l || l[0] === '#') continue; const q = l.trim().split(/\s+/).map(Number); const p = P[q[0]]; p[0] += q[1] * a; p[1] += q[2] * a; p[2] += q[3] * a; } }
  let y0 = 1e9; for (const [f] of B.G.body.map((f) => f)) y0 = Math.min(y0, P[f[0]][1]);
  for (const p of P) { p[0] *= 0.1; p[1] = (p[1] - y0) * 0.1; p[2] *= 0.1; }
  return P;
}
export function skeleton(B, P) {
  const J = (n, e = 'head') => { const ids = B.sk.joints[B.sk.bones[n][e]], o = [0, 0, 0]; for (const i of ids) for (let k = 0; k < 3; k++) o[k] += P[i][k] / ids.length; return o; };
  const pos = {}; const put = (n, p) => (pos[n] = p);
  put('spine', J('spine04')); put('chest', J('spine02')); put('neck', J('neck01')); put('head', J('head')); put('jaw', J('jaw'));
  for (const s of ['L', 'R']) { put('clav' + s, J('clavicle.' + s)); put('arm' + s, J('upperarm01.' + s)); put('fore' + s, J('lowerarm01.' + s)); put('hand' + s, J('wrist.' + s)); put('thigh' + s, J('upperleg01.' + s)); put('shin' + s, J('lowerleg01.' + s)); put('foot' + s, J('foot.' + s)); put('toe' + s, J('toe2-1.' + s)); for (let f = 1; f < 6; f++) { put(`f${f}a${s}`, J(`finger${f}-1.${s}`)); put(`f${f}b${s}`, J(`finger${f}-2.${s}`)); } }
  put('hips', [0, (pos.thighL[1] + pos.thighR[1]) / 2 + 0.03, (pos.thighL[2] + pos.thighR[2]) / 2]);
  const h = pos.hips, kn = pos.shinL[1];
  for (const [q, x, z] of [['F', 0, 0.12], ['B', 0, -0.11], ['L', 0.16, 0], ['R', -0.16, 0]]) { put('sk' + q + '0', [h[0] + x, h[1] + 0.03, h[2] + z]); put('sk' + q + '1', [h[0] + x * 1.15, lerp(h[1], kn, 0.55), h[2] + z * 1.2]); }
  const c = pos.neck; put('cp0', [0, c[1] - 0.06, c[2] - 0.11]); put('cp1', [0, c[1] - 0.45, c[2] - 0.17]); put('cp2', [0, c[1] - 0.85, c[2] - 0.2]);
  const tip = { f: (s, f) => J(`finger${f}-3.${s}`, 'tail') };
  // pose rotations: zero pose has every limb hanging straight down in world-aligned frames
  const R = {}; const D = [0, -1, 0];
  for (const [n, p] of BONES) R[n] = p ? R[p] || I3 : I3;
  const aim = (n, to) => { const pr = R[BONES[BI[n]][1]] || I3; const cur = mv(pr, D); R[n] = mm(arc(cur, v3.sub(to, pos[n])), pr); };
  for (const s of ['L', 'R']) {
    R['clav' + s] = I3; aim('arm' + s, pos['fore' + s]); aim('fore' + s, pos['hand' + s]); aim('hand' + s, pos['f3a' + s]);
    for (let f = 1; f < 6; f++) { aim(`f${f}a${s}`, pos[`f${f}b${s}`]); aim(`f${f}b${s}`, tip.f(s, f)); }
    aim('thigh' + s, pos['shin' + s]); aim('shin' + s, pos['foot' + s]); R['foot' + s] = I3; R['toe' + s] = I3;
  }
  const off = BONES.map(([n, p]) => (p ? mtv(R[p], v3.sub(pos[n], pos[p])) : [...pos[n]]));
  return { pos, R, off, tip };
}

/* ---------- distance field around a triangle mesh ---------- */
function triDist(p, a, b, c, out) { // squared distance, barycentric to out
  const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], ap = [p[0] - a[0], p[1] - a[1], p[2] - a[2]];
  const d1 = ab[0] * ap[0] + ab[1] * ap[1] + ab[2] * ap[2], d2 = ac[0] * ap[0] + ac[1] * ap[1] + ac[2] * ap[2]; let v, w;
  if (d1 <= 0 && d2 <= 0) { v = 0; w = 0; } else {
    const bp = [p[0] - b[0], p[1] - b[1], p[2] - b[2]], d3 = ab[0] * bp[0] + ab[1] * bp[1] + ab[2] * bp[2], d4 = ac[0] * bp[0] + ac[1] * bp[1] + ac[2] * bp[2];
    if (d3 >= 0 && d4 <= d3) { v = 1; w = 0; } else { const vc = d1 * d4 - d3 * d2;
      if (vc <= 0 && d1 >= 0 && d3 <= 0) { v = d1 / (d1 - d3); w = 0; } else { const cp = [p[0] - c[0], p[1] - c[1], p[2] - c[2]], d5 = ab[0] * cp[0] + ab[1] * cp[1] + ab[2] * cp[2], d6 = ac[0] * cp[0] + ac[1] * cp[1] + ac[2] * cp[2];
        if (d6 >= 0 && d5 <= d6) { v = 0; w = 1; } else { const vb = d5 * d2 - d1 * d6; if (vb <= 0 && d2 >= 0 && d6 <= 0) { v = 0; w = d2 / (d2 - d6); } else { const va = d3 * d6 - d5 * d4;
          if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) { w = (d4 - d3) / (d4 - d3 + d5 - d6); v = 1 - w; } else { const q = 1 / (va + vb + vc); v = vb * q; w = vc * q; } } } } } }
  const x = ap[0] - ab[0] * v - ac[0] * w, y = ap[1] - ab[1] * v - ac[1] * w, z = ap[2] - ab[2] * v - ac[2] * w; if (out) { out[0] = 1 - v - w; out[1] = v; out[2] = w; } return x * x + y * y + z * z;
}
export class Field {
  constructor(P, tris, h = 0.007, pad = 0.12) {
    this.P = P; this.tris = tris; this.h = h; const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
    for (const t of tris) for (const i of t) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], P[i][k]); hi[k] = Math.max(hi[k], P[i][k]); }
    this.lo = lo.map((x) => x - pad); const [nx, ny, nz] = (this.n = hi.map((x, k) => Math.ceil((x + pad - this.lo[k]) / h) + 1)); const N = nx * ny * nz, D = (this.D = new Float32Array(N).fill(1e3)), T = (this.T = new Int32Array(N).fill(-1)); const L = this.lo;
    const id = (i, j, k) => i + nx * (j + ny * k);
    // flat triangle table, then grow the nearest-triangle label outwards; cells past FAR stay at FAR
    const K = new Float64Array(tris.length * 9), FAR = 0.2; tris.forEach((t, i) => t.forEach((v, j) => { for (let k = 0; k < 3; k++) K[i * 9 + j * 3 + k] = P[v][k]; }));
    const dist = (o, x, y, z) => { o *= 9; const ax = K[o], ay = K[o + 1], az = K[o + 2], bx = K[o + 3] - ax, by = K[o + 4] - ay, bz = K[o + 5] - az, cx = K[o + 6] - ax, cy = K[o + 7] - ay, cz = K[o + 8] - az, px = x - ax, py = y - ay, pz = z - az; const d1 = bx * px + by * py + bz * pz, d2 = cx * px + cy * py + cz * pz; let v = 0, w = 0;
      if (d1 > 0 || d2 > 0) { const bb = bx * bx + by * by + bz * bz, bc = bx * cx + by * cy + bz * cz, cc = cx * cx + cy * cy + cz * cz, d3 = d1 - bb, d4 = d2 - bc, d5 = d1 - bc, d6 = d2 - cc; if (d3 >= 0 && d4 <= d3) v = 1; else { const vc = d1 * d4 - d3 * d2; if (vc <= 0 && d1 >= 0 && d3 <= 0) v = d1 / (d1 - d3); else if (d6 >= 0 && d5 <= d6) w = 1; else { const vb = d5 * d2 - d1 * d6; if (vb <= 0 && d2 >= 0 && d6 <= 0) w = d2 / (d2 - d6); else { const va = d3 * d6 - d5 * d4; if (va <= 0 && d4 >= d3 && d5 >= d6) { w = (d4 - d3) / (d4 - d3 + d5 - d6); v = 1 - w; } else { const q = 1 / (va + vb + vc); v = vb * q; w = vc * q; } } } } }
      const X = px - bx * v - cx * w, Y = py - by * v - cy * w, Z = pz - bz * v - cz * w; return X * X + Y * Y + Z * Z; };
    D.fill(FAR * FAR); const inq = new Uint8Array(N); let q = [];
    tris.forEach((t, ti) => { const [a, b, c] = t.map((i) => P[i]); const r = [0, 1, 2].map((k) => [Math.floor((Math.min(a[k], b[k], c[k]) - L[k]) / h) - 1, Math.ceil((Math.max(a[k], b[k], c[k]) - L[k]) / h) + 1]);
      for (let k = r[2][0]; k <= r[2][1]; k++) for (let j = r[1][0]; j <= r[1][1]; j++) for (let i = r[0][0]; i <= r[0][1]; i++) { const o = id(i, j, k), d = dist(ti, L[0] + i * h, L[1] + j * h, L[2] + k * h); if (d < D[o]) { D[o] = d; T[o] = ti; } } });
    for (let o = 0; o < N; o++) if (T[o] >= 0) { q.push(o); inq[o] = 1; }
    const nb = [1, -1, nx, -nx, nx * ny, -nx * ny];
    while (q.length) { const nq = []; for (const o of q) { inq[o] = 0; const t = T[o]; for (const e of nb) { const m = o + e; if (m < 0 || m >= N || T[m] === t) continue; const i = m % nx, j = ((m / nx) | 0) % ny, k = (m / (nx * ny)) | 0, d = dist(t, L[0] + i * h, L[1] + j * h, L[2] + k * h); if (d < D[m] * 0.99999 - 1e-9) { D[m] = d; T[m] = t; if (!inq[m]) { inq[m] = 1; nq.push(m); } } } } q = nq; }
    for (let o = 0; o < N; o++) { D[o] = Math.sqrt(D[o]); if (T[o] < 0) T[o] = 0; }
    const out = new Uint8Array(N), st = new Int32Array(N); let sp = 1; out[0] = 1; while (sp) { const o = st[--sp]; for (const e of nb) { const m = o + e; if (m < 0 || m >= N || out[m] || D[m] < h * 0.87) continue; out[m] = 1; st[sp++] = m; } }
    // voxels touching the shell take their sign from the triangle normal
    for (let o = 0; o < N; o++) if (!out[o]) { if (D[o] >= h * 0.87) D[o] = -D[o]; else { const i = o % nx, j = ((o / nx) | 0) % ny, k = (o / (nx * ny)) | 0, t = tris[T[o]].map((x) => P[x]); const n = v3.cross(v3.sub(t[1], t[0]), v3.sub(t[2], t[0])); if (v3.dot(n, v3.sub([L[0] + i * h, L[1] + j * h, L[2] + k * h], t[0])) < 0) D[o] = -D[o]; } }
  }
  d(x, y, z) { const h = this.h, L = this.lo, [nx, ny, nz] = this.n, D = this.D; let a = (x - L[0]) / h, b = (y - L[1]) / h, c = (z - L[2]) / h; const e = Math.max(0, -a, a - nx + 1.001, -b, b - ny + 1.001, -c, c - nz + 1.001) * h; a = clamp(a, 0, nx - 1.001); b = clamp(b, 0, ny - 1.001); c = clamp(c, 0, nz - 1.001); const i = a | 0, j = b | 0, k = c | 0, u = a - i, v = b - j, w = c - k, o = i + nx * (j + ny * k), p = nx * ny; const l = (m) => { const q = D[m] + (D[m + 1] - D[m]) * u, r = D[m + nx] + (D[m + nx + 1] - D[m + nx]) * u; return q + (r - q) * v; }; const A = l(o); return A + (l(o + p) - A) * w + e; }
  near(x, y, z) { const h = this.h, L = this.lo, [nx, ny, nz] = this.n; const i = clamp(Math.round((x - L[0]) / h), 0, nx - 1), j = clamp(Math.round((y - L[1]) / h), 0, ny - 1), k = clamp(Math.round((z - L[2]) / h), 0, nz - 1); const t = this.T[i + nx * (j + ny * k)], T = this.tris[t], b = [0, 0, 0]; triDist([x, y, z], this.P[T[0]], this.P[T[1]], this.P[T[2]], b); return [T, b]; }
}

/* ---------- surface nets over f(x,y,z) in a box ---------- */
export function extract(f, lo, hi, h) {
  const n = [0, 1, 2].map((k) => Math.ceil((hi[k] - lo[k]) / h) + 1), [nx, ny, nz] = n, F = new Float32Array(nx * ny * nz).fill(1), id = (i, j, k) => i + nx * (j + ny * k);
  // sparse sampling: skip cells that a coarse probe shows are far from the surface
  const c = 4; for (let k = 0; k < nz; k += c) for (let j = 0; j < ny; j += c) for (let i = 0; i < nx; i += c) { const m = (c * h) / 2, d = f(lo[0] + i * h + m, lo[1] + j * h + m, lo[2] + k * h + m), far = Math.abs(d) > c * h * 1.5 + 0.02; for (let w = k; w < Math.min(nz, k + c); w++) for (let v = j; v < Math.min(ny, j + c); v++) for (let u = i; u < Math.min(nx, i + c); u++) F[id(u, v, w)] = far ? d : f(lo[0] + u * h, lo[1] + v * h, lo[2] + w * h); }
  const vi = new Int32Array(nx * ny * nz).fill(-1), pos = [], idx = [], g = new Float64Array(8);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { let m = 0, q = 0, sx = 0, sy = 0, sz = 0; for (let e = 0; e < 8; e++) { g[e] = F[id(i + (e & 1), j + ((e >> 1) & 1), k + (e >> 2))]; if (g[e] < 0) m |= 1 << e; } if (!m || m === 255) continue; for (let e = 0; e < 8; e++) for (let ax = 1; ax < 8; ax <<= 1) if (!(e & ax)) { const r = e | ax; if (g[e] < 0 !== g[r] < 0) { const t = g[e] / (g[e] - g[r]); sx += (e & 1) + (ax === 1 ? t : 0); sy += ((e >> 1) & 1) + (ax === 2 ? t : 0); sz += (e >> 2) + (ax === 4 ? t : 0); q++; } } vi[id(i, j, k)] = pos.length; pos.push([lo[0] + (i + sx / q) * h, lo[1] + (j + sy / q) * h, lo[2] + (k + sz / q) * h]); }
  const quad = (a, b, d, e, s) => { if (a < 0 || b < 0 || d < 0 || e < 0) return; s ? idx.push([a, b, d], [a, d, e]) : idx.push([a, d, b], [a, e, d]); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const s = F[id(i, j, k)] < 0; if (s !== F[id(i + 1, j, k)] < 0) quad(vi[id(i, j - 1, k - 1)], vi[id(i, j, k - 1)], vi[id(i, j, k)], vi[id(i, j - 1, k)], s); if (s !== F[id(i, j + 1, k)] < 0) quad(vi[id(i - 1, j, k - 1)], vi[id(i - 1, j, k)], vi[id(i, j, k)], vi[id(i, j, k - 1)], s); if (s !== F[id(i, j, k + 1)] < 0) quad(vi[id(i - 1, j - 1, k)], vi[id(i, j - 1, k)], vi[id(i, j, k)], vi[id(i - 1, j, k)], s); }
  const nr = pos.map((p) => { const e = h * 0.7; return v3.nrm([f(p[0] + e, p[1], p[2]) - f(p[0] - e, p[1], p[2]), f(p[0], p[1] + e, p[2]) - f(p[0], p[1] - e, p[2]), f(p[0], p[1], p[2] + e) - f(p[0], p[1], p[2] - e)]); });
  return { pos, nr, tris: idx };
}

/* ---------- half-edge quadric reduction: keeps original vertices, so levels of detail share one buffer ---------- */
export function reduce(pos, tris, target, { lock, nr, nw = 0.004 } = {}) {
  const n = pos.length, Q = new Float64Array(n * 10), adj = Array.from({ length: n }, () => new Set()); let T = tris.map((t) => [...t]); const alive = new Uint8Array(T.length).fill(1);
  const edge = new Map();
  T.forEach((t, i) => { const [a, b, c] = t.map((q) => pos[q]), N = v3.cross(v3.sub(b, a), v3.sub(c, a)), A = v3.len(N) || 1e-12, [x, y, z] = [N[0] / A, N[1] / A, N[2] / A], d = -(x * a[0] + y * a[1] + z * a[2]), w = A * 0.5, q = [x * x, x * y, x * z, x * d, y * y, y * z, y * d, z * z, z * d, d * d]; for (const v of t) { adj[v].add(i); for (let k = 0; k < 10; k++) Q[v * 10 + k] += q[k] * w; } for (let e = 0; e < 3; e++) { const u = t[e], v = t[(e + 1) % 3], k = u < v ? u * n + v : v * n + u; edge.set(k, (edge.get(k) || 0) + 1); } });
  const bd = new Uint8Array(n); for (const [k, c] of edge) if (c === 1) { bd[Math.floor(k / n)] = 1; bd[k % n] = 1; }
  const ver = new Uint32Array(n), heap = []; const less = (a, b) => a[0] < b[0];
  const push = (x) => { let i = heap.push(x) - 1; while (i) { const p = (i - 1) >> 1; if (!less(heap[i], heap[p])) break; [heap[i], heap[p]] = [heap[p], heap[i]]; i = p; } };
  const pop = () => { const r = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && less(heap[c + 1], heap[c])) c++; if (!less(heap[c], heap[i])) break; [heap[i], heap[c]] = [heap[c], heap[i]]; i = c; } } return r; };
  const cost = (u, v) => { const p = pos[v], [x, y, z] = p, o = u * 10, r = v * 10, q = (k) => Q[o + k] + Q[r + k]; const e = q(0) * x * x + 2 * q(1) * x * y + 2 * q(2) * x * z + 2 * q(3) * x + q(4) * y * y + 2 * q(5) * y * z + 2 * q(6) * y + q(7) * z * z + 2 * q(8) * z + q(9); const L = v3.len(v3.sub(pos[u], p)); let s = Math.max(0, e) + L * L * L * 1e-4; if (nr) s += (1 - v3.dot(nr[u], nr[v])) * L * L * nw; return s; };
  // each vertex offers its cheapest legal neighbour; when that collapse turns out illegal the next one is tried
  const cand = (u, skip = 0) => { if (lock?.[u]) return; const nb = new Set(); for (const t of adj[u]) for (const v of T[t]) if (v !== u) nb.add(v); const l = []; for (const v of nb) { if (bd[u] && !bd[v]) continue; l.push([cost(u, v), v]); } if (l.length <= skip) return; l.sort((a, b) => a[0] - b[0]); push([l[skip][0], u, l[skip][1], ver[u], skip]); };
  for (let u = 0; u < n; u++) if (adj[u].size) cand(u); let cnt = T.length;
  while (cnt > target && heap.length) { const [, u, v, r, sk] = pop(); if (r !== ver[u] || !adj[u].size || !adj[v].size) continue; let ok = true, sh = 0; const nu = new Set(), nv = new Set(); for (const t of adj[u]) for (const x of T[t]) nu.add(x); for (const t of adj[v]) for (const x of T[t]) nv.add(x); for (const x of nu) if (nv.has(x) && x !== u && x !== v) sh++; if (sh > 2) { cand(u, sk + 1); continue; }
    for (const t of adj[u]) { const q = T[t]; if (q.includes(v)) continue; const a = q.map((x) => pos[x]), b = q.map((x) => pos[x === u ? v : x]), n0 = v3.cross(v3.sub(a[1], a[0]), v3.sub(a[2], a[0])), n1 = v3.cross(v3.sub(b[1], b[0]), v3.sub(b[2], b[0])); if (v3.dot(n0, n1) < 0.05 * v3.len(n0) * v3.len(n1)) { ok = false; break; } }
    if (!ok) { cand(u, sk + 1); continue; }
    for (const t of [...adj[u]]) { const q = T[t]; if (q.includes(v)) { alive[t] = 0; cnt--; for (const x of q) adj[x].delete(t); } else { q[q.indexOf(u)] = v; adj[v].add(t); } } adj[u].clear(); for (let k = 0; k < 10; k++) Q[v * 10 + k] += Q[u * 10 + k]; const re = new Set([v]); for (const t of adj[v]) for (const x of T[t]) re.add(x); for (const x of re) { ver[x]++; cand(x); } }
  return T.filter((_, i) => alive[i]);
}

/* ---------- visibility and ambient occlusion from many directions ---------- */
export function occlusion(pos, nr, tris, dirs = 90, R = 420) {
  const n = pos.length, ao = new Float32Array(n), wt = new Float32Array(n), seen = new Uint16Array(n); const zb = new Float32Array(R * R); let c = [0, 0, 0]; const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const p of pos) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], p[k]); hi[k] = Math.max(hi[k], p[k]); } c = lo.map((x, k) => (x + hi[k]) / 2); const rad = v3.len(v3.sub(hi, c)) * 1.02, s = (R / 2 - 1) / rad, X = new Float32Array(n), Y = new Float32Array(n), Z = new Float32Array(n);
  for (let q = 0; q < dirs; q++) { const y = 1 - (2 * (q + 0.5)) / dirs, r = Math.sqrt(1 - y * y), a = q * 2.399963, d = [r * Math.cos(a), y, r * Math.sin(a)], u = v3.nrm(v3.cross(d, Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])), v = v3.cross(d, u); for (let i = 0; i < n; i++) { const p = v3.sub(pos[i], c); X[i] = v3.dot(p, u) * s + R / 2; Y[i] = v3.dot(p, v) * s + R / 2; Z[i] = v3.dot(p, d); } zb.fill(-1e9);
    for (const [i, j, k] of tris) { const x0 = X[i], y0 = Y[i], x1 = X[j], y1 = Y[j], x2 = X[k], y2 = Y[k], ar = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0); if (Math.abs(ar) < 1e-9) continue; const a0 = Math.max(0, Math.ceil(Math.min(x0, x1, x2) - 0.5)), a1 = Math.min(R - 1, Math.floor(Math.max(x0, x1, x2) + 0.5)), b0 = Math.max(0, Math.ceil(Math.min(y0, y1, y2) - 0.5)), b1 = Math.min(R - 1, Math.floor(Math.max(y0, y1, y2) + 0.5)); for (let yy = b0; yy <= b1; yy++) for (let xx = a0; xx <= a1; xx++) { const w1 = ((xx - x0) * (y2 - y0) - (x2 - x0) * (yy - y0)) / ar, w2 = ((x1 - x0) * (yy - y0) - (xx - x0) * (y1 - y0)) / ar, w0 = 1 - w1 - w2; if (w0 < -0.01 || w1 < -0.01 || w2 < -0.01) continue; const z = Z[i] * w0 + Z[j] * w1 + Z[k] * w2, o = xx + yy * R; if (z > zb[o]) zb[o] = z; } }
    const bias = 1.6 / s; for (let i = 0; i < n; i++) { const m = nr[i][0] * d[0] + nr[i][1] * d[1] + nr[i][2] * d[2]; const o = clamp(Math.round(X[i]), 0, R - 1) + clamp(Math.round(Y[i]), 0, R - 1) * R, vis = Z[i] > zb[o] - bias - (m > 0 ? 0 : 0.002); if (vis && m > -0.25) seen[i]++; if (m > 0.05) { const w = m * (0.65 + 0.35 * d[1]); wt[i] += w; if (vis) ao[i] += w; } } }
  for (let i = 0; i < n; i++) ao[i] = wt[i] ? ao[i] / wt[i] : 0; return { ao, seen };
}
