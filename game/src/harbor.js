// Blackwater: a drowned harbour under a lighthouse. The second survival map.
// The yard keeps the shape and place of the first map's safehouse, so everything that defends a yard
// works here too; all the rest is its own.
import * as THREE from 'three';
import { World } from './world.js';
import { V, rng, lerp, noise2 } from './util.js';
import { Batch, flat } from './gfx.js';
import { atlas, glowMeshes } from './city.js';
import { MAT } from './gfx.js';
import { sandbags, bench, cable, candles, flameMesh, cocoon } from './dressing.js';
import * as K from './harborkit.js';
import { sea, flats, ray, level } from './sea.js';
import { rand } from './util.js';

const PI = Math.PI,
  C = K.glow;
export const MARKET = 0,
  BOXES = 1,
  YARD = 2,
  SHIP = 3;
// name, price, where, how wide, which way it faces, and the areas on each side ('' is the quay, always open)
export const GATES = [
  { id: 'flood', name: 'the flood gate', cost: 500, x: 0, z: -2, w: 24, ry: 0, to: ['', 'north'] },
  { id: 'market', name: 'the fish market', cost: 750, x: -13, z: 30, w: 8, ry: PI / 2, to: ['', 'market'] },
  { id: 'boxes', name: 'the container yard', cost: 750, x: 13, z: 20, w: 8, ry: PI / 2, to: ['', 'boxes'] },
  { id: 'slips', name: 'the shipyard', cost: 1250, x: -13, z: -40, w: 8, ry: PI / 2, to: ['north', 'slips'] },
  { id: 'ship', name: 'the Saint Brannoc', cost: 1250, x: 13, z: -50, w: 8, ry: PI / 2, to: ['north', 'ship'] },
  { id: 'west', name: 'the west passage', cost: 500, x: -52, z: -4, w: 7, ry: 0, to: ['market', 'slips'] },
  { id: 'east', name: 'the east passage', cost: 500, x: 60, z: -10, w: 7, ry: 0, to: ['boxes', 'ship'] }
];
// kind, x, z, first day, feeding, area
export const SPAWNS = [
  ['thrall', -4, 20, 0, 1, ''], ['thrall', 5, 12, 0, 0, ''], ['thrall', 2, 32, 0, 0, ''], ['drowned', -44, 78, 0, 0, ''], ['drowned', 48, 84, 0, 0, ''], ['drowned', -18, 124, 1, 0, ''], ['drowned', 36, 116, 0, 0, ''], ['drowned', 52, 112, 0, 1, ''], ['skitter', 46, 126, 1, 0, ''], ['skitter', 60, 120, 1, 0, ''], ['stalker', 6, 6, 1, 0, ''],
  ['thrall', -4, -20, 0, 0, 'north'], ['thrall', 5, -30, 0, 1, 'north'], ['ripper', 0, -60, 0, 0, 'north'], ['thrall', -6, -76, 0, 0, 'north'], ['thrall', 6, -84, 0, 0, 'north'], ['knight', 0, -88, 1, 0, 'north'],
  ['thrall', -30, 12, 0, 1, 'market'], ['thrall', -40, 24, 0, 0, 'market'], ['spitter', -56, 38, 0, 0, 'market'], ['drowned', -48, 14, 0, 0, 'market'], ['skitter', -34, 40, 0, 0, 'market'], ['skitter', -36, 41, 0, 0, 'market'], ['brute', -58, 14, 1, 0, 'market'],
  ['ripper', 30, 24, 0, 0, 'boxes'], ['thrall', 48, 20, 0, 1, 'boxes'], ['thrall', 72, 22, 0, 0, 'boxes'], ['stalker', 40, 8, 0, 0, 'boxes'], ['drowned', 64, 46, 0, 0, 'boxes'], ['screamer', 78, 44, 1, 0, 'boxes'],
  ['thrall', -30, -30, 0, 0, 'slips'], ['knight', -40, -52, 0, 0, 'slips'], ['thrall', -66, -30, 0, 1, 'slips'], ['ripper', -43, -62, 0, 0, 'slips'], ['spitter', -70, -80, 0, 0, 'slips'], ['skitter', -34, -80, 1, 0, 'slips'],
  ['thrall', 30, -30, 0, 0, 'ship'], ['thrall', 46, -48, 0, 1, 'ship'], ['thrall', 50, -60, 0, 1, 'ship'], ['stalker', 46, -36, 0, 0, 'ship'], ['screamer', 48, -70, 0, 0, 'ship'], ['thrall', 30, -76, 0, 0, 'ship'], ['brute', 28, -60, 1, 0, 'ship']
];
const PLACES = [
  ['barrel', -8.6, 38], ['barrel', 9, 27], ['barrel', 8.4, 8], ['barrel', -14.5, 47], ['barrel', 15, 48.6], ['barrel', -31, 72], ['barrel', 31.5, 70], ['barrel', -32, 90], ['barrel', 32, 91],
  ['barrel', -30, 20], ['barrel', -45, 32], ['barrel', -58, 9], ['barrel', 34, 16.4], ['barrel', 58, 25.4], ['barrel', 59, 26], ['barrel', 74, 14], ['barrel', 44, 46],
  ['barrel', -8, -26], ['barrel', 8.4, -44], ['barrel', -5, -70], ['barrel', -34, -36], ['barrel', -64, -44], ['barrel', -42, -84], ['barrel', 26, -24], ['barrel', 34, -66], ['barrel', 35, -66.6],
  ['power', -11.2, 14], ['power', 11.2, -20], ['power', -23.4, 22], ['power', 23.6, -40], ['hydrant', -10.6, 25], ['hydrant', 10.6, -34],
  ['alarm', -7.6, 15.5], ['alarm', 7.4, -13],
  ['crate', -20, 50], ['crate', 21, 45], ['crate', -28, 36], ['crate', -52, 20], ['crate', 28, 40], ['crate', 70, 36], ['crate', -28, -28], ['crate', -72, -60], ['crate', 26, -84], ['crate', 52.6, -40], ['crate', -8.8, -88], ['crate', 46, 110], ['crate', 58, 116]
];
const NESTS = [[-70, 40], [76, 6], [-72, -86], [30, -88], [8, -80], [-32, 44], [-46, 118]];

