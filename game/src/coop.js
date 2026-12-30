import { applyDistrict, packDistrict, takeSite, stage, bloodSkin } from './district.js';
// Online play for Hold the Line. The host runs the enemies, the night and the safehouse. Every player runs their
// own hunter, so moving, swinging, dodging and aiming never wait for the network.
import * as THREE from 'three';
import { V, clamp, lerp, damp, angDiff, rand, dist2, smooth } from './util.js';
import { Body, Foe } from './entities.js';
import { Character, TRACKS, makeAxe, makeGun, makeCleaver } from './characters.js';
import { backRig, holster, seat, sling } from './rig.js';
import { FOES, GUNS, POWERS } from './data.js';
import { KINDS as ORDERS } from './orders.js';
import { HUNTERS, WHO, whoIs } from './hunters.js';
import { EVENT_INFO, logEvent, makeWorld } from './state.js';
import { cleanName } from './link.js';
import { Pace, cleanText } from './chat.js';
import { checkpoint } from './checkpoints.js';
import { give, packCues, readCues, rollAngle } from './motion.js';

const ACTS = Object.keys(TRACKS),
  KINDS = Object.keys(FOES),
  ARMS = Object.keys(GUNS),
  POSE = ['alert', 'stag', 'ram', 'air', 'cling', 'down', 'dead', 'climb'],
  // these already sound on each machine when the hit or the death is shown there
  LOCAL = new Set(['flesh', 'clang', 'die', 'stagger', 'swing_', 'boom', 'alarm']),
  COLORS = ['#e8c48a', '#7fd6cf', '#c9a2f2', '#a9d67f'],
  r2 = (n) => Math.round((+n || 0) * 100) / 100,
  num = (n, lo, hi, d = 0) => (Number.isFinite(n) ? clamp(n, lo, hi) : d),
  at = (a) => V(num(a?.[0], -400, 400), num(a?.[1], -50, 60), num(a?.[2], -400, 400)),
  arr = (v) => [r2(v.x), r2(v.y), r2(v.z)];
const F = { hunting: 1, siege: 2, stag: 4, call: 8, spit: 16, chg: 32, atk: 64, burn: 128, fire: 256, locked: 512, sus: 1024, mark: 2048, sham: 4096 };
const OTHER = {};

/* ---------- poses on the wire ---------- */
export function pose(c) {
  const s = c.s || {},
    a = c.act;
  let b = 0;
  POSE.forEach((k, i) => s[k] && (b |= 1 << i));
  b |= packCues(s);
  return [b, r2(s.speed), r2(s.rel), r2(s.crouch), r2(s.pitch), r2(s.look), s.aim ? 1 : 0, r2(s.roll || s.hop), a ? ACTS.indexOf(a.n) : -1, a ? a.id % 4096 : 0, a ? r2(a.t) : 0, a ? r2(a.sp) : 0];
}
export function unpose(c, A, B, k, i) {
  const s = {};
  POSE.forEach((n, j) => B[i] & (1 << j) && (s[n] = 1));
  s.speed = lerp(A[i + 1], B[i + 1], k);
  s.rel = A[i + 2] + angDiff(A[i + 2], B[i + 2]) * k;
  s.crouch = lerp(A[i + 3], B[i + 3], k);
  s.pitch = lerp(A[i + 4], B[i + 4], k);
  s.look = lerp(A[i + 5], B[i + 5], k);
  s.aim = B[i + 6];
  const r = B[i + 7] ? (A[i + 7] <= B[i + 7] ? lerp(A[i + 7], B[i + 7], k) : B[i + 7]) : 0;
  const hop = readCues(B[i], s);
  if (r && hop) s.hop = r;
  else if (r) {
    s.roll = r;
    s.rollA = rollAngle(r);
  }
  const n = ACTS[B[i + 8]],
    id = B[i + 9];
  let fresh = null;
  if (n && c.netAct !== id) {
    c.netAct = id;
    c.play(n, { speed: num(B[i + 11], 0.2, 4, 1) });
    c.act.t = num(B[i + 10], 0, 5);
    fresh = n;
  } else if (!n && c.act) c.act = null;
  return [s, fresh];
}

// Shows what arrived a moment ago, so uneven delivery still looks like even movement.
export class Stream {
  constructor(delay = 110, clock = () => performance.now()) {
    Object.assign(this, { delay, clock, list: [], off: null });
  }
  add(T, v) {
    const d = T - this.clock(),
      last = this.list[this.list.length - 1];
    if (last && T <= last.T) return false;
    this.off = this.off == null || d > this.off || d < this.off - 2000 ? d : this.off + (d - this.off) * 0.02;
    this.list.push({ T, v });
    if (this.list.length > 14) this.list.shift();
    return true;
  }
  now() {
    const L = this.list;
    if (!L.length) return null;
    const t = this.clock() + this.off - this.delay;
    let i = L.length - 1;
    while (i > 0 && L[i - 1].T > t) i--;
    if (i === 0) return [L[0].v, L[0].v, 1];
    const A = L[i - 1],
      B = L[i];
    return [A.v, B.v, clamp((t - A.T) / (B.T - A.T), 0, 1.25)];
  }
}

