// The abandoned house where the hunt begins: a yard, a hall and four rooms below, a gallery and
// bedrooms above, and under the last roof the room where he sleeps. East (+x) is always further in.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { World } from './world.js';
import { V, rng, lerp, clamp, noise2 } from './util.js';
import { Batch, MAT, U } from './gfx.js';
import { atlas, glowMeshes, put } from './city.js';
import { flameMesh } from './dressing.js';
import * as K from './kit.js';
import * as H from './housekit.js';
import { furnish, yard, growOver, dead, guest, finds } from './housefill.js';

const { Kit, OAK, WALNUT, BRASS, IRON } = H,
  PI = Math.PI,
  C3 = (c) => new THREE.Color(c),
  BRICK = 0x7d5b50,
  STONE = 0x8d877c;
export const UP = 4; // height of the upper floor
const VOID = [2.5, -3, 12, 3], // the stairwell, open from hall to ceiling
  SKY = [6, -2, 11, 2], // the roof light above it
  STAIR = { x: 5.2, w: 1.5, n: 22, run: 6.8 / 22, rise: 4 / 22 };

/* ---------- plan ---------- */
const PAINT = 0x9a968a;
export const ROOMS = [
  { id: 'hall', r: [0.45, -5, 14, 5], y: 0, h: 3.7, floor: 'tile', paper: 0x7d8a66, crown: 0 },
  { id: 'parlour', r: [0.45, -13, 9.5, -5.3], y: 0, h: 3.7, paper: 0xb0604e },
  { id: 'library', r: [9.8, -13, 19.75, -5.3], y: 0, h: 3.7, paper: 0x6d7f5e, wood: WALNUT },
  { id: 'dining', r: [0.45, 5.3, 11, 13], y: 0, h: 3.7, paper: 0x5d7f8c },
  { id: 'kitchen', r: [11.3, 5.3, 19.75, 13], y: 0, h: 3.7, floor: 'tile', mat: 'lime', paper: 0xc4b99c, wood: 0x8a7a5c, rail: 0 },
  { id: 'passage', r: [14.3, -5, 19.75, 5], y: 0, h: 3.7, mat: 'lime', paper: 0xa89c84, wood: 0x6e5a48, rail: 0 },
  { id: 'gallery', r: [0.45, -5, 14, 5], y: UP, h: 3.4, paper: 0x7d8a66 },
  { id: 'nursery', r: [9.8, -13, 19.75, -5.3], y: UP, h: 3.4, paper: 0xa9b49c, wood: PAINT },
  { id: 'bedroom', r: [0.45, 5.3, 11, 13], y: UP, h: 3.4, paper: 0x83587a },
  { id: 'ante', r: [14.3, -5, 19.75, 5], y: UP, h: 3.4, paper: 0x7d6258 }
];
const door = (ax, at, a, b, y = 0, h = 2.6) => ({ ax, at, a, b, y, h }),
  win = (ax, at, u, y, o = {}) => ({ ax, at, a: u - (o.w || 1.3) / 2, b: u + (o.w || 1.3) / 2, y, h: o.h || 2.2, win: 1, bad: 0.3, ...o }),
  RED = 0x6e2420,
  GREY = 0x8c8a80;
// every opening in the house: along which axis its wall runs, where that wall stands, from, to, sill, height
export const HOLES = [
  { ...door('z', 0.2, -1, 1, 0, 2.9), id: 'front' },
  door('x', -5.15, 3, 5),
  door('z', 9.65, -10, -8),
  door('x', -5.15, 16, 18),
  door('x', 5.15, 16, 18),
  door('z', 11.15, 8, 10),
  door('x', 5.15, 3, 5),
  { ...door('z', 14.15, 2, 4), id: 'short' },
  door('z', 14.15, -1, 1, UP),
  door('x', -5.15, 11, 13, UP),
  door('x', 5.15, 6, 8, UP),
  { ...door('z', 20, -1, 1, UP, 2.9), id: 'doors' },
  win('x', -13.25, 3, 0.75, { drape: RED }),
  win('x', -13.25, 6.8, 0.75, { drape: RED, bad: 0.6 }),
  win('x', -13.25, 12.3, 0.75, { bad: 0.35 }),
  win('x', -13.25, 16.8, 0.75, { boards: 3, bad: 0.7 }),
  win('x', -13.25, 12.3, UP + 0.75, { drape: GREY }),
  win('x', -13.25, 16.8, UP + 0.75, { drape: GREY, bad: 0.75 }),
  win('z', 0.2, -11, 0.75, { drape: RED, bad: 0.15 }),
  win('z', 0.2, -7.6, 0.75, { boards: 4, bad: 0.8 }),
  win('z', 0.2, 7.6, 0.75, { drape: 0x33444a }),
  win('z', 0.2, 11, 0.75, { drape: 0x33444a, boards: 3, bad: 0.6 }),
  win('z', 0.2, 0, UP + 0.75, { w: 2.2, drape: 0x3c4a34, bad: 0.2 }),
  win('z', 0.2, 7.6, UP + 0.75, { drape: 0x4c2742 }),
  win('z', 0.2, 11, UP + 0.75, { drape: 0x4c2742, bad: 0.5 }),
  win('x', 13.25, 3, 0.75, { drape: 0x33444a }),
  win('x', 13.25, 7.5, 0.75, { boards: 4, bad: 0.7 }),
  win('x', 13.25, 15.5, 0.75, { bad: 0.5 }),
  win('x', 13.25, 3, UP + 0.75, { drape: 0x4c2742 }),
  win('x', 13.25, 7.5, UP + 0.75, { boards: 3, bad: 0.6 }),
  win('z', 20, -10.7, 0.75, { drape: 0x3c4a34, bad: 0.35 }),
  win('z', 20, 10.7, 0.75, { bad: 0.65 }),
  win('z', 20, -10.7, UP + 0.75, { drape: GREY, bad: 0.35 }),
  ...[24, 29, 34].flatMap((x) => [-8.225, 8.225].map((z) => win('x', z, x, UP + 1.5, { w: 1.4, h: 4.5, arch: 1, bad: 0.3 })))
];
// [axis, where, thickness, from, to, bottom, top]
const WALLS = [
  ['z', 0.2, 0.5, -13.5, 13.5, 0, 7.7],
  ['z', 20, 0.5, -13.5, 13.5, 0, 7.7],
  ['x', -13.25, 0.5, -0.05, 20.25, 0, 7.7],
  ['x', 13.25, 0.5, -0.05, 20.25, 0, 7.7],
  ['x', -5.15, 0.3, 0.45, 19.75, 0, 7.7],
  ['x', 5.15, 0.3, 0.45, 19.75, 0, 7.7],
  ['z', 9.65, 0.3, -13, -5.3, 0, 7.7],
  ['z', 11.15, 0.3, 5.3, 13, 0, 7.7],
  ['z', 14.15, 0.3, -5, 5, 0, 7.7],
  ['x', -8.225, 0.45, 20.25, 37.45, UP, 12],
  ['x', 8.225, 0.45, 20.25, 37.45, UP, 12],
  ['z', 37.225, 0.45, -8.45, 8.45, UP, 16]
];
// what can be seen from where. The rest is not drawn, and its lamps are out, since light here does not stop at walls.
const SEEN = {
  yard: ['yard', 'hall', 'gallery', 'parlour', 'dining', 'trim', 'roof', 'woods'],
  hall: ['hall', 'gallery', 'parlour', 'dining', 'passage', 'yard', 'roof', 'woods'],
  parlour: ['parlour', 'hall', 'gallery', 'library', 'yard', 'woods'],
  library: ['library', 'parlour', 'passage', 'woods'],
  passage: ['passage', 'library', 'kitchen', 'hall', 'gallery'],
  kitchen: ['kitchen', 'dining', 'passage', 'woods'],
  dining: ['dining', 'hall', 'gallery', 'kitchen', 'yard', 'woods'],
  gallery: ['gallery', 'hall', 'ante', 'nursery', 'bedroom', 'yard', 'roof', 'woods'],
  nursery: ['nursery', 'gallery', 'woods'],
  bedroom: ['bedroom', 'gallery', 'yard', 'woods'],
  ante: ['ante', 'gallery', 'chamber'],
  chamber: ['chamber', 'ante', 'woods'],
  // the last shot of him, from outside
  sky: ['chamber', 'trim', 'roof', 'woods', 'yard']
};
const DARK = { parlour: 'yard', dining: 'yard', chamber: 'ante' }; // drawn, but their lamps stay out
// static geometry grouped by the room it stands in
class Zoned extends Batch {
  add(mat, g, color = 0xffffff) {
    if (!g.boundingBox) g.computeBoundingBox();
    (this.m[mat + '|' + zone(g.boundingBox.getCenter(_v), mat)] ||= []).push([g, new THREE.Color(color)]);
  }
}
const _v = V();
function zone({ x, y, z }, mat) {
  if (y > 3.9 && x > 20.02 && x < 37.23 && Math.abs(z) < 8.23) return 'chamber';
  if (y < 7.9 && x > 0.2 && x < 19.99 && Math.abs(z) < 13.24) for (const m of ROOMS) if (m.y === (y > 3.72 ? UP : 0) && x > m.r[0] - 0.24 && x < m.r[2] + 0.24 && z > m.r[1] - 0.24 && z < m.r[3] + 0.24) return m.id;
  if (x > -0.8 && x < 38.6 && Math.abs(z) < 14.8) return mat === 'brick' || mat === 'lime' ? 'shell' : 'trim';
  return x < 1.5 && x > -38 && Math.abs(z) < 22 ? 'yard' : 'woods';
}
export const HANG = V(29, 12, 0); // the beam he hangs from
// where the moon stands in the sky, and where its light comes from. For his room it moves round behind the
// great window: nobody can see the sky on the way there.
const MOON = [V(1, 0.345, -0.44).normalize(), V(46, 37, -19).normalize()],
  BEHIND = [V(1, 0.27, -0.015).normalize(), V(1, 0.62, -0.05).normalize()];
