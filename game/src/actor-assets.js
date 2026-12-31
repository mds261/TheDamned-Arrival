// Loads the sculpted character meshes and skin textures. Script tags keep the game playable from file://.
import * as THREE from 'three';

const raw = new Map(), waiting = new Map();
globalThis.ACTOR = (name, head, data) => { raw.set(name, { head, data }); waiting.get(name)?.(); };
export const ACTOR_ROOT = 'game/assets/actors';
const asked = new Map();
// One request per file. A failed file is tried once more before giving up.
function fetchScript(name, root) {
  if (raw.has(name)) return Promise.resolve();
  if (!asked.has(name)) asked.set(name, request(name, root).catch(() => request(name, root)).catch((e) => { asked.delete(name); throw e; }));
  return asked.get(name);
}
const SHEETS = ['human_c', 'human_h', 'vamp_c', 'vamp_h', 'hero_c', 'hero_h', 'hero_n', 'mara_c', 'mara_h', 'mara_n', 'cole_c', 'cole_h', 'cole_n', 'thrall_c', 'thrall_h', 'thrall_n', 'ripper_c', 'ripper_h', 'ripper_n', 'stalker_c', 'stalker_h', 'stalker_n', 'brute_c', 'brute_h', 'brute_n', 'detail'];
// The low preset draws skins at 1024, so it downloads them at that size: about a quarter of the data.
export const fetchSkins = (size = 2048, root = ACTOR_ROOT) => SHEETS.map((n) => fetchScript('tex_' + n, size < 2048 && n !== 'detail' ? root + '/1k' : root));
function request(name, root) {
  return new Promise((ok, no) => { waiting.set(name, ok); const s = document.createElement('script'); s.src = `${root}/${name}.js`; s.onerror = () => no(new Error('Missing character file ' + name)); s.onload = () => s.remove(); document.head.append(s); });
}
const bytes = (b) => { const s = atob(b), o = new Uint8Array(s.length); for (let i = 0; i < o.length; i++) o[i] = s.charCodeAt(i); return o; };
async function picture(name) { const im = new Image(); const { data } = raw.get(name); im.src = `data:image/${data.startsWith('/9j') ? 'jpeg' : 'webp'};base64,` + data; await im.decode(); raw.delete(name); return im; }

export const tex = {};
export async function loadActorTextures(root = ACTOR_ROOT, size = 2048, meter) {
  await Promise.all(fetchSkins(size, root));
  const decoded = meter?.time('skinDecodeMs');
  for (const n of SHEETS) await sheet(n, size);
  decoded?.();
}
// a character that only one map needs: his mesh and his own pictures, fetched when that map is
export async function summon(name, size = 2048, root = ACTOR_ROOT) {
  await Promise.all([loadActor(name, root), ...['_c', '_h', '_n'].map((s) => fetchScript('tex_' + name + s, size < 2048 ? root + '/1k' : root))]);
  for (const s of ['_c', '_h', '_n']) if (!tex[name + s]) await sheet(name + s, size);
}
async function sheet(n, size) {
  const im = await picture('tex_' + n);
  if (n === 'detail') { const w = im.width, l = im.height / w, c = document.createElement('canvas'); c.width = w; c.height = im.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0); const s = x.getImageData(0, 0, w, im.height).data, d = new Uint8Array(s.length), str = [5, 3.2, 4.5, 4, 6, 3]; // R albedo, G roughness, BA surface slope
    for (let q = 0; q < l; q++) for (let y = 0; y < w; y++) for (let i = 0; i < w; i++) { const at = (u, v) => s[((q * w + ((v + w) % w)) * w + ((u + w) % w)) * 4 + 1], o = ((q * w + y) * w + i) * 4; d[o] = s[o]; d[o + 1] = s[o + 2]; d[o + 2] = Math.max(0, Math.min(255, 128 + (at(i - 1, y) - at(i + 1, y)) * str[q] * 0.5)); d[o + 3] = Math.max(0, Math.min(255, 128 + (at(i, y - 1) - at(i, y + 1)) * str[q] * 0.5)); }
    const t = new THREE.DataArrayTexture(d, w, w, l); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; tex.detail = t; return; }
  let src = im; if (size < im.width) { const c = document.createElement('canvas'); c.width = c.height = size; c.getContext('2d').drawImage(im, 0, 0, size, size); src = c; }
  const t = new THREE.Texture(src); if (n.endsWith('_c')) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true; tex[n] = t;
}
const cache = new Map();
export const loadActor = (name, root = ACTOR_ROOT) => fetchScript(name, root);
export function actor(name) {
  if (cache.has(name)) return cache.get(name);
  const { head: H, data } = raw.get(name), B = bytes(data).buffer; raw.delete(name); let o = 0;
  const take = (T, n) => { const a = new T(B, o, n); o += Math.ceil((n * T.BYTES_PER_ELEMENT) / 4) * 4; return a; };
  const n = H.n, q = take(Uint16Array, n * 4), nn = take(Int8Array, n * 4), uv = take(Uint16Array, n * 2), si = take(Uint8Array, n * 4), sw = take(Uint8Array, n * 4), c = take(Uint8Array, n * 4), m = take(Uint8Array, n * 4), idx = H.idx.map((k) => take(Uint16Array, k));
  const p = new Float32Array(n * 3); for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) p[i * 3 + k] = H.lo[k] + q[i * 4 + k] * H.sc;
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nn, 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2, true)); g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4, true)); g.setAttribute('aCol', new THREE.BufferAttribute(c, 4, true)); g.setAttribute('aMat', new THREE.BufferAttribute(m, 4, true));
  const all = new Uint16Array(idx.reduce((a, x) => a + x.length, 0)), lod = []; let at = 0; for (const x of idx) { all.set(x, at); lod.push([at, x.length]); at += x.length; } g.setIndex(new THREE.BufferAttribute(all, 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, H.h / 2, 0), H.h);
  const inv = H.bind.map((r) => new THREE.Matrix4().set(r[0], r[3], r[6], r[9], r[1], r[4], r[7], r[10], r[2], r[5], r[8], r[11], 0, 0, 0, 1).invert());
  const A = { g, lod, inv, off: H.off, h: H.h, skin: H.skin, bind: H.bind, names: H.names, up: H.up, dir: H.dir }; cache.set(name, A); return A;
}
