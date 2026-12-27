// node tools/slim-props.mjs : thins the Poly Haven props in assets/models so a street full of them stays cheap.
// Vertices on texture seams are kept, so the original texture maps still fit.
import fs from 'node:fs';
import { reduce } from './actors/lib.mjs';
const D = new URL('../assets/models/', import.meta.url), TARGET = { concrete_road_barrier: 0.045, fire_hydrant: 0.12, wooden_military_crate: 0.35, metal_trash_can: 0.4, trashbag: 0.4, wooden_crate_01: 0.5, covered_car: 0.4, dead_tree_trunk: 0.03 };
for (const [n, k] of Object.entries(TARGET)) {
  const f = new URL(`${n}/${n}_1k.gltf`, D), g = JSON.parse(fs.readFileSync(f)), bin = fs.readFileSync(new URL(`${n}/${g.buffers[0].uri}`, D)); if (g.asset.extras?.slim) { console.log(n, 'already thinned'); continue; }
  const W = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }, T = { 5126: Float32Array, 5123: Uint16Array, 5125: Uint32Array }, read = (i) => { const a = g.accessors[i], v = g.bufferViews[a.bufferView], w = W[a.type], A = T[a.componentType], o = (v.byteOffset || 0) + (a.byteOffset || 0); if (v.byteStride && v.byteStride !== w * A.BYTES_PER_ELEMENT) throw Error('interleaved'); return { w, d: new A(bin.buffer.slice(bin.byteOffset + o, bin.byteOffset + o + a.count * w * A.BYTES_PER_ELEMENT)) }; };
  const out = [], views = [], acc = []; let off = 0; const emit = (arr, type, target, mm) => { const b = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength); views.push({ buffer: 0, byteOffset: off, byteLength: b.length, target }); out.push(b); off += b.length; const pad = (4 - (off % 4)) % 4; if (pad) { out.push(Buffer.alloc(pad)); off += pad; } const w = W[type], q = { bufferView: views.length - 1, componentType: arr instanceof Float32Array ? 5126 : arr instanceof Uint16Array ? 5123 : 5125, count: arr.length / w, type }; if (mm) { q.min = [0, 1, 2].map((c) => { let m = 1e9; for (let i = c; i < arr.length; i += 3) m = Math.min(m, arr[i]); return m; }); q.max = [0, 1, 2].map((c) => { let m = -1e9; for (let i = c; i < arr.length; i += 3) m = Math.max(m, arr[i]); return m; }); } acc.push(q); return acc.length - 1; };
  let a0 = 0, a1 = 0; const done = {};
  for (const m of g.meshes) for (const p of m.primitives) {
    const key = [p.indices, p.attributes.POSITION].join(); if (!done[key]) {
      const at = Object.fromEntries(Object.entries(p.attributes).map(([q, i]) => [q, read(i)])), I = read(p.indices).d, P = at.POSITION.d, pos = [], nr = []; for (let i = 0; i < P.length; i += 3) { pos.push([P[i], P[i + 1], P[i + 2]]); nr.push([at.NORMAL.d[i], at.NORMAL.d[i + 1], at.NORMAL.d[i + 2]]); }
      let tr = []; for (let i = 0; i < I.length; i += 3) tr.push([I[i], I[i + 1], I[i + 2]]); a0 += tr.length;
      if (tr.length > 900) { const e = new Map(); for (const t of tr) for (let q = 0; q < 3; q++) { const u = t[q], v = t[(q + 1) % 3], h = Math.min(u, v) * pos.length + Math.max(u, v); e.set(h, (e.get(h) || 0) + 1); } const lock = new Uint8Array(pos.length); for (const [h, c] of e) if (c === 1) { lock[Math.floor(h / pos.length)] = 1; lock[h % pos.length] = 1; } tr = reduce(pos, tr, Math.max(300, Math.round(tr.length * k)), { lock, nr, nw: 0.02 }); }
      a1 += tr.length; const map = new Int32Array(pos.length).fill(-1), used = []; for (const t of tr) for (const v of t) if (map[v] < 0) { map[v] = used.length; used.push(v); }
      const attributes = {}; for (const [q, { w, d }] of Object.entries(at)) { const o = new d.constructor(used.length * w); used.forEach((v, i) => { for (let c = 0; c < w; c++) o[i * w + c] = d[v * w + c]; }); attributes[q] = emit(o, Object.keys(W).find((x) => W[x] === w), 34962, q === 'POSITION'); }
      const ix = (used.length < 65536 ? Uint16Array : Uint32Array).from(tr.flatMap((t) => t.map((v) => map[v]))); done[key] = { attributes, indices: emit(ix, 'SCALAR', 34963) };
    }
    Object.assign(p, done[key]);
  }
  g.bufferViews = views; g.accessors = acc; g.buffers[0].byteLength = off; g.asset.extras = { slim: k }; fs.writeFileSync(new URL(`${n}/${g.buffers[0].uri}`, D), Buffer.concat(out)); fs.writeFileSync(f, JSON.stringify(g)); console.log(n, a0, '->', a1, (off / 1024 | 0) + ' KB');
}