/* ---------- another player ---------- */
class Mate extends Body {
  constructor(G, id, name) {
    super();
    this.k = 'mate';
    this.id = id;
    this.name = cleanName(name);
    this.color = COLORS[id % COLORS.length];
    this.who = 'hunter';
    this.init(G, 'hero', id * 1.6 - 2.4, 74, 1, 0);
    Object.assign(this, { hp: 100, max: 100, r: 0.32, dead: false, down: false, crouch: 0, torch: false, hid: false, aim: 0, gunK: 'shotgun', blade: 0, line: new Stream() });
    this.axes = ['L', 'R'].map((x, i) => {
      const h = makeAxe(),
        b = makeAxe();
      h.position.set(i ? -0.005 : 0.005, -0.088, 0);
      return { h, b };
    });
    this.guns = Object.fromEntries(ARMS.map((k) => [k, makeGun(k)]));
    this.big = makeCleaver();
    this.big.position.set(-0.005, -0.088, 0);
    this.back = backRig();
    // a strip of coloured cloth on each arm tells the hunters apart
    const cloth = new THREE.MeshStandardMaterial({ color: this.color, roughness: 0.85 });
    cloth.side = 2;
    this.bands = ['armL', 'armR'].map(() => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.071, 0.067, 0.05, 14, 1, true), cloth);
      m.position.y = -0.15;
      return m;
    });
    this.gear();
  }
  gear() {
    const { b } = this.c,
      { fit } = HUNTERS[whoIs(this.who)];
    this.c.gripL = this.c.gripR = 1;
    this.axes.forEach((a, i) => {
      b[i ? 'handR' : 'handL'].add(a.h);
      b.hips.add(a.b);
      holster(a.b, i, fit);
    });
    b.handR.add(this.big);
    b.chest.add(this.back);
    seat(this.back, fit);
    for (const m of this.bands) m.scale.set(fit.arm, 1, fit.arm);
    b.armL.add(this.bands[0]);
    b.armR.add(this.bands[1]);
  }
  // the same player, as the hunter they picked
  become(who) {
    if (this.who === who) return;
    this.who = who;
    const scene = this.G.g.scene;
    scene.remove(this.c.root);
    this.c = new Character(HUNTERS[who].model, 1, 0);
    this.c.live = true;
    scene.add(this.c.root);
    this.gear();
    this.sync();
  }
  // two people can play the same hunter, so a number comes with the name
  get label() {
    return `${this.id + 1} ${this.name}`;
  }
  row() {
    return this.last;
  }
  read(v) {
    if (!Array.isArray(v) || v.length !== ROW || !v.every(Number.isFinite)) return false;
    this.last = v;
    this.hp = v[4];
    this.max = v[5];
    const f = v[6];
    this.down = Boolean(f & 1);
    this.dead = Boolean(f & 2);
    this.torch = Boolean(f & 4);
    this.hid = Boolean(f & 8);
    this.blade = f & 16 ? 1 : 0;
    this.rage = Boolean(f & 32);
    this.gunK = ARMS[v[7]] || 'shotgun';
    this.fury = clamp(v[9], 0, 20);
    this.become(WHO[v[8]] || 'hunter');
    bloodSkin(this.c, f & 256 ? 4 : (f >> 6) & 3);
    this.mist = Boolean(f & 512);
    return true;
  }
  update(dt) {
    const N = this.line.now(),
      G = this.G,
      c = this.c;
    if (!N) return;
    const [A, B, k] = N,
      ox = this.p.x,
      oz = this.p.z;
    if (Math.hypot(A[0] - B[0], A[2] - B[2]) > 6) this.p.set(B[0], B[1], B[2]);
    else this.p.set(lerp(A[0], B[0], k), lerp(A[1], B[1], k), lerp(A[2], B[2], k));
    this.yaw = A[3] + angDiff(A[3], B[3]) * k;
    if (dt > 0) {
      this.v.x = damp(this.v.x, clamp((this.p.x - ox) / dt, -12, 12), 12, dt);
      this.v.z = damp(this.v.z, clamp((this.p.z - oz) / dt, -12, 12), 12, dt);
    }
    this.sp = Math.hypot(this.v.x, this.v.z);
    const [s, fresh] = unpose(c, A, B, k, POSE_AT);
    this.crouch = s.crouch;
    this.sync();
    c.update(dt, s);
    c.root.visible = !this.mist;
    if (this.mist && dist2(this.p, G.P.p) < 40 && Math.random() < dt * 60) G.g.puff(this.p.clone().setY(this.p.y + Math.random() * 1.6), 1, { c: [0.2, 0.09, 0.32], a: 0.6, sp: 0.5, s: 0.32, life: 0.8, g: -0.2, grow: 0.6, j: 0.4 });
    if (/^(slash|cleave|heavy|throw)/.test(fresh || '')) G.a.play('swing', this.p);
    const dodge = Boolean(s.roll || s.hop);
    if (dodge && !this.rolled) G.a.play('swing', this.p);
    this.rolled = dodge;
    if (c.step) G.a.play('step', this.p);
    this.aim = this.mist ? 0 : damp(this.aim, s.aim && !dodge ? 1 : 0, 13, dt);
    this.kick = this.kick || 0;
    this.show(s);
  }
  show(s) {
    const aim = this.aim > 0.05,
      scene = this.G.g.scene;
    for (const a of this.axes) {
      a.h.visible = !aim && !this.blade;
      a.b.visible = !a.h.visible;
    }
    this.big.visible = !aim && Boolean(this.blade);
    for (const k in this.guns) {
      const g = this.guns[k];
      if (aim && k === this.gunK) g.parent !== scene && scene.add(g);
      else if (GUNS[k].power) g.removeFromParent();
      else if (g.parent !== this.back) sling(this.back, g, GUNS[k].hold);
    }
    if (aim) {
      this.gun = this.guns[this.gunK];
      const a = smooth(0.05, 0.7, this.aim);
      this.G.holdGun(this, lerp(s.pitch - 0.7, s.pitch, a), (1 - a) * 0.8, smooth(0.02, 0.8, this.aim));
    }
  }
  // enemies strike what the host sees; the player's own machine decides whether they dodged or parried it
  hurt(d, e, un) {
    if (this.dead || this.down || !this.peer) return;
    this.peer.send({ t: 'hurt', d: r2(d), id: e?.net || 0, un: un ? 1 : 0 });
    this.hp -= 0.01;
  }
  dispose() {
    for (const k in this.guns) this.guns[k].removeFromParent();
    super.dispose();
  }
}
const POSE_AT = 10,
  ROW = POSE_AT + 12;

