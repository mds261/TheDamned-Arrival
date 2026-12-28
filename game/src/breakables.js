// Things in the world that react to a fight: fuel barrels, crates, power boxes, hydrants, car alarms and
// hanging loads. The host decides what breaks; guests ask, and are told through the shared world state.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { V, clamp, rand, dist2 } from './util.js';
import { MAT } from './gfx.js';

const cyl = (a, b, h, n = 14) => new THREE.CylinderGeometry(a, b, h, n);
// hp: damage it takes. r and h: the shape that shots and blows are tested against
export const KIND = {
  barrel: { hp: 26, r: 0.34, h: 0.95, col: 0.5 },
  crate: { hp: 16, r: 0.44, h: 0.72, col: 0.7 },
  power: { hp: 14, r: 0.5, h: 1.5, col: 0.7 },
  hydrant: { hp: 20, r: 0.3, h: 0.9 },
  alarm: { hp: 8, r: 1.05, h: 1.4 },
  load: { hp: 12, r: 1.25, h: 1.6 },
  tanker: { hp: 60, r: 1.4, h: 3.6 }
};
// kind, x, z, and for a hanging load its height. Saves remember these by place, so only add at the end.
export const PLACES = [
  // the bridge and the streets
  ['barrel', -144, 2.6], ['barrel', -114, -4.6], ['barrel', -113.2, -4.1], ['barrel', -79.5, 1.8],
  ['barrel', -6.2, 8.9], ['barrel', 5.8, -10.6], ['barrel', -2.6, -31], ['barrel', 6.1, -46.5], ['barrel', 2, -66],
  ['barrel', -26.4, 1.4], ['barrel', 30.5, -5.4], ['barrel', 47, 3.4], ['barrel', 82, -3.2], ['barrel', 114, -4.2],
  // camp, fuel yard, courtyard, gardens
  ['barrel', -43, 21], ['barrel', -42.3, 21.6], ['barrel', 33.6, 20.6], ['barrel', 42.6, 20.2], ['barrel', 47.4, 25],
  ['barrel', -31, -38], ['barrel', -42, -52.5], ['barrel', 34, -36.5], ['barrel', 29.5, -45],
  // outside the wire, for the nights
  ['barrel', -5, 50.5], ['barrel', 5.6, 51.6], ['barrel', -13, 52.4], ['barrel', 13.5, 52], ['barrel', -30, 71], ['barrel', -31, 87], ['barrel', 30, 71], ['barrel', 31, 87],
  // the fields
  ['barrel', 73.5, 60], ['barrel', 81.4, 70.6], ['barrel', 91.2, 74], ['barrel', 82, 121], ['barrel', 91.4, 116.6], ['barrel', -84, 129], ['barrel', -73.4, 121], ['barrel', 10.4, 129.6], ['barrel', 52, 107.6],
  ['tanker', 77, 57], ['tanker', 96, 66],
  ['power', -8.7, -24], ['power', 8.8, 23.9], ['power', 24, 8.9], ['power', -46, -8.9], ['power', 9.2, -72], ['power', 82, 134], ['power', 88, 126], ['power', -18.4, 57.2], ['power', 18.4, 57.2],
  ['hydrant', -8.7, 34], ['hydrant', 8.8, -8], ['hydrant', -40, 8.5],
  ['alarm', -5.4, 38], ['alarm', -5.3, -24], ['alarm', 5.4, -34], ['alarm', -40, 4.6], ['alarm', 22, 4.9], ['alarm', -36, 47.6], ['alarm', 27, 46.6], ['alarm', -58.4, 88], ['alarm', 18, 105.6],
  ['load', 82, 90, 4.4], ['load', -4.6, -121, 6], ['load', 4.6, -133, 6],
  ['crate', -9, 27.4], ['crate', 9, 39.4], ['crate', -21, -47.6], ['crate', 24.6, 12.4], ['crate', -29, 17], ['crate', -28.2, 17.7], ['crate', -26, -33], ['crate', 47, -52], ['crate', 90, 5.4], ['crate', 117, -5.4], ['crate', -126, 4.8], ['crate', -99, 0.4],
  ['crate', -89.4, 118.6], ['crate', -98.4, 116.4], ['crate', 73.2, 79], ['crate', 89.4, 89], ['crate', 4.4, 129.2], ['crate', -49.6, 115.4], ['crate', 95, 119.4], ['crate', -92, 87.4]
];