const AIR = {
  yard: { rim: 0.55, fog: 0x2a3a44, den: 0.017, top: 0x060a10, hor: 0x16222a, gl: 0.25, fire: 0.25, hemi: 1.15, hc: 0x7d9fb4, gc: 0x1c1a16, sun: 1.7, sc: 0xa9c4d8, exp: 1.4, env: 0.3 },
  // next to nothing without a light: the torch, a candle, or a thin patch of moon
  rooms: { rim: 0, fog: 0x030405, den: 0.012, top: 0x060a10, hor: 0x16222a, gl: 0.25, fire: 0.25, hemi: 0.07, hc: 0x8fa6b4, gc: 0x4a3828, sun: 0.9, sc: 0xa9c4d8, exp: 1.6, env: 0.025 },
  chamber: { rim: 0.05, fog: 0x080b0e, den: 0.014, top: 0x060a10, hor: 0x16222a, gl: 0.25, fire: 0.25, hemi: 0.14, hc: 0x8fa6b4, gc: 0x3c281e, sun: 3, sc: 0xb4cbdc, exp: 1.55, env: 0.05 }
};
AIR.sky = { ...AIR.yard, den: 0.006, exp: 1.5 };
AIR.red = { ...AIR.sky, sc: 0xff6a48, sun: 3, fog: 0x2a1c20 };

export class House extends World {
  constructor(gfx) {
    super(gfx);
    this.id = 'house';
    this.B = new Zoned(gfx.scene);
    this.R = rng(1889);
    this.facilities = {};
    this.segs = [];
    this.slots = [];
    this.beacons = [];
    this.towers = [];
    this.nestSites = [];
    this.places = [];
    this.spawns = [];
    this.tall = [];
    this.lit = [];
    this.thin = {};
    this.labels = [];
    // the city keeps its generator, bench and bell somewhere: here they are out of reach
    const far = { x: -300, z: 300 };
    this.bench = this.stash = this.bell = far;
    this.gen = { ...far, hp: 1, max: 1, on: false, led: { material: { color: new THREE.Color() } }, light: { c: new THREE.Color(), i: 0 }, g: { position: V(-300, 0, 300) } };
  }

  build(models = {}) {
    const g = this.g,
      B = this.B;
    this.models = models;
    MAT.print ||= new THREE.MeshStandardMaterial({ map: atlas(), alphaTest: 0.3, roughness: 0.75, vertexColors: true, side: 2 });
    H.surfaces();
    this.k = new Kit(B, undefined, this.R);
    // roofs keep the sky out of sight but let the moon in through the openings below them
    this.top = new THREE.Group();
    this.tk = new Kit(new Batch(this.top), undefined, this.R);
    this.shell();
    this.roofing();
    this.interior();
    this.stairs();
    this.under();
    this.chamber();
    this.solids();
    furnish(this);
    yard(this);
    growOver(this);
    dead(this);
    guest(this);
    finds(this);
    this.tris = B.build();
    this.tk.B.build();
    this.top.traverse((o) => (o.castShadow = false));
    this.scene.add(this.top);
    this.parts = this.scene.children.filter((o) => o.isMesh && o.name.includes('|'));
    glowMeshes(this);
    this.fire = flameMesh(this);
    this.sheers();
    this.beams();
    this.motes();
    this.buildProps();
    this.grassMesh();
    g.bakeContact(this.cols);
    this.fxM = g.fires(this.fx) || [];
    this.roofs = [[0, -13.5, 20, 13.5], [20, -8.45, 37.45, 8.45], [-3.6, -3.4, 0, 3.4]];
    this.nav();
    this.show('yard');
    this.enter();
  }
  // what changes in the view for as long as the house is on stage
  enter() {
    const g = this.g;
    g.skyU.uPale.value = 1;
    // blood does not lie on a flight of stairs: there it goes out of sight
    g.base = (x, z, y) => (x > STAIR.x && x < VOID[2] && Math.abs(z) < 1.6 ? -1 : this.floor(x, z, y));
  }
  leave() {
    const g = this.g;
    g.skyU.uPale.value = 0;
    g.skyU.uAt.value.copy(MOON[0]);
    g.sunDir.copy(MOON[1]);
    g.base = null;
    g.dry = false;
    g.torch.angle = 0.46;
    g.torch.penumbra = 0.55;
    g.reach();
    this.room = null;
  }

