import { nightfall } from './nightfall.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import * as THREE from 'three';
import { outskirts } from './outskirts.js';
import { V, clamp, lerp, rng, noise2, dist2 } from './util.js';
import { Batch, MAT, groundMat, U, flat } from './gfx.js';
import { bake, charMaterial } from './characters.js';
import * as city from './city.js';
import { dress, flameMesh } from './dressing.js';
import { sacGeo } from './kit.js';
import { staging } from './staging.js';

const PI = Math.PI;
// [x, z, turn, what is inside]
export const CACHES = [
  [74.6, 5.7, 3.14, { rounds: 24, shells: 8, medkit: 1 }], // the way into the metro
  [116, 5.7, 3.14, { rounds: 30, shells: 8, medkit: 1, bottle: 1 }], // before the Matriarch
  [-32.6, -22.5, 0, { shells: 10, rounds: 16, medkit: 1, bottle: 1 }], // the courtyard gate
  [3.6, -85.5, 0, { rounds: 30, shells: 10, medkit: 2, bottle: 1 }], // the cathedral steps
  [-9.5, -107.5, 1.57, { rounds: 24, shells: 8, medkit: 1 }], // inside the nave
  [34.5, -22.5, 0, { shells: 6, rounds: 18, medkit: 1 }], // the garden seal
  [-33, 40.3, 3.14, { shells: 6, rounds: 18, medkit: 1 }], // the camp seal
  [-101, -5.4, 0, { shells: 6, rounds: 18, medkit: 1 }] // the bridge seal
];
// the badge over a case: what is mostly inside it
let lootLook;
function markLoot(g, type, zone, T) {
  lootLook ||= { band: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.3, 1.3, .22) }), strap: new THREE.MeshStandardMaterial({ color: 0x14201f, roughness: .6, metalness: .5 }), badge: {} };
  const kind = zone === 'med' ? 'med' : zone === 'fuel' ? 'fuel' : type === 'ammo' ? 'ammo' : 'box';
  const badge = (lootLook.badge[kind] ||= badgeMaterial(kind)), trim = [];
  const add = (m, w, h, d, x, y, z) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.position.set(x, y, z); g.add(q); return q; };
  const [w, h, d] = T;
  if (type === 'locker') for (const y of [.5, 1.3]) trim.push(add(lootLook.band, w + .07, .045, .47, 0, y, 0));
  else {
    trim.push(add(lootLook.band, w + .07, .032, d + .07, 0, h * .72, 0));
    for (const s of [-.3, .3]) add(lootLook.strap, .05, h * .76, d + .045, s * w, h * .38, 0);
  }
  const mark = new THREE.Sprite(badge), my = type === 'locker' ? 2.05 : h + .42;
  mark.scale.setScalar(.34);
  mark.position.y = my;
  g.add(mark);
  return { mark, my, trim };
}
function badgeMaterial(kind) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d');
  x.beginPath(); x.moveTo(64, 4); x.lineTo(124, 64); x.lineTo(64, 124); x.lineTo(4, 64); x.closePath();
  x.fillStyle = 'rgba(8,24,24,.9)'; x.fill(); x.lineWidth = 7; x.strokeStyle = '#ffb83a'; x.stroke();
  x.fillStyle = '#ffd98a';
  if (kind === 'med') { x.fillRect(54, 34, 20, 60); x.fillRect(34, 54, 60, 20); }
  else if (kind === 'ammo') for (const u of [42, 64, 86]) { x.fillRect(u - 8, 56, 16, 36); x.beginPath(); x.moveTo(u - 8, 56); x.quadraticCurveTo(u - 7, 36, u, 32); x.quadraticCurveTo(u + 7, 36, u + 8, 56); x.fill(); }
  else if (kind === 'fuel') { x.beginPath(); x.moveTo(64, 30); x.bezierCurveTo(98, 72, 90, 96, 64, 96); x.bezierCurveTo(38, 96, 30, 72, 64, 30); x.fill(); }
  else { x.fillRect(38, 56, 52, 34); x.fillRect(34, 42, 60, 10); x.fillStyle = '#0c2020'; x.fillRect(58, 56, 12, 12); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = 'srgb';
  return new THREE.SpriteMaterial({ map: t, depthWrite: false, toneMapped: false, fog: false });
}
function veinTex() {
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const x = c.getContext('2d');
  let s = 17; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  x.fillStyle = '#1c1c1c'; x.fillRect(0, 0, 512, 512); x.lineCap = 'round';
  const grow = (X, Y, a, w) => {
    for (let k = 0; k < 9 && w > .7; k++) {
      const nx = X + Math.cos(a) * 17, ny = Y + Math.sin(a) * 17;
      x.strokeStyle = `rgba(255,255,255,${.25 + w / 14})`; x.lineWidth = w;
      for (const ox of [-512, 0, 512]) { x.beginPath(); x.moveTo(X + ox, Y); x.lineTo(nx + ox, ny); x.stroke(); }
      X = nx; Y = ny; a += (r() - .5) * 1.1; w *= .86;
      if (r() < .2) grow(X, Y, a + (r() < .5 ? -1 : 1), w * .7);
    }
  };
  for (let i = 0; i < 26; i++) grow(r() * 512, r() * 512, r() * 7, 4 + r() * 5);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2); return t;
}
// What is left on a pharmacy shelf: a few bottles, a pair of jars, or a carton with its label.
function stock(B, x, y, z, w, h, c, ry) {
  const kind = (Math.round(w * 100) + Math.round(h * 100)) % 3;
  if (kind === 0)
    for (let j = 0; j < 3; j++) {
      const u = x + (j - 1) * .11, v = z + (j % 2 ? .07 : -.03), t = h * (j % 2 ? .62 : .78);
      B.geo('paint', new THREE.CylinderGeometry(.042, .046, t, 8), u, y + t / 2, v, { c });
      B.geo('paint', new THREE.CylinderGeometry(.018, .03, .05, 6), u, y + t + .025, v, { c });
      B.geo('dark', new THREE.CylinderGeometry(.021, .021, .025, 6), u, y + t + .06, v, { c: 0xb0aa9a });
    }
  else if (kind === 1)
    for (const j of [-1, 1]) {
      const t = h * .6;
      B.geo('glass', new THREE.CylinderGeometry(.07, .07, t, 10), x + j * .085, y + t / 2, z, { c: 0xffffff });
      B.geo('sheet', new THREE.CylinderGeometry(.072, .072, t * .45, 10, 1, true), x + j * .085, y + t * .45, z, { c });
      B.geo('metal', new THREE.CylinderGeometry(.075, .075, .03, 10), x + j * .085, y + t + .015, z, { c: 0x8a867a });
    }
  else {
    B.box('sheet', x, y, z, w, h * .85, .17, 0x7c6e54, ry);
    B.box('sheet', x, y + h * .28, z, w + .006, h * .3, .176, c, ry);
    B.box('sheet', x, y + h * .38, z, w * .55, h * .1, .182, 0xb4ae9e, ry);
  }
}
export class World {
  constructor(gfx) { this.id = 'city'; this.g = gfx; this.scene = gfx.scene; this.cols = []; this.hash = new Map(); this.B = new Batch(gfx.scene); this.R = rng(1897); this.fx = []; this.loot = []; this.grass = []; this.climbs = []; this.sacs = []; this.roofs = []; this.bodies = []; this.dyn = []; this.props = {}; this.notes = []; this.cones = []; this.halos = []; this.flames = []; this.sirens = []; this.roofLine = []; }
  tick(t) { for (const [l, k] of this.sirens) l.i = 90 * Math.pow(Math.max(0, Math.sin(t * 7 + k * PI)), 6); }
  /* ---------- collision ---------- */
  col(x, z, w, d, y1 = 4, o = {}) { const c = { x, z, hw: w / 2, hd: d / 2, y0: o.y0 || 0, y1, rot: o.rot || 0, cs: Math.cos(o.rot || 0), sn: Math.sin(o.rot || 0), on: true, thin: !!o.thin, o }; this.cols.push(c); this.reg(c); return c; }
  reg(c) { const r = Math.abs(c.hw * c.cs) + Math.abs(c.hd * c.sn) + 1, s = Math.abs(c.hw * c.sn) + Math.abs(c.hd * c.cs) + 1; for (let i = Math.floor((c.x - r) / 8); i <= Math.floor((c.x + r) / 8); i++) for (let j = Math.floor((c.z - s) / 8); j <= Math.floor((c.z + s) / 8); j++) { const k = i * 1000 + j; let a = this.hash.get(k); if (!a) this.hash.set(k, a = []); a.push(c); } }
  near(x, z) { return this.hash.get(Math.floor(x / 8) * 1000 + Math.floor(z / 8)) || []; }
  loc(c, x, z) { const dx = x - c.x, dz = z - c.z; return [dx * c.cs - dz * c.sn, dx * c.sn + dz * c.cs]; }
  // push a circle out of walls; anything whose top is within `step` of the feet can be walked onto
  resolve(p, r, step = .45, h = 1.7) { let hit = null; for (let it = 0; it < 2; it++) for (const c of this.near(p.x, p.z)) { if (!c.on || p.y + step >= c.y1 || p.y + h <= c.y0) continue; const [lx, lz] = this.loc(c, p.x, p.z), qx = clamp(lx, -c.hw, c.hw), qz = clamp(lz, -c.hd, c.hd); let dx = lx - qx, dz = lz - qz, d = Math.hypot(dx, dz); if (d >= r) continue; if (d < 1e-5) { const ex = c.hw - Math.abs(lx), ez = c.hd - Math.abs(lz); if (ex < ez) { dx = Math.sign(lx) || 1; dz = 0; d = -ex; } else { dz = Math.sign(lz) || 1; dx = 0; d = -ez; } } else { dx /= d; dz /= d; } const m = r - d; const mx = dx * m, mz = dz * m; p.x += mx * c.cs + mz * c.sn; p.z += -mx * c.sn + mz * c.cs; hit = c; } return hit; }
  floor(x, z, y, r = .2) { let f = x < -61.5 && Math.abs(z) > 9 ? -12 : 0; for (const c of this.near(x, z)) { if (!c.on || c.y1 > y + .5 || c.y1 <= f) continue; const [lx, lz] = this.loc(c, x, z); if (Math.abs(lx) < c.hw + r && Math.abs(lz) < c.hd + r) f = c.y1; } return f; }
  canReach(from, to) {
    return this.ray(V(from.x, from.y + 1, from.z), V(to.x, to.y + 1, to.z), true) >= 1;
  }
  // segment test; returns 0..1 hit fraction or 1
  ray(a, b, thin = false) { let best = 1; const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, L = Math.hypot(dx, dz), n = Math.max(1, Math.ceil(L / 6)), seen = new Set(); this.rayHit = null; for (let i = 0; i <= n; i++) for (const c of this.near(a.x + dx * i / n, a.z + dz * i / n)) { if (!c.on || seen.has(c) || (c.thin && !thin)) continue; seen.add(c); const [ox, oz] = this.loc(c, a.x, a.z), ux = dx * c.cs - dz * c.sn, uz = dx * c.sn + dz * c.cs; let t0 = 0, t1 = best; const ax = (o, u, lo, hi) => { if (Math.abs(u) < 1e-9) return o >= lo && o <= hi; let p = (lo - o) / u, q = (hi - o) / u; if (p > q) [p, q] = [q, p]; t0 = Math.max(t0, p); t1 = Math.min(t1, q); return t0 <= t1; }; if (ax(ox, ux, -c.hw, c.hw) && ax(oz, uz, -c.hd, c.hd) && ax(a.y, dy, c.y0, c.y1) && t0 < best && t0 > 0) { best = t0; this.rayHit = c; } } return best; }
  /* ---------- parts ---------- */
  fire(x, y, z, s = 1, o = {}) { const p = V(x, y, z); this.fx.push({ p, kind: 'fire', s }); if (s > .5) this.fx.push({ p, kind: 'ember', s }); if (o.smoke !== 0 && s > .8) this.fx.push({ p: V(x, y + s, z), kind: 'smoke', s: s * (o.smoke || 1) }); return this.g.light(V(x, y + .8 * s + .3, z), 0xff7a2a, 26 * s * s + 10, 9 + 6 * s, .35); }
  flare(x, z, y = .06) { const p = V(x, y, z); this.fx.push({ p, kind: 'red', s: .69 }); const m = new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(9, 1.15, .23) })); m.position.copy(p); this.scene.add(m); return this.g.light(V(x, y + .34, z), 0xff3011, 16, 8, .36); }
  lamp(x, z, ry, on = 1) { city.lamp(this, x, z, ry, on); }
  // walls: each face gets floors of recessed windows with real trim
  building(...a) { city.building(this, ...a); }
  car(...a) { city.car(this, ...a); }
  truck(x, z, ry, c = 0x4a4d3c) {
    const B = this.B, M = new THREE.Matrix4().makeRotationY(ry).setPosition(x, 0, z), put = (m, g, px, py, pz, col, rx = 0, rz = 0) => { const q = g.clone().applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, 0, rz)).setPosition(px, py, pz)).applyMatrix4(M); B.add(m, q, new THREE.Color(col)); }, bx = (w, h, d) => new THREE.BoxGeometry(w, h, d);
    const hull = (pts, w) => { const s = new THREE.Shape(pts.map(p => new THREE.Vector2(...p))); const e = new THREE.ExtrudeGeometry(s, { depth: w - .1, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 1 }); e.translate(0, 0, -w / 2 + .05); e.rotateY(-PI / 2); const uv = e.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * .3, uv.getY(i) * .3); return e; };
    put('metal', hull([[-3, .8], [-3, 2.5], [-2.6, 2.75], [.6, 2.75], [1.3, 1.95], [2.9, 1.75], [3.1, 1.3], [3.05, .8]], 2.3), 0, 0, 0, c); put('dark', bx(2, .35, 5.6), 0, .62, 0, 0x151614); put('metal', bx(1.1, .5, 1.1), 0, 3, -1, c); put('metal', new THREE.CylinderGeometry(.04, .05, 1.5, 8), 0, 3.1, .2, 0x222222, PI / 2); put('glass', bx(1.9, .55, .04), 0, 2.36, .98, 0xffffff, -.86); put('dark', bx(1.3, .5, .1), 0, 1.35, 3.1, 0x101010); put('dark', bx(2.4, .25, .2), 0, .85, 3.15, 0x1a1a18);
    // Vented rear hatch, step, marker lights and wraparound armour.
    put('metal',bx(2.36,.18,.3),0,.78,-3.11,0x454846);
    put('metal',bx(1.48,1.52,.08),0,1.65,-3.06,0x58594a);
    for (let i=0;i<5;i++) put('dark',bx(1.18,.035,.08),0,1.72+i*.095,-3.115,0x141715);
    for (const side of [-1,1]) {
      put('lit',bx(.22,.088,.045),side*.965,1.05,-3.075,new THREE.Color(1.8,.042,.01));
      put('metal',bx(.05,1.53,.05),side*.71,1.65,-3.125,0x2d332d);
      put('metal',bx(.22,.11,5.86),side*1.2,1.17,0,0x51594f);
      for(let i=0;i<6;i++) put('dark',bx(.025,.057,.052),side*1.215,1.8,-2.05+.172*i,0x1d2120);
    }
    for (const q of [1, -1]) { put('glass', bx(.03, .45, .8), q * 1.17, 2.2, .1, 0xffffff); for (const w of [2.1, -.7, -2]) { put('dark', new THREE.CylinderGeometry(.56, .56, .36, 26), q * 1.05, .56, w, 0x0c0c0c, 0, PI / 2); put('metal', new THREE.CylinderGeometry(.3, .24, .4, 16), q * 1.05, .56, w, c, 0, PI / 2); put('metal', new THREE.CylinderGeometry(.1, .1, .44, 10), q * 1.05, .56, w, 0x2a2c28, 0, PI / 2); for (let i = 0; i < 6; i++) put('metal', new THREE.CylinderGeometry(.022, .022, .42, 5), q * 1.05, .56 + Math.sin(i * 1.047) * .17, w + Math.cos(i * 1.047) * .17, 0x777770, 0, PI / 2); } put('metal', bx(.04, .6, 1.1), q * 1.18, 1.6, -1.6, 0x3c3f32); put('lit', bx(.22, .18, .05), q * .85, 1.45, 3.12, new THREE.Color(.1, .1, .1)); } this.col(x, z, 2.5, 6.3, 2.7, { rot: ry });
  }
  barrier(x, z, ry, red = 1) { const s = this.barS ||= (() => { const p = new THREE.Shape([[-.32, 0], [.32, 0], [.32, .16], [.14, .42], [.1, .95], [-.1, .95], [-.14, .42], [-.32, .16]].map(a => new THREE.Vector2(...a))); const g = new THREE.ExtrudeGeometry(p, { depth: 2.2, bevelEnabled: false }); g.translate(0, 0, -1.1); g.rotateY(PI / 2); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * .3, uv.getY(i) * .3); return g; })(); this.B.geo('concrete', s, x, 0, z, { ry, c: red ? 0xc22a1a : 0xd8d8d4 }); this.col(x, z, 2.2, .5, .95, { rot: ry }); }
  crate(x, z, s = .9, ry = 0, y = 0, c = 0xa89880) { const B = this.B; B.box('wood', x, y, z, s, s, s, c, ry); for (const q of [0, s - .1]) B.box('wood', x, y + q, z, s + .06, .1, s + .06, 0x6e6354, ry); this.col(x, z, s, s, y + s, { rot: ry, y0: y }); }
  barrel(x, z, c = 0x6b3a2a, burn) { this.B.geo('metal', new THREE.CylinderGeometry(.3, .3, .9, 14), x, .45, z, { c }); for (const y of [.02, .3, .6, .88]) this.B.geo('metal', new THREE.TorusGeometry(.3, .018, 5, 16), x, y, z, { rx: PI / 2, c: 0x444444 }); this.col(x, z, .55, .55, .9); if (burn) this.fire(x, .8, z, .62, { smoke: 0 }); }
  rubble(x, z, r, n, mat = 'concrete') {
    const R = this.R;
    for(let i=0;i<n;i++){
      const a = R()*7, d = Math.sqrt(R())*r, s = R.range(.06,.34)*(1.18-d/r*.6);
      const g = new THREE.IcosahedronGeometry(1,0);
      g.scale(s*R.range(.65,1.18),s*.46,s*R.range(.5,.87));
      const c = new THREE.Color(i%6 === 0 ? 0x6e4636 : 0x5e5f5a).multiplyScalar(R.range(.36,.95));
      g.rotateY(R()*7).rotateX(R.range(-.36,.36)).rotateZ(R.range(-.31,.31));
      g.translate(x+Math.cos(a)*d,s*.16,z+Math.sin(a)*d);
      this.B.add(mat,g,c);
    }
  }
  tree(x, z, h = 7) { const R = this.R, B = this.B, br = (p, d, l, r, n) => { const e = p.clone().addScaledVector(d, l), g = new THREE.CylinderGeometry(r * .62, r, l, n > 2 ? 7 : 4), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d); g.applyMatrix4(new THREE.Matrix4().compose(p.clone().lerp(e, .5), q, V(1, 1, 1))); B.add('bark', g, new THREE.Color(0x6a635c)); if (n) for (let i = 0; i < (n > 2 ? 3 : 2); i++) br(e, d.clone().add(V(R.range(-.75, .75), R.range(-.1, .5), R.range(-.75, .75))).normalize(), l * R.range(.6, .8), r * .6, n - 1); }; br(V(x, -.1, z), V(R.range(-.1, .1), 1, R.range(-.1, .1)).normalize(), h * .34, h * .032, 4); this.col(x, z, .45, .45, 5); }
  fenceTex() { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.strokeStyle = '#b5babd'; x.lineWidth = 5; for (let i = -1; i < 3; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64 + 128, 128); x.moveTo(i * 64 + 128, 0); x.lineTo(i * 64, 128); x.stroke(); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = 1000; t.anisotropy = 8; return t; }
  fenceMesh(L, h = 3.2) { this.fMat ||= new THREE.MeshStandardMaterial({ map: this.fenceTex(), alphaTest: .32, side: 2, roughness: .4, metalness: .8, color: 0x9aa2a6 }); this.pMat ||= new THREE.MeshStandardMaterial({ color: 0x6f767a, roughness: .4, metalness: .85 }); const g = new THREE.Group(), pg = new THREE.PlaneGeometry(L, h), uv = pg.attributes.uv; for (let i = 0; i < 4; i++) uv.setXY(i, uv.getX(i) * L / .32, uv.getY(i) * h / .32); const p = new THREE.Mesh(pg, this.fMat); p.position.y = h / 2; p.castShadow = true; g.add(p); const n = Math.max(1, Math.round(L / 3)); for (let i = 0; i <= n; i++) { const q = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, h + .1, 8), this.pMat); q.position.set(-L / 2 + L * i / n, h / 2, 0); q.castShadow = true; const a = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .7, 6), this.pMat); a.position.set(-L / 2 + L * i / n, h + .28, .2); a.rotation.x = .65; g.add(q, a); } for (const y of [.1, h]) { const q = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, L, 6), this.pMat); q.rotation.z = PI / 2; q.position.y = y; g.add(q); } g.add(this.wire(L, h + .45, .22)); return flat(g); }
  wire(L, y, r) { const pts = []; const n = L * 9 | 0; for (let i = 0; i <= n; i++) { const a = i * .9; pts.push(V(-L / 2 + L * i / n, y + Math.sin(a) * r, .25 + Math.cos(a) * r)); } const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n * 2, .011, 3), this.pMat ||= new THREE.MeshStandardMaterial({ color: 0x6f767a, roughness: .4, metalness: .85 })); return m; }
  sign(text, x, y, z, w, h, ry, bg = '#1d3a2c', fg = '#d8d8c8', glow = 0) { const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, 512, c.height); g.strokeStyle = fg; g.lineWidth = 6; g.strokeRect(8, 8, 496, c.height - 16); g.fillStyle = fg; const L = text.split('\n'); g.textAlign = 'center'; g.textBaseline = 'middle'; const fs = Math.min(c.height / L.length * .62, 900 / Math.max(...L.map(l => l.length))); g.font = `700 ${fs}px Condensed,"Arial Narrow",Impact,sans-serif`; L.forEach((l, i) => g.fillText(l, 256, c.height * (i + .5) / L.length)); for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(20,14,10,${Math.random() * .3})`; g.fillRect(Math.random() * 512, Math.random() * c.height, Math.random() * 14, Math.random() * 22); } const t = new THREE.CanvasTexture(c); t.colorSpace = 'srgb'; t.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glow ? new THREE.MeshBasicMaterial({ map: t, side: 2, color: new THREE.Color(glow, glow, glow) }) : new THREE.MeshStandardMaterial({ map: t, roughness: .5, side: 2 })); m.position.set(x, y, z); m.rotation.y = ry; this.scene.add(m); return m; }
  ground(name, x0, z0, x1, z1, o = {}) { const w = x1 - x0, d = z1 - z0, g = new THREE.PlaneGeometry(w, d, 1, 1).rotateX(-PI / 2), m = groundMat(name, o), uv = g.attributes.uv, p = g.attributes.position; g.translate((x0 + x1) / 2, o.y || 0, (z0 + z1) / 2); for (let i = 0; i < 4; i++) uv.setXY(i, p.getX(i) / m.userData.m, -p.getZ(i) / m.userData.m); const q = new THREE.Mesh(g, m); q.receiveShadow = true; q.layers.set(1); this.scene.add(q); }
  addLoot(x, z, zone, type = 'crate', ry = 0, y = 0) { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; const B = (m, w, h, d, px, py, pz, c) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), (this.lm ||= {})[m + c] ||= new THREE.MeshStandardMaterial({ map: MAT[m]?.map, normalMap: MAT[m]?.normalMap, color: c, roughness: .7, metalness: m === 'metal' ? .5 : 0 })); q.position.set(px, py, pz); q.castShadow = q.receiveShadow = true; g.add(q); return q; }; let lid; const T = { crate: [.8, .5, .5], locker: [.6, 1.7, .45], ammo: [.7, .36, .4], bag: [.6, .4, .4], shelf: [.7, .5, .4] }[type]; if (type === 'locker') { B('metal', .6, 1.7, .4, 0, .85, 0, 0x1d6664); lid = B('metal', .56, 1.6, .04, 0, .85, .22, 0x2a807c); } else { const c = 0x22807a, m = type === 'crate' || type === 'shelf' ? 'wood' : 'metal'; B(m, T[0], T[1] * .78, T[2], 0, T[1] * .39, 0, c); lid = B(m, T[0] + .04, T[1] * .24, T[2] + .04, 0, T[1] * .88, 0, c); } this.scene.add(g); const L = { x, y, z, g, lid, type, zone, open: false, ry, ...markLoot(g, type, zone, T) }; if (type !== 'shelf') this.col(x, z, T[0], T[2], y + T[1], { rot: ry, y0: y }); this.loot.push(L); return L; }
  ladder(x, z, ry, y0, y1, tx, tz) { const B = this.B, dx = Math.cos(ry) * .24, dz = -Math.sin(ry) * .24; for (const q of [1, -1]) B.box('metal', x + dx * q, y0, z + dz * q, .05, y1 - y0 + .9, .05, 0x8a7a3a, ry); for (let y = y0 + .3; y < y1; y += .32) B.box('metal', x, y, z, .5, .035, .035, 0x8a7a3a, ry); this.climbs.push({ x, z, y0, y1, tx, tz, ry }); }

  /* ---------- layout ---------- */
  build(models = {}) {
    const B = this.B, R = this.R, g = this.g;
    this.models = models; MAT.print = new THREE.MeshStandardMaterial({ map: city.atlas(), alphaTest: .3, roughness: .75, vertexColors: true, side: 2 });
    // ground surfaces
    this.ground('asphalt', -62, -7, 60, 7, { line: 2 }); this.ground('asphalt', -7, 7, 7, 62, { line: 1 }); this.ground('asphalt', -7, -70, 7, -7, { line: 1 }); this.ground('flag', -10, -70, -7, -7, { y: .14 }); this.ground('flag', 7, -70, 10, -7, { y: .14 }); this.ground('flag', -10, 7, -7, 42, { y: .14 }); this.ground('flag', 7, 7, 10, 42, { y: .14 }); this.ground('flag', -62, 7, -10, 10, { y: .14 }); this.ground('flag', 10, 7, 60, 10, { y: .14 }); this.ground('flag', -62, -10, -10, -7, { y: .14 }); this.ground('flag', 10, -10, 60, -7, { y: .14 });
    this.ground('cobble', -62, -100, -10, -10); this.ground('ground', 10, -100, 62, -10, { wet: .8 }); this.ground('flag', -10, -90, 10, -70); this.ground('concrete', 10, 10, 62, 42); this.ground('ground', -62, 10, -10, 42, { wet: .9 }); this.ground('ground', -110, 42, -7, 150, { wet: .85 }); this.ground('ground', 7, 42, 110, 150, { wet: .85 }); this.ground('ground', -7, 62, 7, 150, { wet: .7 }); this.ground('concrete', 60, -8, 134, 8, { wet: 1 }); this.ground('flag', -16, -152, 16, -90, { wet: .5 }); this.ground('asphalt', -182, -8, -62, 8, { line: 2 });
    // main street
    this.building(-20, -70, -10, -46, 17, { faces: 'es', fire: [-10.4, 9.4, -61, 2.4] }); this.building(-20, -40, -10, -10, 15, { faces: 'esn' }); this.building(-20, 10, -10, 22, 13, { faces: 'nes', st: 'brick' }); this.building(-20, 29, -10, 42, 16, { faces: 'nes' });
    this.building(10, -70, 20, -51, 19, { faces: 'ws' }); this.building(10, -44, 20, -10, 14, { faces: 'wsn', st: 'brick' }); this.building(10, 29, 24, 42, 14, { faces: 'wse' });
    // arch over the courtyard alley
    B.box('stone', -15, 5, -43, 10, 6, 6, 0xc0bcb0); B.geo('stone', new THREE.TorusGeometry(2.7, .35, 6, 16, PI), -10, 2.4, -43, { ry: PI / 2 }); B.geo('stone', new THREE.TorusGeometry(2.7, .35, 6, 16, PI), -20, 2.4, -43, { ry: PI / 2 }); this.col(-15, -43, 10, 6, 11, { y0: 5 });
    // courtyard ring
    this.building(-60, -62, -48, -10, 14, { faces: 'e', st: 'plaster' }); this.building(-48, -74, -20, -62, 16, { faces: 's', st: 'stone', fire: [-34, 8, -61.6, 1.8] }); this.building(-48, -22, -20, -10, 12, { faces: 'ns', st: 'plaster' });
    // garden ring
    this.building(20, -74, 60, -62, 13, { faces: 's', st: 'brick' }); this.building(50, -62, 62, -10, 15, { faces: 'ws' }); this.building(20, -18, 35, -10, 9, { faces: 'ns', st: 'plaster' }); this.building(41, -18, 50, -10, 12, { faces: 'nsw' });
    this.building(56, 10, 74, 44, 13, { faces: 'wn' }); this.building(60, -34, 76, -8.4, 17, { faces: 'ws', st: 'stone' }); this.building(60, 8.4, 76, 11, 17, { faces: 'w', st: 'stone' });
    // plaza sides, perimeter
    this.building(-46, -98, -30, -74, 14, { faces: 'es' }); this.building(30, -98, 46, -74, 15, { faces: 'ws', fire: [30, 13, -84, 2.6] }); B.box('stone', -25, 0, -91, 12, 5, 1, 0x9a968c); this.col(-25, -91, 12, 1, 5); B.box('stone', 25, 0, -91, 12, 5, 1, 0x9a968c); this.col(25, -91, 12, 1, 5); this.building(-46, -76, -20, -74, 12, { faces: 's' }); this.building(20, -76, 46, -74, 12, { faces: 's' });
    B.box('stone', -61.6, -.2, -40, 1, 1.4, 64, 0x99958a); this.col(-61.6, -40, 1, 64, 1.2); this.col(-61.8, 28, 1, 38, 6); this.col(-109, 96, 1, 110, 6); this.col(109, 96, 1, 110, 6); this.col(0, 149, 220, 1, 6); this.col(-86, 42, 50, 1, 6); this.col(88, 44, 40, 1, 6);
    // street dressing
    for (const [x, z, r, o] of [[-8.4, 50, 0, 1], [8.4, 36, 0, .8], [-8.4, 20, 0, 1], [8.4, -20, 0, 1], [-8.4, -34, 0, .7], [8.4, -58, 0, 0], [-30, 8.4, 0, 1], [30, -8.4, 0, .8], [48, 8.4, 0, 1], [-52, -8.4, 0, 0]]) this.lamp(x, z, Math.abs(z) < 9 ? (z > 0 ? PI : 0) : x > 0 ? -PI / 2 : PI / 2, o);
    const CC = [0x2f363d, 0x5b5f60, 0x3f1d1a, 0x23282a, 0x6a6a62, 0x283a3e]; for (const [x, z, r, o] of [[-5.4, 38, .05, {}], [5.2, 25, PI + .08, { type: 'van', medic: 1 }], [-5.2, 14, .12, {}], [4.2, -16, 2.6, { fire: 1 }], [-5.3, -24, -.04, {}], [5.4, -34, PI, {}], [-3.6, -50, .9, { flip: 1 }], [5.2, -55, PI - .2, {}], [-24, -4.4, 1.5, { type: 'sedan', police: 1 }], [-40, 4.6, 1.62, {}], [22, 4.9, 1.5, {}], [36, -3.6, 1.1, { flip: 1, fire: 1 }], [50, 4, 1.7, {}], [35, 30, .4, {}], [-28, -50, .3, { type: 'van' }]]) this.car(x, z, r, R.pick(CC), o);
    for (const [x, z, r, q] of [[-3.2, -8.5, .1, 1], [-.6, -8.8, -.05, 0], [3.4, 9, .2, 1], [-14, -2, 1.5, 1], [-14.4, 1.6, 1.7, 0], [14, -4.6, 1.4, 1], [14.2, 2, 1.6, 1], [-5.4, 58, 0, 1], [5.5, 58.4, .1, 0], [-9, -73, .3, 1], [6, -72, -.2, 0], [-54, 5.6, 1.6, 1], [-54, -5.4, 1.5, 0]]) this.barrier(x, z, r, q);
    for (const [x, z] of [[1.2, 30], [-2, -5], [3.5, -42], [-46, 1], [16, 0], [-4, -80], [44, -2], [-32, -41], [2.4, 56]]) this.flare(x, z); for (const [x, z, r, n] of [[4, -62, 4, 46], [-7, -52, 4, 40], [-12, -77, 5, 50], [14, -80, 6, 60], [40, 2, 3, 24], [-9, 4, 3, 24], [-26, -57, 4, 34], [26, -22, 3, 24]]) this.rubble(x, z, r, n, R.pick(['stone', 'concrete', 'brick'])); this.barrel(-9, -4, 0x5a3a2a, 1); this.barrel(8.9, 12, 0x3a4a3a, 1); this.barrel(12, -47.5, 0x5a3a2a, 1);
    this.sign('CONTAINMENT ZONE\nNO RETURN', -9.6, 3.4, 9.2, 3.4, 1.2, PI * .75, '#7a1410', '#e8d8c8'); this.sign('CATHEDRAL', 9.4, 3.2, -8.8, 2.2, .7, -PI * .75 + PI, '#1d3a2c');
    // army camp
    this.truck(-34, 20, .5); this.truck(-54, 30, 2.8, 0x505442); for (const [x, z, r] of [[-28, 34, 0], [-45, 34, .1]]) { const s = new THREE.Shape([[-2.6, 0], [2.6, 0], [2.4, 1.7], [0, 2.9], [-2.4, 1.7]].map(a => new THREE.Vector2(...a))); const e = new THREE.ExtrudeGeometry(s, { depth: 6, bevelEnabled: false }); e.translate(0, 0, -3); const uv = e.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * .25, uv.getY(i) * .25); this.B.geo('sheet', e, x, 0, z, { ry: r, c: 0x4a4e3a }); this.col(x, z, 5, 6, 2.6, { rot: r }); }
    for (const [x, z, s] of [[-40, 26, 1], [-39, 27, .8], [-24, 27, 1], [-48, 14, .9], [-22, 40, .9]]) this.crate(x, z, s, R() * 3); this.barrel(-36, 28, 0x4a4e3a, 1); for (const [x, z, r] of [[-24, 11.4, 0], [-27, 11.5, .1], [-54, 11.4, 0], [-57, 11.6, .1], [-30, 41, 0], [-34, 41.2, .1], [-50, 41, 0], [-54, 41, .1]]) this.barrier(x, z, r, R() < .4);
    // pharmacy
    const px = (x, z, w, d, h = 4.2, y = 0) => { B.box('plaster', x, y, z, w, h - y, d, 0x9fa89a); this.col(x, z, w, d, h, { y0: y }); }; px(10.15, 13, .3, 6); px(10.15, 24.2, .3, 4); px(10.15, 19.1, .3, 6.2, 4.2, 2.7); px(17, 10.15, 14, .3); px(17, 26, 14, .3); px(23.85, 14, .3, 8); px(23.85, 24.2, .3, 4); px(23.85, 20.1, .3, 4.2, 4.2, 2.5); B.box('concrete', 17, 4.2, 18, 14.6, .5, 16.6, 0x8a8a86); this.col(17, 18, 14.6, 16.6, 4.7, { y0: 4.2 }); B.box('sheet', 9.4, 2.75, 19, 1.8, .06, 7, 0x24584c, 0, 0, .2); this.sign('PHARMACY', 9.92, 3.6, 19, 5, .8, -PI / 2, '#0f3a32', '#cfe8d8', .8); for (const z of [13, 16.4, 22.2]) { const w = 7.4; B.box('metal', 16.5, 0, z, w, .1, .55, 0x7a7c78); for (let k = 0; k < 4; k++) { B.box('metal', 16.5, .1 + k * .55, z, w, .04, .5, 0x8a8c88); for (let i = 0; i < 15; i++) if (R() < .55) stock(B, 13.1 + i * .48, .14 + k * .55, z + R.range(-.1, .1), R.range(.14, .32), R.range(.14, .34), R.pick([0x5a3312, 0x24402e, 0x8c887c, 0x26404f, 0x6a2a22]), R.range(-.3, .3)); } for (const q of [-1, 1]) B.box('metal', 16.5 + q * w / 2, 0, z, .06, 2.2, .5, 0x6a6c68); this.col(16.5, z, w, .55, 2.2); } B.box('lit', 16, 4.05, 18.5, 2, .06, .2, new THREE.Color(3, 3.2, 2.6)); this.g.light(V(16, 3.6, 18.5), 0xdfe8c8, 16, 11, .25); this.roofs.push([10, 10, 24, 26]);
    // fuel yard
    B.box('metal', 38, 4.3, 26, 12, .5, 8, 0xb0a898); for (const [x, z] of [[33, 23], [43, 23], [33, 29], [43, 29]]) { B.box('metal', x, 0, z, .35, 4.3, .35, 0x8a8a86); this.col(x, z, .4, .4, 4.3); } for (const x of [36, 40]) { B.box('paint', x, 0, 26, .8, 1.7, .5, 0x7a1e16); B.box('glass', x, 1.1, 26.27, .5, .35, .03); this.col(x, 26, .8, .5, 1.7); } this.sign('FUEL', 38, 4.55, 21.95, 3, .5, PI, '#7a1410', '#fff', .7); this.building(26, 34, 50, 44, 5, { faces: 'n', st: 'concrete' }); for (let i = 0; i < 5; i++) this.barrel(51 + (i % 2) * .7, 14 + i * .8, 0x6b3a2a); this.fire(47, .1, 19, .9); this.car(28, 17, 2.4, 0x5b5f60);
    // courtyard: balcony, props, bodies
    B.box('metal', -34, 4.4, -59.6, 26, .2, 4.4, 0x6a4a3a); this.col(-34, -59.6, 26, 4.4, 4.6, { y0: 4.3 }); B.box('metal', -34, 5.5, -57.45, 26, .06, .06, 0x5a3a2a); for (let x = -47; x <= -21; x += 1) B.box('metal', x, 4.6, -57.45, .04, .9, .04, 0x5a3a2a); for (let x = -46; x < -20; x += 6) { B.box('metal', x, 0, -57.6, .16, 4.4, .16, 0x5a3a2a); this.col(x, -57.6, .2, .2, 4.2); } this.ladder(-22, -57.2, PI, 0, 4.6, -22, -58.6); this.crate(-24, -30, 1.1, .2); this.crate(-24.2, -28.8, .9, .5); this.crate(-24, -30, .7, .5, 1.1); this.crate(-44, -48, 1.1, .1); this.crate(-43, -26, 1, .8); this.barrel(-36, -40, 0x5a3a2a, 1); this.lampW(-20.3, 5, -30); this.lampW(-47.6, 5, -44);
    // garden and glasshouse
    for (const [x, z] of [[27, -32], [44, -28], [30, -54], [46, -56], [38, -42], [22, -46]]) this.tree(x, z, R.range(6, 9)); for (const [x, z] of [[-24, 60], [32, 58], [-34, 84], [36, 96], [-28, 112], [26, 118], [52, 70], [-56, 64], [-50, 104], [60, 110]]) this.tree(x, z, R.range(6, 10)); for (let i = 0; i < 7; i++) { B.box('metal', 34 + i * 1.6, 0, -52, .07, 2.6, .07, 0x9aa49a); B.box('metal', 34 + i * 1.6, 0, -47, .07, 2.6, .07, 0x9aa49a); B.box('metal', 34 + i * 1.6, 2.6, -49.5, .07, .07, 5, 0x9aa49a); } this.col(39, -52, 10, .2, 2.6, { thin: 1 }); this.col(39, -47, 10, .2, 2.6, { thin: 1 }); for (let i = 0; i < 9; i++) { const x = R.range(24, 47), z = R.range(-58, -22); B.box('stone', x, -.1, z, .7, R.range(.7, 1.2), .2, 0x8a8a84, R.range(-.3, .3), R.range(-.15, .15)); this.col(x, z, .7, .25, 1); }
    const G = (x0, z0, x1, z1, n, s = 1) => { for (let i = 0; i < n; i++) this.grass.push([R.range(x0, x1), R.range(z0, z1), s * R.range(.6, 1.2)]); }; this.tall = [[22, -40, 34, -22], [36, -38, 49, -20], [22, -60, 33, -48], [-46, 46, -24, 58], [24, 46, 44, 60], [-58, 12, -44, 24], [-45, -56, -36, -48]]; for (const a of this.tall) G(...a, Math.round((a[2] - a[0]) * (a[3] - a[1]) * 7), 1.25); G(-70, 44, -8, 130, 5200, .55); G(8, 44, 70, 130, 5200, .55); G(20, -62, 50, -18, 1800, .5); G(-60, 11, -20, 41, 700, .45);
    this.compound(); this.metro(); this.cathedral(); this.bridge(); this.skyline(); this.corpses(); this.lootSpots();
    this.quarantineDressing(); dress(this); outskirts(this); this.warStores(); nightfall(this); staging(this);
    this.grassMesh(); this.tris = B.build(); this.g.detail = B.detail || []; city.glowMeshes(this); flameMesh(this); this.photoProps(); this.buildProps(); this.g.bakeContact(this.cols); this.fxM = g.fires(this.fx.concat(...[[0, 90], [-30, 70], [30, 70], [-20, -76], [20, -76], [0, 20], [0, -30], [-30, 4], [35, -40], [-34, -44], [-90, 0], [-130, 0], [0, 50], [-40, 26], [40, 20]].map(([x, z]) => [{ p: V(x, .7, z), kind: 'mist', s: 9 }]))); this.nav();
  }
  quarantineDressing() {
    const B = this.B;
    // These shallow fixtures sit outside the playable lanes.
    for (const [x, z, facing] of [[-160, -7.25, 0], [-114, -7.25, 0], [-74, 7.25, PI], [-18.9, 72, PI / 2], [18.9, 76, -PI / 2]]) {
      const nx = Math.sin(facing), nz = Math.cos(facing);
      const box = (mat, u, y, out, w, h, d, color, tilt = 0) =>
        B.box(mat, x + nz * u + nx * out, y, z - nx * u + nz * out, w, h, d, color, facing, 0, tilt);

      box('metal', 0, 0, 0, .82, .13, .5, 0x4f544d);
      box('paint', 0, .13, 0, .63, .81, .34, 0x7b693c);
      box('metal', 0, .87, .02, .72, .09, .4, 0x5f6054);
      box('dark', 0, .26, .181, .53, .5, .016, 0x26292a);
      box('paint', 0, .3, .193, .48, .42, .026, 0x575d51);
      box('metal', .15, .46, .221, .09, .024, .035, 0x828479);
      for (const u of [-.14, 0, .14]) {
        box('paint', u, .715, .212, .12, .049, .01, 0xbd8e42, .39);
      }
      box('dark', 0, .96, 0, .14, .05, .14, 0x212523);
      box('lit', 0, 1.01, 0, .087, .084, .087, new THREE.Color(1.9, .39, .095));
      this.g.light(V(x + nx * .29, 1.1, z + nz * .29), 0xffa049, 3, 4, .18);

      for (const u of [-.53, .56]) {
        box('metal', u, .012, .04, .18, .029, .235, 0x373a38);
        box('paint', u, .04, .04, .062, .46, .073, 0xa65e33, u * .1);
        box('paint', u, .35, .04, .068, .07, .08, 0xc7b982, u * .1);
      }
    }

    // Battery-powered work lights make the checkpoint and staging area readable in the rain.
    for (const [x, z, facing] of [[-160.5, -6.85, 0], [-3.8, 76.8, 2.34]]) {
      B.box('dark', x, 0, z, .58, .29, .47, 0x3c433e, facing);
      B.geo('metal', new THREE.CylinderGeometry(.027, .035, 1.8, 8), x, 1.13, z, { c: 0x72776d });
      B.box('paint', x, 1.94, z, .52, .29, .17, 0x9d753e, facing);
      const dx = Math.sin(facing), dz = Math.cos(facing);
      B.box('lit', x + dx * .09, 1.98, z + dz * .09, .4, .2, .013, new THREE.Color(4, 2.45, 1.35), facing);
      this.g.light(V(x + dx * .71, 2.06, z + dz * .71), 0xffcf9d, 72, 12, .025);
      this.col(x, z, .58, .47, .29, { rot: facing });
    }
  }
  placeModel(name, x, z, ry = 0, s = 1, y = 0) {
    const src = this.models?.[name]; if (!src) return null;
    src.updateMatrixWorld(true); const M = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry), new THREE.Vector3(s, s, s));
    src.traverse(o => { if (!o.isMesh) return; const k = o.material.uuid + '|' + Math.floor(x / 40) + '|' + Math.floor(z / 40); (this.props[k] ||= { m: o.material, g: [] }).g.push(o.geometry.clone().applyMatrix4(M.clone().multiply(o.matrixWorld))); }); return true;
  }
  // Props share one mesh per material and district cell
  buildProps() {
    for (const { m, g } of Object.values(this.props)) { const keys = ['position', 'normal', 'uv']; for (const q of g) for (const a of Object.keys(q.attributes)) if (!keys.includes(a)) q.deleteAttribute(a); const G = g.length > 1 ? mergeGeometries(g) : g[0]; if (!G) continue; const o = new THREE.Mesh(G, m); o.castShadow = o.receiveShadow = true; o.matrixAutoUpdate = false; o.layers.set(2); G.computeBoundingSphere(); this.scene.add(o); this.g.detail.push(o); } this.props = {};
  }
  photoProps() {
    if (!this.models || !Object.keys(this.models).length) return;
    const R = this.R;
    const crates = [[-154, 5.4, .3, 'wooden_crate_01'], [-148, 6.1, 1.1, 'old_military_crate'], [-141, -6.2, .4, 'wooden_military_crate'], [-109, 6.2, .2, 'wooden_crate_01'], [-86, -6.3, .8, 'old_military_crate'], [-39, 27.4, .5, 'wooden_military_crate'], [-47, 15.2, 1.2, 'old_military_crate'], [-8.8, 18, 1.57, 'wooden_crate_01'], [8.9, -12, 0, 'wooden_crate_01'], [-33, -28, .4, 'wooden_crate_01'], [36, -28, .2, 'wooden_military_crate'], [14, 22.4, 1.2, 'ammo_box']];
    for (const [x, z, ry, name] of crates) { if (!this.placeModel(name, x, z, ry, name === 'ammo_box' ? 1.15 : 1)) continue; this.col(x, z, name === 'ammo_box' ? .55 : .9, name === 'ammo_box' ? .4 : .9, name === 'ammo_box' ? .35 : .85, { rot: ry }); }
    for (const [x, z, ry] of [[-157, -5.6, .2], [-133, 6.1, 1.4], [-101, -6.2, .6], [-9.1, 8.4, 0], [8.8, 28, .4], [-36, 22, 1.1], [47, 18, .3], [-12, -48, .8], [22, -8.6, 1.5]]) { if (this.placeModel('barrel_03', x, z, ry)) this.col(x, z, .62, .62, .95); }
    for (const [x, z, ry] of [[-8.6, 42, 0], [8.7, 16, PI], [-8.5, -18, 0], [8.6, -42, PI], [-28, 8.6, PI / 2], [26, -8.6, -PI / 2], [-52, -8.5, PI / 2]]) this.placeModel('metal_trash_can', x, z, ry);
    for (const [x, z, ry] of [[-8.7, 34, 0], [8.8, -8, PI], [-40, 8.5, PI / 2]]) { if (this.placeModel('fire_hydrant', x, z, ry)) this.col(x, z, .4, .4, .9); }
    for (const [x, z] of [[-152, 2.2], [-118, -2.4], [-90, 3.1], [-6.4, 12], [6.2, -28], [-22, -36], [18, 8], [-44, -22]]) this.placeModel('trashbag', x, z, R() * 6, R.range(.9, 1.15));
    for (const [x, z, ry] of [[-128, -6.4, 1.57], [-82, 6.5, 1.57], [-3.4, -8.2, 0], [3.6, 8.8, 0]]) { this.placeModel('concrete_road_barrier', x, z, ry); }
  }
  lampW(x, y, z) { this.B.box('metal', x, y, z, .5, .1, .1, 0x333333); this.B.box('lit', x, y - .12, z, .3, .06, .3, new THREE.Color(5, 3, 1.3)); this.g.light(V(x + (x < -30 ? .8 : -.8), y - .3, z), 0xffb060, 30, 16, .1); }
  compound() {
    const B = this.B; this.building(-14, 90, 14, 100, 5.2, { faces: 'n', st: 'brick' }); this.segs = []; const seg = (n, x, z, L, ry, o = {}) => { const g = this.fenceMesh(L); g.position.set(x, 0, z); g.rotation.y = ry; this.scene.add(g); const s = { n, x, z, L, ry, g, hp: 260, max: 260, lvl: 0, gate: !!o.gate, nx: Math.sin(ry), nz: Math.cos(ry), boards: [], shake: 0, broken: false, open: false }; s.col = this.col(x, z, Math.abs(Math.cos(ry)) > .5 ? L : .25, Math.abs(Math.cos(ry)) > .5 ? .25 : L, 4, { thin: 1 }); this.segs.push(s); return s; };
    seg('north-west fence', -13, 62, 14, PI); seg('gate', 0, 62, 12, PI, { gate: 1 }); seg('north-east fence', 13, 62, 14, PI); seg('west fence', -20, 71, 18, -PI / 2); seg('south-west fence', -20, 89, 18, -PI / 2); seg('east fence', 20, 71, 18, PI / 2); seg('south-east fence', 20, 89, 18, PI / 2); this.col(-17, 98.2, 6, .4, 4); this.col(17, 98.2, 6, .4, 4); for (const x of [-17, 17]) { const f = this.fenceMesh(6); f.position.set(x, 0, 98.2); this.scene.add(f); }
    this.beacons = [];
    for (const x of [-6.2,6.2]) {
      B.box('metal',x,0,62,.25,3.6,.25,0x363733);
      for(let y=.35;y<3.4;y+=.54) B.box('paint',x,y,62,.262,.23,.265,0xe3ad41);
      B.box('metal',x,3.6,62,.39,.09,.39,0x292d2d);
      B.geo('lit',new THREE.CylinderGeometry(.09,.135,.21,12),x,3.78,62,{c:new THREE.Color(7,.29,.04)});
      this.beacons.push(this.g.light(V(x,3.68,62.42),0xff3919,18,8,.06));
      this.sign('KEEP CLEAR',x*1.21,2.34,62.2,1.86,.54,0,'#67120e','#ece0b8');
    }
    // generator
    const G = this.gen = { x: 0, z: 80, hp: 400, max: 400, on: false }, gg = new THREE.Group(); const st = (c, r, m) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m }), bx = (w, h, d, x, y, z, m) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.position.set(x, y, z); q.castShadow = true; gg.add(q); return q; }, dk = st(0x17181a, .5, .6), rd = st(0x5a0f0b, .4, .5), pp = st(0x3a3d40, .3, .9); bx(1.9, .3, 1.1, 0, .45, 0, dk); bx(1.0, .85, .95, -.35, 1, 0, dk); bx(.7, .7, .8, .55, .95, 0, st(0x2b2d30, .45, .7)); bx(1.8, .4, 1, 0, 1.6, 0, rd); for (let i = 0; i < 7; i++) bx(.5, .03, .02, .55, .72 + i * .08, .41, pp); for (const z of [-.6, .6]) { for (const x of [-1.05, 1.05]) bx(.06, 1.9, .06, x, 1, z, pp); bx(2.16, .06, .06, 0, 1.95, z, pp); bx(2.16, .06, .06, 0, .15, z, pp); } G.led = bx(.16, .16, .06, .85, 1.35, .52, new THREE.MeshBasicMaterial({ color: new THREE.Color(6, .3, .2) })); gg.position.set(G.x, 0, G.z); flat(gg, [G.led]); this.scene.add(gg); G.g = gg; this.col(G.x, G.z, 2.2, 1.3, 1.9); G.light = this.g.light(V(1, 1.6, 81.3), 0xff2010, 14, 9, .1);
    // floodlight towers
    this.towers = []; for (const [x, z] of [[-18.6, 63.6], [18.6, 63.6], [-18.6, 87], [18.6, 87]]) { B.geo('metal', new THREE.CylinderGeometry(.09, .13, 7, 8), x, 3.5, z, { c: 0x4a4d50 }); this.col(x, z, .4, .4, 7); const ry = Math.atan2(x, z > 80 ? 4 : -26), g = new THREE.Group(); g.position.set(x, 7.1, z); g.rotation.order = 'YXZ'; g.rotation.y = ry; g.rotation.x = .28; const m = new THREE.MeshStandardMaterial({ color: 0x1b1c1e, roughness: .5, metalness: .7 }), e = new THREE.MeshBasicMaterial({ color: 0x0a0303 }); for (let i = 0; i < 8; i++) { const q = new THREE.Mesh(new THREE.BoxGeometry(.42, .36, .22), m), f = new THREE.Mesh(new THREE.PlaneGeometry(.34, .28), e); q.position.set((i % 4 - 1.5) * .5, (i / 4 | 0) * .46, 0); f.position.copy(q.position); f.position.z = .115; g.add(q, f); } flat(g); this.scene.add(g); const L = this.g.light(V(x + Math.sin(ry) * 6, 4.8, z + Math.cos(ry) * 6), 0xdfe8ff, 95, 26, .02); L.on = false; this.towers.push({ x, z, ry, e, L, g }); }
    // bench, stash, beds, camp fire
    B.box('wood', -8, .8, 88.9, 3, .1, .9, 0xb0a088); for (const x of [-9.3, -6.7]) B.box('wood', x, 0, 88.9, .1, .8, .8, 0x8a7a68); B.box('wood', -8, .9, 89.6, 3, 1.4, .08, 0x9a8a74); for (let i = 0; i < 7; i++) B.box('metal', -9.2 + i * .4, 1.2 + (i % 3) * .2, 89.5, .06, .35, .04, 0x999999, 0, 0, this.R.range(-.5, .5)); this.col(-8, 89, 3, 1, 1); this.bench = { x: -8, z: 87.9 }; B.box('metal', 7, 0, 89, 2.4, 1.1, 1, 0x5c6246); B.box('metal', 7, 1.1, 89, 2.5, .12, 1.1, 0x4a5038); this.col(7, 89, 2.4, 1, 1.2); this.stash = { x: 7, z: 87.8 }; this.barrel(-3.6, 85.6, 0x5a3a2a, 1); this.g.light(V(-8, 2.7, 87.9), 0xffc27a, 14, 8, .08); this.sign('SAFEHOUSE', 0, 4.3, 89.85, 4.4, .8, PI, '#2a1512', '#d8c8b0'); for (const [x, z, s] of [[-17, 82, 1], [-16, 83, .8], [16, 84, 1], [17, 77, .9]]) this.crate(x, z, s, .3); this.car(14, 73, .2, 0x4a4d3c); this.bell = { x: 3.6, z: 85.4 }; B.box('wood', 3.6, 0, 85.4, .14, 2.2, .14, 0x7a6a58); B.box('wood', 3.9, 2.05, 85.4, .8, .12, .12, 0x7a6a58); B.geo('metal', new THREE.CylinderGeometry(.08, .2, .3, 12), 4.15, 1.85, 85.4, { c: 0xb0904a }); this.col(3.6, 85.4, .2, .2, 2);
    this.slots = [{ k: 'spikes', x: -9, z: 58, ry: 0 }, { k: 'spikes', x: 9, z: 58, ry: 0 }, { k: 'spikes', x: -24, z: 76, ry: PI / 2 }, { k: 'spikes', x: 24, z: 76, ry: PI / 2 }, { k: 'sentry', x: -7, z: 67, ry: PI }, { k: 'sentry', x: 7, z: 67, ry: PI }, { k: 'uv', x: -14, z: 66, ry: PI }, { k: 'uv', x: 14, z: 66, ry: PI }].map(s => ({ ...s, lvl: 0, hp: 0, cd: 0 }));
  }
  metro() {
    const B = this.B, R = this.R, x0 = 60, x1 = 134, L = x1 - x0, cx = (x0 + x1) / 2; const g = new THREE.CylinderGeometry(8, 8, L, 28, 1, true, 0, PI); g.rotateZ(PI / 2); g.rotateX(PI / 2 * 0); const idx = g.index.array; for (let i = 0; i < idx.length; i += 3) { const t = idx[i]; idx[i] = idx[i + 1]; idx[i + 1] = t; } g.computeVertexNormals(); const p = g.attributes.position, uv = g.attributes.uv; let mn = 9, mx = -9; for (let i = 0; i < p.count; i++) { mn = Math.min(mn, p.getY(i)); mx = Math.max(mx, p.getY(i)); } if (mn < -1) { g.rotateX(mx < 1 ? PI : PI / 2 * (g.boundingBox ? 1 : 1)); g.computeBoundingBox(); if (g.boundingBox.min.y < -1) g.rotateX(PI / 2); g.computeBoundingBox(); if (g.boundingBox.min.y < -1) g.rotateX(PI); } for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getY(i)); uv.setXY(i, (p.getX(i)) / 1.6, a * 8 / 1.6); } g.translate(cx, 0, 0); g.computeBoundingBox(); const tm = MAT.tile.clone(); tm.side = 2; tm.color.set(0xa8aca0); const tun = new THREE.Mesh(g, tm); g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(p.count * 3).fill(1), 3)); tun.receiveShadow = true; tun.castShadow = true; this.scene.add(tun);
    for (let x = x0 + 3; x < x1; x += 7) B.geo('concrete', new THREE.TorusGeometry(7.85, .28, 6, 24, PI), x, 0, 0, { ry: PI / 2, c: 0x6a6c68 }); for (let i = 0; i < 6; i++) { const a = .5 + i * .06; B.geo('dark', new THREE.CylinderGeometry(.05, .05, L, 6), cx, Math.sin(a) * 7.5, -Math.cos(a) * 7.5, { rz: PI / 2, c: 0x111214 }); } for (const q of [-1, 1]) this.col(cx, q * 7.9, L, 1, 8); this.col(x1, 0, 1, 16, 8); B.box('concrete', x1, 0, 0, .6, 8, 16, 0x5a5c58);
    // portal
    B.geo('stone', new THREE.TorusGeometry(8.1, .7, 6, 28, PI), 60, 0, 0, { ry: PI / 2, c: 0xb0aca0 }); B.box('stone', 68, 8, 0, 16, 9, 18, 0x9a968c); this.sign('EMBARK\nMETRO', 59.1, 9.6, 0, 5, 1.8, -PI / 2, '#4a1210', '#e0d8c8', .7); B.box('dark', 97, 0, 1.6, 74, .05, .22, 0xb08a20); for (const z of [3.6, 5.2]) B.box('metal', 97, .02, z, 74, .14, .08, 0x8a8a8a); for (let x = 62; x < 134; x += 1.1) B.box('wood', x, 0, 4.4, .28, .06, 2.4, 0x4a4038);
    // train
    B.box('paint', 104, .6, 4.4, 17, 2.6, 2.6, 0x5a5f5a); B.box('dark', 104, .2, 4.4, 16, .4, 2, 0x111111); B.box('glass', 104, 1.7, 3.08, 15, .8, .05); B.box('paint', 104, 1.2, 3.07, 16.8, .24, .04, 0x7a1a14); this.col(104, 4.4, 17, 2.7, 3.2); for (const x of [68, 82, 96, 110, 124]) { const on = x !== 96; B.box('dark', x, 7.2, -1, 2.2, .12, .4, 0x222222); if (on) { B.box('lit', x, 7.12, -1, 2, .07, .22, new THREE.Color(4, 4.2, 3.4)); this.g.light(V(x, 5.6, -1), 0xe6ecd0, 34, 16, x === 82 || x === 124 ? .8 : .06); } } this.sosL = this.g.light(V(131, 3, -1), 0xff1a10, 40, 18, .5); this.g.light(V(90, 3.5, 0), 0xff1a10, 26, 14, .5); this.crate(73, -5, 1, .3); this.crate(74.3, -5.4, .8, .9); this.crate(89, -4.6, 1.1, .2); this.crate(100, -.6, 1, .7); this.crate(117, -4.8, 1, .4); B.box('wood', 79, 0, -5.8, 3, .5, .7, 0x7a6a58); this.col(79, -5.8, 3, .7, .5); this.sign('ESCAPE TUNNEL', 86, 5, -5.7, 3.6, .8, 0, '#b08a20', '#17150f'); this.flare(77, -2.4); this.flare(121, .2); this.roofs.push([60, -8.5, 134, 8.5]);
  }
  cathedral() {
    const B = this.B, R = this.R, z0 = -90, z1 = -152, L = 62, cz = -121, st = 0xc6c0ae; // shell walls
    const wall = (x, z, w, d, h, y = 0) => { B.box('stone', x, y, z, w, h - y, d, st); this.col(x, z, w, d, h, { y0: y }); }; wall(-16, cz, 1.2, L, 13); wall(16, cz, 1.2, L, 13); wall(0, z1, 33, 1.2, 27); wall(-10.2, z0, 12.4, 1.4, 27); wall(10.2, z0, 12.4, 1.4, 27); wall(0, z0, 8.2, 1.4, 27, 6.4);
    for (const s of [-1, 1]) { B.box('stone', s * 8.4, 13, cz, .9, 12, L, st); B.box('stone', s * 12.4, 13, cz, 8, .5, L, 0x8a8678); const tx = s * 20.5; B.box('stone', tx, 0, -94, 10, 38, 10, 0xb4afa0); this.col(tx, -94, 10, 10, 38); for (let y = 8; y < 38; y += 9) B.box('stone', tx, y, -94, 10.8, .6, 10.8, 0x9a968a); for (const a of [-1, 1]) for (const b of [-1, 1]) { B.box('stone', tx + a * 5, 0, -94 + b * 5, 1.6, 41, 1.6, 0x9a968a); B.geo('stone', new THREE.ConeGeometry(1.2, 6, 4), tx + a * 5, 44, -94 + b * 5, { ry: PI / 4, c: 0x8a8678 }); } for (let y = 11; y < 34; y += 9) for (const q of [-2, 2]) { B.box('dark', tx + q, y, -88.95, 1.5, 5, .1, 0x07080a); B.geo('stone', new THREE.TorusGeometry(.85, .16, 5, 10, PI), tx + q, y + 5, -88.9, { c: 0x8a8678 }); } for (let z = -98; z > z1; z -= 9) { B.box('stone', s * 18, 0, z, 3, 11, 1.2, 0xa8a496); this.col(s * 18, z, 3, 1.2, 11); B.box('stone', s * 13, 14.4, z, 10.5, .7, .7, 0xa8a496, 0, 0, s * -.75); B.geo('stone', new THREE.ConeGeometry(.8, 4, 4), s * 18.6, 13, z, { ry: PI / 4, c: 0x8a8678 }); } }
    B.geo('stone', new THREE.ConeGeometry(4, 34, 8), 0, 44, -134, { c: 0x6a675e }); B.box('stone', 0, 25, -134, 6, 4, 6, 0x9a968a); const rf = new THREE.Shape([[-9, 25], [9, 25], [0, 33]].map(a => new THREE.Vector2(...a))); const re = new THREE.ExtrudeGeometry(rf, { depth: L, bevelEnabled: false }); B.geo('dark', re, 0, 0, z1, { c: 0x23262a });
    for (const s of [-1, 1]) { for (const x of [4.9, 9.9, 15.2]) { B.box('stone', s * x, 0, -89, .9, 24, 1, 0xa8a496); B.geo('stone', new THREE.ConeGeometry(.75, 4.5, 4), s * x, 26.2, -89, { ry: PI / 4, c: 0x8a8678 }); } for (const x of [7.4, 12.5]) for (const [y, h] of [[2, 5], [10, 6], [18.5, 4]]) { B.box('dark', s * x, y, -89.27, 1.9, h, .1, 0x06080a); B.geo('stone', new THREE.TorusGeometry(1, .18, 5, 12, PI), s * x, y + h, -89.2, { c: 0x9a968a, s: [1, 1.5, 1] }); B.box('stone', s * x, y, -89.15, .16, h, .2, 0x9a968a); B.box('stone', s * x, y - .3, -89, 2.4, .3, .5, 0x9a968a); } }
    for (const y of [8.6, 23.6]) B.box('stone', 0, y, -88.95, 32, .5, 1.1, 0xa8a496); for (let i = -9; i <= 9; i++) { B.geo('stone', new THREE.CylinderGeometry(.12, .12, 2.3, 6), i * 1.6, 10.2, -88.8, { c: 0xb0ab9c }); B.geo('stone', new THREE.TorusGeometry(.66, .1, 5, 8, PI), i * 1.6 + .8, 11.3, -88.8, { c: 0xb0ab9c }); } const gb = new THREE.ExtrudeGeometry(new THREE.Shape([[-9.4, 24], [9.4, 24], [0, 36]].map(a => new THREE.Vector2(...a))), { depth: .9, bevelEnabled: false }); { const uv = gb.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 3.2, uv.getY(i) / 3.2); } B.geo('stone', gb, 0, 0, -90, { c: st }); B.geo('stone', new THREE.TorusGeometry(1.8, .25, 6, 24), 0, 28, -89, { c: 0x9a968a }); B.box('dark', 0, 26.6, -89.05, 2.8, 2.8, .1, 0x06080a);
    // door surround
    for (let i = 0; i < 4; i++) B.geo('stone', new THREE.TorusGeometry(3.6 + i * .42, .24, 6, 20, PI), 0, 3.4, -89.1 + i * .16, { s: [1, 1.15, 1], c: 0xa49f90 }); for (const s of [-1, 1]) { B.box('wood', s * 5.1, 0, -87.7, 3.6, 5.6, .2, 0x5a4636, s * .6); for (let i = 0; i < 3; i++) B.geo('stone', new THREE.CylinderGeometry(.2, .2, 3.6, 8), s * (4.1 + i * .42), 1.8, -89 + i * .15, { c: 0xa49f90 }); }
    // nave columns, pointed arches, rib vaults
    const arch = (r, t) => { const pts = []; for (let i = 0; i <= 10; i++) { const a = i / 10 * 1.06; pts.push(V(r - Math.cos(a) * 2 * r + r * 0 + 0, Math.sin(a) * 2 * r, 0)); } const c = pts.map(q => V(q.x, q.y, 0)); return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c), 12, t, 6); };
    for (let z = -96; z > -150; z -= 9) for (const s of [-1, 1]) { B.box('stone', s * 8.4, 0, z, 2, .9, 2, 0xb0ab9c, PI / 4); B.geo('stone', new THREE.CylinderGeometry(.62, .62, 12.5, 12), s * 8.4, 6.6, z, { c: st }); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; B.geo('stone', new THREE.CylinderGeometry(.15, .15, 12.4, 6), s * 8.4 + Math.cos(a) * .68, 6.6, z + Math.sin(a) * .68, { c: 0xd0cab8 }); } B.box('stone', s * 8.4, 9.2, z, 1.9, .4, 1.9, 0xb0ab9c); B.box('stone', s * 7.9, 12.6, z, .4, 9, .5, st); this.col(s * 8.4, z, 1.8, 1.8, 13); const A = arch(4.5, .2); for (const q of [-1, 1]) { const m = A.clone(); m.scale(q, 1, 1); B.geo('stone', m, s * 8.4, 9, z - 4.5, { ry: PI / 2, c: 0xd0cab8 }); } const V1 = arch(8, .24); V1.scale(1, .62, 1); const m = V1.clone(); m.scale(s, 1, 1); B.geo('stone', m, 0, 17, z, { c: 0xd0cab8 }); const dg = V1.clone(); dg.scale(s, 1, 1); B.geo('stone', dg, 0, 17, z - 4.5, { ry: .5 * s, c: 0xb8b2a2, s: [1.12, 1, 1] }); const da = V1.clone(); da.scale(s, 1, 1); B.geo('stone', da, 0, 17, z - 4.5, { ry: -.5 * s, c: 0xb8b2a2, s: [1.12, 1, 1] }); }
    const glass = (seed, rose) => { const c = document.createElement('canvas'); c.width = 256; c.height = rose ? 256 : 512; const x = c.getContext('2d'), r = rng(seed); x.fillStyle = '#050505'; x.fillRect(0, 0, 256, 512); if (rose) { const pal = ['#d8c890', '#8aa0b8', '#c86a4a', '#e8e0c0']; for (let k = 4; k >= 0; k--) { const n = [1, 8, 12, 16, 24][k], r0 = k * 25, r1 = r0 + 21; for (let i = 0; i < n; i++) { const a = i / n * 6.283, b = (i + .86) / n * 6.283; x.fillStyle = r.pick(pal); x.beginPath(); x.arc(128, 128, r1, a, b); x.arc(128, 128, r0, b, a, true); x.fill(); } } } else { for (let j = 0; j < 14; j++) for (let i = 0; i < 6; i++) { x.fillStyle = r.pick(['#5a6a8a', '#8a4030', '#b0a070', '#40607a', '#c8c0a0', '#6a3a5a']); x.globalAlpha = r.range(.35, .9); x.fillRect(i * 42 + 4, j * 37 + 3, 36, 31); } x.globalAlpha = 1; x.fillStyle = '#050505'; x.beginPath(); x.moveTo(0, 0); x.lineTo(128, 0); x.quadraticCurveTo(20, 60, 0, 200); x.moveTo(256, 0); x.lineTo(128, 0); x.quadraticCurveTo(236, 60, 256, 200); x.fill(); x.fillRect(122, 0, 12, 512); } const t = new THREE.CanvasTexture(c); t.colorSpace = 'srgb'; return new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(1.5, 1.45, 1.3), fog: true, side: 2 }); };
    const gm = (s, r) => new THREE.MeshBasicMaterial({ map: city.stainedGlass(s, r), color: new THREE.Color(2.5, 2.4, 2.3), side: 2 }); const wins = this.wins = [gm(1), gm(2), gm(3)]; for (let z = -100.5, i = 0; z > -150; z -= 9, i++) for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 8), wins[(i + (s > 0)) % 3]); m.position.set(s * 15.36, 6.8, z); m.rotation.y = -s * PI / 2; this.scene.add(m); const m2 = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 6), wins[(i + 1) % 3]); m2.position.set(s * 7.9, 17.5, z); m2.rotation.y = -s * PI / 2; this.scene.add(m2); const m3 = m.clone(); m3.position.x = s * 16.66; m3.rotation.y = s * PI / 2; m3.material = this.winOut ||= new THREE.MeshStandardMaterial({ color: 0x0c1014, roughness: .2, metalness: .5 }); this.scene.add(m3); } const rose = new THREE.Mesh(new THREE.CircleGeometry(4.6, 40), gm(9, 1)); rose.position.set(0, 16.5, -151.3); this.scene.add(rose); const ro = new THREE.Mesh(new THREE.CircleGeometry(3.6, 40), gm(9, 1)); ro.material.color.setScalar(1.1); ro.position.set(0, 16.5, -89.2); this.scene.add(ro); for (const z of [-151.2, -89.1]) B.geo('stone', new THREE.TorusGeometry(z < -100 ? 4.7 : 3.7, .3, 6, 36), 0, 16.5, z, { c: 0xb0ab9c });
    // light shafts
    const sh = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: 2, side: 2, uniforms: U, vertexShader: 'varying vec2 u; varying float d; void main(){ u=uv; vec4 m=modelViewMatrix*vec4(position,1.); d=-m.z; gl_Position=projectionMatrix*m; }', fragmentShader: 'varying vec2 u; varying float d; uniform float uT; uniform sampler2D uNoise; void main(){ float n=texture2D(uNoise,vec2(u.x*.5+uT*.004,u.y*.12)).g; float a=smoothstep(0.,.25,u.x)*smoothstep(1.,.75,u.x)*pow(max(u.y,1e-4),.8)*n*.16*smoothstep(1.,7.,d); gl_FragColor=vec4(vec3(.8,.76,.6)*a,1.); }' }); for (let z = -100.5; z > -150; z -= 9) { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 20), sh); m.position.set(1.5, 9, z); m.rotation.order = 'YXZ'; m.rotation.y = PI / 2; m.rotation.x = 0; const h = new THREE.Group(); m.position.set(0, 0, 0); h.add(m); h.position.set(1.4, 9.4, z); h.rotation.z = -.62; h.layers.set(1); m.layers.set(1); this.scene.add(h); } this.g.light(V(0, 12, -146), 0xe8dcb8, 130, 34, 0); this.g.light(V(0, 11, -104), 0xcfd2c8, 70, 28, 0);
    // rubble, pews, fires
    for (const [x, z, r, n] of [[-11.5, -100, 3.4, 46], [11.5, -106, 3.4, 46], [-12, -128, 3, 40], [12, -138, 3, 40]]) { this.rubble(x, z, r, n, 'stone'); this.col(x, z, 3, 2.6, 1); } for (const [x, z, s] of [[-10.6, -103.5, 1.2], [10.4, -109.6, 1.2], [-11, -131, 1.1], [10.8, -141, 1.2]]) this.fire(x, .1, z, s, { smoke: 0 }); this.car(-11.8, -112, .8, 0x6a6a62); for (let i = 0; i < 7; i++) { const z = -101 - i * 3, x = i % 2 ? 4.6 : -4.6, r = R.range(-.35, .35); if (z < -117) break; B.box('wood', x, .42, z, 3.2, .08, .5, 0x6a5038, r); B.box('wood', x, .42, z - .26, 3.2, .6, .08, 0x6a5038, r); for (const q of [-1.5, 1.5]) B.box('wood', x + q * Math.cos(r), 0, z - q * Math.sin(r), .08, 1, .55, 0x5a4430, r); this.col(x, z, 3.2, .6, 1, { rot: r }); } B.box('stone', 0, 0, -148, 5, 1.1, 1.6, 0xd0cab8); this.col(0, -148, 5, 1.6, 1.1);
    // infestation
    for (let z = -96, k = 0; z > -150; z -= 9) for (const s of [-1, 1]) for (let j = 0; j < 3; j++) { const pts = []; const ph = R() * 6; for (let i = 0; i <= 9; i++) { const a = ph + i * R.range(.5, .85) * (j % 2 ? 1 : -1); pts.push(V(s * 8.4 + Math.cos(a) * (.95 + R() * .15), i * 1.35, z + Math.sin(a) * (.95 + R() * .15))); } B.add('flesh', new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 26, R.range(.08, .17), 6), new THREE.Color(0x7a443e)); k++; }
    this.sacMat = new THREE.MeshStandardMaterial({ map: MAT.flesh.map, normalMap: MAT.flesh.normalMap, roughness: .25, color: 0xc8948a, emissive: 0xb02414, emissiveMap: veinTex() }); for (const [x, z, y] of [[-7.2, -105, 2.6], [7.2, -114, 2.8], [-7.2, -123, 2.5], [7.2, -132, 2.7], [-7.2, -141, 2.6]]) { const { g, ropes } = sacGeo(.85, this.sacs.length + 2, 11); for (const q of ropes) { q.translate(x, y, z); B.add('flesh', q, new THREE.Color(0x8a4a42)); } const m = new THREE.Mesh(g, this.sacMat.clone()); m.position.set(x, y, z); m.castShadow = true; this.scene.add(m); this.sacs.push({ m, x, y, z, hp: 100, dead: false, t: 0 }); }
    this.roofs.push([-16, -152, 16, -90.5]);
  }
  bridge() {
    const B = this.B, x0 = -182, x1 = -62; B.box('concrete', -122, -1.4, 0, 120, 1.38, 17, 0x7a7c7a); for (const s of [-1, 1]) { this.col(-122, s * 8.2, 120, .6, 5); B.box('concrete', -122, 0, s * 8.2, 120, .7, .4, 0x8a8c8a); B.box('metal', -122, 1.35, s * 8.2, 120, .08, .08, 0x44484c); const w = this.wire(118, 1.6, .24); w.position.set(-122, 0, s * 8.2); this.scene.add(w); for (let x = x0 + 2; x < x1; x += 3) B.box('metal', x, .7, s * 8.2, .08, .7, .08, 0x44484c);
      const cy = x => { const T = [-170, -118, -66]; let a = x < -118 ? -170 : -118, t = (x - a) / 52; return 4 + 17 * Math.pow(Math.abs(t * 2 - 1), 2); }; const pts = []; for (let x = -170; x <= -66; x += 4) pts.push(V(x, cy(x), s * 9)); for (const o of [0, 1.6]) B.add('metal', new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V(p.x, p.y + o, p.z))), 90, .26, 6), new THREE.Color(0x3a4246)); for (let x = -168; x < -67; x += 4) { B.box('metal', x, 0, s * 9, .2, cy(x), .2, 0x3a4246); B.box('metal', x, cy(x), s * 9, .14, 1.6, .14, 0x3a4246); }
      for (const tx of [-170, -118, -66]) { B.box('stone', tx, -12, s * 9.4, 4.2, 38, 3.2, 0x7a7870); B.box('stone', tx, 24.4, s * 9.4, 5.1, 1.1, 4.1, 0x6e6c66); B.box('dark', tx, 8.2, s * 9.4, 1.5, 4.6, 3.4, 0x0a0c0e); B.geo('stone', new THREE.TorusGeometry(1.05, .18, 5, 10, PI), tx, 12.8, s * 9.4, { c: 0x6a6860 }); for (const q of [-1, 1]) { B.box('stone', tx + q * 1.7, 25.4, s * 9.4, .7, 3.4, .7, 0x6a6860); B.geo('stone', new THREE.ConeGeometry(.55, 3.6, 4), tx + q * 1.7, 30.6, s * 9.4, { ry: PI / 4, c: 0x5e5c56 }); } B.geo('stone', new THREE.ConeGeometry(1.15, 5.4, 4), tx, 31.2, s * 9.4, { ry: PI / 4, c: 0x5a5852 }); if (Math.abs(tx) > 60) this.col(tx, s * 9, 4.2, 2.4, 26); } }
    for (const tx of [-170, -118, -66]) { B.box('metal', tx, 19, 0, 1.4, 2.6, 17, 0x3a4246); B.box('metal', tx, 13.5, 0, 1, .7, 17, 0x3a4246); }
    const w = new THREE.Mesh(new THREE.PlaneGeometry(260, 420).rotateX(-PI / 2), new THREE.MeshStandardMaterial({ color: 0x0b1316, roughness: .18, metalness: .3, normalMap: MAT.asphalt.normalMap })); w.geometry.attributes.uv.array.forEach((v, i, a) => a[i] = v * 40); w.position.set(-192, -12, 0); w.layers.set(1); this.scene.add(w); B.box('stone', -62.2, -12.2, 0, 1.4, 12, 420, 0x7a7870);
    this.fire(-152.8,1.13,-3.44,1.34);
    this.barrel(-156,-5.7,0x643126,true);
    this.flare(-155.5,4.1);
    this.rubble(-152,-2.55,2.6,36);
    this.rubble(-157,5.5,2.2,26);
    this.truck(-150, -4.4, 1.35); this.truck(-136, 4.6, 1.9, 0x505442); this.truck(-104, -3.6, 1.5, 0x4a4d3c); this.truck(-88, 4.8, 1.6); this.car(-122, 3.6, 1.2, 0x14181c, { type: 'sedan', police: 1, lights: 1 }); this.car(-113, 5, 1.7, 0x5b5f60, { flip: 1, fire: 1 }); this.car(-96, -5.4, 1.4, 0x3f1d1a); this.car(-76, -4.6, 1.5, 0x283a3e); for (const [x, z, r, q] of [[-128, -5.6, 1.6, 1], [-128, -3, 1.5, 0], [-128, 6, 1.6, 1], [-82, 6, 1.5, 1], [-82, -1, 1.6, 1], [-82, -6, 1.6, 0], [-172, 5, 1.5, 1], [-172, -5, 1.6, 1]]) this.barrier(x, z, r, q); for (const [x, z] of [[-146, 2.4], [-131, -1.6], [-117, -4], [-99, 1.6], [-79, 2.6]]) this.flare(x, z); for (const x of [-160, -140, -120, -100, -80]) for (const s of [-1, 1]) this.lamp(x + s * 5, s * 7.4, s > 0 ? PI : 0, x === -160 && s === 1 ? 1.6 : x === -140 || x === -80 ? .9 : 0); this.sign('QUARANTINE', -128.4, 2.6, 0, 3.6, .9, -PI / 2, '#7a1410', '#e8d8c8'); B.box('metal', -128.4, 0, -1.9, .1, 3.1, .1, 0x44484c); B.box('metal', -128.4, 0, 1.9, .1, 3.1, .1, 0x44484c); this.rubble(-145, 1, 5, 40); this.rubble(-108, 2, 5, 40); this.col(-178, 0, 1, 18, 5); this.crate(-146, 5.6, .9, .4); this.crate(-107, 6.4, 1, .2); for (const s of [-1, 1]) this.barrier(-177, s * 4, 1.57, 1);
  }
  skyline() { city.skyline(this); }


  corpses() {
    const mt = charMaterial(), mh = charMaterial(0, 'human'), R = this.R; const lie = q => c => { for (let i = 0; i < 20; i++) c.update(.05, { dead: 1 }); c.fall = 1; c.body.rotation.x = -1.52 * (q % 2 ? 1 : -1); c.body.position.y = .13; const r = (n, x, y, z) => c.b[n].rotation.set(x, y, z); r('armL', -.3 - q * .2, 0, 1.2 - q * .3); r('armR', .1, 0, -1.6 + q * .4); r('foreL', -.9, 0, 0); r('foreR', -.5, 0, 0); r('thighL', -.5 * (q % 3), 0, .3); r('thighR', -.1, 0, -.35); r('shinL', .9, 0, 0); r('shinR', .2, 0, 0); r('spine', 0, .2, .2); r('head', 0, .8, .2); }; const G = [0, 1, 2].map(q => bake(q === 2 ? 'cole' : 'thrall', lie(q))); const spots = [[-150, 1.5], [-138, -2], [-110, -1], [-90, 0], [-40, -30], [-32, -34], [-28, -44], [-41, -38], [-30, -27], [-38, -52], [-25, -48], [3, 46], [-3, 4], [6, -26], [-2, -66], [70, -3], [86, -2.6], [108, -2], [115, .3], [-34, 25], [-44, 20], [3, -98], [-5, -120], [14, 24], [40, -30]]; G.forEach(g => g.computeBoundingSphere()); spots.forEach(([x, z], i) => { const m = new THREE.Mesh(G[i % 3], i % 3 === 2 ? mh : mt); m.rotation.y = R() * 7; m.position.set(x, 0, z); m.castShadow = false; m.receiveShadow = true; m.layers.set(1); this.scene.add(m); this.bodies.push(m); for (let k = 0; k < 2; k++) this.g.decal(x + R.range(-.7, .7), z + R.range(-.7, .7), R.range(.6, 1.3)); });
  }
  grassMesh() {
    const g = new THREE.BufferGeometry(), pos = [], uv = [], idx = []; for (let b = 0; b < 7; b++) { const a = b * 2.4 + .3, dx = Math.cos(a), dz = Math.sin(a), ox = Math.cos(a * 2.3) * .12, oz = Math.sin(a * 2.3) * .12, w = .017, h = .62 + .38 * Math.sin(b * 7), ln = .18 + .16 * Math.cos(b * 5), i = pos.length / 3; pos.push(ox - dx * w, 0, oz - dz * w, ox + dx * w, 0, oz + dz * w, ox + dz * ln * .4 - dx * w * .7, h * .6, oz - dx * ln * .4 - dz * w * .7, ox + dz * ln * .4 + dx * w * .7, h * .6, oz - dx * ln * .4 + dz * w * .7, ox + dz * ln, h, oz - dx * ln); uv.push(0, 0, 1, 0, 0, .6, 1, .6, .5, 1); idx.push(i, i + 1, i + 2, i + 1, i + 3, i + 2, i + 2, i + 3, i + 4); } g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); const n = g.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, n.getX(i) * .3, 1, n.getZ(i) * .3);
    const mt = new THREE.MeshStandardMaterial({ side: 2, roughness: .7, color: 0xffffff }); mt.onBeforeCompile = s => { s.uniforms.uT = U.uT; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT; varying float gy;').replace('#include <begin_vertex>', '#include <begin_vertex>\ngy=position.y; vec4 gw=instanceMatrix*vec4(position,1.); transformed.x+=sin(uT*1.9+gw.x*.35+gw.z*.2)*.16*gy*gy; transformed.z+=cos(uT*1.4+gw.z*.4)*.09*gy*gy;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float gy;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb*=mix(.16,1.25,clamp(gy*1.1,0.,1.));'); }; const DRY = new THREE.Color(.105, .078, .036), by = {}; for (const q of this.grass) { if (Math.abs(q[0]) < 21 && q[1] > 60 && q[1] < 101) continue; (by[Math.floor(q[0] / 30) + '|' + Math.floor(q[1] / 30)] ||= []).push(q); } const c = new THREE.Color(); for (const k in by) { const L = by[k], m = new THREE.InstancedMesh(g, mt, L.length); L.forEach(([x, z, s], i) => { m.setMatrixAt(i, new THREE.Matrix4().compose(V(x, 0, z), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), i * 2.4), V(s, s, s))); m.setColorAt(i, c.setRGB(.062, .06, .028).lerp(DRY, noise2(x * .13 + 90, z * .13 + 20) * .9).multiplyScalar(.45 + .75 * noise2(x * .2 + 60, z * .2 + 200))); }); m.receiveShadow = true; m.computeBoundingSphere(); m.layers.set(1); this.scene.add(m); }
  }
  // Ammunition and medicine laid in just before the places that need them. Always added
  // last: saves remember searched boxes by their place in the list.
  warStores() {
    for (const [x, z, ry, stock] of CACHES) this.addLoot(x, z, 'cache', 'ammo', ry).stock = stock;
  }
  lootSpots() {
    const A = (z, t, L) => L.forEach(([x, y, r]) => this.addLoot(x, y, z, t, r || 0)); A('army', 'ammo', [[-147, 6.4, .2], [-133, -6.3, 0], [-101, 6.6, 1], [-86, -6.6, .3], [-41, 28, .4], [-26, 38, 0], [-57, 26, 1.5], [-31, 24, .6], [-49, 38, .2]]); A('street', 'bag', [[-8.6, 32, .3], [9, 44, 1], [-9, -14, 0], [8.8, -30, .4], [-8.8, -66, 1], [15, -47, 0], [-30, 6.2, .4], [26, -6.6, 0], [54, 6, .7], [-20, -80, .2], [22, -86, .5]]); A('street', 'crate', [[8.9, 21.8, 1.57], [-17, -47.8 + 4, 0], [-26, 12.8 + 2, .2], [44, -6.4, .1], [28, 32, 0]]); A('med', 'shelf', [[13.4, 13.9, 0], [18, 17.3, 0], [15, 21.3, 0], [20, 23.1, 0], [22.6, 11.6, 0]]); A('med', 'locker', [[21, 25.5, PI]]); A('fuel', 'crate', [[34, 32.6, 0], [46, 32.4, .2], [52, 21, 1.5], [30, 13, .3]]); A('garden', 'crate', [[24, -26, .3], [47, -34, 1], [39, -49.6, 0], [26, -57, .6], [46, -60, 0]]); A('yard', 'crate', [[-45, -30, .3], [-26, -60.5, 0], [-46.4, -55, 1.5], [-22, -25, .2]]); this.addLoot(-43, -60.6, 'army', 'ammo', 0, 4.6); this.addLoot(-30, -61, 'med', 'bag', .4, 4.6); A('metro', 'locker', [[78, -6.6, 0], [94, -6.6, 0], [113, -6.6, 0]]); A('metro', 'ammo', [[127, -5.4, .3], [98.6, .2, 0]]); A('church', 'crate', [[-13, -95, .2], [13, -98, .4], [13, -124, 0], [-13, -146, .3]]); for (const l of this.loot) if (l.y > 1) { const c = this.cols.at(-1); } 
    this.notes = [[-134.6, -2.4, 'Corporal’s log', 'Hour nine. The things on the wire are the ones we buried on Tuesday. They remember how gates work.'], [21.6, 20, 'Pharmacist’s note', 'They will not cross the violet lamps. If anyone still has flash powder and silver, there is your cure.'], [84, -6, 'Metro maintenance slip', 'Tunnel 3 is breathing. I know how that sounds. Warm air, in and out, every six seconds.'], [-26, -36, 'Child’s drawing', 'Four people hold hands behind a fence. A fifth stands outside it, very tall, with a crown.'], [43, -58, 'Gardener’s diary', 'They hunt by sound first. I lay in the long grass for two days and they walked past my hands.'], [3, -146.4, 'The Bishop’s confession', 'He was under the altar before there was an altar. We were never his priests. We were his locks.']].map(([x, z, t, b]) => ({ x, z, t, b, got: false }));
  }
  /* ---------- navigation: distance field over a 1 m grid ---------- */
  nav() { this.nx0 = -182; this.nz0 = -154; this.nw = 320; this.nh = 306; this.blk = new Uint8Array(this.nw * this.nh); for (const c of this.cols) this.stamp(c, 1); this.fld = new Uint16Array(this.nw * this.nh).fill(65535); this.que = new Int32Array(this.nw * this.nh); }
  stamp(c, v) { if (c.y0 > 1.6 || c.y1 < .5) return; const r = Math.hypot(c.hw, c.hd) + 1; for (let x = Math.floor(c.x - r); x <= c.x + r; x++) for (let z = Math.floor(c.z - r); z <= c.z + r; z++) { const i = x - this.nx0, j = z - this.nz0; if (i < 0 || j < 0 || i >= this.nw || j >= this.nh) continue; const [lx, lz] = this.loc(c, x + .5, z + .5); if (Math.abs(lx) < c.hw + .34 && Math.abs(lz) < c.hd + .34) this.blk[i + j * this.nw] = v; } }
  restamp(c, on) { c.on = on; this.stamp(c, on ? 1 : 0); }
  flow(x, z, max = 75, F = this.fld) { const w = this.nw, Q = this.que, b = this.blk; F.fill(65535); let s = Math.floor(x - this.nx0) + Math.floor(z - this.nz0) * w, h = 0, t = 0; F[s] = 0; Q[t++] = s; const N = [1, -1, w, -w]; while (h < t) { const c = Q[h++], d = F[c]; if (d > max) break; for (const n of N) { const q = c + n; if (q < 0 || q >= F.length || F[q] !== 65535 || (b[q] && d > 1)) continue; F[q] = d + 1; Q[t++] = q; } } }
  dirTo(x, z, out, fld = this.fld) { const w = this.nw, i = Math.floor(x - this.nx0), j = Math.floor(z - this.nz0); let best = fld[i + j * w] ?? 65535, bx = 0, bz = 0; if (best === 65535) best = 65534; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { if (!a && !b) continue; const k = i + a + (j + b) * w, v = fld[k]; if (v === undefined || v === 65535) continue; if (a && b && (this.blk[i + a + j * w] || this.blk[i + (j + b) * w])) continue; const e = v + (a && b ? .4 : 0); if (e < best) { best = e; bx = a; bz = b; } } if (!bx && !bz) return false; const tx = i + bx + .5 + this.nx0 - x, tz = j + bz + .5 + this.nz0 - z, l = Math.hypot(tx, tz) || 1; out.set(tx / l, 0, tz / l); return true; }
  inTall(x, z) { return this.tall.some(a => x > a[0] && x < a[2] && z > a[1] && z < a[3]); }
  indoors(x, z) { return this.roofs.findIndex(a => x > a[0] && x < a[2] && z > a[1] && z < a[3]); }
}