const paint = (g, c) => {
  const q = g.index ? g.toNonIndexed() : g,
    k = new THREE.Color(c),
    n = q.attributes.position.count,
    a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) k.toArray(a, i * 3);
  q.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return q;
};
const SHAPE = {
  barrel: () => [
    'worn',
    [
      paint(cyl(0.3, 0.3, 0.9, 20).translate(0, 0.45, 0), 0xb0200f),
      paint(cyl(0.304, 0.304, 0.2, 20).translate(0, 0.46, 0), 0xe0a818),
      ...[0.03, 0.31, 0.61, 0.88].map((y) => paint(new THREE.TorusGeometry(0.3, 0.022, 5, 20).rotateX(Math.PI / 2).translate(0, y, 0), 0x6a1a10)),
      // stencilled hazard diamonds, one on each side
      ...[0, 1, 2, 3].flatMap((i) => {
        const a = (i * Math.PI) / 2,
          mark = (w, h, out, c, roll = 0) => paint(new THREE.BoxGeometry(w, h, 0.004).rotateZ(roll).translate(0, 0.46, out).rotateY(a), c);
        return [mark(0.13, 0.13, 0.306, 0x14100c, Math.PI / 4), mark(0.022, 0.07, 0.309, 0xe0a818), mark(0.022, 0.022, 0.309, 0xe0a818).translate(0, -0.052, 0)];
      }),
      ...[[0.15, 0, 0.045], [-0.1, 0.09, 0.028]].map(([x, z, r]) => paint(cyl(r, r, 0.05, 10).translate(x, 0.92, z), 0x2a2a2a))
    ]
  ],
  crate: () => [
    'wood',
    [
      paint(new THREE.BoxGeometry(0.66, 0.6, 0.66).translate(0, 0.32, 0), 0xb09468),
      ...[0.05, 0.6].map((y) => paint(new THREE.BoxGeometry(0.74, 0.09, 0.74).translate(0, y, 0), 0x7a6242)),
      ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => paint(new THREE.BoxGeometry(0.08, 0.66, 0.08).translate(x * 0.33, 0.33, z * 0.33), 0x7a6242))
    ]
  ],
  power: () => [
    'paint',
    [
      paint(new THREE.BoxGeometry(0.8, 1.3, 0.5).translate(0, 0.75, 0), 0x51625a),
      paint(new THREE.BoxGeometry(0.9, 0.1, 0.6).translate(0, 0.06, 0), 0x55585a),
      paint(new THREE.BoxGeometry(0.88, 0.07, 0.58).translate(0, 1.43, 0), 0x3c4a44),
      paint(new THREE.BoxGeometry(0.3, 0.26, 0.52).translate(0, 1.02, 0), 0xd8a51c),
      paint(new THREE.BoxGeometry(0.02, 1.1, 0.52).translate(0, 0.72, 0), 0x2c3632),
      ...[-0.25, 0.25].map((x) => paint(cyl(0.05, 0.07, 0.22, 8).translate(x, 1.55, 0), 0x8a5a44))
    ]
  ]
};
const _m = new THREE.Matrix4();