/* ---------- an enemy as a guest sees it ---------- */
class Puppet extends Foe {
  constructor(G, row) {
    super(G, KINDS[row[1]], row[8], row[10], { variant: row[2], scale: row[3] / 100, free: 1 });
    this.net = row[0];
    this.born = performance.now();
    this.hold = 0;
    const own = (k, set) => {
      let v = 0;
      delete this[k];
      Object.defineProperty(this, k, { configurable: true, get: () => v, set: (n) => ((v = n), set(n)) });
    };
    for (const k of ['burn', 'fireT', 'bleedT']) own(k, (n) => n > 0 && G.co?.send({ t: 'dot', id: this.net, k, v: r2(n) }));
    own('locked', (n) => !this.dead && G.co?.send({ t: 'lock', id: this.net, v: n ? 1 : 0, at: arr(this.p), yaw: r2(G.P.yaw + Math.PI) }));
  }
  cling() {}
  hear() {}
  alert() {}
  hurt(d, o = {}) {
    if (this.dead) return;
    const G = this.G,
      D = this.D;
    this.healthT = 1.65;
    if (this.callT > 0 && o.type !== 'burn') G.broke(o);
    let m = 1;
    if (D.armor && this.st !== 'stag' && o.dir) {
      const front = Math.abs(angDiff(this.yaw, Math.atan2(-o.dir.x, -o.dir.z))) < 1.2;
      m = o.type === 'gun' ? (o.head ? 0.85 : 0.42) : o.type === 'axe' && front ? 0.5 : 1;
    }
    this.wound(o, m < 1);
    this.hp = Math.max(1, this.hp - d * m);
    this.hold = performance.now() + 260;
    G.co.send({
      t: 'hit', id: this.net, d: r2(d),
      o: { type: o.type, head: o.head ? 1 : 0, big: o.big ? 1 : 0, silent: o.silent ? 1 : 0, poise: r2(o.poise), a: o.a || 0, mark: o.mark ? 1 : 0, dir: o.dir ? [r2(o.dir.x), r2(o.dir.z)] : 0 }
    });
  }
  // what a hit looks and sounds like
  wound(o, plate) {
    const G = this.G,
      at = o.at || this.c.world('chest');
    this.c.u.uFlash.value.setRGB(0.16, 0.02, 0.01);
    this.fl = 0.12;
    this.healthT = Math.max(this.healthT, 0.8);
    if (o.type === 'burn' || o.type === 'fire') return;
    if (plate) {
      G.a.play('clang', this.p);
      G.g.sparks(at, 12);
    } else {
      G.a.play('flesh', this.p);
      G.g.blood(at, o.dir, o.big ? 34 : 16);
      this.c.u.uGore.value = Math.min(0.62, 0.7 * (1 - this.hp / this.maxHp));
    }
    this.c.jolt(o.big ? 1.1 : 0.6, ...(o.dir ? give(this.yaw, o.dir) : [rand(-1, 1)]));
  }
  read(A, B, k) {
    this.A = A;
    this.B = B;
    this.kk = k;
  }
  update(dt) {
    if (this.dead) return super.update(dt);
    const { G, A, B, c } = this;
    if (!B) return;
    const P = G.P,
      k = this.kk,
      f = B[5],
      held = this.locked;
    if (!held) {
      if (Math.hypot(A[8] - B[8], A[10] - B[10]) > 7) this.p.set(B[8], B[9], B[10]);
      else this.p.set(lerp(A[8], B[8], k), lerp(A[9], B[9], k), lerp(A[10], B[10], k));
      this.yaw = A[11] + angDiff(A[11], B[11]) * k;
    }
    this.dist = this.p.distanceTo(P.p);
    this.vis = this.dist < 58;
    c.root.visible = this.dist < 80;
    this.t += dt;
    this.healthT -= dt;
    if (this.fl > 0 && (this.fl -= dt) <= 0) c.u.uFlash.value.setRGB(0, 0, 0);
    if (performance.now() > this.hold) this.hp = (B[4] / 1000) * this.maxHp;
    this.hunting = Boolean(f & F.hunting);
    this.markT = f & F.mark ? 1 : 0;
    this.aw = B[7] / 100;
    this.st = f & F.stag ? 'stag' : f & F.siege ? 'siege' : this.hunting ? 'hunt' : f & F.sus ? 'sus' : 'idle';
    this.callT = f & F.call ? 0.8 : 0;
    this.spitT = f & F.spit ? 0.5 : 0;
    this.chg = f & F.chg ? { t: 0 } : null;
    this.atk = f & F.atk ? { h: 0, T: B[6] === G.co.id ? P : OTHER } : null;
    const [s] = unpose(c, A, B, k, 12);
    if (this.atk && c.act) this.tell(c.act, this.atk.T);
    if (held) s.stag = 1;
    if (f & F.sham) ((s.dead = 1), (this.st = 'feign'), (this.healthT = 0));
    if (s.cling) this.st = 'cling';
    this.air = s.air ? OTHER : null;
    this.sync();
    c.update(dt, s);
    if (f & F.burn && Math.random() < dt * 20) G.g.puff(c.world('chest'), 1, { c: [1.6, 0.5, 4], sp: 1, up: 1.5, g: -1, s: 0.03, life: 0.6, j: 0.25 });
    if (f & F.fire && Math.random() < dt * 40) G.g.puff(c.world(Math.random() < 0.5 ? 'chest' : 'hips'), 1, { c: [2.8, 0.8, 0.13], a: 0, sp: 0.7, up: 2, sprd: 0.4, s: 0.13, life: 0.5, g: -2, grow: -0.1, j: 0.14 });
  }
}

/* ---------- the session ---------- */
export class Coop {
  constructor(G, room) {
    Object.assign(this, { G, room, guest: room.role === 'guest', id: 0, mates: [], seen: {}, sounds: [], marks: [], sendT: 0, hordeT: 0, partT: 0, downT: 0, snaps: new Stream(), ended: new Map(), started: false });
    room.ondrop = (p) => this.dropped(p);
    room.listen((p, m) => {
      try {
        m instanceof ArrayBuffer ? this.guest && G.horde.read(m) : this.guest ? this.fromHost(m) : this.fromGuest(p, m);
      } catch (e) {
        console.warn('Ignored a bad message', e);
      }
    });
    if (this.guest) this.send({ t: 'ready' });
  }
  get players() {
    return 1 + this.mates.length;
  }
  // the loop keeps running behind menus, because the others are still playing
  live() {
    return this.started && ['play', 'pause', 'bag', 'journal', 'note'].includes(this.G.mode);
  }
  send(m) {
    this.room.send(m);
  }
  mate(id) {
    return this.mates.find((m) => m.id === id);
  }
  add(id, name, peer) {
    const m = new Mate(this.G, id, name);
    m.peer = peer;
    this.mates.push(m);
    return m;
  }
  remove(m) {
    if (!m) return;
    this.mates = this.mates.filter((q) => q !== m);
    m.dispose();
    this.G.ui.toast(m.name + ' has left');
  }
  dropped(p) {
    if (this.guest) return this.lost('The connection to the host was lost.');
    if (!p.mate) return;
    this.room.send({ t: 'left', id: p.mate.id });
    this.remove(p.mate);
    p.mate = null;
  }
  lost(why) {
    if (this.closed) return;
    const G = this.G,
      { code, name } = this.room;
    this.shut();
    this.close();
    G.mode = 'dead';
    G.free();
    G.ui.show('#hud', false);
    G.ui.card('Disconnected', why + ' Your gear is kept if you join the same game again.', [
      ['Join again', () => G.rejoin?.(code, name)],
      ['Quit to title', () => G.title()]
    ]);
  }
  shut() {
    for (const id of ['#bag', '#pause', '#journal', '#note', '#card', '#load']) this.G.ui.show(id, false);
  }
  close() {
    if (this.closed) return;
    this.closed = true;
    this.started = false;
    for (const m of [...this.mates]) m.dispose();
    this.mates = [];
    this.G.a.tap = null;
    this.room.close();
    this.G.chat.clear();
    if (this.G.co === this) this.G.co = null;
  }