  /* ---------- frames and openings ---------- */
  // a frame on a wall: x runs along it, z points out of it. Also how to turn a world position into its x.
  on(ax, s, at, u0, u1, y = 0, k = this.k) {
    const [x, z, ry, u] = ax === 'x' ? (s > 0 ? [u0, at, 0, (v) => v - u0] : [u1, at, PI, (v) => u1 - v]) : s > 0 ? [at, u1, PI / 2, (v) => u1 - v] : [at, u0, -PI / 2, (v) => v - u0];
    return [k.at(x, y, z, ry), u];
  }
  cut(ax, at, u0, u1, y0, y1, u) {
    return HOLES.filter((h) => h.ax === ax && Math.abs(h.at - at) < 0.45 && h.a > u0 - 0.01 && h.b < u1 + 0.01 && h.y > y0 - 0.01 && h.y < y1).map((h) => ({ ...h, a: Math.min(u(h.a), u(h.b)), b: Math.max(u(h.a), u(h.b)), y: h.y - y0 }));
  }
  // a level sheet facing up or down, its pattern laid in metres
  sheet(mat, x0, z0, x1, z1, y, c, up = 1, k = this.k, turn = 0) {
    if (x1 - x0 < 0.01 || z1 - z0 < 0.01) return;
    const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(up ? -PI / 2 : PI / 2).translate((x0 + x1) / 2, y, (z0 + z1) / 2),
      p = g.attributes.position,
      m = MAT[mat].userData.m || 1;
    for (let i = 0; i < 4; i++) turn ? g.attributes.uv.setXY(i, p.getZ(i) / m, p.getX(i) / m) : g.attributes.uv.setXY(i, p.getX(i) / m, p.getZ(i) / m);
    k.put(mat, g, c);
  }
  // the same with a rectangular opening left in it
  ring(mat, [x0, z0, x1, z1], [a0, b0, a1, b1], y, c, up, k, turn) {
    this.sheet(mat, x0, z0, x1, b0, y, c, up, k, turn);
    this.sheet(mat, x0, b1, x1, z1, y, c, up, k, turn);
    this.sheet(mat, x0, b0, a0, b1, y, c, up, k, turn);
    this.sheet(mat, a1, b0, x1, b1, y, c, up, k, turn);
  }
  quad(k, mat, a, b, c, d, col) {
    const g = new THREE.BufferGeometry(),
      m = MAT[mat].userData.m || 1,
      w = a.distanceTo(b) / m,
      h = a.distanceTo(d) / m,
      top = d.distanceTo(c) / m,
      off = b.clone().sub(a).normalize().dot(d.clone().sub(a)) / m;
    g.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c, ...d], 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, w, 0, off + top, h, off, h], 2));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.computeVertexNormals();
    k.put(mat, g, col);
  }
  sheer = (k, g, mat = 'pane') => (this.thin[mat] ||= []).push(g.applyMatrix4(k.M));
  part(k, mat, g, c) {
    put({ B: k.B }, mat, g, k.M, c);
  }
  lamp_(room, x, y, z, c = 0xff9a48, i = 7, r = 6, flick = 0.22) {
    // indoors a flame lights its own corner and no more
    const near = room === 'yard' || room === 'chamber' ? 1 : 0.55,
      e = this.g.light(V(x, y, z), c, i * 2.4 * near, r * (near < 1 ? 0.95 : 1.15), flick);
    e.room = room;
    this.lit.push(e);
    return e;
  }

  /* ---------- outside ---------- */
  shell() {
    const side = (ax, s, at, u0, u1, y0, y1, t = 0.25) => {
      const [k, u] = this.on(ax, s, at, u0, u1, y0),
        L = u1 - u0,
        hs = this.cut(ax, at, u0, u1, y0, y1, u);
      H.pierce(k, 'brick', L, y1 - y0, hs, t, BRICK);
      for (const h of hs)
        if (h.win) {
          const q = k.at((h.a + h.b) / 2, h.y, 0.001),
            w = K.windowSet(h.b - h.a, h.h, h.arch ? 'point' : 'flat');
          for (const g of w.stone) this.part(q, 'stone', g, STONE);
        }
      return [k, u, hs];
    };
    const blind = (k, u, y, w = 1.3, h = 2.2) => {
        const q = k.at(u, y, 0.001),
          s = K.windowSet(w, h, 'flat');
        for (const g of s.stone) this.part(q, 'stone', g, STONE);
        for (const g of s.trim) this.part(q, 'wood', g, 0x8d867a);
        for (const g of s.bars) this.part(q, 'wood', g, 0x8d867a);
        for (const g of s.glass) this.part(q, 'glass', g, 0xffffff);
      },
      faces = [['z', -1, -0.05, -13.5, 13.5], ['x', -1, -13.5, -0.05, 20.25], ['x', 1, 13.5, -0.05, 20.25], ['z', 1, 20.25, -13.5, 13.5]];
    for (const [ax, s, at, u0, u1] of faces) {
      const L = u1 - u0,
        [k, u, low] = side(ax, s, at, u0, u1, 0, 4),
        [up] = side(ax, s, at, u0, u1, 4, 7.75),
        front = ax === 'z' && s < 0;
      // plinth, string course and cornice in stone; the plinth stops for the front door
      for (const [a, b] of front ? [[0, L / 2 - 1.25], [L / 2 + 1.25, L]] : [[0, L]]) this.part(k.at((a + b) / 2, 0, 0), 'stone', K.moulding('plinth', b - a), STONE);
      this.part(k.at(L / 2, 3.86, 0), 'stone', K.moulding('course', L + 0.3), STONE);
      this.part(k.at(L / 2, 7.4, 0), 'stone', K.moulding('cornice', L + 1.1), STONE);
      for (const a of [0.24, L - 0.24]) for (let i = 0; i < 15; i++) if (Math.abs(i * 0.46 + 0.95 - 3.98) > 0.24) k.box('stone', a + (a < 1 ? 1 : -1) * (i % 2 ? 0.08 : 0), 0.74 + i * 0.46, 0.015, i % 2 ? 0.64 : 0.46, 0.43, 0.06, C3(STONE).multiplyScalar(this.R.range(0.75, 1.05)));
      if (front) for (const z of [-7.6, -11]) blind(up, u(z), 0.75);
      if (ax === 'x' && s < 0) for (const x of [3, 6.8]) blind(up, u(x), 0.75);
      if (ax === 'x' && s > 0) blind(up, u(15.5), 0.75), blind(k, u(11.5), 0.75);
      if (ax === 'z' && s > 0) blind(up, u(10.7), 0.75);
      // ivy and its dead stems
      if (front || (ax === 'x' && s < 0)) this.ivy(k, front ? u(-12.6) : u(0.8), front ? 3.4 : 3, front ? 6.6 : 5);
      if (low.length && front) this.ivy(k, u(12.9), 2.2, 7.4);
    }
    // the chamber stands on a blind storey of its own
    for (const [ax, s, at, u0, u1] of [['x', -1, -8.45, 20.25, 37.45], ['x', 1, 8.45, 20.25, 37.45]]) {
      const [k, u] = side(ax, s, at, u0, u1, 0, 4, 0.22);
      side(ax, s, at, u0, u1, 4, 12, 0.22);
      const L = u1 - u0;
      this.part(k.at(L / 2, 0, 0), 'stone', K.moulding('plinth', L), STONE);
      this.part(k.at(L / 2, 3.86, 0), 'stone', K.moulding('course', L), STONE);
      this.part(k.at(L / 2, 11.6, 0), 'stone', K.moulding('cornice', L), STONE);
      for (const x of [21.6, 26.5, 31.5, 36.7]) {
        const c = u(x);
        k.box('stone', c, 0, 0.45, 0.7, 5.2, 0.95, STONE);
        k.box('stone', c, 5.2, 0.3, 0.62, 3.6, 0.62, STONE);
        this.quad(k, 'stone', V(c - 0.35, 5.2, 0.93), V(c + 0.35, 5.2, 0.93), V(c + 0.35, 5.75, 0.55), V(c - 0.35, 5.75, 0.55), STONE);
        this.quad(k, 'stone', V(c - 0.31, 8.8, 0.62), V(c + 0.31, 8.8, 0.62), V(c + 0.31, 9.6, 0), V(c - 0.31, 9.6, 0), STONE);
      }
    }
    // front door case
    const [f, u] = this.on('z', -1, -0.05, -13.5, 13.5);
    for (const s of [-1, 1]) {
      f.box('stone', u(0) + s * 1.19, 0, 0.08, 0.36, 3, 0.2, STONE);
      f.box('stone', u(0) + s * 1.19, 0, 0.1, 0.42, 0.3, 0.26, STONE);
    }
    f.box('stone', u(0), 2.92, 0.08, 2.9, 0.42, 0.24, STONE);
    f.soft('stone', u(0), 2.86, 0.16, 0.4, 0.62, 0.28, 0.03, C3(STONE).multiplyScalar(1.1));
  }
  // bare stems spread up a wall
  ivy(k, x, w, h) {
    const R = this.R;
    for (let i = 0; i < 11; i++) {
      const p = [V(x + R.range(-0.4, 0.4), 0, 0.05)];
      let a = PI / 2 + R.range(-0.5, 0.5);
      for (let j = 0; j < 9; j++) {
        a += R.range(-0.45, 0.45) + (PI / 2 - a) * 0.2;
        const q = p.at(-1).clone().add(V(Math.cos(a), Math.sin(a), 0).multiplyScalar(h / 10));
        q.x = clamp(q.x, x - w, x + w);
        q.z = 0.05 + R() * 0.05;
        p.push(q);
      }
      k.put('bark', H.limb(p, 0.035, 0.006, 5, 22), 0x4a443a);
      for (let j = 0; j < 26; j++) {
        const q = p[2 + ((R() * 8) | 0)];
        const g = new THREE.PlaneGeometry(0.1, 0.12).rotateZ(R() * 6).rotateX(R.range(-0.7, 0.4)).translate(q.x + R.range(-0.3, 0.3), q.y + R.range(-0.3, 0.3), 0.07 + R() * 0.07);
        k.put('sheet', g, C3([0x2b3018, 0x3a2f1a, 0x23291a][(R() * 3) | 0]).multiplyScalar(R.range(0.5, 1)));
      }
    }
  }
  roofing() {
    const k = this.tk,
      slate = 0x8a8f98,
      lead = 0x5c6064;
    // the main roof stops at a flat deck with iron cresting, and the roof light stands in the middle of it
    this.part(k.at(10.1, 7.9, 0), 'slate', K.hipRoof(21.5, 28.1, 4.2, 5.2), slate);
    this.ring('metal', [4.4, -9, 15.8, 9], SKY, 12.1, lead, 1, k);
    for (const [x, z, ry, L] of [[4.6, 0, PI / 2, 17.6], [15.6, 0, PI / 2, 17.6], [10.1, -8.8, 0, 11], [10.1, 8.8, 0, 11]]) this.part(k.at(x, 12.1, z, ry), 'iron', crest(L), 0x3a3c3e);
    const [a, c, b, d] = SKY,
      mx = (a + b) / 2;
    for (const [x, z, ry, L] of [[mx, c, PI, b - a], [mx, d, 0, b - a], [a, 0, -PI / 2, d - c], [b, 0, PI / 2, d - c]]) {
      const q = k.at(x, 7.4, z, ry);
      // the shaft below it, seen from inside
      q.at(0, 0, 0, PI).skin('lime', -L / 2, 0, L / 2, 4.7, 0, 0.05, 0xb0a894);
      for (let i = 0; i <= 5; i++) q.box('metal', -L / 2 + (L * i) / 5, 4.7, 0, 0.07, 1.1, 0.07, lead);
      q.box('metal', 0, 5.8, 0, L + 0.1, 0.1, 0.12, lead);
      q.box('metal', 0, 4.6, 0, L + 0.2, 0.14, 0.2, lead);
      this.sheer(q, new THREE.PlaneGeometry(L, 1.1).translate(0, 5.25, 0));
      for (let i = -2; i <= 2; i++) q.bar('metal', V((L * i) / 5, 5.85, 0), V(((L * i) / 5) * 0.2, 7.6, -(ry % PI ? b - a : d - c) / 2), 0.03, lead);
    }
    // chimneys
    for (const [x, z, w, h] of [[7.3, -9, 1.5, 4.6], [16.8, 8.2, 1.7, 5], [16.4, -9.6, 1.2, 4.4]]) {
      const q = k.at(x, 9.4, z);
      q.box('brick', 0, 0, 0, w, h, 0.8, BRICK);
      q.box('stone', 0, h - 0.5, 0, w + 0.2, 0.16, 1, STONE);
      q.box('stone', 0, h, 0, w + 0.24, 0.14, 1.04, STONE);
      for (let i = 0; i < 3; i++) q.turn('plaster', [[0.13, 0], [0.11, 0.45], [0.14, 0.5], [0.14, 0.58]], (i - 1) * w * 0.3, h + 0.14, 0, 0x8a5c46, 10);
    }
    // a gable over the porch, with one window in it
    const g = k.at(-0.05, 7.7, 0, -PI / 2),
      tri = new THREE.Shape([[-3.5, 0], [3.5, 0], [0, 4.4]].map((p) => new THREE.Vector2(...p)));
    tri.holes.push(new THREE.Path(K.archShape(1.1, 1.9, 'point').getPoints(8).map((p) => p.add(new THREE.Vector2(0, 0.8)))));
    this.part(g.at(0, 0, 0.1), 'brick', K.extrude(tri, 0.3), BRICK);
    for (const q of K.windowSet(1.1, 1.9, 'point').stone) this.part(g.at(0, 0.8, 0.25), 'stone', q, STONE);
    for (const q of K.windowSet(1.1, 1.9, 'point').bars) this.part(g.at(0, 0.8, 0.12), 'wood', q, 0x6a645a);
    for (const s of [-1, 1]) {
      const p = [V(s * 3.95, -0.5, 0.75), V(s * 3.95, -0.5, -5), V(0, 4.75, -5), V(0, 4.75, 0.75)];
      s > 0 ? this.quad(g, 'slate', ...p, slate) : this.quad(g, 'slate', p[1], p[0], p[3], p[2], slate);
      // carved boards along the edge
      const L = p[0].distanceTo(p[3]),
        b = g.at(s * 1.975, 2.02, 0.72, 0, 0, Math.atan2(5.25, -s * 3.95));
      b.box('wood', 0, 0, 0, L, 0.3, 0.06, 0x6a645a);
      for (let i = 0; i < 13; i++) b.put('wood', new THREE.CylinderGeometry(0.15, 0.15, 0.05, 10, 1, false, 0, PI).rotateX(PI / 2).rotateZ(s > 0 ? 0 : PI).translate(-L / 2 + (L * (i + 0.5)) / 13, s > 0 ? 0 : 0.3, 0), 0x6a645a);
    }
    this.part(g.at(0, 4.6, 0.72), 'stone', K.finial(1.5, 0.2), STONE);
    // the turret on the south-west corner
    const t = k.at(1.95, 7.7, 11.55);
    for (let i = 0; i < 4; i++) {
      const q = t.at(0, 0, 0, (i * PI) / 2);
      q.box('brick', 0, 0, 1.85, 4, 3.9, 0.3, BRICK);
      for (const s of [-0.85, 0.85]) {
        const w = q.at(s, 1.1, 2.001),
          o = K.windowSet(0.8, 1.9, 'point');
        for (const e of o.stone) this.part(w, 'stone', e, STONE);
        for (const e of o.bars) this.part(w, 'wood', e, 0x6a645a);
        for (const e of o.glass) this.part(w, 'glass', e, 0xffffff);
      }
      this.part(q.at(0, 3.5, 2), 'stone', K.moulding('cornice', 5.1), STONE);
      this.quad(q, 'slate', V(-2.6, 4.2, 2.6), V(2.6, 4.2, 2.6), V(0.05, 10.2, 0.05), V(-0.05, 10.2, 0.05), slate);
    }
    this.part(t.at(0, 10, 0), 'metal', K.finial(2.2, 0.16), lead);
    t.bar('metal', V(-0.6, 11.5, 0), V(0.6, 11.5, 0), 0.02, lead);
    // the chamber's gable roof, with a hole in the north slope. Outer slates here; the boards below are in chamber()
    this.slopes(k, 'slate', slate, 0.35, 0);
    this.part(k.at(28.85, 17.55, 0), 'iron', crest(17), 0x3a3c3e);
  }
  // both slopes of the chamber roof, a little above or below the rafters
  slopes(k, mat, c, lift, inside) {
    const x0 = 20.2,
      x1 = 37.7,
      P = (x, t, s) => V(x, lerp(12, 17.2, t) + lift, s * lerp(8.45 + (inside ? -0.4 : 0.5), 0, t) * 1),
      Q = (xa, ta, xb, tb, s) => {
        const p = [P(xa, ta, s), P(xb, ta, s), P(xb, tb, s), P(xa, tb, s)];
        (s > 0) !== !!inside ? this.quad(k, mat, p[0], p[1], p[2], p[3], c) : this.quad(k, mat, p[1], p[0], p[3], p[2], c);
      };
    Q(x0, 0, x1, 1, 1);
    Q(x0, 0, x1, 0.34, -1);
    Q(x0, 0.72, x1, 1, -1);
    Q(x0, 0.34, 25.2, 0.72, -1);
    Q(28.4, 0.34, x1, 0.72, -1);
  }

  /* ---------- inside ---------- */
  interior() {
    const k = this.k;
    for (const m of ROOMS) {
      const [x0, z0, x1, z1] = m.r,
        t = (at) => (Math.abs(at - 0.45) < 0.01 || Math.abs(at - 19.75) < 0.01 || Math.abs(Math.abs(at) - 13) < 0.01 ? 0.25 : 0.15);
      // floors
      if (m.id === 'gallery') this.ring('boards', [0.3, -5.15, 14.15, 5.15], VOID, UP, 0xffffff);
      else if (m.floor === 'tile') this.tiles(m, m.id === 'hall' ? [0xa8a08e, 0x2e2d2b] : [0x8a7f6c, 0x746a5a], m.id === 'hall' ? 0.62 : 0.42);
      else this.sheet('boards', x0 - 0.15, z0 - 0.15, x1 + 0.25, z1 + 0.15, m.y, m.id === 'nursery' ? 0xe0d8c8 : 0xffffff, 1, k, m.id === 'passage' || m.id === 'ante');
      // ceilings
      if (m.id === 'hall') this.ring('lime', [x0 - 0.15, z0 - 0.15, x1 + 0.15, z1 + 0.15], VOID, 3.7, 0xb0a894, 0);
      else if (m.y) this.ring('lime', [x0 - 0.5, z0 - 0.5, x1 + 0.5, z1 + 0.5], m.id === 'gallery' ? SKY : [x1, z1, x1, z1], UP + 3.4, 0xb0a894, 0);
      else this.sheet('lime', x0 - 0.15, z0 - 0.15, x1 + 0.15, z1 + 0.15, 3.7, 0xb0a894, 0);
      for (const [ax, s, at, u0, u1] of [['z', 1, x0, z0, z1], ['z', -1, x1, z0, z1], ['x', 1, z0, x0, x1], ['x', -1, z1, x0, x1]]) {
        const [w, u] = this.on(ax, s, at, u0, u1, m.y),
          hs = this.cut(ax, at, u0, u1, m.y, m.y + m.h, u);
        H.face(w, u1 - u0, m.h, hs, { ...m, t: t(at) });
        for (const h of hs) {
          const q = w.at((h.a + h.b) / 2, 0, 0.001),
            W = h.b - h.a,
            c = m.wood || OAK;
          H.casing(q, W, h.h, c, { y: h.y });
          if (h.win) this.window(q, W, h, c);
          else if (s > 0 || h.id === 'front') H.lining(q.at(0, 0, -t(at)), W, h.h, t(at) * 2 + 0.02, c);
        }
      }
    }
    // closed rooms above the parlour and the kitchen
    this.sheet('lime', 0, -13.5, 9.65, -5, UP + 3.4, 0xb0a894, 0);
    this.sheet('lime', 11, 5, 20.2, 13.5, UP + 3.4, 0xb0a894, 0);
    // the edge of the stairwell
    const [a, c, b, d] = VOID;
    for (const [x, z, w, ry] of [[(a + b) / 2, c, b - a, PI], [(a + b) / 2, d, b - a, 0], [a, 0, d - c, -PI / 2], [b, 0, d - c, PI / 2]]) {
      const q = k.at(x, 3.62, z, ry + PI);
      q.box('varnish', 0, 0, -0.03, w + 0.12, 0.4, 0.09, OAK);
      q.run('varnish', [[0, 0], [0.03, 0.01], [0.05, 0.05], [0.09, 0.08], [0.09, 0.11], [0, 0.12]], -w / 2 - 0.08, w / 2 + 0.08, 0.27, OAK, 0.015);
      q.run('varnish', [[0, 0], [0.05, 0.012], [0.05, 0.05], [0, 0.06]], -w / 2 - 0.05, w / 2 + 0.05, -0.02, OAK, 0.015);
    }
    // trim round the roof light
    for (const [x, z, w, ry] of [[8.5, SKY[1], 5, 0], [8.5, SKY[3], 5, PI], [SKY[0], 0, 4, PI / 2], [SKY[2], 0, 4, -PI / 2]]) k.at(x, UP + 3.4, z, ry, 0, PI).run('plaster', [[0, 0], [0.03, 0], [0.05, 0.05], [0.1, 0.08], [0.1, 0.12], [0.02, 0.14]], -w / 2 - 0.1, w / 2 + 0.1, -0.02, 0x8e8878, -0.1);
  }
  tiles({ r: [x0, z0, x1, z1], y }, [a, b], s) {
    const R = this.R,
      nx = Math.ceil((x1 - x0 + 0.3) / s),
      nz = Math.ceil((z1 - z0 + 0.3) / s),
      c = C3(a);
    for (let i = 0; i < nx; i++)
      for (let j = 0; j < nz; j++) {
        const x = x0 - 0.15 + i * s,
          z = z0 - 0.15 + j * s,
          chip = R() < 0.06;
        c.set((i + j) % 2 ? a : b).multiplyScalar(R.range(0.8, 1.08) * (chip ? 0.45 : 1));
        const g = new THREE.PlaneGeometry(s - 0.008, s - 0.008).rotateX(-PI / 2 + R.range(-0.004, 0.004)).translate(x + s / 2, y + (chip ? 0 : 0.004), z + s / 2),
          uv = g.attributes.uv,
          u = R(),
          v = R();
        for (let q = 0; q < 4; q++) uv.setXY(q, u + uv.getX(q) * 0.3, v + uv.getY(q) * 0.3);
        this.k.put('tile', g, c);
      }
    this.sheet('dark', x0 - 0.15, z0 - 0.15, x1 + 0.15, z1 + 0.15, y - 0.004, 0x100e0c);
  }
  window(q, W, h, c) {
    H.lining(q.at(0, h.y, -0.25), W, h.h, 0.5, c, 0.0001);
    H.sash(q.at(0, h.y + 0.02, -0.22), W - 0.05, h.h - 0.04, { bad: h.bad, out: this.sheer, nx: W > 2 ? 4 : 2 });
    if (h.boards) H.boardUp(q.at(0, h.y, 0.02), W, h.h, h.boards);
    if (h.drape) H.curtains(q, W, h.y + h.h + 0.1, h.y + h.h + 0.14, { c: h.drape, tie: h.boards ? 0 : 1, slip: this.R() < 0.35 ? 0.3 : 0, right: this.R() < 0.2 ? 0 : 1 });
    if (this.R() < 0.6) H.web(q, -W / 2, h.y + h.h, -0.1, 0.5, 0, this.sheer, -PI / 2);
  }
  // two leaves hung in a doorway on side `s` of its wall, each open by its own angle; null for one that is gone
  hang(h, s, t0, t1, c = WALNUT) {
    const t = (h.at > 0 && h.at < 1) || h.at > 19 || Math.abs(h.at) > 13 ? 0.25 : 0.15,
      out = h.at + s * (t + 0.035),
      w = (h.b - h.a) / 2 - 0.015;
    [t0, t1].forEach((a, i) => {
      if (a == null) return;
      const ry = h.ax === 'x' ? (i ? PI + s * a : -s * a) : i ? PI / 2 - s * a : s * a - PI / 2,
        [x, z] = h.ax === 'x' ? [i ? h.b : h.a, out] : [out, i ? h.b : h.a];
      H.leaf(this.k.at(x, h.y + 0.01, z, ry), w, h.h - 0.04, c, { torn: h.y && this.R() < 0.6 });
      this.shutter(h, x, z, ry, w);
    });
  }
  // what a leaf standing open blocks, the camera included
  shutter(h, x, z, ry, w) {
    return this.col(x + (Math.cos(ry) * w) / 2, z - (Math.sin(ry) * w) / 2, w, 0.08, h.y + h.h, { y0: h.y, rot: ry });
  }
  stairs() {
    const k = this.k,
      { x: X, w: W, n, run, rise } = STAIR,
      P = [],
      N = [],
      T = [],
      I = [],
      rw = 0.72; // half the carpet
    let L = 0;
    const strip = (x0, y0, x1, y1, nx, ny) => {
      const l = Math.hypot(x1 - x0, y1 - y0),
        q = P.length / 3,
        f = (v) => 0.16 + Math.abs(((v / 2.6) % 2) - 1) * 0.68;
      for (const [x, y, z, v] of [[x0, y0, -rw, L], [x0, y0, rw, L], [x1, y1, rw, L + l], [x1, y1, -rw, L + l]]) {
        P.push(x + nx * 0.012, y + ny * 0.012, z);
        N.push(nx, ny, 0);
        T.push(f(v), z / rw / 2 + 0.5);
      }
      I.push(q, q + 1, q + 2, q, q + 2, q + 3);
      L += l;
    };
    for (let i = 0; i < n; i++) {
      const x = X + i * run,
        y = (i + 1) * rise;
      k.box('varnish', x + run / 2 - 0.015, y - 0.035, 0, run + 0.03, 0.035, W * 2 + 0.06, OAK);
      k.box('varnish', x + 0.012, y - rise, 0, 0.024, rise - 0.035, W * 2 - 0.1, C3(OAK).multiplyScalar(0.8));
      strip(x - 0.03, y - rise, x - 0.03, y, -1, 0);
      strip(x - 0.03, y, x + run - 0.03, y, 0, 1);
      if (i % 2 === 0) k.bar('metal', V(x - 0.02, y - rise + 0.02, -rw - 0.08), V(x - 0.02, y - rise + 0.02, rw + 0.08), 0.008, BRASS, 6);
      for (const s of [-1, 1]) {
        for (const t of [0.25, 0.75]) if (k.R() > 0.07) H.spindle(k, x + run * t, y, s * (W - 0.09), OAK, 0.86 + t * rise - rise * 0.25);
        // carved bracket on the string
        k.soft('varnish', x + run / 2, y - 0.13, s * (W + 0.012), run * 0.8, 0.09, 0.02, 0.01, WALNUT);
      }
      this.col(x + run / 2, 0, run, W * 2, y).o.step = 1;
      for (const s of [-1, 1]) this.col(x + run / 2, s * (W + 0.02), run, 0.1, y + 1, { thin: 1 }).o.step = 1;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2));
    g.setIndex(I);
    k.put('rug', g);
    for (const s of [-1, 1]) {
      const z = s * (W - 0.09);
      H.grip(k, V(X - 0.1, 0.98, z), V(X + n * run, UP + 0.94, z));
      H.newel(k, X - 0.12, 0, z, 1.2);
      H.newel(k, X + n * run + 0.06, UP, z, 1.1);
      // the panelled side
      const tri = new THREE.Shape([[X, 0], [X + n * run, 0], [X + n * run, UP - 0.02], [X, 0.12]].map((p) => new THREE.Vector2(...p)));
      this.part(k.at(0, 0, s * (W - 0.02)), 'varnish', K.extrude(tri, 0.05), C3(OAK).multiplyScalar(0.8));
      for (let i = 0; i <= 7; i++) {
        const x = X + 0.6 + i * 0.86,
          h = ((x - X) / (n * run)) * UP - 0.12;
        k.box('varnish', Math.min(x, X + n * run - 0.05), 0, s * (W + 0.015), 0.1, h, 0.03, OAK);
        if (i) k.soft('varnish', x - 0.43, 0.28, s * (W + 0.01), 0.6, Math.max(0.1, h - 0.85), 0.03, 0.01, C3(OAK).multiplyScalar(0.92));
      }
      k.box('varnish', X + (n * run) / 2, 0, s * (W + 0.02), n * run, 0.2, 0.04, OAK);
      k.bar('varnish', V(X, 0.02, s * (W + 0.02)), V(X + n * run, UP - 0.1, s * (W + 0.02)), 0.05, OAK, 4);
    }
    // the gallery rail
    const [a, c, b, d] = VOID,
      q = (x, z) => V(x, UP, z);
    H.balustrade(k, q(a, c), q(b, c), 0.07);
    H.balustrade(k, q(a, d), q(b, d), 0.16);
    H.balustrade(k, q(a, c), q(a, d), 0.05);
    H.balustrade(k, q(b, c), q(b, -W + 0.09), 0);
    H.balustrade(k, q(b, W - 0.09), q(b, d), 0);
    for (const [x, z] of [[a, c], [a, d], [b, c], [b, d]]) H.newel(k, x, UP, z, 1.05);
    for (const [x, z, w, e] of [[(a + b) / 2, c, b - a, 0.14], [(a + b) / 2, d, b - a, 0.14], [a, 0, 0.14, d - c], [b, (c - W) / 2, 0.14, d - W], [b, (d + W) / 2, 0.14, d - W]]) this.col(x, z, w, e, UP + 1.05, { y0: UP, thin: 1 });
  }
  // the back of the stairs is panelled, and there is a cupboard in it, which is not quite shut
  under() {
    const k = new Kit(this.B, undefined, rng(5)),
      top = 3.72,
      h = 1.9,
      c = C3(OAK).multiplyScalar(0.8),
      q = k.at(VOID[2], 0, 0, PI / 2);
    for (const [x0, x1, y0] of [[-1.5, -0.92, 0], [-0.92, -0.12, h], [-0.12, 1.5, 0]]) {
      const x = (x0 + x1) / 2,
        w = x1 - x0,
        n = w > 1 ? 2 : 1;
      q.box('varnish', x, y0, 0, w, top - y0, 0.04, c);
      if (!y0) q.box('varnish', x, 0, 0.03, w, 0.2, 0.04, OAK);
      for (let i = 0; i < n; i++)
        for (const [a, b] of [[0.3, h - 0.1], [h + 0.2, top - 0.2]]) if (a > y0) q.soft('varnish', x0 + (w / n) * (i + 0.5), a, 0.022, w / n - 0.24, b - a, 0.03, 0.01, C3(OAK).multiplyScalar(0.92));
    }
    for (const x of [-1.46, -0.965, -0.075, 0.69, 1.46]) q.box('varnish', x, 0, 0.03, 0.09, top, 0.045, OAK);
    for (const [y, d] of [[h, 0.06], [top - 0.12, 0.09]]) q.box('varnish', 0, y, 0.03, 3, 0.12, d, OAK);
    H.picture(q.at(0.31, 1.32, 0.05), 0, 0, 0.5, 0.66, 4, { tilt: -0.07 });
    // the third of the nursery chairs, turned to the wall
    H.chair(k.at(11.15, 0, -0.6, -2.5, 0, 0, 0.62), 0x9a968a, 0x5c6470);
    const g = new THREE.Group(),
      B = new Batch(g, Infinity);
    H.leaf(new Kit(B, undefined, rng(6)), 0.79, h - 0.02, OAK, { torn: 1 });
    B.build();
    g.position.set(VOID[2] + 0.02, 0.01, 0.125);
    this.scene.add(g);
    this.cup = { h: { at: 12, y: 0, a: 0.12, b: 0.92 }, s: 1, L: [g] };
  }
  solids() {
    for (const [ax, at, t, u0, u1, y0, y1] of WALLS) {
      const put = (a, b, lo, hi) => {
        if (b - a > 0.02 && hi - lo > 0.02) ax === 'x' ? this.col((a + b) / 2, at, b - a, t, hi, { y0: lo }) : this.col(at, (a + b) / 2, t, b - a, hi, { y0: lo });
      };
      for (const [lo, hi] of [[y0, Math.min(y1, UP)], [Math.max(y0, UP), y1]]) {
        if (hi <= lo) continue;
        const hs = HOLES.filter((h) => !h.win && h.ax === ax && Math.abs(h.at - at) < 0.1 && h.y >= lo && h.y < hi).sort((p, q) => p.a - q.a);
        let u = u0;
        for (const h of hs) {
          put(u, h.a, lo, hi);
          put(h.a, h.b, h.y + h.h, hi);
          u = h.b;
        }
        put(u, u1, lo, hi);
      }
    }
    const slab = (x0, z0, x1, z1, y0 = 3.7) => this.col((x0 + x1) / 2, (z0 + z1) / 2, x1 - x0, z1 - z0, UP, { y0 });
    slab(-0.05, -13.5, 20.25, VOID[1]);
    slab(-0.05, VOID[3], 20.25, 13.5);
    slab(-0.05, VOID[1], VOID[0], VOID[3]);
    slab(VOID[2], VOID[1], 20.25, VOID[3]);
    slab(20.25, -8.45, 37.45, 8.45, 0);
    // things that move: the front door, the bar across the back passage, the chamber doors
    const f = HOLES.find((h) => h.id === 'front'),
      e = HOLES.find((h) => h.id === 'doors'),
      b = HOLES.find((h) => h.id === 'short');
    this.front = this.pair(f, -1, 0x4a3226);
    this.front.c = this.col(f.at, 0, 0.16, 2, 2.9);
    this.doors = this.pair(e, 1, 0x3a281e);
    this.doors.c = this.col(e.at, 0, 0.3, 2, UP + 2.9, { y0: UP });
    this.short = this.pair(b, 1, WALNUT);
    this.short.c = this.col(b.at, (b.a + b.b) / 2, 0.16, 2, 2.6);
    for (const [p, a, b] of [[this.front, 1.9, 1.75], [this.doors, 1.75, 1.6], [this.short, 1.7, 1.9]]) {
      p.wide = [a, b];
      this.swing(p, a, b);
      p.o = p.L.map((g) => this.shutter(p.h, g.position.x, g.position.z, g.rotation.y, (p.h.b - p.h.a) / 2 - 0.006));
      this.gate(p, p === this.front);
    }
    // a sideboard and a beam have been dragged against the inside of it
    this.barred = this.group((k) => {
      k.box('wood', 0.16, 1.05, 0, 0.09, 0.16, 2.5, 0x6e6256);
      for (const s of [-1, 1]) k.box('metal', 0.13, 0.98, s * 0.8, 0.06, 0.28, 0.07, IRON);
    });
    this.barred.position.set(b.at + 0.15, 0, (b.a + b.b) / 2);
  }
  group(f) {
    const g = new THREE.Group(),
      B = new Batch(g, Infinity);
    f(new Kit(B, undefined, this.R), g);
    B.build();
    this.scene.add(g);
    return g;
  }
  // a double door that can be opened: two leaves on their own hinges
  pair(h, s, c) {
    const x = h.at + s * 0.1,
      w = (h.b - h.a) / 2 - 0.006,
      L = [h.a, h.b].map((z, i) => {
        const g = this.group((k) => H.leaf(k, w, h.h - 0.03, c, { torn: h.id === 'doors' }));
        g.position.set(x, h.y + 0.012, z);
        return g;
      }),
      p = { h, s, L };
    this.swing(p, 0, 0);
    return p;
  }
  // open or shut at once, for bodies and for finding a way
  gate(p, on) {
    this.swing(p, ...(on ? p.wide : [0, 0]));
    this.pass(p, on);
  }
  pass(p, on) {
    this.restamp(p.c, !on);
    for (const c of p.o) this.restamp(c, on);
  }
  swing(p, a, b) {
    p.now = [a, b];
    p.L[0].rotation.y = p.s * a - PI / 2;
    if (p.L[1]) p.L[1].rotation.y = PI / 2 - p.s * b;
  }

  /* ---------- his room ---------- */
  chamber() {
    const k = this.k,
      wood = 0x5a4436,
      lime = 0x9a907c;
    this.sheet('boards', 20, -8.2, 37.2, 8.2, UP, 0xd8c8b0);
    for (const [ax, s, at, u0, u1] of [['x', 1, -8, 20.25, 37], ['x', -1, 8, 20.25, 37], ['z', 1, 20.25, -8, 8]]) {
      const [w, u] = this.on(ax, s, at, u0, u1, UP),
        hs = this.cut(ax, at, u0, u1, UP, UP + 8, u);
      H.face(w, u1 - u0, 8, hs, { mat: 'lime', paper: lime, wood: WALNUT, wains: 1.15, rail: 0, crown: 0, t: 0.23 });
      for (const h of hs) {
        const q = w.at((h.a + h.b) / 2, 0, 0.001);
        if (h.arch) {
          const p = K.windowSet(h.b - h.a, h.h, 'point');
          for (const g of p.trim) this.part(q.at(0, h.y, 0), 'stone', g, 0x777268);
          for (const g of p.bars) this.part(q.at(0, h.y, -0.25), 'stone', g, 0x5c584f);
          this.sheer(q.at(0, h.y, -0.2), new THREE.ShapeGeometry(K.archShape(h.b - h.a, h.h, 'point')), 'leaded');
          for (const z of [-1, 1]) q.box('stone', (z * (h.b - h.a)) / 2 + z * 0.01, h.y, -0.23, 0.03, h.h - 1.2, 0.46, 0x777268);
          q.box('stone', 0, h.y - 0.03, -0.2, h.b - h.a + 0.1, 0.04, 0.5, 0x777268);
        } else {
          H.casing(q, h.b - h.a, h.h, WALNUT);
          H.lining(q.at(0, 0, -0.24), h.b - h.a, h.h, 0.5, WALNUT);
        }
      }
    }
    // gable ends
    const west = new THREE.Shape([[-8.45, 12], [8.45, 12], [0, 17.2]].map((p) => new THREE.Vector2(...p)));
    this.part(k.at(20.25 - 0.1, 0, 0, PI / 2), 'lime', K.extrude(west, 0.2), lime);
    const arch = () => new THREE.Path(K.archShape(6.4, 8.6, 'point').getPoints(12).map((p) => p.add(new THREE.Vector2(0, UP + 1)))),
      end = (y0) => {
        const s = new THREE.Shape([[-8.45, y0], [8.45, y0], [8.45, 12], [0, 17.2], [-8.45, 12]].map((p) => new THREE.Vector2(...p)));
        s.holes.push(arch());
        return s;
      };
    this.part(k.at(37.115, 0, 0, -PI / 2), 'lime', K.extrude(end(UP - 0.1), 0.23), lime);
    this.part(k.at(37.34, 0, 0, PI / 2), 'brick', K.extrude(end(0), 0.22), BRICK);
    const ring = K.archShape(6.4, 8.6, 'point', 0.32);
    ring.holes.push(K.archShape(6.4, 8.6, 'point'));
    for (const [x, ry] of [[36.98, -PI / 2], [37.5, PI / 2]]) this.part(k.at(x, UP + 1, 0, ry), 'stone', K.extrude(ring, 0.16), 0x837d72);
    k.box('stone', 37.1, UP + 0.82, 0, 0.8, 0.2, 7.2, 0x837d72);
    // tracery: four lights under a wheel. It is one piece of its own, since he takes it with him.
    this.tracery = this.group((q) => {
      const t = q.at(37.2, UP + 1, 0, -PI / 2),
        c = 0x6f6a60,
        W = 6.4,
        sp = 8.6 - W * 0.86,
        rib = (pts, r = 0.07) => t.put('stone', H.limb(pts, r, r, 6, 14), c);
      for (const x of [-W / 4, 0, W / 4]) t.box('stone', x, 0, 0, 0.13, x ? sp + 0.5 : sp + 1.7, 0.2, c);
      for (const y of [1.5]) t.box('stone', 0, y, 0, W, 0.1, 0.14, c);
      for (let i = 0; i < 4; i++) {
        const x = -W / 2 + (W / 4) * (i + 0.5),
          a = W / 8;
        for (const s of [-1, 1]) rib([V(x + s * a, sp - 0.35, 0), V(x + s * a * 0.8, sp + 0.35, 0), V(x, sp + 0.95, 0)]);
      }
      for (const s of [-1, 1]) for (const e of [-1, 1]) rib([V(s * W / 4 + (e * W) / 4, sp + 0.1, 0), V(s * W / 4 + e * W * 0.19, sp + 1.3, 0), V((s * W) / 4, sp + 2.3, 0)], 0.085);
      t.put('stone', new THREE.TorusGeometry(1.12, 0.09, 7, 34).translate(0, sp + 3.25, 0), c);
      t.put('stone', new THREE.TorusGeometry(0.3, 0.06, 6, 18).translate(0, sp + 3.25, 0), c);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * PI * 2,
          p = (r, d) => V(Math.cos(a + d) * r, sp + 3.25 + Math.sin(a + d) * r, 0);
        rib([p(0.3, 0), p(0.75, 0), p(1.12, 0)], 0.045);
        rib([p(0.75, 0), p(1.0, 0.2), p(0.75, 0.785)], 0.035);
      }
    });
    this.sheer(k.at(37.22, UP + 1, 0, -PI / 2), new THREE.ShapeGeometry(K.archShape(6.4, 8.6, 'point'), 12), 'rose');
    // roof: boards under the slates, rafters, and a truss every three metres
    this.slopes(k, 'boards', 0x8a7a68, 0, 1);
    const post = (a, b, w, d) => {
      const m = a.clone().lerp(b, 0.5),
        v = b.clone().sub(a);
      k.box('varnish', m.x, m.y - d / 2, m.z, w, d, v.length(), wood, 0, -Math.atan2(v.y, v.z));
    };
    for (let x = 20.6; x < 37; x += 0.8) for (const s of [-1, 1]) post(V(x, 11.9, s * 8.2), V(x, 17, 0), 0.1, 0.16);
    for (const x of [23, 26, 29, 32, 35]) {
      k.box('varnish', x, 11.86, 0, 0.32, 0.36, 16, wood);
      k.box('varnish', x, 12.2, 0, 0.26, 4.8, 0.26, wood);
      for (const s of [-1, 1]) {
        post(V(x, 12, s * 8), V(x, 16.9, 0), 0.24, 0.3);
        post(V(x, 12.4, s * 0.3), V(x, 14.4, s * 3.8), 0.18, 0.2);
        // braces down to stone corbels
        k.tube('varnish', [V(x, 9.6, s * 7.85), V(x, 11, s * 7.3), V(x, 11.9, s * 6)], 0.13, wood, 6, 8);
        k.soft('stone', x, 9.2, s * 7.8, 0.44, 0.5, 0.42, 0.06, 0x777268);
      }
    }
    k.box('varnish', 28.6, 16.8, 0, 16.8, 0.32, 0.2, wood);
    for (const s of [-1, 1]) k.box('varnish', 28.6, 14.25, s * 4.4, 16.8, 0.22, 0.22, wood);
  }

  /* ---------- glass, webs, light ---------- */
  sheers() {
    if (!MAT.leaded) {
      const lead = (rose) => {
        const c = document.createElement('canvas'),
          R = rng(rose ? 77 : 41),
          x = c.getContext('2d');
        c.width = 512;
        c.height = 768;
        const s = rose ? 20 : 46;
        for (let j = -1; j < 768 / s + 1; j++)
          for (let i = -1; i < 512 / s + 1; i++) {
            const X = (i + (j % 2) / 2) * s,
              Y = j * s;
            if (R() > (rose ? 0.16 : 0.3)) {
              const q = R(),
                h = noise2(i * 0.3 + 5, j * 0.3 + 9);
              x.fillStyle = h > 0.62 ? `rgba(120,${30 + q * 30},20,${0.42 + q * 0.2})` : h < 0.36 ? `rgba(40,70,110,${0.4 + q * 0.2})` : `rgba(${110 + q * 60},${130 + q * 60},${140 + q * 60},${0.14 + q * 0.24})`;
              x.beginPath();
              x.moveTo(X, Y - s);
              x.lineTo(X + s / 2, Y);
              x.lineTo(X, Y + s);
              x.lineTo(X - s / 2, Y);
              x.fill();
            }
            x.strokeStyle = 'rgba(12,12,12,.95)';
            x.lineWidth = rose ? 2 : 4;
            x.beginPath();
            x.moveTo(X, Y - s);
            x.lineTo(X + s / 2, Y);
            x.lineTo(X, Y + s);
            x.stroke();
          }
        const t = new THREE.CanvasTexture(c);
        t.colorSpace = 'srgb';
        t.anisotropy = 8;
        const m = new THREE.MeshStandardMaterial({ map: t, transparent: true, side: 2, depthWrite: false, roughness: 0.3, envMapIntensity: 0.7 });
        m.userData.m = 0;
        return m;
      };
      MAT.leaded = lead(0);
      MAT.rose = lead(1);
    }
    for (const [m, L] of Object.entries(this.thin)) {
      // shapes carry metres: spread the picture over each window
      if (m === 'leaded' || m === 'rose')
        for (const g of L) {
          const p = g.attributes.uv,
            b = [1e9, 1e9, -1e9, -1e9];
          for (let i = 0; i < p.count; i++) (b[0] = Math.min(b[0], p.getX(i))), (b[1] = Math.min(b[1], p.getY(i))), (b[2] = Math.max(b[2], p.getX(i))), (b[3] = Math.max(b[3], p.getY(i)));
          for (let i = 0; i < p.count; i++) p.setXY(i, (p.getX(i) - b[0]) / (b[2] - b[0]), (p.getY(i) - b[1]) / (b[3] - b[1]));
        }
      const o = new THREE.Mesh(mergeGeometries(L), MAT[m]);
      o.renderOrder = 3;
      o.receiveShadow = m === 'web';
      o.layers.set(1);
      this.scene.add(o);
      this.thin[m] = o;
    }
  }
  // moonlight standing in the air behind each opening it comes through
  beams() {
    const d = V(-1.24, -1, 0.512),
      P = [],
      T = [],
      A = [],
      I = [],
      straight = V(-1 / 0.62, -1, 0.05 / 0.62),
      sheet = (a, b, len, k, dir = d) => {
        const q = P.length / 3,
          e = dir.clone().multiplyScalar(len);
        for (const [p, u, v] of [[a, 0, 1], [b, 1, 1], [b.clone().add(e), 1, 0], [a.clone().add(e), 0, 0]]) {
          P.push(...p);
          T.push(u, v);
          A.push(k);
        }
        I.push(q, q + 1, q + 2, q, q + 2, q + 3);
      };
    for (const h of HOLES) {
      if (!h.win || h.boards > 3 || h.arch) continue;
      const north = h.ax === 'x' && h.at < 0,
        east = h.ax === 'z' && h.at > 19;
      if (!north && !east) continue;
      const base = h.y > 3 ? UP : 0,
        n = 3;
      for (let i = 0; i < n; i++) {
        const y = lerp(h.y + 0.25, h.y + h.h - 0.2, i / (n - 1)),
          at = h.at + (north ? 0.24 : -0.24),
          a = north ? V(h.a, y, at) : V(at, y, h.a),
          b = north ? V(h.b, y, at) : V(at, y, h.b);
        sheet(a, b, y - base, north ? 0.55 : 1);
        if (i) continue;
        const u = (h.a + h.b) / 2;
        for (const o of [-0.3, 0.3]) {
          const w = o * (h.b - h.a),
            lo = north ? V(u + w, h.y, at) : V(at, h.y, u + w);
          sheet(lo, lo.clone().setY(h.y + h.h), h.y + h.h * 0.5 - base, 0.5);
        }
      }
    }
    // the roof light, and the hole over the chamber
    for (let i = 0; i < 5; i++) sheet(V(SKY[0], UP + 3.4, lerp(-1.8, 1.8, i / 4)), V(SKY[2], UP + 3.4, lerp(-1.8, 1.8, i / 4)), 7.4, 0.9);
    for (let i = 0; i < 4; i++) sheet(V(lerp(25.3, 28.3, i / 3), 13.8, -5.5), V(lerp(25.3, 28.3, i / 3), 15.7, -2.4), 10.5, 0.8, straight);
    // the great window
    for (let i = 0; i < 7; i++) {
      const y = lerp(UP + 1.3, UP + 9, i / 6),
        w = y > UP + 4.2 ? 3.1 * Math.sqrt(Math.max(0.05, 1 - ((y - UP - 4.2) / 5.4) ** 2)) : 3.1;
      sheet(V(37, y, -w), V(37, y, w), y - UP, 1.3, straight);
    }
    for (const z of [-2.4, -0.8, 0.8, 2.4]) sheet(V(37, UP + 1.2, z), V(37, UP + 7.6 - Math.abs(z), z), 7, 0.8, straight);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2));
    g.setAttribute('a', new THREE.Float32BufferAttribute(A, 1));
    g.setIndex(I);
    this.beamU = { ...U, uK: { value: 1 }, uTint: { value: new THREE.Color(0.55, 0.68, 0.8) } };
    const m = new THREE.Mesh(
      g,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: 2,
        side: 2,
        uniforms: this.beamU,
        vertexShader: 'attribute float a; varying vec2 u; varying float d,k; void main(){ u=uv; k=a; vec4 m=modelViewMatrix*vec4(position,1.); d=-m.z; gl_Position=projectionMatrix*m; }',
        fragmentShader:
          'varying vec2 u; varying float d,k; uniform float uT,uK,uFlash; uniform vec3 uTint; uniform sampler2D uNoise; void main(){ float n=texture2D(uNoise,vec2(u.x*.5+uT*.004+k,u.y*.12-uT*.002)).g; float a=smoothstep(0.,.3,u.x)*smoothstep(1.,.7,u.x)*pow(max(u.y,1e-4),.7)*smoothstep(1.,.93,u.y)*n*.085*k*uK*(1.+uFlash*3.)*smoothstep(.8,5.,d); gl_FragColor=vec4(uTint*a,1.); }'
      })
    );
    m.frustumCulled = false;
    m.renderOrder = 5;
    m.layers.set(1);
    this.scene.add(m);
    this.beamM = m;
  }
  // dust turning in the air round the camera
  motes() {
    const n = this.g.q.px < 1 ? 260 : 520,
      p = new Float32Array(n * 3),
      g = new THREE.BufferGeometry();
    for (let i = 0; i < n * 3; i++) p[i] = Math.random();
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    this.moteU = { ...U, uC: { value: V() }, uK: { value: 0 }, uPx: { value: 1 } };
    const m = new THREE.Points(
      g,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: 2,
        uniforms: this.moteU,
        vertexShader:
          'uniform vec3 uC; uniform float uT; varying float a; void main(){ vec3 B=vec3(9.,5.,9.), s=position; vec3 p=s*B+vec3(sin(uT*.11+s.y*40.)*.5,-uT*.035+sin(uT*.2+s.x*50.)*.12,cos(uT*.09+s.x*30.)*.5); p=mod(p-uC,B)-B*.5+uC; vec4 m=viewMatrix*vec4(p,1.); float d=-m.z; a=smoothstep(.3,1.,d)*smoothstep(4.6,2.6,d)*(.3+.7*fract(s.x*91.)); gl_PointSize=clamp(5.5/d,1.,5.); gl_Position=projectionMatrix*m; }',
        fragmentShader: 'varying float a; uniform float uK; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(vec3(.5,.56,.6)*a*uK*smoothstep(.5,.1,d),1.); }'
      })
    );
    m.frustumCulled = false;
    m.renderOrder = 6;
    m.layers.set(1);
    this.scene.add(m);
  }

  /* ---------- who is where ---------- */
  roomAt(x, y, z) {
    if (x > 20 && Math.abs(z) < 8.45 && y > 2) return 'chamber';
    const up = y > 2.2 ? UP : 0;
    for (const m of ROOMS) if (m.y === up && x > m.r[0] - 0.2 && x < m.r[2] + 0.2 && z > m.r[1] - 0.2 && z < m.r[3] + 0.2) return m.id;
    return 'yard';
  }
  show(room) {
    const L = SEEN[room],
      dark = Object.keys(DARK).filter((k) => DARK[k] === room);
    this.room = room;
    for (const e of this.lit) e.on = !e.out && L.includes(e.room) && !dark.includes(e.room);
    for (const o of this.parts) o.visible = L.includes((o.zone ||= o.name.split('|')[1])) || o.zone === 'shell';
    this.top.visible = L.includes('roof');
    const [at, from] = room === 'chamber' || room === 'sky' ? BEHIND : MOON;
    this.g.skyU.uAt.value.copy(at);
    this.g.sunDir.copy(from);
    this.g.detail = this.parts.filter((o) => o.visible && o.layers.mask === 4);
    this.g.sun.shadow.needsUpdate = true;
  }
  mood() {
    // the last shots end under the red moon the city knows
    if (this.room === 'sky' && this.g.skyU.uPale.value < 0.6) return AIR.red;
    return AIR[this.room] || (this.room && this.room !== 'yard' ? AIR.rooms : AIR.yard);
  }
  tick(t) {
    super.tick(t);
    const p = this.g.shadowFocus,
      room = this.force || this.roomAt(p.x, p.y, p.z);
    this.g.reach(room === 'yard' ? undefined : room === 'chamber' ? 19 : 15);
    this.g.dry = room !== 'yard';
    this.tight = room !== 'yard' && room !== 'chamber';
    // the torch would burn a wall at arm's length white, so it is turned down for whatever is near
    const { position: a, target: T } = this.g.torch,
      b = T.position,
      down = a.y - b.y > 0.01 ? (a.y - (p.y > 2 ? UP : 0)) / (a.y - b.y) : 1,
      far = a.distanceTo(b) * Math.min(1, this.ray(a, b), Math.max(0, down));
    this.beamK = lerp(this.beamK || 80, clamp(10 * far * far, 50, this.tight ? 95 : 150), 0.12);
    this.torch = Math.max(0.01, this.beamK * (this.fail ?? 1)); // it can fail
    // a wider beam, because indoors it is all there is
    this.g.torch.angle = room === 'yard' ? 0.46 : 0.58;
    this.g.torch.penumbra = room === 'yard' ? 0.55 : 0.85;
    if (room !== this.room) this.show(room);
    this.moteU.uC.value.copy(this.g.cam.position);
    this.moteU.uK.value += ((room === 'yard' ? 0 : 0.2) - this.moteU.uK.value) * 0.03;
    const red = 1 - this.g.skyU.uPale.value;
    this.beamU.uTint.value.setRGB(0.55 + 0.1 * red, 0.68 - 0.5 * red, 0.8 - 0.68 * red).multiplyScalar(this.tight ? 0.3 : 1);
    if (this.alive) this.alive(t);
  }
  // puts out the flames of one room, or lights them again: the candles round him go when he spreads his wings
  snuff(out, room = 'chamber') {
    const o = this.fire.geometry.getAttribute('o');
    this.flames.forEach((f, i) => this.roomAt(f[0], f[1], f[2]) === room && o.setW(i, out ? 0 : f[3]));
    o.needsUpdate = true;
    for (const e of this.lit) if (e.room === room) e.out = out;
    if (this.room) this.show(this.room);
  }

  /* ---------- finding a way ---------- */
  // Both floors lie side by side in one grid. The stairs join them, unless something stands in the way.
  nav() {
    this.nx0 = -40;
    this.nz0 = -24;
    this.nw = 160;
    this.nh = 48;
    this.blk = new Uint8Array(this.nw * this.nh);
    this.fld = new Uint16Array(this.nw * this.nh).fill(65535);
    this.que = new Int32Array(this.nw * this.nh);
    for (let j = 0; j < this.nh; j++) this.blk[j * this.nw] = this.blk[j * this.nw + 79] = this.blk[j * this.nw + 80] = this.blk[j * this.nw + 159] = 1;
    for (let i = 0; i < this.nw; i++) this.blk[i] = this.blk[i + (this.nh - 1) * this.nw] = 1;
    // upstairs only what has a floor can be walked on
    const floors = [...ROOMS.filter((m) => m.y).map((m) => m.r), [20, -8, 37, 8], [13, -1, 15, 1], [11, -6, 13, -5], [6, 5, 8, 6], [19, -1, 21, 1]];
    for (let j = 0; j < this.nh; j++)
      for (let i = 1; i < 79; i++) {
        const x = i - 39.5,
          z = j - 23.5,
          inVoid = x > VOID[0] && x < VOID[2] && z > VOID[1] && z < VOID[3];
        if (inVoid || !floors.some(([a, b, c, d]) => x > a && x < c && z > b && z < d)) this.blk[j * this.nw + 80 + i] = 1;
      }
    // nobody walks through the stairs from the side
    for (let x = 5; x < 12; x++) for (let z = -2; z < 2; z++) this.blk[this.cell(x + 0.5, z + 0.5, 0)] = 1;
    for (const c of this.cols) if (c.on) this.stamp(c, 1);
  }
  cell(x, z, up) {
    return Math.floor(x - this.nx0) + (up ? 80 : 0) + Math.floor(z - this.nz0) * this.nw;
  }
  stamp(c, v) {
    if (c.o.step) return;
    for (const up of [0, 1]) {
      const y = up * UP;
      if (c.y0 > y + 1.6 || c.y1 < y + 0.5) continue;
      const r = Math.hypot(c.hw, c.hd) + 1;
      for (let x = Math.floor(c.x - r); x <= c.x + r; x++)
        for (let z = Math.floor(c.z - r); z <= c.z + r; z++) {
          if (x < -39 || x > 38 || z < -23 || z > 22) continue;
          const [lx, lz] = this.loc(c, x + 0.5, z + 0.5);
          if (Math.abs(lx) < c.hw + 0.34 && Math.abs(lz) < c.hd + 0.34) this.blk[this.cell(x + 0.5, z + 0.5, up)] = v;
        }
    }
  }
  // opening something frees its cells, so whatever else stands there is put back
  restamp(c, on) {
    c.on = on;
    if (!this.blk) return;
    this.stamp(c, on ? 1 : 0);
    if (!on) for (const q of this.cols) if (q.on && q !== c && Math.abs(q.x - c.x) < q.hw + q.hd + c.hw + c.hd + 2 && Math.abs(q.z - c.z) < q.hw + q.hd + c.hw + c.hd + 2) this.stamp(q, 1);
  }
  onStair(x, z, y) {
    return x > STAIR.x && x < VOID[2] && Math.abs(z) < 1.6 && y > 0.05 && y < UP - 0.02;
  }
  flow(x, z, max = 75, F = this.fld, y = 0) {
    F.fill(65535);
    const { que: q, blk: b, nw: w } = this,
      N = [1, -1, w, -w],
      foot = this.cell(4.5, -0.5, 0),
      head = this.cell(12.5, -0.5, 1),
      open = !this.growC?.on;
    let n = 0;
    const seed = (c, d) => {
      if (F[c] > d) {
        F[c] = d;
        q[n++] = c;
      }
    };
    if (this.onStair(x, z, y)) {
      seed(foot, Math.ceil(x - 4.5));
      if (open) seed(head, Math.ceil(12.5 - x));
    } else if (x > -39 && x < 39 && Math.abs(z) < 23) seed(this.cell(x, z, y > 2), 1);
    for (let i = 0; i < n; i++) {
      const c = q[i],
        d = F[c];
      if (d >= max) continue;
      for (const o of N) if (F[c + o] === 65535 && !(b[c + o] && d > 1)) seed(c + o, d + 1);
      if (open && (c === foot || c === head)) seed(c === foot ? head : foot, d + 8);
    }
  }
  dirTo(x, z, out, F = this.fld, y = 0) {
    if (this.onStair(x, z, y)) {
      out.set(F[this.cell(12.5, -0.5, 1)] < F[this.cell(4.5, -0.5, 0)] ? 1 : -1, 0, clamp(-z * 0.6, -0.5, 0.5)).normalize();
      return true;
    }
    if (x < -39 || x > 38 || Math.abs(z) > 22) return false;
    const up = y > 2,
      w = this.nw,
      c = this.cell(x, z, up),
      foot = this.cell(4.5, -0.5, 0),
      head = this.cell(12.5, -0.5, 1);
    // at either end of the stairs, the other floor may be the way
    for (const [here, there, tx] of [[foot, head, 6], [head, foot, 11]])
      if ((c === here || c === here + w) && !this.growC?.on && F[there] < F[here]) {
        out.set(tx - x, 0, -z * 0.8).normalize();
        return true;
      }
    let best = F[c],
      bx = 0,
      bz = 0;
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++) {
        if (!i && !j) continue;
        const q = c + i + j * w;
        if (this.blk[q] || (i && j && (this.blk[c + i] || this.blk[c + j * w]))) continue;
        if (F[q] < best) {
          best = F[q];
          bx = i;
          bz = j;
        }
      }
    if (!bx && !bz) return false;
    out.set(Math.floor(x) + 0.5 + bx - x, 0, Math.floor(z) + 0.5 + bz - z).normalize();
    return true;
  }
}
// iron cresting for the top of a roof: a low run of the same pattern as the railings
function crest(L) {
  const g = new THREE.PlaneGeometry(L, 0.75).translate(0, 0.37, 0),
    uv = g.attributes.uv;
  for (let i = 0; i < 4; i++) uv.setX(i, uv.getX(i) * Math.round(L / 1.1));
  return g;
}
