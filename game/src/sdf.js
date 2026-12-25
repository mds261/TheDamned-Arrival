// Characters are sculpted from signed-distance primitives fixed to bones, meshed with surface nets, then skinned.
import * as THREE from 'three';
import { V, clamp, noise2 } from './util.js';
export const BN = ['hips', 'spine', 'chest', 'neck', 'head', 'jaw', 'armL', 'foreL', 'handL', 'armR', 'foreR', 'handR', 'thighL', 'shinL', 'footL', 'thighR', 'shinR', 'footR'];
export const BI = Object.fromEntries(BN.map((n, i) => [n, i]));
const PAR = [-1, 0, 1, 2, 3, 4, 2, 6, 7, 2, 9, 10, 0, 12, 13, 0, 15, 16];

export function makeBones(p) {
  const pos = [[0, p.ul + p.ll + .1, 0], [0, .1, 0], [0, .19, 0], [0, p.neck || .25, p.neckZ || 0], [0, .085, .02], [0, .035, .02],
    [p.sh, .165, 0], [0, -p.ua, 0], [0, -p.fa, 0], [-p.sh, .165, 0], [0, -p.ua, 0], [0, -p.fa, 0],
    [p.hw, -.02, 0], [0, -p.ul, 0], [0, -p.ll, 0], [-p.hw, -.02, 0], [0, -p.ul, 0], [0, -p.ll, 0]];
  const bones = BN.map((n, i) => { const b = new THREE.Bone(); b.name = n; b.position.set(...pos[i]); return b; });
  PAR.forEach((q, i) => { if (q >= 0) bones[q].add(bones[i]); });
  bones[6].rotation.z = .75; bones[9].rotation.z = -.75; bones[12].rotation.z = .12; bones[15].rotation.z = -.12; bones[14].rotation.z = -.12; bones[17].rotation.z = .12;
  bones[0].updateMatrixWorld(true);
  return bones;
}
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };

function prep(bones, list) {
  return list.map(q => {
    const M = bones[BI[q.b]].matrixWorld, o = { bone: BI[q.b], k: q.k ?? .04, sub: !!q.sub, col: new THREE.Color(q.c ?? 0x888888), m: q.m || [.7, 0, 0, 0] };
    if (q.r2 !== undefined || q.to) {
      const a = V(...q.at).applyMatrix4(M), b = V(...q.to).applyMatrix4(M); o.t = 0; o.a = a; o.d = b.clone().sub(a); o.dd = o.d.lengthSq() || 1e-6; o.ra = q.r; o.rb = q.r2 ?? q.r; o.pad = Math.max(o.ra, o.rb); o.pts = [a, b];
    } else {
      o.t = 1; const L = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...(q.rot || [0, 0, 0]))).setPosition(...q.at); const W = M.clone().multiply(L); o.i = W.clone().invert().elements; o.R = q.r; o.pad = Math.max(...q.r); o.pts = [V().setFromMatrixPosition(W)];
    }
    return o;
  });
}
function dPrim(o, x, y, z) {
  if (o.t === 0) { const a = o.a, d = o.d, px = x - a.x, py = y - a.y, pz = z - a.z; let t = (px * d.x + py * d.y + pz * d.z) / o.dd; t = t < 0 ? 0 : t > 1 ? 1 : t; const qx = px - d.x * t, qy = py - d.y * t, qz = pz - d.z * t; return Math.sqrt(qx * qx + qy * qy + qz * qz) - (o.ra + (o.rb - o.ra) * t); }
  const e = o.i, R = o.R; const lx = (e[0] * x + e[4] * y + e[8] * z + e[12]), ly = (e[1] * x + e[5] * y + e[9] * z + e[13]), lz = (e[2] * x + e[6] * y + e[10] * z + e[14]);
  const a = lx / R[0], b = ly / R[1], c = lz / R[2], k0 = Math.sqrt(a * a + b * b + c * c); const a2 = a / R[0], b2 = b / R[1], c2 = c / R[2], k1 = Math.sqrt(a2 * a2 + b2 * b2 + c2 * c2); return k1 < 1e-6 ? -Math.min(...R) : k0 * (k0 - 1) / k1;
}
export function sculpt(bones, list, h, disp) {
  const P = prep(bones, list), bb = new THREE.Box3();
  for (const o of P) if (!o.sub) for (const q of o.pts) { bb.expandByPoint(V(q.x - o.pad, q.y - o.pad, q.z - o.pad)); bb.expandByPoint(V(q.x + o.pad, q.y + o.pad, q.z + o.pad)); }
  bb.expandByScalar(h * 2.5); const s = bb.getSize(V()), nx = Math.ceil(s.x / h), ny = Math.ceil(s.y / h), nz = Math.ceil(s.z / h), F = new Float32Array(nx * ny * nz), id = (i, j, k) => i + nx * (j + ny * k);
  const field = (x, y, z) => { let d = 1e3; for (const o of P) { const e = dPrim(o, x, y, z); if (o.sub) { const k = o.k, g = Math.max(k - Math.abs(d + e), 0) / k; d = Math.max(d, -e) + g * g * k * .25; } else d = e > d + o.k ? d : smin(d, e, o.k); } return disp && d < .08 ? d + disp(x, y, z) : d; };
  // coarse skip: distances let us jump over empty space
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx;) { const d = field(bb.min.x + i * h, bb.min.y + j * h, bb.min.z + k * h); F[id(i, j, k)] = d; let n = d > .12 ? Math.max(1, Math.floor(d * .6 / h)) : 1; for (let q = 1; q < n && i + q < nx; q++) F[id(i + q, j, k)] = d - q * h * .5; i += n; }
  const vi = new Int32Array(nx * ny * nz).fill(-1), pos = [], idx = [];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let m = 0, c = 0, sx = 0, sy = 0, sz = 0; const g = []; for (let q = 0; q < 8; q++) { const v = F[id(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]; g.push(v); if (v < 0) m |= 1 << q; }
    if (m === 0 || m === 255) continue;
    for (let q = 0; q < 8; q++) for (let ax = 1; ax < 8; ax <<= 1) if (!(q & ax)) { const r = q | ax; if ((g[q] < 0) !== (g[r] < 0)) { const t = g[q] / (g[q] - g[r]); sx += (q & 1) + (ax === 1 ? t : 0); sy += (q >> 1 & 1) + (ax === 2 ? t : 0); sz += (q >> 2) + (ax === 4 ? t : 0); c++; } }
    vi[id(i, j, k)] = pos.length / 3; pos.push(bb.min.x + (i + sx / c) * h, bb.min.y + (j + sy / c) * h, bb.min.z + (k + sz / c) * h);
  }
  const quad = (a, b, c, d, f) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; f ? idx.push(a, b, c, a, c, d) : idx.push(a, c, b, a, d, c); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const v = F[id(i, j, k)] < 0;
    if (v !== F[id(i + 1, j, k)] < 0) quad(vi[id(i, j - 1, k - 1)], vi[id(i, j, k - 1)], vi[id(i, j, k)], vi[id(i, j - 1, k)], v);
    if (v !== F[id(i, j + 1, k)] < 0) quad(vi[id(i - 1, j, k - 1)], vi[id(i - 1, j, k)], vi[id(i, j, k)], vi[id(i, j, k - 1)], v);
    if (v !== F[id(i, j, k + 1)] < 0) quad(vi[id(i - 1, j - 1, k)], vi[id(i, j - 1, k)], vi[id(i, j, k)], vi[id(i - 1, j, k)], v);
  }
  const n = pos.length / 3, col = new Float32Array(n * 3), mat = new Float32Array(n * 4), si = new Uint8Array(n * 4), sw = new Float32Array(n * 4), S = P.filter(o => !o.sub);
  for (let v = 0; v < n; v++) {
    const x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2], bd = new Float32Array(18).fill(9); let dm = 9; const ds = [];
    for (const o of S) { const d = dPrim(o, x, y, z); ds.push(d); if (d < bd[o.bone]) bd[o.bone] = d; if (d < dm) dm = d; }
    let r = 0, g = 0, b = 0, w = 0; const mm = [0, 0, 0, 0]; S.forEach((o, i) => { const q = Math.exp(-(ds[i] - dm) / .006); if (q < .001) return; r += o.col.r * q; g += o.col.g * q; b += o.col.b * q; for (let e = 0; e < 4; e++) mm[e] += (o.m[e] || 0) * q; w += q; });
    const nz2 = .72 + .5 * noise2(x * 17 + z * 13 + 40, y * 15 + z * 7 + 40); col[v * 3] = r / w * nz2; col[v * 3 + 1] = g / w * nz2; col[v * 3 + 2] = b / w * nz2; for (let e = 0; e < 4; e++) mat[v * 4 + e] = mm[e] / w;
    const o = [...bd.keys()].sort((a, b) => bd[a] - bd[b]).slice(0, 4), ww = o.map(i => Math.exp(-(bd[i] - dm) / .028)), t = ww.reduce((a, b) => a + b); o.forEach((i, e) => { si[v * 4 + e] = i; sw[v * 4 + e] = ww[e] / t; });
  }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G.computeVertexNormals();
  G.setAttribute('color', new THREE.BufferAttribute(col, 3)); G.setAttribute('aMat', new THREE.BufferAttribute(mat, 4)); G.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); G.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
  return G;
}
// Rigid detail (claws, teeth, plates, buckles) bound to one bone; `wfn` can blend it over several.
export function rigid(bones, geo, bone, { at = [0, 0, 0], rot = [0, 0, 0], sc = [1, 1, 1], c = 0x888888, m = [.6, 0, 0, 0], wfn } = {}) {
  const g = geo.index ? geo.clone() : geo.clone().setIndex([...Array(geo.attributes.position.count).keys()]); g.deleteAttribute('uv'); if (typeof sc === 'number') sc = [sc, sc, sc];
  g.applyMatrix4(new THREE.Matrix4().compose(V(...at), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), V(...sc)));
  const n = g.attributes.position.count, C = new THREE.Color(c), col = new Float32Array(n * 3), mat = new Float32Array(n * 4), si = new Uint8Array(n * 4), sw = new Float32Array(n * 4), p = g.attributes.position;
  for (let i = 0; i < n; i++) { col.set([C.r, C.g, C.b], i * 3); mat.set([m[0], m[1], m[2] || 0, m[3] || 0], i * 4); si[i * 4] = BI[bone]; sw[i * 4] = 1; if (wfn) { const r = wfn(p.getX(i), p.getY(i), p.getZ(i)); r.w.forEach(([b, w], e) => { si[i * 4 + e] = BI[b]; sw[i * 4 + e] = w; }); if (r.f !== undefined) mat[i * 4 + 3] = r.f; if (r.c) col.set(r.c, i * 3); } }
  g.applyMatrix4(bones[BI[bone]].matrixWorld);
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('aMat', new THREE.BufferAttribute(mat, 4)); g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
  return g;
}
// Torn cloth ring: strips hanging from a bone, following the thighs, fluttering in the shader.
export function cloth(bones, { bone = 'hips', y = 0, rx = .16, rz = .12, len = .6, n = 9, from = 0, to = Math.PI * 2, flare = .25, c = 0x222222, seed = 1, legs = .75, flutter = 1, z0 = 0, jag = .35 }) {
  const pos = [], idx = [], W = [], C = new THREE.Color(c), N = n * 4, rows = 7; let s = seed * 99; const R = () => { s = (s * 16807 + 7) % 2147483647; return s / 2147483647; };
  const lens = Array.from({ length: N + 1 }, (_, i) => len * (1 - jag * R()) * (i % 4 === 0 ? .72 : 1));
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= N; i++) { const a = from + (to - from) * i / N, t = j / rows, L = lens[i] * t, f = 1 + flare * t + .06 * Math.sin(i * 1.9) * t; pos.push(Math.sin(a) * rx * f, y - L, z0 + Math.cos(a) * rz * f); W.push([Math.sin(a), t]); }
  for (let j = 0; j < rows; j++) for (let i = 0; i < N; i++) { if (j > 2 && i % 4 === 3 && R() < .75) continue; const a = i + j * (N + 1); idx.push(a, a + N + 1, a + 1, a + 1, a + N + 1, a + N + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); let q = 0;
  return rigid(bones, g, bone, { c, m: [.9, 0, 0, 0], wfn: () => { const [x, t] = W[q++], l = legs * clamp(t * 1.6) * .9, L = clamp(.5 + x * 1.2), sh = .55 + .45 * (1 - t) + .15 * Math.sin(q * 2.1); return { w: legs ? [[bone, 1 - l], ['thighL', l * L], ['thighR', l * (1 - L)]] : [[bone, 1]], f: t * t * .09 * flutter, c: [C.r * sh, C.g * sh, C.b * sh] }; } });
}
export function merge(list) {
  let nv = 0, ni = 0; for (const g of list) { nv += g.attributes.position.count; ni += g.index.count; }
  const G = new THREE.BufferGeometry(), A = { position: [3, Float32Array], normal: [3, Float32Array], color: [3, Float32Array], aMat: [4, Float32Array], skinIndex: [4, Uint8Array], skinWeight: [4, Float32Array] }, I = new Uint32Array(ni);
  for (const k in A) { const a = new A[k][1](nv * A[k][0]); let o = 0; for (const g of list) { a.set(g.attributes[k].array, o); o += g.attributes[k].array.length; } G.setAttribute(k, new THREE.BufferAttribute(a, A[k][0])); }
  let o = 0, b = 0; for (const g of list) { const a = g.index.array; for (let i = 0; i < a.length; i++) I[o++] = a[i] + b; b += g.attributes.position.count; } G.setIndex(new THREE.BufferAttribute(I, 1)); return G;
}