  /* ---------- both sides, every frame ---------- */
  before(dt) {
    if (this.guest) this.puppets();
    else {
      for (const e of this.G.foes) if (e.lockT && this.G.t > e.lockT) ((e.locked = false), (e.lockT = 0));
      const m = this.mates[(this.fl = ((this.fl || 0) + 1) % Math.max(24, this.mates.length))];
      // enemies that cannot see their target walk along a map of the ways to it, one map for each player
      if (m && !m.down) this.G.W.flow(m.p.x, m.p.z, 75, (m.fld ||= new Uint16Array(this.G.W.fld.length)));
    }
    for (const m of this.mates) m.update(dt);
  }
  // sounds made by the enemies and the allies are repeated on the other machines
  listen(on) {
    this.G.a.tap = on && !this.guest ? (k, p) => !LOCAL.has(k) && this.sounds.length < 24 && this.sounds.push(p ? [k, r2(p.x), r2(p.y), r2(p.z)] : [k]) : null;
  }
  after(dt) {
    const G = this.G,
      P = G.P;
    this.sendT -= dt;
    if (P.down) this.fallen(dt);
    if (this.sendT <= 0) {
      this.sendT = Math.max(0, this.sendT + 0.05);
      if (this.guest) {
        this.room.fast({ t: 's', T: Math.round(performance.now()), v: this.me() });
        this.stash();
      } else this.snapshot();
    }
    if (this.guest) return;
    if (G.horde.on && (this.hordeT -= dt) <= 0) {
      this.hordeT = 0.25;
      if (this.mates.length) this.room.fast(G.horde.write());
    }
    if ((this.partT -= dt) <= 0) {
      this.partT = 0.1;
      const w = this.parts(),
        d = {};
      let n = 0;
      for (const k in w) {
        const j = JSON.stringify(w[k]);
        if (this.seen[k] !== j) ((this.seen[k] = j), (d[k] = w[k]), n++);
      }
      if (n) this.send({ t: 'world', w: d });
    }
    if (this.mates.length && P.down && !P.dead && this.mates.every((m) => m.down || m.dead)) G.die('No one was left standing.', true);
  }
  me() {
    const { P, S } = this.G,
      f = (P.down ? 1 : 0) | (P.dead ? 2 : 0) | (P.torch ? 4 : 0) | (P.hid ? 8 : 0) | (this.G.bigBlade() ? 16 : 0) | (P.rage > 0 ? 32 : 0) | (Math.min(3, stage(S)) << 6) | (stage(S) === 4 ? 256 : 0) | (P.mist > 0 ? 512 : 0);
    return [r2(P.p.x), r2(P.p.y), r2(P.p.z), r2(P.yaw), Math.ceil(P.hp), P.max, f, Math.max(0, ARMS.indexOf(P.gun)), WHO.indexOf(whoIs(S.who)), Math.max(0, r2(P.rage)), ...pose(P.c)];
  }

  /* ---------- going down and getting up ---------- */
  fell(why) {
    const G = this.G,
      P = G.P;
    if (P.down) return;
    G.endFury();
    if (!this.mates.some((m) => !m.down && !m.dead)) {
      // the host decides when it is over, a guest just waits for that
      if (!this.guest) return G.die(why, true);
    }
    Object.assign(P, { down: true, hp: 0, sw: null, next: null, reT: 0, useT: 0, thT: 0, roll: 0, rage: 0, aim: 0 });
    P.c.act = null;
    this.downT = 20;
    G.a.play('hurt');
    G.ui.news('You are down');
    G.ui.hint(G.S.night ? 'Another hunter can help you up. If the others hold until dawn, you rise with it.' : 'Another hunter can help you up, or you will wake at the safehouse.', 12);
  }
  fallen(dt) {
    const G = this.G;
    if (!G.S.night && !G.P.dead && (this.downT -= dt) <= 0) this.up(0.5, true);
  }
  up(k = 0.4, home) {
    const G = this.G,
      P = G.P;
    if (!P.down || P.dead) return;
    P.down = false;
    P.hp = Math.round(P.max * k);
    P.inv = 1.6;
    if (home) {
      P.p.set(this.id * 1.6 - 2.4, 0, 74);
      P.v.set(0, 0, 0);
    }
    G.a.play('heal');
    G.ui.hint('', 0.01);
  }
  prompts(pr, near, dt) {
    const G = this.G;
    for (const m of this.mates)
      if (m.down && near(m.p, 1.9)) {
        pr.push({ k: 'E', t: 'Hold to help ' + m.label + ' up' });
        if (G.held('KeyE', 'mate' + m.id, 2, dt)) {
          this.guest ? this.send({ t: 'rev', id: m.id }) : m.peer.send({ t: 'up' });
          G.a.play('heal');
          G.xp(25, 'revive');
        }
        return true;
      }
    return false;
  }