export class Harbor extends World {
  constructor(gfx) {
    super(gfx);
    this.id = 'harbor';
    this.R = rng(2207);
    this.facilities = {};
    this.floats = [];
    this.tall = [];
    this.gates = [];
    this.places = PLACES;
    this.nestSites = NESTS;
    this.spawns = SPAWNS;
    this.tide = 0;
    this.fenceTall = 1;
    this.labels = [[0, 108, 'Lighthouse'], [-50, 24, 'Fish market'], [54, 24, 'Container yard'], [-50, -50, 'Shipyard'], [48, -88, 'Saint Brannoc'], [0, -30, 'Saltway'], [52, 134, 'Wreck']];
  }
  // the yard is walled with ship's timber and hull plate instead of wire
  fenceMesh(L) {
    return K.palisade(this, L);
  }
  floor(x, z, y, r) {
    return Math.max(0, super.floor(x, z, y, r));
  }
  wall(x0, z0, x1, z1, h, mat = 'brick', c = 0x6a5a52) {
    this.B.box(mat, (x0 + x1) / 2, 0, (z0 + z1) / 2, x1 - x0, h, z1 - z0, c);
    this.B.box('stone', (x0 + x1) / 2, h, (z0 + z1) / 2, x1 - x0 + 0.16, 0.16, z1 - z0 + 0.16, 0x7c786e);
    this.col((x0 + x1) / 2, (z0 + z1) / 2, x1 - x0, z1 - z0, h);
  }
  // a stone lip that keeps the tide out; low enough to step over
  kerb(x0, z0, x1, z1, stop = 0) {
    const long = x1 - x0 > z1 - z0,
      L = long ? x1 - x0 : z1 - z0,
      n = Math.max(1, Math.round(L / 1.9)),
      cx = (x0 + x1) / 2,
      cz = (z0 + z1) / 2;
    for (let i = 0; i < n; i++) {
      const t = ((i + 0.5) / n - 0.5) * L;
      this.B.box('stone', long ? cx + t : cx, -1.2, long ? cz : cz + t, long ? L / n - 0.05 : 0.62, 1.62 - this.R() * 0.05, long ? 0.62 : L / n - 0.05, new THREE.Color(0x8b877b).multiplyScalar(this.R.range(0.72, 1.05)));
    }
    this.col(cx, cz, long ? L : 0.6, long ? 0.6 : L, 0.42);
    // where the water beyond is deep, bodies stop here and bullets do not
    if (stop) this.col(cx, cz, long ? L : 0.5, long ? 0.5 : L, 2.4, { thin: 1, y0: 0.4 }).o.sea = 1;
  }
  build(models = {}) {
    const g = this.g,
      R = this.R,
      B = this.B;
    this.models = models;
    MAT.print ||= new THREE.MeshStandardMaterial({ map: atlas(), alphaTest: 0.3, roughness: 0.75, vertexColors: true, side: 2 });
    this.surfaces();
    this.keep();
    this.saltway();
    this.market();
    this.boxyard();
    this.slips();
    this.brannoc();
    this.shore();
    this.horizon();
    this.closures();
    this.stores();
    this.dressings();
    B.build();
    g.detail = (B.detail || []).slice();
    glowMeshes(this);
    flameMesh(this);
    this.buildProps();
    this.buildFloats();
    g.bakeContact(this.cols);
    this.fxM = g.fires(this.fx) || [];
    this.nav();
    this.spot = { x: 30, z: 60, r: 5, k: 0 };
    this.beam = ray();
    this.scene.add(this.beam);
    this.spotL = g.light(V(0, 2.6, 0), 0xffdca0, 0, 17, 0.03);
    this.birds();
  }
  buildFloats() {
    this.water = this.flood = sea(this, [[-27, 40, 27, 103], [-84, -96, 84, 51], [39.6, -84, 57, -16]].map((r, i) => (i === 1 ? r : r)));
  }
  surfaces() {
    this.ground('concrete', -84, -96, 84, 51, { y: -0.02, wet: 1 });
    this.ground('cobble', -12.4, -96, 12.4, 40, { wet: 1 });
    this.ground('cobble', -22, 26, -12.4, 34, { wet: 1 });
    this.ground('cobble', 12.4, 16, 22, 24, { wet: 1 });
    this.ground('cobble', -22, -44, -12.4, -36, { wet: 1 });
    this.ground('cobble', 12.4, -54, 22, -46, { wet: 1 });
    this.ground('flag', -27, 40, 27, 103, { wet: 1 });
    this.ground('asphalt', 22, -8, 84, 50.6, { wet: 1 });
    this.ground('ground', -78, -94, -26, -24, { wet: 1, tint: 0x9a8f7e });
    flats(this);
    // tram rails down the Saltway
    for (const x of [-1.9, -0.45, 0.45 + 1.4, 3.3]) this.B.box('metal', x, 0, -28, 0.09, 0.022, 134, 0x7a7c7a);
  }
  /* ---------- the keeper's yard ---------- */
  keep() {
    const B = this.B,
      own = { building: this.building, car: this.car, sign: this.sign };
    // the shared yard, minus the parts that belong to the other map
    this.building = this.car = () => {};
    this.sign = (t, ...a) => own.sign.call(this, t === 'SAFEHOUSE' ? 'BLACKWATER LIGHT' : t, ...a);
    this.compound();
    delete this.building;
    delete this.car;
    delete this.sign;
    const { lens, top } = K.lighthouse(this);
    this.lens = lens;
    this.top = top;
    this.building(-14, 90.4, -3.7, 99, 5.2, { faces: 'n', st: 'stone' });
    this.building(3.7, 90.4, 14, 99, 5.2, { faces: 'n', st: 'stone' });
    B.box('stone', 0, 0, 98.6, 8, 5.2, 0.8, 0x8d897e);
    this.col(0, 98.6, 8, 0.8, 5.2);
    for (const s of [-1, 1]) {
      const g = new THREE.CylinderGeometry(0.01, 5.6, 2.5, 4, 1).rotateY(PI / 4).scale(1.32, 1, 1.12);
      B.geo('slate', g, s * 8.85, 6.5, 94.7, { c: 0x4d565c });
      B.box('brick', s * 11.6, 5, 96.4, 0.9, 3.6, 0.9, 0x7a5a4a);
      this.fx.push({ p: V(s * 11.6, 8.8, 96.4), kind: 'smoke', s: 0.35 });
    }
    // fuel, rope, floats and a chart table under canvas
    K.pots(this, -17.2, 92.5, 6, 0.1);
    K.pots(this, 17.4, 93.4, 5, -0.2);
    const q = new K.Local(B, 12.4, 0, 75.4, 0.3);
    K.fishingBoat(q, 0x31505a, 0);
    this.col(12.4, 75.4, 3, 9.4, 1.9, { rot: 0.3 });
    for (const s of [-1, 1]) B.box('wood', 12.4 + s * 1.1, -0.2, 75.4, 0.3, 0.7, 6, 0x5a4c3c, 0.3);
    sandbags(this, -5, 64.6, 0, 6);
    sandbags(this, 5, 64.6, 0, 6);
    cable(this, V(-13, 5, 89.6), V(-18.6, 6.6, 87), 0.7, 0.02, 0.8);
    cable(this, V(13, 5, 89.6), V(18.6, 6.6, 87), 0.7, 0.02, 0.8);
    // workshops raised from the satchel
    for (const [id, x, z, c] of [['works', -16.6, 73, 0xffa04c], ['clinic', 17, 84.4, 0x86ffff], ['garden', -16.4, 85, 0xb8ff9a]]) {
      const group = new THREE.Group(),
        D = new Batch(group, Infinity),
        w = new K.Local(D, x, 0, z);
      w.box('sheet', 0, 2.3, 0, 3, 0.08, 2.4, id === 'clinic' ? 0xd8d2c0 : id === 'works' ? 0x5a3a2a : 0x3e5a44, 0, 0.1);
      for (const s of [-1, 1]) for (const d of [-1, 1]) w.geo('metal', K.cyl(0.035, 0.035, 2.4, 6), s * 1.4, 1.2, d * 1.1, 0x3c4244);
      if (id === 'works') (w.box('metal', 0, 0, 0, 1.2, 0.9, 0.8, 0x33302c), w.box('lit', 0, 0.35, 0.41, 0.7, 0.35, 0.02, C(4, 1.3, 0.3)), w.geo('metal', K.cyl(0.14, 0.14, 1.6, 10), 0.3, 1.6, 0, 0x2b2a28));
      else if (id === 'clinic') (w.box('sheet', 0, 0.45, 0, 0.9, 0.18, 1.9, 0xc9c4b2), w.box('metal', 0, 0.1, 0, 0.8, 0.35, 1.8, 0x7e8a8c), w.box('lit', 1, 1, 0, 0.1, 0.36, 0.1, C(0.4, 1.6, 1.7)));
      else for (let i = 0; i < 3; i++) (w.box('wood', 0, 0, -0.7 + i * 0.7, 2.2, 0.35, 0.5, 0x5b4a38), [...Array(7)].forEach((_, k) => w.geo('sheet', new THREE.ConeGeometry(0.1, 0.4, 5), -0.9 + k * 0.3, 0.5, -0.7 + i * 0.7, 0x4c7a44)));
      D.build();
      this.scene.add(group);
      this.facilities[id] = { group, lamp: this.g.light(V(x, 2, z), c, 18, 7, 0.05) };
    }
    // the market and the container yard are shut off from the apron
    for (const s of [-1, 1]) {
      this.wall(s < 0 ? -27.6 : 22, 43.4, s < 0 ? -22 : 27.6, 44, 4.4, 'stone', 0x8b877b);
      this.wall(s < 0 ? -27.6 : 27, 44, s < 0 ? -27 : 27.6, 51.4, 4.4, 'stone', 0x8b877b);
    }
    // the fuel line that can be lit before the gate
    {
      const q = new K.Local(B, 9.4, 0, 46.4);
      q.box('metal', 0, 0, 0, 0.9, 1.5, 0.6, 0x8a2a1c);
      q.box('dark', 0, 1, 0.31, 0.6, 0.35, 0.02, 0x0a0c0d);
      q.geo('lit', K.cyl(0.06, 0.06, 0.05, 10), 0.28, 0.75, 0.33, C(5, 1.4, 0.2), 0, PI / 2);
      q.geo('dark', new THREE.TorusGeometry(0.34, 0.05, 6, 18, 4.4), -0.5, 0.75, 0.1, 0x0c0c0d, PI / 2);
      this.col(9.4, 46.4, 0.9, 0.6, 1.5);
      for (let i = 0; i < 12; i++) q.box('metal', -20.8 + i * 1.92, 0, 6, 1.7, 0.05, 0.4, 0x2a2c2c);
      q.bar('metal', V(0, 0.06, 0.3), V(0, 0.06, 6), 0.05, 0x6a4a36);
      this.pump = { x: 9.4, z: 47.3 };
    }
    // the apron's edge, with a gap of steps each side so the sand can be reached
    this.kerb(-27.4, 60.6, -27, 103);
    this.kerb(27, 60.6, 27.4, 103);
    this.kerb(-27.4, 103, 27.4, 103.4);
    this.kerb(-27.4, 51, -27, 60.6, 1);
    this.kerb(27, 51, 27.4, 60.6, 1);
    for (const s of [-1, 1]) {
      this.col(s * 55.6, 60.2, 57, 0.5, 2.4, { thin: 1, y0: 0.45 });
      for (const [x, z] of [[25.8, 50.5], [25.8, 58], [25.8, 104 - 4]]) K.bollard(this, s * x, z);
      for (let i = 0; i < 4; i++) this.barrier(s * (4.6 + i * 3.4), 50 + (i % 2) * 0.9, 0.1 * i, i % 2);
      this.lamp(s * 22, 44, s > 0 ? -PI / 2 : PI / 2, 1);
      this.lamp(s * 24.6, 98, s > 0 ? -PI / 2 : PI / 2, 0.8);
      sandbags(this, s * 24, 68, PI / 2, 6);
    }
  }
  /* ---------- the street from the town ---------- */
  saltway() {
    const b = (x0, z0, x1, z1, h, o) => this.building(x0, z0, x1, z1, h, o);
    b(-22, 34, -12.4, 44, 9, { faces: 'nse', st: 'brick' });
    b(-22, -2, -12.4, 26, 12, { faces: 'se', st: 'stone' });
    b(-22, -36, -12.4, -2, 13.5, { faces: 'ne', st: 'brick' });
    b(-22, -94, -12.4, -44, 12, { faces: 'se', st: 'plaster' });
    b(12.4, 24, 22, 44, 10, { faces: 'nsw', st: 'stone' });
    b(12.4, -2, 22, 16, 13, { faces: 'sw', st: 'brick' });
    b(12.4, -46, 22, -2, 11, { faces: 'nw', st: 'plaster' });
    b(12.4, -94, 22, -54, 14, { faces: 'sw', st: 'brick' });
    // boards over the shops
    for (const [t, x, z, ry, bg] of [['THE DROWNED BELL', -12.3, 39, PI / 2, '#3d1712'], ['HARBOUR MASTER', 12.3, 34, -PI / 2, '#14262b'], ['ROPE & TALLOW', -12.3, 12, PI / 2, '#2a3320'], ['CUSTOMS', 12.3, 6, -PI / 2, '#1b2433'], ['ST BRANNOC MISSION', 12.3, -30, -PI / 2, '#22392f'], ['BLACKWATER SLIPS', -12.3, -58, PI / 2, '#33261a']]) this.sign(t, x, 4.1, z, 6.4, 0.9, ry, bg, '#e4d3ae', 0.5);
    for (const [t, x, z, ry] of [['FISH MARKET', -13.2, 30, PI / 2], ['CONTAINER YARD', 13.2, 20, -PI / 2], ['SHIPYARD', -13.2, -40, PI / 2], ['HOSPITAL SHIP', 13.2, -50, -PI / 2]]) {
      this.B.box('metal', x, 4.5, z, 0.2, 0.3, 8.4, 0x3a3f40);
      this.sign(t, x - Math.sign(x) * 0.14, 5.4, z, 6, 1.3, ry, '#0f1a1c', '#f0c98a', 1.1);
    }
    for (const [x, z, on] of [[-10.6, 34, 1], [10.6, 26, 0.9], [-10.6, 6, 0.7], [10.6, -10, 1], [-10.6, -30, 0], [10.6, -46, 0.9], [-10.6, -64, 0.8], [10.6, -82, 0]]) this.lamp(x, z, x < 0 ? PI / 2 : -PI / 2, on);
    this.car(-7.6, 15.5, 0.1, 0x36424a);
    this.car(7.4, -13, 3.0, 0x5a2a22, { type: 'wagon' });
    this.car(-6.8, -50, 0.5, 0x4d5a4c);
    this.truck(6.6, -66, 0.15, 0x3f4a44);
    this.fire(7.2, 0.7, 40.6, 0.9);
    this.barrel(7.2, 40.6, 0x4a3a30);
    // the last tram, run off its rails against the north wall
    const q = new K.Local(this.B, 1.4, 0, -83, 0.12, 0, 0.05);
    q.box('worn', 0, 0.5, 0, 2.5, 2.7, 11, 0x2f5a4a);
    q.box('paint', 0, 3.2, 0, 2.3, 0.25, 10.4, 0xb8ae94);
    q.box('worn', 0, 0.5, 0, 2.56, 0.9, 11.04, 0xc0b089);
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) q.box(i === 2 ? 'lit' : 'glass', s * 1.27, 1.75, -4.4 + i * 1.75, 0.04, 1, 1.35, i === 2 ? C(0.9, 0.5, 0.2) : 0xffffff);
    for (const s of [-1, 1]) q.box('glass', 0, 1.7, s * 5.52, 1.9, 1.1, 0.04, 0xffffff);
    for (const z of [-3.4, 3.4]) for (const s of [-1, 1]) q.geo('metal', K.cyl(0.4, 0.4, 0.12, 18), s * 0.75, 0.4, z, 0x3a3634, 0, 0, PI / 2);
    this.col(1.4, -83, 2.7, 11.2, 3.4, { rot: 0.12 });
    // the way into town, shut for good
    const B = this.B;
    this.wall(-22, -97.4, 22, -94, 9.5, 'concrete', 0x6d6f6a);
    B.box('metal', 0, 0, -93.8, 13, 7.6, 0.4, 0x4a4f4c);
    for (let i = -6; i <= 6; i += 1.5) B.box('metal', i, 0, -93.5, 0.22, 7.6, 0.25, 0x343836);
    for (let y = 1; y < 7.5; y += 2) B.box('metal', 0, y, -93.45, 13, 0.24, 0.2, 0x343836);
    this.sign('TOWN ROAD CLOSED\nBY ORDER', 0, 5, -93.2, 5.4, 1.9, 0, '#6d1712', '#efe0c0');
    this.g.light(V(0, 6.5, -91), 0xff2a14, 40, 16, 0.3);
    this.rubble(-7, -88, 4, 40);
    this.rubble(8, -4.6, 3, 24, 'stone');
    for (const [x, z] of [[-3, 24], [4, -8], [-2, -44], [3, -70]]) this.flare(x, z);
    for (const [z, l] of [[36, 0.9], [22, 0], [8, 0.8], [-22, 0], [-36, 0.8], [-58, 0.7], [-76, 0]]) cable(this, V(-12.4, 7.6, z), V(12.4, 7.2, z + 2), 1.1, 0.022, l);
  }
  /* ---------- fish market ---------- */
  market() {
    const B = this.B,
      R = this.R,
      x0 = -64,
      x1 = -26,
      z0 = 7,
      z1 = 45,
      cx = (x0 + x1) / 2,
      cz = (z0 + z1) / 2,
      q = new K.Local(B, 0, 0, 0);
    this.wall(-78, -4.4, -55.5, -3.6, 5);
    this.wall(-48.5, -4.4, -22, -3.6, 5);
    this.wall(-78.6, -4.4, -78, 51, 5);
    this.kerb(-78, 50.6, -27, 51, 1);
    // iron columns, trusses and a tin roof with holes in it
    for (let x = x0; x <= x1; x += 9.5)
      for (const z of [z0, cz - 6.4, cz + 6.4, z1]) {
        q.geo('metal', K.cyl(0.16, 0.2, 6.6, 12), x, 3.3, z, 0x2f4a48);
        q.geo('metal', K.cyl(0.3, 0.3, 0.5, 12), x, 0.25, z, 0x2f4a48);
        for (const s of [-1, 1]) q.bar('metal', V(x, 5.2, z), V(x + s * 1.3, 6.6, z), 0.05, 0x2f4a48);
        this.col(x, z, 0.4, 0.4, 6.6);
      }
    for (let x = x0; x <= x1; x += 9.5) {
      q.bar('metal', V(x, 6.6, z0 - 1), V(x, 6.6, z1 + 1), 0.1, 0x36504c, 5);
      for (const s of [-1, 1]) q.bar('metal', V(x, 6.6, cz + s * 20), V(x, 11, cz), 0.1, 0x36504c, 5);
      for (let i = -3; i <= 3; i++) q.bar('metal', V(x, 6.6, cz + i * 5.4), V(x, 11 - Math.abs(i) * 1.17, cz + i * 5.4), 0.05, 0x36504c, 4);
    }
    const slope = Math.atan2(4.4, 20),
      sheet = K.corrugated(3.1, 20.6, 12, 0.05, 1);
    for (const s of [-1, 1])
      for (let i = 0; i < 13; i++) {
        if ((i * 7 + (s > 0 ? 3 : 0)) % 11 === 4) continue;
        q.geo('worn', sheet, x0 - 1 + 1.55 + i * 3.1, 6.55, cz + s * 20.4, [0x6d7a78, 0x5a6664, 0x7b5a48][(i * 5 + (s > 0 ? 1 : 0)) % 3], s > 0 ? 0 : PI, -(PI / 2 - slope));
      }
    q.box('worn', cx, 10.95, cz, x1 - x0 + 3, 0.12, 1, 0x49524f);
    this.col(cx, cz, x1 - x0 + 2, z1 - z0 + 2, 11, { y0: 7 });
    this.roofs.push([x0 - 0.5, z0 - 0.5, x1 + 0.5, z1 + 0.5]);
    // rows of stalls, with ways through that never close behind you
    let k = 0;
    for (const z of [12, 19, 33, 40]) for (const x of [-31, -37.5, -44, -53, -59.5]) if (!(z === 33 && x === -44)) K.stall(this, x, z, z > 26 ? PI : 0, k++);
    for (let i = 0; i < 15; i++) K.hook(this, -60 + (i % 5) * 7.4, 3.1 + (i % 3) * 0.1, 15.6 + ((i / 5) | 0) * 10.6, i % 4 !== 1);
    for (const z of [15.6, 26.2, 36.8]) q.bar('metal', V(-62, 4.3, z), V(-28, 4.3, z), 0.05, 0x55595a);
    for (const [x, z, on] of [[-34, 14, 1], [-46, 26, 1], [-58, 38, 0], [-36, 38, 1], [-58, 14, 1]]) {
      q.geo('metal', new THREE.ConeGeometry(0.55, 0.42, 16, 1, true), x, 5.1, z, 0x2f4a48);
      q.geo('lit', new THREE.SphereGeometry(0.15, 10, 8), x, 4.92, z, on ? C(5, 3.4, 1.7) : C(0.05, 0.05, 0.05));
      q.bar('dark', V(x, 5.2, z), V(x, 6.6, z), 0.015, 0x0a0a0a, 4);
      if (on) this.g.light(V(x, 4.3, z), 0xffc583, 34, 13, x === -46 ? 0.7 : 0.05);
    }
    this.sign('BLACKWATER FISH MARKET', -25.2, 7.6, 26, 13, 1.7, PI / 2, '#12282b', '#efd7a0', 1);
    // the cold store: ice, steam, and something hung up that is not fish
    const W = (a, b, c, d) => (B.box('plaster', (a + c) / 2, 0, (b + d) / 2, c - a, 4, d - b, 0x9fb0b0), this.col((a + c) / 2, (b + d) / 2, c - a, d - b, 4));
    W(-78, 18, -66, 18.6);
    W(-78, 33.4, -66, 34);
    W(-66.6, 18, -66, 23.4);
    W(-66.6, 28.6, -66, 34);
    B.box('plaster', -66.3, 3, 26, 0.6, 1, 5.2, 0x9fb0b0);
    B.box('concrete', -72, 4, 26, 12.4, 0.3, 16.4, 0x7f8a88);
    this.col(-72, 26, 12.4, 16.4, 4.4, { y0: 4 });
    this.roofs.push([-78, 18, -66.2, 34]);
    this.sign('COLD STORE', -65.9, 3.5, 26, 3.4, 0.7, PI / 2, '#dfe6e2', '#12343b', 0.4);
    for (let i = 0; i < 26; i++) q.box('paint', -77 + R() * 9.6, 0, 19.2 + R() * 13.6 * (i % 2), 0.6 + R() * 0.5, 0.3 + R() * 0.5, 0.6, 0xa9cdd6, R() * 3);
    for (const [x, z] of [[-76.4, 20], [-76.4, 32], [-70, 32.4]]) this.col(x, z, 1.8, 1.8, 0.9);
    for (let i = 0; i < 6; i++) cocoon(this, -76 + i * 1.7, 3.6, 20 + (i % 3) * 5.4, 0.55, 1);
    this.g.light(V(-72, 3.2, 26), 0x7fd8ff, 34, 11, 0.12);
    this.shards = [{ x: -73.6, y: 1.1, z: 26, name: 'the cold store' }];
    q.box('wood', -73.6, 0, 26, 0.9, 0.8, 0.9, 0x5a6e70);
    this.col(-73.6, 26, 0.9, 0.9, 0.8);
    // the steam main that runs the length of the hall
    this.steam = { x: -45, z: 26, x0: -62, x1: -28, z0: 22.6, z1: 29.4 };
    for (const z of [22.4, 29.6]) {
      q.bar('metal', V(-63, 0.22, z), V(-27, 0.22, z), 0.13, 0x8a5a36, 9);
      for (let x = -61; x < -28; x += 4) (q.geo('metal', K.cyl(0.19, 0.19, 0.16, 12), x, 0.22, z, 0x5a3a26, 0, 0, PI / 2), q.geo('metal', K.cyl(0.05, 0.05, 0.3, 8), x, 0.4, z, 0xb0a080));
    }
    K.pots(this, -30, 48.4, 6);
    K.pots(this, -40, 48.6, 4, 0.1);
    for (const x of [-34, -46, -58, -70]) K.bollard(this, x, 49.6);
    for (const [x, z, w] of [[-52, 48.2, 4], [-74, 12, 5]]) K.net(this, x, z, w, 2.4, x < -70 ? PI / 2 : 0);
    this.crate(-76, 42, 1, 0.2);
    this.crate(-75, 43.4, 0.8, 0.9);
  }
  /* ---------- container yard ---------- */
  boxyard() {
    const R = this.R,
      B = this.B;
    this.wall(22, -10.4, 56.5, -9.6, 5, 'concrete', 0x74766f);
    this.wall(63.5, -10.4, 84, -9.6, 5, 'concrete', 0x74766f);
    this.wall(84, -10.4, 84.6, 51, 5, 'concrete', 0x74766f);
    this.kerb(27, 50.6, 84, 51, 1);
    const put = (x, z, n, ry = 0, open = -1) => {
      for (let i = 0; i < n; i++) {
        const c = K.BOXES[(R() * K.BOXES.length) | 0],
          r = ry + (i ? R.range(-0.05, 0.05) : 0);
        K.container(new K.Local(B, x + (i ? R.range(-0.15, 0.15) : 0), i * K.BH, z, r), c, i === open);
      }
      this.col(x, z, K.BL, K.BW, n * K.BH, { rot: ry });
    };
    // three blocks of lanes round an open square under the crane
    for (const [x, z, n, ry] of [
      [30, -5, 3], [38, -5, 2], [46, -5, 3], [71, -5, 2], [79, -5, 3], [30, 3.4, 2], [37.4, 3.4, 1], [48, 3.4, 2], [69, 3.4, 3], [77, 3.4, 1],
      [31, 33, 2], [39, 33, 3], [50, 33, 1], [66, 33, 2], [74, 33, 3], [31, 41, 1], [43, 41, 2], [51, 41, 3], [69, 41, 1], [77, 41, 2],
      [27, 12.6, 1, PI / 2], [79.6, 14, 2, PI / 2], [79.6, 24, 1, PI / 2]
    ]) put(x, z, n, ry || 0);
    // one that burst when it was dropped: a room with a tin roof
    K.container(new K.Local(B, 60, 0, 41, 0), 0x355a3c, 1);
    for (const s of [-1, 1]) this.col(60, 41 + s * 1.15, 6, 0.14, 2.6);
    this.col(57, 41, 0.14, 2.4, 2.6);
    this.col(60, 41, 6, 2.4, 2.65, { y0: 2.5 });
    this.g.light(V(59, 1.9, 41), 0xffb05a, 14, 7, 0.4);
    K.gantry(this, 52, 19, 34, 13);
    this.crane = { x: 48, z: 19, y: 8.4, r: 4.4, g: K.hanging(this, 48, 8.4, 19), px: 35.6, pz: 26.6 };
    // hazard paint under the hook
    for (let i = 0; i < 12; i++) for (const s of [-1, 1]) B.box('paint', 48 - 4.4 + i * 0.8, 0.004, 19 + s * 3, 0.4, 0.012, 0.35, 0xc79a2a);
    const q = new K.Local(B, 35.6, 0, 27.4);
    q.box('metal', 0, 0, 0, 0.8, 1.15, 0.45, 0xb08a20);
    q.box('metal', 0, 1.15, -0.05, 0.86, 0.1, 0.6, 0x33352f, 0, -0.35);
    q.box('lit', 0.2, 1.26, -0.15, 0.1, 0.05, 0.1, C(5, 0.4, 0.2));
    q.geo('metal', K.cyl(0.03, 0.03, 0.34, 8), -0.15, 1.36, -0.05, 0x111);
    this.col(35.6, 27.4, 0.9, 0.6, 1.2);
    // the salvage winch, over the deep channel
    this.winch = { x: 58, z: 47.4, nx: 58, nz: 54.4 };
    const w = new K.Local(B, 58, 0, 49.2);
    w.box('metal', 0, 0, 0, 1.9, 0.5, 1.5, 0x4a5a52);
    w.geo('metal', K.cyl(0.42, 0.42, 1.3, 18), 0, 0.95, 0, 0x7a5a3a, 0, 0, PI / 2);
    for (let i = 0; i < 9; i++) w.geo('dark', new THREE.TorusGeometry(0.44, 0.04, 5, 18).rotateY(PI / 2), -0.5 + i * 0.125, 0.95, 0, 0x1a1715);
    for (const s of [-1, 1]) (w.box('metal', s * 0.78, 0.5, 0, 0.14, 0.9, 1.1, 0x4a5a52), w.bar('worn', V(s * 0.7, 0.4, 0.4), V(0, 6.6, 5.2), 0.12, 0xa8741c, 8));
    w.geo('metal', K.cyl(0.24, 0.24, 0.16, 16), 0, 6.55, 5.2, 0x2b2c2c, 0, 0, PI / 2);
    w.box('lit', 0.8, 1.45, 0, 0.12, 0.12, 0.12, C(0.6, 3.6, 0.8));
    this.col(58, 49.2, 2, 1.5, 1.6);
    this.g.light(V(58, 3.4, 47.6), 0xffd9a0, 30, 11, 0.04);
    this.haul = K.moving(this, (n) => {
      n.bar('dark', V(0, 1.6, 0), V(0, 9, 0), 0.025, 0x0c0c0c, 5);
      const bag = new THREE.SphereGeometry(0.95, 12, 9),
        p = bag.attributes.position;
      for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) (p.setX(i, p.getX(i) * (1 - p.getY(i) * 0.9)), p.setZ(i, p.getZ(i) * (1 - p.getY(i) * 0.9)), p.setY(i, p.getY(i) * 1.7));
      bag.computeVertexNormals();
      n.geo('iron', bag, 0, 0, 0, 0x4a5a3e);
      n.box('wood', -0.1, -0.5, 0, 1, 0.7, 0.7, 0x6a5a44, 0.5, 0.2);
      n.geo('metal', K.cyl(0.24, 0.24, 0.7, 12), 0.35, 0.1, 0.25, 0x6a3a2a, 0, 0.7);
      for (let i = 0; i < 9; i++) n.bar('sheet', V(Math.cos(i) * 0.7, -0.3, Math.sin(i) * 0.7), V(Math.cos(i) * 0.75, -1.3 - (i % 3) * 0.3, Math.sin(i) * 0.75), 0.03, 0x2a3a22, 4);
    }, 58, -4, 54.4);
    for (const [x, z] of [[33, 49.6], [45, 49.6], [70, 49.6], [80, 49.6]]) K.bollard(this, x, z);
    for (const [x, z, ry, on] of [[26, 22, PI / 2, 1], [43, 25.8, PI, 1], [66, 12.4, 0, 0.8], [76, 28, PI, 0.9], [46, 48, PI, 0.8]]) this.lamp(x, z, ry, on);
    this.car(29.6, 26.4, 1.6, 0x6a5a2a, { type: 'hatch' });
    this.truck(64, 24, 1.5, 0x5a3a2a);
  }
  /* ---------- the slips ---------- */
  slips() {
    const B = this.B,
      R = this.R,
      q = new K.Local(B, 0, 0, 0);
    this.wall(-78.6, -94, -78, -4.4, 5);
    this.wall(-78, -96, -22, -94, 6);
    // a hull that will never be launched
    const h = new K.Local(B, -54, 0, -62);
    const at = K.hull(h, 46, 11, 8, {
      keel: 0.7,
      n: 32,
      m: 9,
      full: 0.28,
      both: 1,
      hole: (z, y, side, i, j) => j > 1 && (z < -8 || y > 2.6 + noise2(z * 0.3, 5) * 5 || (side > 0 && z > 2 && z < 7)),
      paint: (y, z) => (noise2(z * 0.4, y * 0.6) > 0.55 ? 0x7a4028 : 0x5d5148)
    });
    K.frames(h, at, Array.from({ length: 21 }, (_, i) => 0.06 + i * 0.044), 0.13, 0x6a3a28);
    h.box('metal', 0, 0.45, -1, 0.5, 0.5, 42, 0x4a3a32);
    for (let z = -20; z < 19; z += 3.2) (h.box('wood', 0, 0, z, 5, 0.45, 0.5, 0x5b4c3b), h.bar('wood', V(-4.6, 0, z), V(-2.8, 2.4, z), 0.13, 0x6a5a46, 6), h.bar('wood', V(4.6, 0, z), V(2.8, 2.4, z), 0.13, 0x6a5a46, 6));
    this.col(-54, -62, 5.4, 41, 8);
    // staging round it
    for (const s of [-1, 1])
      for (let z = -82; z <= -42; z += 5) {
        const X = -54 + s * 7;
        for (const d of [0, 1.3]) q.geo('metal', K.cyl(0.04, 0.04, 7.4, 6), X + s * d, 3.7, z, 0x777b78);
        for (const y of [2.4, 4.8]) if ((z + y * 5) % 4 !== 1) q.box('wood', X + s * 0.65, y, z + 2.4, 1.3, 0.06, 5, 0x7a6a54, 0, 0, R.range(-0.02, 0.02));
        q.bar('metal', V(X, 0.2, z), V(X, 4.6, z + 5), 0.028, 0x777b78, 4);
        this.col(X + s * 0.65, z, 1.4, 0.14, 7);
      }
    this.sign('HULL 91', -54, 6.4, -38.8, 3.4, 0.9, 0, '#22282a', '#d8c79a', 0.3);
    // the forge
    this.wall(-43, -24, -42.4, -10, 4.2);
    this.wall(-43, -10.6, -26, -10, 4.2);
    for (const x of [-42.7, -34.5, -26.3]) (q.box('metal', x, 0, -24, 0.24, 4.4, 0.24, 0x3b3f3e), x > -40 && this.col(x, -24, 0.3, 0.3, 4.4));
    for (let i = 0; i < 6; i++) q.geo('worn', K.corrugated(2.9, 15.4, 11, 0.05, 1), -41.2 + i * 2.9, 4.3, -25, [0x5a4a42, 0x49504e][i % 2], PI, -(PI / 2 - 0.05));
    this.col(-34.5, -17, 17.4, 15, 5, { y0: 4.3 });
    this.roofs.push([-43, -24.4, -26, -10]);
    q.box('brick', -34.5, 0, -11.9, 3.2, 1.3, 2.2, 0x7a4a3a);
    q.box('brick', -34.5, 1.3, -11.4, 2.6, 3.4, 1.2, 0x6a4234);
    q.box('lit', -34.5, 0.95, -12.6, 1.7, 0.38, 0.5, C(5, 1.5, 0.3));
    this.fire(-34.5, 1.3, -12.7, 0.75, { smoke: 0 });
    this.col(-34.5, -11.9, 3.2, 2.2, 2);
    q.geo('metal', K.cyl(0.32, 0.42, 0.55, 10), -34.5, 0.28, -16.4, 0x5a4636);
    q.box('metal', -34.5, 0.55, -16.4, 0.95, 0.24, 0.34, 0x2c2e30);
    q.geo('metal', new THREE.ConeGeometry(0.13, 0.5, 8), -33.85, 0.68, -16.4, 0x2c2e30, 0, 0, -PI / 2);
    this.col(-34.5, -16.4, 0.8, 0.6, 0.85);
    this.forge = { x: -34.5, z: -17.4 };
    for (let i = 0; i < 6; i++) q.box('metal', -40.8 + i * 0.35, 0, -11, 0.1, 1.6 + (i % 3) * 0.3, 0.1, 0x6d6f70, 0, 0.12);
    this.sign('FORGE', -34.5, 3.8, -24.2, 3.6, 0.8, PI, '#2a120c', '#ffb36a', 1.2);
    // plate, timber, a derrick
    for (const [x, z, r] of [[-30, -52, 0.1], [-68, -20, 1.5], [-30, -66, -0.1]]) {
      const p = new K.Local(B, x, 0, z, r);
      for (let i = 0; i < 6; i++) p.box(i % 2 ? 'worn' : 'metal', R.range(-0.1, 0.1), i * 0.13, 0, 2.6, 0.1, 5.4, [0x5a4438, 0x4e5356][i % 2], R.range(-0.04, 0.04));
      this.col(x, z, 2.7, 5.5, 0.85, { rot: r });
    }
    for (const [x, z] of [[-70, -36], [-29, -80]]) {
      for (let i = 0; i < 10; i++) q.geo('wood', K.cyl(0.24, 0.26, 6, 9), x + (i % 4) * 0.55 - 0.8 + (i > 3 ? 0.27 : 0) + (i > 6 ? 0.27 : 0), 0.26 + (i > 3 ? 0.46 : 0) + (i > 6 ? 0.46 : 0), z, 0x7c6a52, 0, PI / 2);
      this.col(x, z, 2.6, 6, 1.4);
    }
    q.geo('worn', K.cyl(0.45, 0.7, 14, 10), -72, 7, -70, 0xa8741c);
    q.bar('worn', V(-72, 13, -70), V(-58, 17.5, -66), 0.24, 0xa8741c, 8);
    q.bar('dark', V(-58, 17.4, -66), V(-58, 9, -66), 0.03, 0x0c0c0c, 4);
    this.col(-72, -70, 1.3, 1.3, 10);
    for (const [x, z, ry, on] of [[-24, -30, -PI / 2, 1], [-46.4, -34, 0, 0.9], [-74, -50, PI / 2, 0.8], [-40, -90, PI, 0.9]]) this.lamp(x, z, ry, on);
    this.weld = V(-48.2, 2.6, -57);
    this.weldL = this.g.light(this.weld.clone().add(V(0.6, 0, 0)), 0x9ad4ff, 0, 14, 0);
    for (const [x, z] of [[-26, -90], [-62, -88]]) this.rubble(x, z, 3, 26);
  }
  /* ---------- the Saint Brannoc ---------- */
  brannoc() {
    const B = this.B,
      R = this.R,
      q = new K.Local(B, 48, 0, -50);
    this.wall(22, -96, 84, -94, 5, 'concrete', 0x74766f);
    K.hospitalShip(this, 48, -50);
    // quay edge along the hull, broken only at the breach
    this.kerb(39.2, -94, 39.6, -54.2);
    this.kerb(39.2, -45.8, 39.6, -9.6);
    this.col(39.4, -88.5, 0.6, 11, 2.4, { thin: 1, y0: 0.4 });
    this.col(39.4, -14, 0.6, 8, 2.4, { thin: 1, y0: 0.4 });
    this.col(41, -66.5, 2, 25, 9);
    this.col(41, -31.8, 2, 28, 9);
    this.col(55.4, -50, 2, 64, 9);
    this.col(48, -80.6, 13, 5, 9);
    this.col(48, -22.4, 11, 13, 9);
    this.col(48, -54, 12.4, 48.4, 6.6, { y0: 4.3 });
    // the ward: linoleum, bulkheads, two rows of cots and a table under a lamp
    q.box('tile', 0, -0.06, -4, 12.4, 0.08, 48.4, 0x9fb3a6);
    q.box('concrete', -6.9, -0.06, 0, 1.8, 0.08, 8.4, 0x6a6a64);
    q.box('paint', 0, 4.25, -4, 12.4, 0.1, 48.4, 0xa9b3a6);
    for (const s of [-1, 1]) {
      if (s > 0) q.box('paint', 6.1, 0, -4, 0.1, 4.3, 48, 0xa9b8aa);
      else (q.box('paint', -6.1, 0, -16.2, 0.1, 4.3, 24, 0xa9b8aa), q.box('paint', -6.1, 0, 12.1, 0.1, 4.3, 16, 0xa9b8aa));
      if (s > 0) q.box('paint', 6.03, 0.95, -4, 0.06, 0.14, 48, 0x2d5b49);
    }
    for (const z of [10, -14]) {
      for (const s of [-1, 1]) (q.box('paint', s * 4.1, 0, z, 4, 4.3, 0.2, 0x9aa698), this.col(48 + s * 4.1, -50 + z, 4, 0.3, 4.3));
      q.box('paint', 0, 3, z, 4.4, 1.3, 0.2, 0x9aa698);
    }
    for (const [z, y] of [[19.9, 0], [-27.9, 0]]) q.box('paint', 0, y, z, 12.4, 4.3, 0.12, 0xa9b8aa);
    const cot = (x, z, r) => {
      const b = new K.Local(B, 48 + x, 0, -50 + z, r);
      b.box('sheet', 0, 0.55, 0, 0.92, 0.16, 2, R() < 0.4 ? 0x7d2a22 : 0xc4beae);
      b.box('sheet', 0, 0.7, -0.75, 0.7, 0.12, 0.42, 0xd6d1c2);
      b.box('metal', 0, 0.45, 0, 0.98, 0.07, 2.06, 0xc0c4be);
      for (const s of [-1, 1]) for (const d of [-1, 1]) b.geo('metal', K.cyl(0.025, 0.025, d < 0 ? 1.15 : 0.85, 6), s * 0.46, d < 0 ? 0.57 : 0.42, d, 0xc0c4be);
      for (const y of [0.85, 1.1]) b.bar('metal', V(-0.46, y, -1), V(0.46, y, -1), 0.02, 0xc0c4be, 5);
      this.col(48 + x, -50 + z, 1, 2.05, 0.75, { rot: r });
    };
    for (let i = 0; i < 4; i++) (cot(4.8, 16.8 - i * 4.4 - (i > 0 ? 1.6 : 0), PI / 2 + R.range(-0.1, 0.1)), i !== 2 && i !== 3 && cot(-4.8, 17 - i * 4.2, -PI / 2));
    for (const [x, z, r] of [[4.7, -5, 1.6], [4.8, -9.6, 1.5], [-4.6, -10, -1.4], [-2, -2.4, 0.7]]) cot(x, z, r);
    q.box('metal', 0, 0, -21, 0.5, 0.85, 1.4, 0x7e8a8c);
    q.box('metal', 0, 0.85, -21, 0.95, 0.09, 2.2, 0xb8bfbd);
    this.col(48, -71, 1, 2.2, 0.95);
    q.geo('metal', new THREE.ConeGeometry(0.62, 0.3, 20, 1, true), 0, 3.05, -21, 0xc9cfca);
    q.geo('lit', new THREE.CircleGeometry(0.5, 20).rotateX(PI / 2), 0, 2.95, -21, C(4.4, 5, 4.6));
    q.bar('metal', V(0, 3.2, -21), V(0, 4.3, -21), 0.04, 0xc9cfca);
    this.g.light(V(48, 2.7, -71), 0xd8fff0, 46, 10, 0.05);
    for (const [x, z, on] of [[0, 14, 1], [0, 3, 1], [0, -9, 0.6]]) (q.box('lit', x, 4.16, z, 0.26, 0.06, 2.2, C(2.4 * on, 2.8 * on, 2.4 * on)), this.g.light(V(48 + x, 3.4, -50 + z), 0xd2f0dd, 26, 12, on < 1 ? 0.8 : 0.12));
    for (const z of [6.4, -6.6, -17.4]) {
      const g = new THREE.PlaneGeometry(3, 2.5, 14, 4),
        p = g.attributes.position;
      for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 7) * 0.09);
      g.computeVertexNormals();
      q.geo('canvas', g, 4.2, 1.7, z, 0x5c7568);
    }
    for (const [x, z] of [[-5.5, -18], [-5.5, -24], [5.5, -25]]) (q.box('paint', x, 0, z, 0.7, 1.9, 1.6, 0xb4bdb2), this.col(48 + x, -50 + z, 0.7, 1.6, 1.9));
    this.shards.push({ x: 48, y: 1.25, z: -71, name: 'the surgery' });
    // on the quay: ambulances, a triage tent
    this.car(28, -34, 0.3, 0xc9c4b4, { type: 'wagon', medic: 1 });
    this.car(33, -70, 1.2, 0xc9c4b4, { type: 'wagon', medic: 1, lights: 1 });
    const t = new K.Local(B, 29, 0, -82);
    for (const s of [-1, 1]) (t.box('canvas', s * 1.6, 2.35, 0, 3.6, 0.06, 6, 0x6d7a5c, 0, 0, s * -0.42), t.box('canvas', s * 3.2, 0, 0, 0.05, 1.7, 6, 0x6d7a5c));
    t.box('lit', 0, 2.5, 0, 0.12, 0.12, 1.2, C(2, 1.4, 0.7));
    for (const s of [-1, 1]) this.col(29 + s * 3.2, -82, 0.2, 6, 1.8);
    this.g.light(V(29, 2.1, -82), 0xffc88a, 24, 9, 0.1);
    for (const x of [-1.8, 1.8]) (t.box('sheet', x, 0.5, 0, 0.8, 0.12, 2, 0x8c8872), t.box('metal', x, 0.1, 0, 0.7, 0.4, 1.8, 0x5c615c), this.col(29 + x, -82, 0.9, 2, 0.65));
    for (const [x, z, ry, on] of [[24, -20, -PI / 2, 1], [36.6, -42, PI / 2, 1], [36.6, -59, PI / 2, 0.8], [24, -88, -PI / 2, 0.9]]) this.lamp(x, z, ry, on);
    for (const z of [-20, -36, -62, -78, -90]) (K.bollard(this, 38.2, z), z < -30 && z > -80 && q.rope(V(-9.8, 0.5, z + 50), V(-8.2, 6.1, z + 54), 0.7, 0.05));
    this.wall(84, -94, 84.6, -10.4, 1.2, 'stone', 0x7c786e);
  }
  /* ---------- sand, wreck, moorings ---------- */
  shore() {
    const R = this.R,
      B = this.B;
    for (const s of [-1, 1]) this.col(s * 80, 105, 0.6, 92, 3, { thin: 1 });
    this.col(0, 146, 162, 0.6, 3, { thin: 1 });
    const a = 0.5,
      wx = 52,
      wz = 118;
    K.wreck(this, wx, wz, a);
    // her plates: the way in is through the tear in the landward side
    const put = (lx, lz, w, d) => this.col(wx + lx * Math.cos(a) + lz * Math.sin(a), wz - lx * Math.sin(a) + lz * Math.cos(a), w, d, 5, { rot: a });
    put(-3.9, 0, 0.8, 26);
    put(4, 7.4, 0.8, 9);
    put(4, -10.4, 0.8, 7);
    put(0, -14.6, 7, 3);
    put(0, 14.4, 5, 3.4);
    this.shards.push({ x: wx + 0.4 - 8 * Math.sin(a), y: 0.9, z: wz - 8 * Math.cos(a), name: 'the wreck', low: 1 });
    this.wreckAt = { x: wx, z: wz };
    // old piles, half a groyne on each side, and nets staked to dry
    for (const [x0, z0, dx, dz, n] of [[-34, 112, -1.7, 1.1, 13], [-60, 66, -0.4, 2, 11], [66, 70, 0.5, 1.9, 12], [20, 118, 0.7, 2, 9]])
      for (let i = 0; i < n; i++) {
        const x = x0 + dx * i + R.range(-0.2, 0.2),
          z = z0 + dz * i + R.range(-0.2, 0.2),
          h = R.range(0.7, 2.4);
        B.geo('wood', K.cyl(0.13, 0.17, h + 0.5, 8), x, h / 2 - 0.2, z, { c: 0x4c443a, rx: R.range(-0.1, 0.1), rz: R.range(-0.1, 0.1) });
        this.col(x, z, 0.3, 0.3, h);
      }
    for (const [x, z, w, r] of [[-44, 100, 6, 0.4], [-58, 96, 5, 0.6], [40, 98, 6, -0.3], [62, 92, 5, -0.8]]) {
      K.net(this, x, z, w, 2, r);
      for (const s of [-1, 1]) B.geo('wood', K.cyl(0.06, 0.08, 2.5, 6), x + (s * w * Math.cos(r)) / 2, 1.2, z - (s * w * Math.sin(r)) / 2, { c: 0x6a5c48, rz: s * 0.1 });
    }
    // rocks and weed
    const weed = new K.Local(B, 0, 0, 0);
    for (let i = 0; i < 90; i++) {
      const t = i * 2.4,
        s = R.range(0.2, 0.75),
        x = R.range(-76, 76),
        z = R.range(63, 142);
      if (Math.abs(x) < 29 && z < 106) continue;
      if (i % 3) for (let k = 0; k < 5; k++) weed.bar('sheet', V(x + Math.cos(k * 1.3 + t) * 0.3, 0.02, z + Math.sin(k * 1.3) * 0.3), V(x + Math.cos(k * 1.3 + t) * R.range(0.6, 1.2), 0.035, z + Math.sin(k * 1.3) * R.range(0.6, 1.2)), 0.035, 0x232b17, 4);
      else B.geo('stone', new THREE.IcosahedronGeometry(s, 1), x, s * 0.12, z, { s: [1, 0.55, 1.2], ry: t, c: 0x5a5d54 });
    }
    // boats in the cut, and two that did not get out
    for (const [x, z, ry, c, lit] of [[-72, 55, 1.5, 0x3a5a3c, 1], [38, 55.4, -1.5, 0x2a4a56, 0], [76, 55.6, -1.4, 0x6a5a2a, 1], [66, -30, 0.2, 0x4a2a3a, 0]]) this.floats.push({ g: K.moving(this, (q) => K.fishingBoat(q, c, lit), x, 0, z, ry), a: 0.045, y: -0.12, p: x + z });
    for (const [x, z, r] of [[-62, 122, 0.8], [30, 138, 2.6]]) {
      K.fishingBoat(new K.Local(B, x, 0.1, z, r, 0, 0.42), 0x4a5a52, 0);
      this.col(x, z, 3, 9.4, 2.2, { rot: r });
    }
    for (const [x, z] of [[-96, 100], [98, 86], [-30, 168], [44, 172], [-110, 30], [104, -30]]) K.buoy(this, x, z);
    // the ferry waits out at sea until she is called
    this.ferry = K.moving(this, (q) => {
      K.hull(q, 24, 7, 3.4, { keel: -1.2, n: 26, m: 7, bow: 3, rake: 1.4, both: 1, paint: (y) => (y < 0.1 ? 0x571d17 : y > 1.5 ? 0xd9d3c2 : 0x1d3438) });
      q.box('wood', 0, 1.5, 0, 5.6, 0.1, 19, 0x8a7a64);
      q.box('paint', 0, 1.6, -2.6, 4.2, 2.3, 9, 0xd2ccba);
      q.box('paint', 0, 3.9, -2.6, 4.8, 0.14, 9.8, 0x7a3a26);
      q.box('paint', 0, 4, 0, 3, 2, 2.8, 0xd2ccba);
      for (const s of [-1, 1]) for (let i = 0; i < 5; i++) q.box('lit', s * 2.13, 2.4, -6 + i * 1.7, 0.04, 0.8, 1, C(2.4, 1.5, 0.6));
      q.box('lit', 0, 4.9, 1.43, 2.4, 0.8, 0.04, C(1.4, 1, 0.5));
      q.geo('worn', K.cyl(0.6, 0.7, 2.6, 16), 0, 5.2, -4.4, 0x9a2a1c);
      q.geo('lit', new THREE.SphereGeometry(0.2, 10, 8), 0, 6.9, 0, C(8, 6, 3));
      for (let i = 0; i < 8; i++) for (const s of [-1, 1]) q.geo('dark', new THREE.TorusGeometry(0.4, 0.15, 7, 14), s * 3.45, 0.9, -8 + i * 2.1, 0x0b0b0c, PI / 2);
    }, 0, -30, 0);
    this.ferry.visible = false;
    this.ferryL = this.g.light(V(0, 6, 0), 0xffd28a, 90, 26, 0.02);
    this.ferryL.on = false;
  }
  // what stands beyond reach: the town on its hill, and ships burning in the roads
  horizon() {
    const B = this.B,
      R = this.R;
    for (let i = 0; i < 80; i++) {
      const x = -150 + (i % 27) * 11.5 + R.range(-4, 4),
        row = (i / 27) | 0,
        z = -112 - row * 26 + R.range(-5, 5),
        h = R.range(9, 22) + row * 9,
        w = R.range(7, 12);
      B.box('dark', x, -3 + row * 5, z, w, h, w, 0x0b1013);
      B.geo('dark', new THREE.ConeGeometry(w * 0.72, R.range(3, 6), 4), x, h - 1 + row * 5, z, { ry: PI / 4, c: 0x080c0e });
      for (let k = 0; k < 3; k++) if (R() < 0.3) B.box('lit', x + R.range(-w / 2.6, w / 2.6), R.range(3, h - 3) + row * 5, z + w / 2 + 0.05, 0.7, 1.1, 0.05, C(0.9, 0.42, 0.12));
    }
    for (const s of [-1, 1]) (B.box('dark', s * 12 + 40, 20, -190, 11, 66, 11, 0x070b0d), B.geo('dark', new THREE.ConeGeometry(8, 26, 4), s * 12 + 40, 98, -190, { ry: PI / 4, c: 0x070b0d }));
    for (const x of [-120, -64, 88, 140]) (this.fire(x, 8, -118, 3.4), this.fx.push({ p: V(x, 16, -118), kind: 'smoke', s: 4 }));
    const ship = (x, z, ry, fire) => {
      const q = new K.Local(B, x, 0, z, ry);
      K.hull(q, 90, 15, 11, { keel: -2, n: 20, m: 4, paint: () => 0x14191b });
      q.box('dark', 0, 9, -28, 13, 13, 14, 0x0c1112);
      for (let i = 0; i < 4; i++) q.box('dark', 0, 9, -8 + i * 12, 12, 4 + (i % 2) * 3, 10, 0x0c1112);
      if (fire) (this.fire(x, 14, z, 4.6), this.fx.push({ p: V(x, 24, z), kind: 'smoke', s: 6 }));
    };
    ship(-190, 210, 1.1, 1);
    ship(220, 160, 2.3, 0);
    ship(60, 300, 1.7, 1);
    // breakwaters with a dead beacon at each end
    for (const s of [-1, 1]) {
      for (let i = 0; i < 60; i++) B.geo('stone', new THREE.IcosahedronGeometry(R.range(1.2, 2.6), 0), s * (118 + Math.sin(i * 0.05) * 14) + R.range(-2, 2), R.range(-0.8, 0.5), 20 + i * 3 + R.range(-1, 1), { ry: i, c: 0x3c403e });
      B.geo('worn', K.cyl(0.9, 1.3, 7, 12), s * 121, 4, 202, { c: s > 0 ? 0x2f5a3a : 0x7a2a1c });
    }
  }
  /* ---------- gates, tonics, loot ---------- */
  closures() {
    for (const o of GATES) {
      const g = K.moving(this, (q) => {
        const n = Math.round(o.w / 2);
        for (let i = 0; i < n; i++) {
          const x = -o.w / 2 + (i + 0.5) * (o.w / n);
          q.geo('worn', K.corrugated(o.w / n - 0.06, 3.5, 6), x, 0.1, 0.05, 0x5b4a40);
          q.geo('worn', K.corrugated(o.w / n - 0.06, 3.5, 6), x, 0.1, -0.05, 0x5b4a40, PI);
          q.box('metal', x - o.w / n / 2, 0, 0, 0.12, 3.8, 0.2, 0x2f3434);
        }
        q.box('metal', o.w / 2, 0, 0, 0.12, 3.8, 0.2, 0x2f3434);
        for (const y of [0.1, 1.9, 3.6]) q.box('metal', 0, y, 0, o.w, 0.12, 0.18, 0x2f3434);
        for (const s of [-1, 1]) {
          q.rope(V(-1.5, 1.95, s * 0.2), V(1.5, 1.35, s * 0.2), 0.12, 0.04, 0x8a7a4a, 'metal');
          q.rope(V(-1.5, 1.3, s * 0.2), V(1.5, 1.95, s * 0.2), 0.12, 0.04, 0x8a7a4a, 'metal');
          q.box('metal', 0, 1.42, s * 0.24, 0.3, 0.34, 0.1, 0xb0903c);
          q.box('lit', 0, 2.75, s * 0.13, 0.9, 0.12, 0.03, C(4.5, 1.1, 0.12));
        }
      }, o.x, 0, o.z, o.ry);
      const side = Math.abs(Math.sin(o.ry)) > 0.5;
      this.gates.push({ ...o, g, y: 0, open: false, col: this.col(o.x, o.z, side ? 0.4 : o.w, side ? o.w : 0.4, 3.8) });
      for (const s of [-1, 1]) this.g.light(V(o.x + (side ? s * 1.4 : 0), 2.9, o.z + (side ? 0 : s * 1.4)), 0xff8a2a, 9, 5, 0.05);
    }
    // four cabinets, each lit in its own colour
    this.tonics = [
      { id: 'heart', x: 11.2, z: 11, ry: -PI / 2, c: 0xff4a5a },
      { id: 'gale', x: -29, z: 27.4, ry: PI / 2, c: 0x62d8ff },
      { id: 'salt', x: 74, z: 47.6, ry: PI, c: 0xffcf5a },
      { id: 'grave', x: 27, z: -14, ry: 0, c: 0x9dff7a }
    ];
    for (const t of this.tonics) {
      const c = new THREE.Color(t.c),
        q = new K.Local(this.B, t.x, 0, t.z, t.ry);
      q.box('worn', 0, 0, 0, 1.15, 2.1, 0.7, c.clone().multiplyScalar(0.35));
      q.geo('worn', K.cyl(0.575, 0.575, 0.7, 20, false).rotateX(PI / 2), 0, 2.1, 0, c.clone().multiplyScalar(0.35));
      q.box('dark', 0, 0.75, 0.33, 0.9, 1.25, 0.06, 0x0a0c0d);
      for (let y = 0; y < 3; y++) for (let x = 0; x < 4; x++) (q.geo('glass', K.cyl(0.06, 0.07, 0.24, 8), -0.3 + x * 0.2, 0.95 + y * 0.38, 0.38, 0xffffff), q.geo('lit', K.cyl(0.045, 0.055, 0.15, 8), -0.3 + x * 0.2, 0.92 + y * 0.38, 0.41, c.clone().multiplyScalar(1.6)));
      q.geo('lit', new THREE.TorusGeometry(0.5, 0.035, 6, 26, PI), 0, 2.1, 0.37, c.clone().multiplyScalar(3));
      for (const s of [-1, 1]) q.box('lit', s * 0.5, 0.6, 0.37, 0.05, 1.5, 0.04, c.clone().multiplyScalar(3));
      this.col(t.x, t.z, 1.15, 0.7, 2.6, { rot: t.ry });
      t.x += Math.sin(t.ry) * 0.9;
      t.z += Math.cos(t.ry) * 0.9;
      this.g.light(V(t.x, 1.8, t.z), t.c, 16, 7, 0.05);
    }
    // the three pieces of the great lens
    this.shards.forEach((s) => {
      const m = new THREE.MeshPhysicalMaterial({ color: 0xdff4ff, emissive: 0xffc86a, emissiveIntensity: 1.1, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.82 }),
        g = new THREE.Group();
      for (let i = 0; i < 4; i++) {
        const a = new THREE.Mesh(new THREE.TorusGeometry(0.2 + i * 0.07, 0.03, 5, 16, 1.7), m);
        a.position.z = -i * 0.03;
        g.add(a);
      }
      g.position.set(s.x, s.y + 0.2, s.z);
      s.g = flat(g);
      s.L = this.g.light(V(s.x, s.y + 0.5, s.z), 0xffd58a, 22, 7, 0.1);
      this.scene.add(g);
    });
    // where the ferry comes in
    this.dock = { x: -24.6, z: 55 };
    this.g.light(V(-26, 2.4, 55), 0xffa04a, 14, 7, 0.1);
    this.B.box('wood', -26.2, 0, 55, 0.16, 2.6, 0.16, 0x5a4c3c);
    this.sign('LAST BOAT', -26.1, 2.3, 55, 2.2, 0.6, PI / 2, '#13282c', '#f0c98a', 0.9);
  }
  stores() {
    const A = (zone, type, L) => L.forEach(([x, z, r]) => this.addLoot(x, z, zone, type, r || 0));
    A('street', 'crate', [[-10.8, 9, 1.57], [10.6, 37.4, 1.57], [10.8, -26, 1.57], [-10.8, -72, 1.57]]);
    A('street', 'bag', [[-6, 47, 0.3], [9.4, 1.6, 0.2], [-9.6, -14, 1], [8.6, -58, 0.4], [-32, 108, 0.6], [34, 104, 1.2]]);
    A('yard', 'crate', [[-24.6, 49, 0.4], [-62, 108, 0.7], [68, 100, 0.2], [18, 136, 0]]);
    A('med', 'locker', [[-28, 8.6, 0], [42.6, -57, PI / 2], [53.4, -63.4, -PI / 2], [43, -76.6, 0]]);
    A('med', 'shelf', [[45, -44, 0], [51, -58, 0], [44.4, -34, 0]]);
    A('street', 'crate', [[-61, 26.2, 1.57], [-48, 46.6, 0], [-27.6, 17, 1.4]]);
    A('fuel', 'crate', [[-75.6, 36.4, 0], [-76, 8, 1.57], [36, 45.6, 0.1], [82, 32, 1.57]]);
    A('army', 'ammo', [[58, 41, 0.3], [25, 6, 1.2], [73, -0.6, 0.2], [45, 26.4, 0], [81.6, 46, 1.5]]);
    A('yard', 'crate', [[-38, -14, 0], [-28, -44, 0.2], [-74, -14, 0.8], [-66, -92, 0], [-44, -88.6, 0.3]]);
    A('army', 'ammo', [[-41.4, -20, 1.57], [-76, -56, 1.57], [-32, -70.4, 0]]);
    A('med', 'bag', [[27.4, -79, 0.4], [30.6, -84.6, 0], [36, -30, 1]]);
    A('metro', 'locker', [[24.4, -58, PI / 2]]);
    // the drowned hold: rich, and only by day
    this.addLoot(50.6, 109.6, 'church', 'crate', 0.5);
    this.addLoot(56.6, 124, 'church', 'crate', 0.4);
    this.addLoot(51.6, 121, 'metro', 'ammo', 1.2);
    for (const [x, z, ry, stock] of [[-3, 66.4, 0.2, { shells: 10, rounds: 30 }], [-10.4, 29.4 + 9.6, 1.5, { shells: 8, bolts: 6 }], [70, 18.4, 0.3, { rounds: 40, shells: 8 }], [-24.6, -33, 1.4, { shells: 12, purge: 1 }], [36.8, -48.6 + 6, 1.4, { rounds: 30, medkit: 1 }]]) this.addLoot(x, z, 'cache', 'ammo', ry).stock = stock;
    const N = (x, z, t, b, nights = 0) => this.notes.push({ x, z, t, b, nights, got: false });
    N(5.4, 87, 'The keeper’s log', 'Third night without the lamp. They stand on the sand at low water and wait for the dark to come in. The light does not frighten them. It burns them. That is better.');
    N(-61.6, 24.4, 'Market ledger', 'Sold: ice, all of it. Bought: one piece of the great lens, wrapped in sailcloth, from a man who would not stop shivering. Put it in the cold store. He asked to go in with it.');
    N(46.6, -68.6, 'Surgeon’s note', 'We thought the glass was a relic. The patients nearest it were the last to turn. I have moved it under the operating lamp and I am not leaving it.');
    N(57.4, 118.6, 'Water-stained letter', 'The Ferryman takes one fare and does not come back empty. If the light is whole and the bell rings, he will have to answer it. Shoot for the lantern.');
    N(-36.6, -15, 'Chalk on the forge', 'Silver in the quench. Coins, spoons, a christening cup. The guns come out singing.');
  }
  dressings() {
    const R = this.R;
    for (const [x, z, a] of [[-18, 47, 0.2], [18.6, 53, 1.4], [-10.6, 20, 1.57], [10.6, -4.6, 1.57], [-10.8, -46, 1.57]]) bench(this, x, z, a);
    for (const [n, x, z, ry] of [['wooden_crate_01', -21, 57, 0.3], ['old_military_crate', 21.6, 58, 1], ['wooden_crate_01', 24, 30, 0.4], ['wooden_military_crate', 26, 47, 1.1], ['old_military_crate', -25, 10, 0.2], ['wooden_crate_01', -25, -20, 0.7], ['wooden_military_crate', 25, -28, 0.1]]) if (this.placeModel(n, x, z, ry)) this.col(x, z, 0.9, 0.9, 0.85, { rot: ry });
    for (const [x, z] of [[-23, 40.6], [10.4, 14.6], [-10.6, -20], [24, 12], [-24.6, 40], [25, -44], [-25, -50]]) if (this.placeModel('metal_trash_can', x, z, R() * 6)) this.col(x, z, 0.5, 0.5, 0.9);
    for (const [x, z] of [[-24, 43.4], [10.8, 13.4], [-10.8, -22], [23.6, 8.6]]) this.placeModel('trashbag', x, z, R() * 6);
    candles(this, 0, 0, 58.6, 14, 1.1);
    for (let i = 0; i < 40; i++) this.fx.push({ p: V(R.range(-90, 90), 0.9, R.range(62, 160)), kind: 'mist', s: R.range(3.5, 6.5) });
    for (let i = 0; i < 16; i++) this.fx.push({ p: V(R.range(-80, 80), 0.8, R.range(-90, 48)), kind: 'mist', s: R.range(3, 5) });
    for (const [x, z] of [[4, 28], [-3, 10], [-38, 15.6], [47, 15], [46, -50], [50, -64], [-46, -40], [44, 104]]) for (let k = 0; k < 3; k++) this.g.decal(x + R.range(-0.9, 0.9), z + R.range(-0.9, 0.9), R.range(0.7, 1.5));
    this.fire(68, 0.4, 24.8, 1.2);
    this.fire(-6.6, 0.8, -51.6, 1.1);
  }
  // gulls that never land, round and round the lantern
  birds() {
    const n = 14,
      g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.25, 0, 0, -0.2, 0.85, 0, -0.12, 0, 0, 0.25, -0.85, 0, -0.12, 0, 0, -0.2], 3));
    const m = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: 0x56605f, side: 2 }), n);
    m.frustumCulled = false;
    m.layers.set(1);
    this.scene.add(m);
    this.gulls = m;
    this.gm = new THREE.Matrix4();
  }
  // where the crowd stands before it comes: out on the sand, all the way round
  crowd() {
    const r = Math.random();
    return r < 0.38 ? [rand(-78, -36), rand(63, 140)] : r < 0.76 ? [rand(36, 78), rand(63, 140)] : r < 0.93 ? [rand(-40, 40), rand(112, 143)] : [rand(-10, 10), rand(8, 34)];
  }
  // where the wave walks in
  mouth(k) {
    const r = Math.random(),
      wet = k === 'drowned' || k === 'skitter';
    if (r < (wet ? 0.16 : 0.52)) return [rand(-9, 9), rand(30, 38)];
    return r < 0.52 + (wet ? 0 : 0.24) || (wet && r < 0.58) ? [rand(-60, -46), rand(66, 94)] : [rand(46, 60), rand(66, 94)];
  }
  // ankle deep: the sand once the tide has turned
  wet(p) {
    return p.y < 0.25 && this.tide > 0.3 && p.z > 60 && (Math.abs(p.x) > 27.4 || p.z > 103.4);
  }
  area(x, z) {
    if (z > 40 && Math.abs(x) < 27) return '';
    if (z > 57) return '';
    if (Math.abs(x) < 22) return z > -2 ? '' : 'north';
    return x < 0 ? (z > -4 ? 'market' : 'slips') : z > -10 ? 'boxes' : 'ship';
  }
  tick(t) {
    super.tick(t);
    const w = this.water,
      y = level(this.tide) + Math.sin(t * 0.6) * 0.012 + (this.swell || 0) * 0.07;
    w.position.y = y;
    w.material.uniforms.uTide.value = this.tide;
    for (const f of this.floats) {
      f.g.position.y = y + f.y + Math.sin(t * 0.9 + f.p) * f.a * 1.3;
      f.g.rotation.z = Math.sin(t * 0.7 + f.p * 2) * f.a;
      f.g.rotation.x = Math.cos(t * 0.55 + f.p) * f.a * 0.6;
    }
    for (let i = 0; i < 14; i++) {
      const a = t * (0.22 + (i % 5) * 0.03) * (i % 2 ? 1 : -1) + i * 1.7,
        r = 7 + (i % 6) * 4,
        flap = 0.55 + Math.abs(Math.sin(t * (5 + (i % 3)) + i)) * 0.6;
      this.gm.makeRotationY(-a + (i % 2 ? PI : 0));
      this.gm.scale(V(flap, 1, 1));
      this.gm.setPosition(Math.cos(a) * r, 20 + (i % 4) * 2.2 + Math.sin(t * 0.5 + i) * 1.2, 95 + Math.sin(a) * r);
      this.gulls.setMatrixAt(i, this.gm);
    }
    this.gulls.instanceMatrix.needsUpdate = true;
    // someone is still welding, or the arc never went out
    const on = noise2(t * 0.35, 8) > 0.55 && noise2(t * 21, 2) > 0.4;
    this.weldL.i = on ? 90 : 0;
    for (const s of this.shards) if (s.g.visible) s.g.rotation.y = t * 0.8;
  }
}
export { lerp };