export class Breakables {
  constructor(G, places = PLACES) {
    this.G = G;
    const W = G.W;
    this.list = places.map(([kind, x, z, y = 0], id) => ({ id, kind, x, z, y, ...KIND[kind], max: KIND[kind].hp, gone: false, lit: 0, yaw: (id * 2.4) % 6.28 }));
    this.sets = {};
    for (const kind in SHAPE) {
      const [mat, parts] = SHAPE[kind](),
        own = this.list.filter((p) => p.kind === kind),
        m = new THREE.InstancedMesh(mergeGeometries(parts), MAT[mat], own.length);
      m.castShadow = m.receiveShadow = true;
      m.frustumCulled = false;
      own.forEach((p, i) => {
        p.set = m;
        p.i = i;
      });
      G.g.scene.add(m);
      this.sets[kind] = m;
    }
    for (const p of this.list) {
      if (p.kind === 'power') p.yaw = Math.abs(p.x) > Math.abs(p.z) ? 0 : Math.PI / 2;
      p.base = p.kind === 'load' ? 0 : W.floor(p.x, p.z, 0.5);
      if (p.col) p.box = W.col(p.x, p.z, p.col, p.col, p.h);
      if (p.kind === 'load') p.m = this.hang(p);
    }
    this.fx = [];
    this.reset();
  }
  // a net of steel in the yard, a bell in the cathedral
  hang(p) {
    const g = new THREE.Group(),
      add = (geo, mat, c) => {
        const m = new THREE.Mesh(paint(geo, c), MAT[mat]);
        m.castShadow = true;
        g.add(m);
        return m;
      };
    if (p.z < 0) add(new THREE.LatheGeometry([[0.02, 1.6], [0.34, 1.56], [0.52, 1.3], [0.62, 0.7], [0.92, 0.12], [1, 0], [0.9, 0.02], [0.5, 1.2], [0.02, 1.4]].map((q) => new THREE.Vector2(...q)), 24), 'metal', 0x7a5a2c);
    else {
      for (let i = 0; i < 9; i++) add(new THREE.BoxGeometry(0.24, 0.24, 4.4).translate(-0.6 + (i % 5) * 0.3 + (i > 4 ? 0.15 : 0), i > 4 ? 0.26 : 0, 0), 'metal', 0x6a4a38);
      for (const z of [-1.2, 1.2]) add(new THREE.BoxGeometry(1.8, 0.62, 0.08).translate(0, 0.12, z), 'dark', 0x1c1c1c);
    }
    p.rope = add(cyl(0.035, 0.035, 10, 6).translate(0, 6.3, 0), 'dark', 0x15130f);
    if (p.z > 0) p.rope.scale.y = 0.28;
    g.position.set(p.x, p.y, p.z);
    this.G.g.scene.add(g);
    return g;
  }
  place(p) {
    if (p.set) {
      _m.makeRotationY(p.yaw).setPosition(p.x, p.base, p.z);
      if (p.gone) _m.scale(new THREE.Vector3(0, 0, 0));
      p.set.setMatrixAt(p.i, _m);
      p.set.instanceMatrix.needsUpdate = true;
    }
    if (p.box && p.box.on === p.gone) {
      const W = this.G.W;
      W.restamp(p.box, !p.gone);
      // what stands beside it still blocks the way
      if (p.gone) for (const c of W.near(p.x, p.z)) if (c.on) W.stamp(c, 1);
    }
    if (p.m) {
      p.m.position.set(p.x, p.gone ? 0.02 : p.y, p.z);
      p.m.rotation.set(0, 0, p.gone ? 0.14 : 0);
      p.rope.visible = !p.gone;
    }
  }
  // the ones already used are remembered until the next dawn, then somebody has been round to replace them
  reset(gone = []) {
    for (const e of this.fx) this.end(e);
    this.fx = [];
    for (const p of this.list) {
      p.gone = gone.includes(p.id);
      p.hp = p.max;
      p.lit = 0;
      p.fall = 0;
      this.place(p);
    }
  }
  state() {
    return [this.list.filter((p) => p.gone).map((p) => p.id), this.list.filter((p) => p.lit > 0 && !p.gone).map((p) => p.id)];
  }
  // a guest's copy follows the host's
  apply(s, quiet) {
    if (!Array.isArray(s) || !Array.isArray(s[0]) || !Array.isArray(s[1])) return;
    for (const p of this.list) {
      const gone = s[0].includes(p.id);
      if (gone && !p.gone) quiet ? ((p.gone = true), this.place(p)) : this.smash(p);
      else if (!gone && p.gone) {
        p.gone = false;
        p.hp = p.max;
        this.place(p);
      }
      if (s[1].includes(p.id)) this.light(p);
    }
  }
  // the nearest one on the line from o along q, no further than L
  ray(o, q, L) {
    let best = null,
      t0 = L;
    for (const p of this.list) {
      if (p.gone) continue;
      const x = o.x - p.x,
        z = o.z - p.z,
        a = q.x * q.x + q.z * q.z || 1e-6,
        b = x * q.x + z * q.z,
        c = x * x + z * z - p.r * p.r,
        d = b * b - a * c;
      if (d < 0) continue;
      if (c > 0 && b >= 0) continue;
      const t = c < 0 ? 0 : (-b - Math.sqrt(d)) / a,
        y = o.y + q.y * t;
      if (t < t0 && y > p.y - 0.1 && y < p.y + p.h) {
        t0 = t;
        best = p;
      }
    }
    return best && { p: best, t: t0 };
  }
  // how: gun, melee, fire, blast or foe
  hit(p, d, how, by = this.G.co?.id || 0) {
    if (p.gone) return;
    const G = this.G,
      at = V(p.x, p.y + p.h * 0.6, p.z);
    if (how === 'melee' || how === 'gun') {
      if (p.kind === 'crate') G.g.puff(at, 7, { c: [0.3, 0.22, 0.13], a: 0.9, sp: 3, s: 0.04, life: 0.6 });
      else G.g.sparks(at, 8);
      G.a.play(p.kind === 'crate' ? 'thunk' : 'tink', at);
    }
    if (G.co?.guest) return void G.co.send({ t: 'prop', i: p.id, d, how });
    p.by = by;
    // steel does not mind an axe much, and fuel does not burst at once unless something explodes beside it
    if (how === 'melee' && p.kind === 'tanker') return;
    if (how === 'melee' && p.kind === 'barrel') return this.light(p);
    if (how === 'fire') return p.kind === 'barrel' ? this.light(p) : p.kind === 'crate' ? void (p.hp -= d) || (p.hp <= 0 && this.smash(p)) : undefined;
    p.hp -= d;
    if (p.hp <= 0) this.smash(p);
  }
  light(p) {
    if (p.gone || p.lit || p.kind !== 'barrel') return;
    p.lit = 1.9;
    this.G.a.play('fuse', V(p.x, 1, p.z));
    this.G.haz.pool('fire', p.x, p.z, 0.7, 1.9, this.G.P);
  }
  // everything within r of a blast or a flame
  near(p, r, d, how, by) {
    if (this.G.co?.guest) return;
    for (const q of this.list) if (!q.gone && Math.hypot(q.x - p.x, q.z - p.z) < r + (q.kind === 'tanker' ? 1.5 : 0) && (q.kind !== 'load' || p.y > 3)) this.hit(q, d, how, by);
  }
  // blows from the player: the nearest one in front
  swing(P, R, arc, d) {
    let best = null,
      b = R;
    for (const p of this.list) {
      if (p.gone || p.y > 1 || p.kind === 'alarm' || p.kind === 'tanker') continue;
      const k = Math.hypot(p.x - P.p.x, p.z - P.p.z) - p.r,
        a = Math.abs(((Math.atan2(p.x - P.p.x, p.z - P.p.z) - P.yaw + Math.PI * 5) % (Math.PI * 2)) - Math.PI);
      if (k < b && a < arc) {
        b = k;
        best = p;
      }
    }
    if (best) this.hit(best, d, 'melee');
    return best;
  }
  smash(p) {
    if (p.gone) return;
    const G = this.G,
      ours = !G.co?.guest,
      at = V(p.x, Math.min(p.y, 1) + p.h * 0.5, p.z);
    p.gone = true;
    p.lit = 0;
    if (p.kind === 'load') {
      p.fall = 0.001;
      p.rope.visible = false;
      G.a.play('fence', at);
      return;
    }
    this.place(p);
    if (p.kind === 'barrel') this.blast(at, 5.2, 170, p.by);
    if (p.kind === 'tanker') {
      this.blast(at, 10, 420, p.by, 1.9);
      for (const s of [-1, 1]) G.haz.pool('fire', p.x + s * 1.9, p.z + s * 2.4, 2.6, 14, G.P);
    }
    if (p.kind === 'crate') {
      G.a.play('break', at);
      G.g.puff(at, 26, { c: [0.32, 0.23, 0.13], a: 1, sp: 5, s: 0.07, life: 0.9, g: 12 });
      G.g.puff(at, 8, { c: [0.2, 0.18, 0.15], a: 0.3, sp: 1.6, s: 0.25, life: 0.9, g: -0.4, grow: 0.8 });
      if (ours) G.noise(9, at);
      // what is inside depends on the crate and the night, so everyone finds the same
      const k = (p.id * 7 + G.S.nights * 5) % 6,
        find = ['shells', 'bottle', 'medkit', 'shells', null, 'purge'][k];
      if (find) G.drop(at, find, find === 'shells' ? 3 : 1);
    }
    if (p.kind === 'power') {
      G.a.play('burst', at);
      G.g.sparks(at, 60, [2, 5, 9]);
      if (ours) G.noise(24, at);
      this.fx.push({ kind: 'power', p, t: 6, n: 0, r: 4.6, L: G.g.light(V(p.x, 1.4, p.z), 0x7ab8ff, 90, 14, 0.8) });
    }
    if (p.kind === 'hydrant') {
      G.a.play('whoomp', at);
      if (ours) G.noise(16, at);
      this.fx.push({ kind: 'hydrant', p, t: 14, n: 0, r: 3.6 });
      // it puts out what is burning around it
      for (const q of G.haz.pools) if (q.kind === 'fire' && Math.hypot(q.x - p.x, q.z - p.z) < 6) q.life = Math.min(q.life, q.t + 0.6);
    }
    if (p.kind === 'alarm') this.fx.push({ kind: 'alarm', p, t: 11, n: 0, L: G.g.light(V(p.x, 1.2, p.z), 0xffa020, 60, 12) });
  }
  blast(at, r, d, by, k = 1) {
    const G = this.G,
      P = G.P,
      far = P.p.distanceTo(at);
    G.a.play('boom', at);
    G.shake = Math.max(G.shake, 0.75 * k * clamp(1.2 - far / 34));
    G.g.shockwave(at, 0xff9a3a, k);
    G.g.decal(at.x, at.z, 1.7 * k, 2);
    G.g.puff(at, 70, { c: [5, 1.9, 0.35], a: 0, sp: 12 * k, s: 0.06, life: 0.7, g: 6 });
    G.g.puff(at, 34, { c: [2.4, 0.75, 0.14], a: 0.25, sp: 5 * k, up: 1.3, s: 0.5 * k, life: 0.75, g: -2, grow: 1.3 });
    G.g.puff(at, 26, { c: [0.03, 0.03, 0.032], a: 0.7, sp: 3 * k, up: 2, s: 0.7 * k, life: 2.8, g: -1.8, grow: 1.1 });
    G.g.puff(at, 20, { c: [0.12, 0.05, 0.03], a: 1, sp: 11 * k, up: 2, s: 0.08, life: 1.3, g: 13 });
    this.fx.push({ kind: 'flash', t: 0.45, L: G.g.light(V(at.x, 1.8, at.z), 0xff9a40, 420 * k, 20 * k) });
    G.haz.pool('fire', at.x, at.z, 1.7 * k, 6, P);
    G.gore?.scare(at, 60);
    if (G.co?.guest) return;
    G.horde.near(at, r + 1);
    G.noise(46, at);
    const from = V(at.x, 1, at.z),
      reach = (q) => {
        const n = q.p.distanceTo(from) - 1;
        if (n > r) return 0;
        const covered = G.W.ray(from, V(q.p.x, q.p.y + 1.2, q.p.z)) < 0.96;
        return clamp(1.15 - Math.max(0, n) / r) * (covered ? 0.35 : 1);
      };
    for (const e of [...G.foes]) {
      if (e.dead || e.vis === false) continue;
      const f = reach(e);
      if (!f) continue;
      e.fireT = Math.max(e.fireT || 0, 3);
      e.hurt(d * f * (e.D.boss ? 1.25 : 1), { type: 'fire', dir: V(e.p.x - at.x, 0, e.p.z - at.z).normalize(), poise: 200 * f, big: true, by });
    }
    for (const q of G.party()) {
      if (q.dead || q.down || q.on === false) continue;
      const f = reach(q);
      if (f) q.hurt(Math.min(70, 44 * k) * f * (q === P || q.peer ? 1 : 0.5), null, true);
    }
    for (const n of G.nests?.list || []) if (n.active && !n.dead && Math.hypot(n.x - at.x, n.z - at.z) < r) G.nests.hurt(n, 150, G);
    for (const s of G.W.sacs) if (!s.dead && Math.hypot(s.x - at.x, s.y - at.y, s.z - at.z) < r) G.hitSac(s, 150);
    // the next one along goes a moment later
    for (const q of this.list)
      if (!q.gone && q.kind !== 'load' && Math.hypot(q.x - at.x, q.z - at.z) < r * 0.8) this.fx.push({ kind: 'next', p: q, by, t: 0.12 + rand(0.22) });
  }
  end(e) {
    if (e.L) this.G.g.drop(e.L);
  }
  update(dt) {
    const G = this.G,
      ours = !G.co?.guest;
    for (const p of this.list) {
      if (p.lit > 0 && !p.gone) {
        p.lit -= dt;
        G.g.puff(V(p.x, 0.95, p.z), 1, { c: [4, 1.4, 0.25], a: 0, sp: 1.4, up: 3, s: 0.06, life: 0.4, g: -2 });
        if (p.lit <= 0) ours ? this.smash(p) : (p.lit = 0.01);
      }
      if (p.fall > 0) {
        p.fall += dt;
        const y = p.y - 7 * p.fall * p.fall;
        p.m.position.y = Math.max(0.02, y);
        if (y <= 0) this.land(p);
      }
    }
    if (ours) {
      // big ones do not go round, and flames spread
      for (const e of G.foes)
        if (e.chg && !e.dead) for (const p of this.list) if (!p.gone && p.y < 1 && Math.hypot(p.x - e.p.x, p.z - e.p.z) < p.r + e.r + 0.5) this.hit(p, 99, p.kind === 'barrel' ? 'fire' : 'foe');
      this.heat = (this.heat || 0) - dt;
      if (this.heat <= 0) {
        this.heat = 0.4;
        for (const q of G.haz.pools) if (q.kind === 'fire' && q.t < q.life - 1) for (const p of this.list) if (!p.gone && !p.lit && Math.hypot(p.x - q.x, p.z - q.z) < q.r + p.r - 0.1) this.hit(p, 5, 'fire');
      }
    }
    // said once, the first time a barrel is close
    const seen = G.S.seen;
    if (seen && !seen.props && !G.movie && this.list.some((p) => p.kind === 'barrel' && !p.gone && dist2(p, G.P.p) < 8)) {
      seen.props = 1;
      G.ui.hint('Red barrels explode. Shoot one from a distance, or strike it and run. Power boxes, hydrants and hanging loads can be shot too.', 12);
    }
    for (const e of [...this.fx]) {
      e.t -= dt;
      e.n -= dt;
      const p = e.p;
      if (e.kind === 'flash') e.L.i *= Math.exp(-dt * 9);
      if (e.kind === 'next' && e.t <= 0 && !p.gone) this.hit(p, 99, 'blast', e.by);
      if (e.kind === 'power') {
        const a = rand(6.28),
          d = rand(0.4, e.r);
        if (Math.random() < dt * 30) G.g.sparks(V(p.x + Math.sin(a) * d, 0.12, p.z + Math.cos(a) * d), 3, [2, 5, 9]);
        if (e.n <= 0) {
          e.n = 0.55;
          G.a.play('sizzle', V(p.x, 0.5, p.z));
          G.g.shockwave(V(p.x, 0.1, p.z), 0x6ab0ff, 0.25);
          if (ours) {
            for (const f of [...G.foes]) if (!f.dead && !f.air && f.p.y < 1 && dist2(f.p, p) < e.r) f.hurt(13, { type: 'shock', poise: 45, by: p.by });
            for (const q of G.party()) if (!q.dead && !q.down && q.on !== false && q.p.y < 1 && dist2(q.p, p) < e.r) q.hurt(4, null, true);
          }
        }
      }
      if (e.kind === 'hydrant') {
        const k = clamp(e.t / 2);
        G.g.puff(V(p.x, 0.7, p.z), 5, { c: [0.42, 0.5, 0.56], a: 0.4, dir: V(0, 1, 0), sp: 9.5 * k, sprd: 0.12, s: 0.07, life: 1, g: 12, grow: 0.15 });
        if (ours && e.n <= 0) {
          e.n = 0.5;
          for (const f of [...G.foes])
            if (!f.dead && !f.D.boss && dist2(f.p, p) < e.r) {
              f.fireT = f.burn = 0;
              f.v.addScaledVector(V(f.p.x - p.x, 0, f.p.z - p.z).normalize(), f.D.heavy || f.D.armor ? 1.2 : 4);
              f.poise -= 9;
            }
        }
      }
      if (e.kind === 'alarm') {
        const on = Math.floor(e.t * 3) % 2;
        e.L.i = on ? 70 : 0;
        if (e.n <= 0) {
          e.n = 0.66;
          G.a.play('alarm', V(p.x, 1, p.z));
          if (ours) G.noise(40, V(p.x, 0, p.z));
        }
      }
      if (e.t <= 0) {
        this.end(e);
        e.x = 1;
      }
    }
    this.fx = this.fx.filter((e) => !e.x);
  }
  land(p) {
    const G = this.G,
      at = V(p.x, 0.2, p.z);
    p.fall = 0;
    this.place(p);
    G.a.play('slam', at);
    G.a.play(p.z < 0 ? 'bell' : 'fence', at);
    G.shake = Math.max(G.shake, 0.6 * clamp(1.2 - G.P.p.distanceTo(at) / 24));
    G.g.shockwave(at, 0xc8b8a0, 0.7);
    G.g.puff(at, 50, { c: [0.24, 0.21, 0.17], a: 0.5, sp: 7, s: 0.24, life: 1.1, g: 3, up: 0.4, grow: 0.8 });
    if (G.co?.guest) return;
    G.noise(40, at);
    for (const e of [...G.foes]) if (!e.dead && e.p.y < 1.5 && dist2(e.p, p) < 2.6 + e.r) e.hurt(e.D.boss ? 420 : 500, { type: 'blunt', poise: 400, big: true, by: p.by, dir: V(e.p.x - p.x, 0, e.p.z - p.z).normalize() });
    for (const q of G.party()) if (!q.dead && !q.down && q.on !== false && dist2(q.p, p) < 2.4) q.hurt(55, null, true);
  }
}