  /* ---------- host: what goes out ---------- */
  parts() {
    const { W, S, nests, director } = this.G;
    return {
      district: packDistrict(S),
      signal: Math.ceil(this.G.districtRun.signal),
      segs: W.segs.map((s) => [Math.ceil(s.hp), s.max, s.lvl, s.broken ? 1 : 0, s.open ? 1 : 0, s.wire ? 1 : 0]),
      slots: W.slots.map((s) => [s.lvl, Math.ceil(s.hp / 10) * 10]),
      nests: nests.list.map((n) => [n.active ? 1 : 0, n.dead ? 1 : 0]),
      stash: Object.fromEntries(Object.entries(S.stash).filter(([, n]) => n > 0)),
      props: this.G.props.state(),
      hb: S.map ? this.G.harborState() : 0,
      orders: this.G.allies.map((a) => (a.order ? [ORDERS.indexOf(a.order.k), a.order.n, r2(a.order.x), r2(a.order.z)] : 0)),
      event: [director.eventKind() || 0, director.blackoutT > 0 ? 1 : 0]
    };
  }
  row(e) {
    const f =
      (e.hunting ? F.hunting : 0) | (e.st === 'siege' ? F.siege : 0) | (e.st === 'stag' ? F.stag : 0) | (e.callT > 0 ? F.call : 0) |
      (e.spitT > 0 ? F.spit : 0) | (e.chg && e.chg.t < 0.9 ? F.chg : 0) | (e.atk && !e.atk.h && !e.atk.T.structure ? F.atk : 0) |
      (e.burn > 0 ? F.burn : 0) | (e.fireT > 0 ? F.fire : 0) | (e.locked ? F.locked : 0) | (e.st === 'sus' ? F.sus : 0) | (e.markT > 0 ? F.mark : 0) | (e.st === 'feign' ? F.sham : 0);
    const T = e.atk?.T,
      who = T === this.G.P ? 0 : T instanceof Mate ? T.id : -1;
    return [(e.net ||= 1 + (this.next = ((this.next || 0) + 1) % 60000) + 1000), KINDS.indexOf(e.k), e.c.v % 3, Math.round((e.c.scale / (e.D.scale || 1)) * 100), Math.ceil((1000 * Math.max(0, e.hp)) / e.maxHp), f, who, Math.round(clamp(e.aw) * 100), r2(e.p.x), r2(e.p.y), r2(e.p.z), r2(e.yaw), ...pose(e.c)];
  }
  snapshot() {
    const G = this.G,
      T = Math.round(performance.now());
    if (!this.mates.length) {
      this.sounds = [];
      this.marks = [];
      return;
    }
    const rows = G.foes.filter((e) => !e.dead && !e.gone).map((e) => [e, this.row(e)]),
      a = G.allies.map((q) => [r2(q.p.x), r2(q.p.y), r2(q.p.z), r2(q.yaw), Math.ceil(q.hp), q.down ? 1 : 0, q.shots || 0, r2(q.gp), r2(q.low), ...pose(q.c)]),
      base = { t: 'n', T, a, g: Math.ceil(G.W.gen.hp), c: Math.round(G.S.time), q: this.sounds, wd: G.wards.map((w) => [w.id, r2(w.x), r2(w.y), r2(w.z), r2(w.t), r2(w.used), w.by]) };
    if (G.siege) base.w = [G.siege.n, G.siege.k];
    if (G.S.map) base.l = [r2(G.W.spot.x), r2(G.W.spot.z), G.lampBy?.t > G.t ? G.lampBy.id : -1];
    const all = [[0, this.me()], ...this.mates.filter((m) => m.last).map((m) => [m.id, m.last])];
    for (const m of this.mates) {
      const f = rows.filter(([e]) => dist2(e.p, m.p) < (e.st === 'siege' ? 92 : 66)).map((q) => q[1]);
      m.peer.fast({ ...base, f, p: all.filter(([id]) => id !== m.id), h: this.marks.filter((h) => h[0] !== m.id).map((h) => h[1]) });
    }
    this.sounds = [];
    this.marks = [];
  }
  // someone else's hit, shown on every other machine
  mark(e, o, plate) {
    if (this.mates.length && this.marks.length < 20) this.marks.push([o.by ?? 0, [e.net || 0, o.dir ? r2(o.dir.x) : 0, o.dir ? r2(o.dir.z) : 0, o.big ? 1 : 0, plate ? 1 : 0]]);
  }
  killed(e, o) {
    this.send({ t: 'kill', id: e.net || 0, k: KINDS.indexOf(e.k), by: o.by ?? 0, ally: o.ally ? 1 : 0, a: o.a || 0, at: arr(e.p), yaw: r2(e.yaw), o: { type: o.type, head: o.head ? 1 : 0, big: o.big ? 1 : 0, silent: o.silent ? 1 : 0, dir: o.dir ? [r2(o.dir.x), r2(o.dir.z)] : 0 } });
  }
  opening(m) {
    const { S, siege } = this.G;
    return { t: 'start', id: m.id, run: S.run, map: S.map || 0, lead: whoIs(S.who), nights: S.nights, night: S.night ? 1 : 0, time: Math.round(S.time), seed: S.world.seed, siege: siege ? [siege.n, siege.k] : 0, w: this.parts(), who: [[0, this.room.name], ...this.mates.filter((q) => q !== m).map((q) => [q.id, q.name])] };
  }
  // the host's game was started, loaded or restarted
  restarted() {
    this.started = true;
    this.seen = {};
    this.G.P.down = false;
    if (this.guest) return;
    for (const m of this.mates) {
      m.down = m.dead = false;
      m.peer.send(this.opening(m));
    }
  }

  /* ---------- host: what comes in ---------- */
  fromGuest(p, m) {
    const G = this.G,
      W = G.W;
    if (m.t === 'ready') {
      if (p.mate) return;
      const id = [1, 2, 3].find((i) => !this.mate(i));
      if (!id) return p.close();
      p.mate = this.add(id, p.name, p);
      G.ui.news(p.mate.name + ' has joined');
      G.a.play('quest');
      for (const q of this.mates) if (q !== p.mate) q.peer.send({ t: 'join', id, name: p.mate.name });
      if (this.started) p.send(this.opening(p.mate));
      return;
    }
    if (m.t === 'bye') return p.close();
    const M = p.mate;
    if (!M) return;
    if (m.t === 's') {
      p.playing++;
      if (Number.isFinite(m.T) && Array.isArray(m.v) && m.v.length === ROW && m.v.every(Number.isFinite) && M.line.add(m.T, m.v)) M.read(m.v);
      return;
    }
    if (G.mode === 'dead') return;
    const e = m.id && G.foes.find((q) => q.net === m.id && !q.dead);
    switch (m.t) {
      case 'hit': {
        if (!e) return;
        const o = m.o || {};
        e.hurt(num(m.d, 0, 20000), {
          type: String(o.type || 'axe'), head: Boolean(o.head), big: Boolean(o.big), silent: Boolean(o.silent), poise: num(o.poise, 0, 2000),
          dir: Array.isArray(o.dir) ? V(num(o.dir[0], -1, 1), 0, num(o.dir[1], -1, 1)) : undefined, by: M.id, a: num(o.a, 0, 60000), mark: Boolean(o.mark)
        });
        break;
      }
      case 'dot':
        if (e && ['burn', 'fireT', 'bleedT'].includes(m.k)) e[m.k] = Math.max(e[m.k] || 0, num(m.v, 0, 8));
        break;
      case 'lock':
        if (!e) return;
        e.locked = Boolean(m.v);
        e.lockT = m.v ? G.t + 3 : 0;
        if (m.v) {
          const q = at(m.at);
          if (q.distanceTo(e.p) < 4) e.p.set(q.x, e.p.y, q.z);
          e.yaw = num(m.yaw, -100, 100);
        }
        break;
      case 'ward': {
        const q = at(m.at);
        if (M.who === 'cole' && !M.down && q.distanceTo(M.p) < 6) G.plant(q, M.id);
        break;
      }
      case 'soak': {
        const w = G.wards.find((x) => x.id === m.id);
        if (w) w.used += num(m.d, 0, 60);
        break;
      }
      case 'site':
        takeSite(G, m.id, M);
        break;
      case 'noise':
        G.noise(num(m.r, 0, 50), at(m.at));
        break;
      case 'seg':
        if (W.segs[m.i] && G.segCost(W.segs[m.i])) G.mend(W.segs[m.i], m.w === 1);
        break;
      case 'slot':
        if (W.slots[m.i] && !W.slots[m.i].lvl) G.raise(W.slots[m.i]);
        break;
      case 'gen':
        W.gen.hp = Math.min(W.gen.max, W.gen.hp + 160);
        G.a.play('hammer', V(W.gen.x, 1, W.gen.z));
        break;
      case 'gate':
        G.setGate(Boolean(m.o));
        break;
      case 'bell':
        if (!G.S.night && G.canNight()) {
          G.a.play('bell', M.p);
          G.nightfall();
        }
        break;
      case 'stash':
        for (const [k, n] of Object.entries(m.d || {})) if (Object.hasOwn(ITEM, k)) G.S.stash[k] = clamp((G.S.stash[k] || 0) + num(n, -999, 999), 0, 9999);
        break;
      case 'throw':
        G.toss(m.k === 'bottle' ? 'bottle' : 'purge', at(m.at), at(m.v), { by: M.id, big: Boolean(m.big) });
        this.room.send({ ...m, by: M.id }, p);
        break;
      case 'nest':
        if (G.nests.list[m.i]) G.nests.hurt(G.nests.list[m.i], num(m.d, 0, 400), G);
        break;
      case 'prop': {
        const q = G.props.list[m.i];
        if (q && ['gun', 'melee'].includes(m.how) && Math.hypot(q.x - M.p.x, q.z - M.p.z) < (m.how === 'melee' ? 7 : 80)) G.props.hit(q, num(m.d, 0, 120), m.how, M.id);
        break;
      }
      case 'chat': {
        const s = cleanText(m.s);
        if (!s || !(M.pace ||= new Pace()).ok()) break;
        this.room.send({ t: 'chat', id: M.id, s }, p);
        G.chat.show(M.id, M.name, s);
        break;
      }
      case 'hb':
        if (!G.S.map) break;
        if (m.a === 'lamp') {
          if (!(G.lampBy?.t > G.t && G.lampBy.id !== M.id)) G.lampBy = { id: M.id, t: G.t + 0.5, x: num(m.x, -110, 110), z: num(m.z, -20, 200) };
        } else if (['gate', 'glass', 'fit', 'call', 'leave', 'crane', 'steam', 'fire', 'haul'].includes(m.a)) G.grant(m.a, num(m.i, 0, 9) | 0, M.id);
        break;
      case 'order':
        if (!M.dead && ORDERS.includes(m.k) && [m.x, m.z, m.yaw].every(Number.isFinite)) G.command(num(m.who, -1, 1), { k: m.k, n: num(m.n, -1, 9), x: num(m.x, -180, 135), z: num(m.z, -150, 150), yaw: m.yaw }, M.id);
        break;
      case 'take': {
        const q = G.gifts.find((g) => g.id === m.id);
        if (q && !M.down && !M.dead && Math.hypot(q.b[0] - M.p.x, q.b[1] - M.p.z) < 5) G.givePower(q.id, M.id);
        break;
      }
      case 'husk':
        G.horde.call(m.i);
        break;
      case 'rev': {
        const q = m.ally != null ? G.allies[m.ally] : null;
        if (q?.down) q.up();
        else if (m.id === 0) this.up();
        else if (m.ally == null) this.mate(m.id)?.peer.send({ t: 'up' });
        break;
      }
      case 'shot':
        this.shot(M, m);
        this.room.send({ ...m, id: M.id }, p);
    }
  }
  shot(M, m) {
    const k = ARMS[m.g];
    if (!M || !k || !Array.isArray(m.d)) return;
    this.G.a.play(k, M.p);
    const d = at(m.d).normalize();
    if (k === 'flamer') return void (M.gun && this.G.flames(M.gun, d));
    M.kick = 1;
    M.gun?.userData.spin?.rotateZ(1.3);
    if (k !== 'crossbow' && M.gun) this.G.muzzle(M.gun, d);
    if (m.s) {
      const from = V(M.p.x, M.p.y + 1.45, M.p.z).addScaledVector(d, 0.8);
      this.G.tracer(from, from.clone().addScaledVector(d, 60 * this.G.W.ray(from, from.clone().addScaledVector(d, 60))));
    }
  }

  /* ---------- guest: what comes in ---------- */
  fromHost(m) {
    const G = this.G,
      S = G.S;
    if (m.t === 'bye') return this.lost('The host has left the game.');
    if (m.t === 'start') return this.begin(m);
    if (m.t === 'join') return void (this.mate(m.id) || (this.add(m.id, m.name), G.ui.news(cleanName(m.name) + ' has joined')));
    if (!this.started) return;
    switch (m.t) {
      case 'n': {
        for (const p of this.room.peers) p.playing++;
        if (!Number.isFinite(m.T) || !Array.isArray(m.f)) return;
        m.map = new Map(m.f.filter((r) => Array.isArray(r) && r.length === 24 && KINDS[r[1]] && r.every(Number.isFinite)).map((r) => [r[0], r]));
        if (!this.snaps.add(m.T, m)) return;
        for (const [id, v] of m.p || []) {
          const q = this.mate(id);
          if (q && q.read(v)) q.line.add(m.T, v);
        }
        G.W.gen.hp = num(m.g, 0, G.W.gen.max);
        if (G.S.night && !G.genW && G.W.gen.hp < G.W.gen.max * 0.6) {
          G.genW = 1;
          G.ui.say('INES', 'They are on the generator! Get them off it!');
        }
        S.time = num(m.c, 0, 9999);
        if (Array.isArray(m.wd)) G.readWards(m.wd);
        if (S.map && Array.isArray(m.l) && m.l.every(Number.isFinite)) {
          G.lampAt = [m.l[0], m.l[1]];
          if (m.l[2] >= 0 && m.l[2] !== this.id) G.lampBy = { id: m.l[2], t: G.t + 0.4, x: m.l[0], z: m.l[1] };
        }
        if (m.w && G.siege) ((G.siege.n = m.w[0]), (G.siege.k = m.w[1]));
        for (const [k, x, y, z] of m.q || []) if (typeof k === 'string') G.a.play(k, x === undefined ? undefined : V(x, y, z));
        for (const [id, x, z, big, plate] of m.h || []) G.foes.find((e) => e.net === id && !e.dead)?.wound?.({ dir: x || z ? V(x, 0, z) : undefined, big, type: 'axe' }, plate);
        break;
      }
      case 'world':
        this.apply(m.w);
        break;
      case 'kill':
        this.kill(m);
        break;
      case 'hurt':
        if (!G.P.dead) G.hurtP(num(m.d, 0, 500), G.foes.find((e) => e.net === m.id && !e.dead) || null, Boolean(m.un));
        break;
      case 'up':
        this.up();
        break;
      case 'chat': {
        const q = this.mate(m.id);
        if (q) G.chat.show(q.id, q.name, m.s);
        break;
      }
      case 'toast':
        G.ui.toast(String(m.m).slice(0, 90));
        break;
      case 'stag':
        G.reeled({ a: m.a, by: this.id });
        break;
      case 'burst':
        G.burst(at(m.at));
        break;
      case 'left':
        this.remove(this.mate(m.id));
        break;
      case 'night':
        G.nightfall([num(m.n, 0, 999), 0]);
        break;
      case 'dawn':
        G.dawn();
        break;
      case 'over':
        this.shut();
        G.ui.show('#hud');
        G.mode = 'play';
        G.die(m.gen ? 'The generator died, and the dark came over the fence.' : 'No one was left standing.', true);
        break;
      case 'hb':
        if (!S.map) break;
        if (m.a === 'leave') G.castOff();
        else if (['crane', 'steam', 'fire', 'haul'].includes(m.a)) G.spring(m.a);
        break;
      case 'shot':
        this.shot(this.mate(m.id), m);
        break;
      case 'throw':
        G.toss(m.k === 'bottle' ? 'bottle' : 'purge', at(m.at), at(m.v), { big: Boolean(m.big) });
        break;
      case 'pw':
        if (Object.hasOwn(POWERS, m.k) && Array.isArray(m.a) && Array.isArray(m.b) && [...m.a, ...m.b].every(Number.isFinite)) G.addPower(m.id, m.k, m.a, m.b);
        break;
      case 'took':
        if (Object.hasOwn(POWERS, m.k)) G.tookPower(m.id, m.k, m.by);
        break;
      case 'acid':
        G.haz.shot('acid', at(m.at), at(m.v), { g: 14, dmg: num(m.d, 0, 90, 12), r: num(m.r, 0.5, 3, 1.35) });
    }
  }
  begin(m) {
    const G = this.G,
      saved = checkpoint('guest'),
      nights = num(m.nights, 0, 9999);
    let S;
    if (saved && saved.S.run === m.run && saved.S.nights <= nights) S = structuredClone(saved.S);
    else {
      S = G.holdStart();
      S.lvl += Math.min(nights, 12) * 2;
      S.pts += Math.min(nights, 12) * 2;
    }
    Object.assign(S, { run: String(m.run).slice(0, 40), nights, night: Boolean(m.night), time: num(m.time, 0, 9999, 150), stash: {}, segs: null, slots: null, partialLoot: S.partialLoot || {} });
    S.lead = whoIs(m.lead);
    if (m.map === 'harbor') Object.assign(S, { map: 'harbor', marks: S.marks ?? 500 + Math.min(nights, 12) * 400 });
    else delete S.map;
    S.world = makeWorld(num(m.seed, 0, 1e9, 1897));
    this.id = num(m.id, 1, 3, 1);
    this.snaps = new Stream();
    this.ended.clear();
    this.started = true;
    this.shut();
    G.ui.film(false);
    G.reset(S, [this.id * 1.6 - 2.4, 0, 74], Math.PI);
    G.P.hp = G.P.max;
    const who = new Map((m.who || []).map(([id, n]) => [id, n]));
    for (const q of [...this.mates]) if (!who.has(q.id)) this.remove(q);
    for (const [id, n] of who) if (!this.mate(id)) this.add(id, n);
    this.apply(m.w, true);
    if (S.night) {
      G.siege = { q: [], n: num(m.siege?.[0], 0, 999), k: num(m.siege?.[1], 0, 999), t: 0 };
      G.horde.show(true);
    }
    G.play();
    G.save(G.P.p);
    G.ui.news('Hold the line together');
    G.ui.hint('Supplies in the stash are shared. Loot, gear and skills are your own. Help a fallen hunter up with <kbd>E</kbd>.', 12);
  }
  apply(w, quiet) {
    const G = this.G,
      W = G.W,
      S = G.S;
    if (!w) return;
    if (w.signal !== undefined) G.districtRun.signal = num(w.signal, 0, 12);
    if (!quiet && !S.district.rescue && w.district?.[4] === 1) G.ui.news('Two survivors reached Saint 09');
    applyDistrict(S, w.district);
    if (Array.isArray(w.segs))
      w.segs.forEach((q, i) => {
        const s = W.segs[i];
        if (!s) return;
        const was = s.broken,
          lvl = s.lvl;
        [s.hp, s.max, s.lvl] = q;
        s.broken = Boolean(q[3]);
        s.open = Boolean(q[4]);
        s.wire = q[5] ? 1 : 0;
        const on = !s.broken && !s.open;
        if (s.col.on !== on) W.restamp(s.col, on);
        if (lvl !== s.lvl) G.boards(s);
        if (!was && s.broken && !quiet) {
          G.ui.news('The ' + s.n + ' is down');
          G.shake = 0.3;
          G.g.puff(V(s.x, 1, s.z), 40, { c: [0.3, 0.26, 0.22], a: 0.5, sp: 5, s: 0.1, life: 1 });
        }
      });
    if (Array.isArray(w.slots))
      w.slots.forEach(([lvl, hp], i) => {
        const s = W.slots[i];
        if (!s) return;
        if (lvl && !s.lvl && !quiet) G.a.play('hammer', V(s.x, 1, s.z));
        s.lvl = lvl;
        s.hp = hp;
        s.g.visible = Boolean(lvl);
        if (s.L && !lvl) s.L.on = false;
      });
    if (w.props) G.props.apply(w.props, quiet);
    if (w.hb) G.harborSync(w.hb, quiet);
    if (Array.isArray(w.nests))
      w.nests.forEach(([on, dead], i) => {
        const n = G.nests.list[i];
        if (!n) return;
        if (dead && !n.dead) quiet ? ((n.dead = true), (n.active = false), (n.group.visible = n.light.on = false)) : G.nests.fall(n, G);
        else if (on && !n.active) G.nests.activate(n);
        else if (!on) n.active = false;
      });
    if (w.stash && typeof w.stash === 'object') {
      this.stash();
      S.stash = {};
      for (const k in w.stash) if (Object.hasOwn(ITEM, k)) S.stash[k] = num(w.stash[k], 0, 9999);
      this.known = { ...S.stash };
      if (G.mode === 'bag') G.ui.bag();
    }
    if (Array.isArray(w.orders))
      w.orders.forEach((o, i) => {
        const a = G.allies[i];
        if (!a) return;
        const was = String(a.sent);
        a.sent = o;
        a.order = Array.isArray(o) && ORDERS[o[0]] ? { k: ORDERS[o[0]], n: o[1], x: o[2], z: o[3] } : null;
        if (!quiet && was !== String(o)) a.showT = 4;
      });
    if (Array.isArray(w.event)) {
      const [k, dark] = w.event,
        d = EVENT_INFO[k];
      G.director.blackoutT = dark ? 99 : 0;
      S.world.event = d ? { kind: k } : null;
      if (d && !quiet) {
        logEvent(S.world, k);
        G.ui.news(d.title);
        G.ui.say('INES', d.detail, 3);
        if (k === 'cache') {
          const p = G.P.p.clone();
          p.x += 2;
          for (const [i, n] of [['medkit', 1], ['purge', 1], ['shells', 4]]) G.drop(p, i, n);
        }
      }
    }
  }
  // guests take from and add to the shared stash; only the difference is sent
  stash() {
    if (!this.known) return;
    const d = {},
      a = this.G.S.stash;
    let n = 0;
    for (const k of new Set([...Object.keys(a), ...Object.keys(this.known)])) {
      const q = (a[k] || 0) - (this.known[k] || 0);
      if (q) ((d[k] = q), n++);
    }
    if (n) {
      this.send({ t: 'stash', d });
      this.known = { ...a };
    }
  }
  kill(m) {
    const G = this.G,
      D = FOES[KINDS[m.k]];
    if (!D) return;
    this.ended.set(m.id, performance.now());
    const q = m.o || {},
      o = { type: String(q.type || ''), head: Boolean(q.head), big: Boolean(q.big), silent: Boolean(q.silent), dir: Array.isArray(q.dir) ? V(num(q.dir[0], -1, 1), 0, num(q.dir[1], -1, 1)) : undefined, by: m.by, ally: m.ally ? 1 : 0, a: m.a },
      e = G.foes.find((f) => f.net === m.id && !f.dead);
    if (m.by === this.id) {
      G.hitT = 0.16;
      G.hitKind = 'kill';
    }
    if (e) e.die(o);
    else G.killed({ k: KINDS[m.k], D, p: at(m.at) }, o);
  }
  puppets() {
    const N = this.snaps.now(),
      G = this.G,
      now = performance.now();
    if (!N) return;
    const [A, B, k] = N;
    for (const [id, t] of this.ended) if (now - t > 4000) this.ended.delete(id);
    const have = new Map(G.foes.map((e) => [e.net, e]));
    for (const [id, r] of B.map) {
      if (this.ended.has(id)) continue;
      let e = have.get(id);
      if (e?.dead) continue;
      if (!e) {
        e = new Puppet(G, r);
        G.foes.push(e);
        have.set(id, e);
        if (id >= HUSK && id < HUSK + 300) e.wild = G.horde.list[id - HUSK];
        if (e.wild) e.wild.out = e;
      }
      e.at = now;
      e.read(A.map.get(id) || r, r, k);
    }
    for (const e of G.foes) if (!e.dead && now - (e.at || e.born) > 700) e.gone = true;
    (B.a || []).forEach((r, i) => {
      const a = G.allies[i];
      if (a) a.net = [A.a?.[i] || r, r, k];
    });
  }
  // a guest aims into the crowd: that one steps out of it here at once, and on the host a moment later
  husk(i, a) {
    this.send({ t: 'husk', i });
    const id = HUSK + i,
      v = a.m,
      r = [id, KINDS.indexOf('husk'), v, 100, 1000, F.hunting, -1, 100, r2(a.x), 0, r2(a.z), r2(a.yaw), 1, r2(a.v), 0, 0, 0, 0, 0, 0, -1, 0, 0, 0],
      e = new Puppet(this.G, r);
    e.wild = a;
    a.out = e;
    e.at = performance.now() + 600;
    e.read(r, r, 1);
    e.c.ph = a.ph;
    this.G.foes.push(e);
    e.update(0.016);
    e.c.root.updateMatrixWorld(true);
    return e;
  }
  ally(a, dt) {
    if (!a.net) return;
    const [A, B, k] = a.net,
      G = this.G;
    if (Math.hypot(A[0] - B[0], A[2] - B[2]) > 6) a.p.set(B[0], B[1], B[2]);
    else a.p.set(lerp(A[0], B[0], k), lerp(A[1], B[1], k), lerp(A[2], B[2], k));
    a.yaw = A[3] + angDiff(A[3], B[3]) * k;
    a.hp = B[4];
    a.down = Boolean(B[5]);
    const [s] = unpose(a.c, A, B, k, 9);
    a.sync();
    a.c.update(dt, s);
    const near = a.p.distanceTo(G.P.p) < 70;
    a.c.root.visible = near;
    a.gun.visible = near && !a.down;
    if (a.down) return;
    a.gp = lerp(A[7], B[7], k);
    a.low = lerp(A[8], B[8], k);
    G.holdGun(a, a.gp, a.low < 0.01 ? 0 : a.low);
    if (a.shots !== undefined && B[6] !== a.shots) {
      a.kick = 1;
      G.muzzle(a.gun, V(Math.sin(a.yaw), Math.sin(a.gp), Math.cos(a.yaw)).normalize());
    }
    a.shots = B[6];
  }
}
export const HUSK = 100000;
const ITEM = Object.fromEntries(['wood', 'scrap', 'cloth', 'alcohol', 'powder', 'silver', 'fuel', 'parts', 'shells', 'rounds', 'medkit', 'purge', 'bolts', 'bottle'].map((k) => [k, 1]));
