// The three playable hunters: who they are, how they fill the fury bar, and what they do with it. Mixed into Game.
import * as THREE from 'three';
import { V, clamp, dist2, angDiff, smooth } from './util.js';
import { Character } from './characters.js';
import { holster, seat } from './rig.js';

export const HUNTERS = {
  hunter: {
    name: 'The Hunter', mid: 'the Hunter', tag: 'HUNTER', model: 'hero', fit: { back: [0.33, -0.225], hip: [0.25, 0.26], arm: 1.65 }, role: 'Close combat', hp: 100, gun: 'shotgun', color: '#ff866c',
    kit: 'Twin axes and pump shotgun', quote: 'Give me one opening. I’ll make the rest.',
    strong: 'After a parry, your next axe hit staggers 40% harder.', weak: 'Heavy swings cost 15% more stamina.',
    fury: 'Red Harvest', time: 9, power: 'Roar, hit 50% harder and heal with each swing. Finish an enemy to lunge at the next one.'
  },
  mara: {
    name: 'Mara', mid: 'Mara', tag: 'MARA', model: 'mara', fit: { back: [0.27, -0.122], hip: [0.205, 0.12], arm: 1.38 }, role: 'Precision shooting', hp: 85, gun: 'carbine', color: '#6ce0cf',
    kit: 'Carbine and twin axes', quote: 'I drove the last train in. I know where they all get off.',
    strong: 'Half a second of steady aim cuts carbine recoil by 30%.', weak: 'Heavy swings stagger 20% less.',
    fury: 'Last Train', time: 10, power: 'Six rounds that each pass through three enemies. Headshots mark the target for your team.'
  },
  cole: {
    name: 'Cole', mid: 'Cole', tag: 'COLE', model: 'cole', fit: { back: [0.33, -0.188], hip: [0.245, 0.25], arm: 1.65 }, role: 'Area defense', hp: 120, gun: 'shotgun', color: '#f7be67',
    kit: 'Pump shotgun and cleaver', quote: 'I used to dig graves for the prison. Tonight I pick the spot.',
    strong: 'Repairs fences 25% faster. Close shotgun hits stagger 30% harder.', weak: 'Sprinting tires him faster, and reloads take 15% longer.',
    fury: 'Graveyard Shift', time: 12, power: 'Plant a marker. Hunters, fences and the generator near it take 40% less damage, then it bursts.'
  }
};
export const WHO = Object.keys(HUNTERS);
export const whoIs = (k) => (Object.hasOwn(HUNTERS, k || '') ? k : 'hunter');
// who waits in the metro and who waits in the courtyard, for each lead
export const TEAM = { hunter: ['mara', 'cole'], mara: ['hunter', 'cole'], cole: ['mara', 'hunter'] };

// One refit each, fitted at the workbench. Each gives up something, and fitting the other one replaces it.
const refit = { parts: 2, scrap: 6, silver: 1 };
export const KITS = {
  hunter: {
    chain: ['Chained grips', 'Each execution adds a link for 8 s, up to 3: axes hit 20% harder and 8% faster per link. Any wound breaks the chain.', refit],
    counter: ['Counterweights', 'A parry also staggers everything close by. Dodging costs half as much stamina again.', refit]
  },
  mara: {
    quiet: ['Suppressor', 'The carbine is a third as loud and hits the unaware 80% harder. Its damage is otherwise 20% lower.', refit],
    match: ['Match barrel', 'Carbine rounds pass on into a second body and headshots hit 35% harder. Shots scatter until you have aimed for half a second.', refit]
  },
  cole: {
    plates: ['Grave plates', 'Stand still to take 35% less damage and hold your ground. You sprint 10% slower.', refit],
    wire: ['Live wire', 'Fences you mend cut and slow whatever strikes them. Each mend costs 1 more scrap.', refit]
  }
};
export const WARD = { r: 4, cap: 150, cut: 0.4 };
const SHOTS = 6,
  LUNGES = 3,
  PIERCE = [1.5, 1, 0.75];

// where a shot meets one enemy: the distance along it, and whether that is the head
export function struck(e, o, q, back, max) {
  const s = e.c.scale,
    p = struck.v || (struck.v = V());
  const T = (c, r) => {
    const x = c.x - o.x,
      y = c.y - o.y,
      z = c.z - o.z,
      t = x * q.x + y * q.y + z * q.z;
    if (t < back || t > max + r) return -1;
    const dd = x * x + y * y + z * z - t * t;
    return dd < r * r ? t - Math.sqrt(r * r - dd) : -1;
  };
  let best = max,
    head = false,
    hit = false;
  const H = e.c.world('head', p);
  H.y += 0.08 * s;
  let t = T(H, 0.17 * s);
  if (t > 0 && t < best) ((best = t), (head = hit = true));
  for (const [b, r] of [['chest', 0.31], ['hips', 0.27], ['shinL', 0.2], ['shinR', 0.2]]) {
    t = T(e.c.world(b, p), r * s);
    if (t > 0 && t < best - 0.12) ((best = t), (head = false), (hit = true));
  }
  return hit ? { t: best, head } : null;
}

export const hunters = {
  who() {
    return HUNTERS[whoIs(this.S.who)];
  },
  is(k) {
    return whoIs(this.S.who) === k;
  },
  // the refit in use: it only counts for the hunter it was made for
  kit(k) {
    return this.S.kit === k && Object.hasOwn(KITS[whoIs(this.S.who)], k);
  },
  links() {
    return this.P.linkT > 0 && this.kit('chain') ? this.P.links : 0;
  },
  link() {
    if (!this.kit('chain')) return;
    this.P.links = Math.min(3, this.links() + 1);
    this.P.linkT = 8;
    this.ui.toast('Chain ×' + this.P.links);
  },
  // Red Harvest makes the Hunter stronger in several ways. The other two powers do not.
  red() {
    return this.P.rage > 0 && this.is('hunter');
  },
  /* ---------- bodies ---------- */
  dress(who) {
    const P = this.P;
    if (P.k === who) return;
    P.k = who;
    const old = P.c,
      c = (this.bodies[who] ||= new Character(HUNTERS[who].model));
    this.g.scene.remove(old.root);
    this.g.scene.add(c.root);
    c.live = true;
    c.ground = this.ground;
    c.act = null;
    this.axes.forEach((a, i) => {
      c.b[i ? 'handR' : 'handL'].add(a.h);
      c.b.hips.add(a.b);
      holster(a.b, i, HUNTERS[who].fit);
    });
    c.b.handR.add(this.cleaver.h);
    c.b.chest.add(this.back);
    seat(this.back, HUNTERS[who].fit);
    P.c = c;
  },
  cast(lead) {
    TEAM[whoIs(lead)].forEach((k, i) => this.allies[i].become(k));
  },
  /* ---------- filling the bar ---------- */
  // one attack earns one award, however many it hits: the best that applies
  strike() {
    this.atkId = ((this.atkId || 0) % 60000) + 1;
    const A = { id: this.atkId, best: 0 };
    (this.atks ||= new Map()).set(A.id, A);
    if (this.atks.size > 48) this.atks.delete(this.atks.keys().next().value);
    return A;
  },
  award(n, A = { best: 0 }) {
    if (n <= A.best) return;
    this.addFury(n - A.best);
    A.best = n;
  },
  addFury(n) {
    if (this.P.rage > 0) return;
    const S = this.S,
      was = S.fury || 0;
    S.fury = clamp(was + n * (S.sk.mist ? 1.5 : 1), 0, 100);
    if (was < 100 && S.fury >= 100) {
      this.a.play('furyReady');
      if (!S.seen.fury) {
        S.seen.fury = 1;
        this.ui.hint(`${this.who().fury} is ready. Press <kbd>Y</kbd> or the middle mouse button. ${this.who().power}`, 12);
      }
    }
  },
  // did this machine's player land it, and with which attack?
  mine(o) {
    return !o.ally && o.a && (o.by ?? 0) === (this.co ? this.co.id : 0) ? this.atks?.get(o.a) : null;
  },
  broke(o) {
    const A = this.mine(o);
    if (A && this.is('mara')) this.award(15, A);
  },
  reeled(o) {
    const A = this.mine(o);
    if (A) this.is('cole') && this.award(12, A);
    else if (o.a && o.by && !this.co?.guest) this.co?.mate(o.by)?.peer?.send({ t: 'stag', a: o.a });
  },
  /* ---------- letting it out ---------- */
  rage() {
    const P = this.P,
      S = this.S,
      H = this.who();
    if ((S.fury || 0) < 100 || P.rage > 0 || this.busy()) return;
    P.rage = H.time;
    P.sw = P.next = null;
    this.beatT = 0.6;
    this.cue('fury_' + whoIs(S.who));
    if (this.is('mara')) {
      P.train = SHOTS;
      P.gun = 'carbine';
      P.reT = 0;
      this.a.play('track', P.p);
      this.shake = 0.15;
    } else if (this.is('cole')) {
      P.c.play('heavy', { speed: 2.2 });
      this.shake = 0.3;
      if (this.co?.guest) this.co.send({ t: 'ward', at: P.p.toArray() });
      else this.plant(P.p, this.co ? this.co.id : 0);
    } else {
      P.healed = P.lunges = P.lungeT = 0;
      this.slow = 0.35;
      this.shake = 0.5;
      P.c.play('roar', { speed: 2.2 });
      this.a.play('fury', P.p);
      this.g.puff(P.c.world('chest'), 40, { c: [1.4, 0.03, 0.02], a: 0.3, sp: 7, s: 0.05, life: 0.7, g: 2 });
      for (const e of this.foes)
        if (!e.dead && !e.air && dist2(e.p, P.p) < 4.2 && Math.abs(e.p.y - P.p.y) < 2)
          e.hurt(12, { type: 'fury', dir: V(e.p.x - P.p.x, 0, e.p.z - P.p.z).normalize(), poise: e.D.boss ? 0.01 : 90 });
    }
  },
  endFury() {
    const P = this.P;
    if (P.rage > 0) this.S.fury = 0;
    P.rage = P.train = P.lunges = P.lungeT = 0;
  },
  rageTick(dt) {
    const P = this.P;
    P.steadyT = P.aim > 0.5 && P.sp < 4.4 && !(P.roll > 0) ? (P.steadyT || 0) + dt : 0;
    P.counterT = Math.max(0, (P.counterT || 0) - dt);
    if (P.lungeT > 0 && !this.busy() && !P.sw) P.lungeT -= dt;
    this.aimLunge();
    if (!(P.rage > 0)) return;
    P.rage -= dt;
    this.S.fury = Math.max(0, (P.rage / this.who().time) * 100);
    if (this.red()) {
      P.st = Math.min(P.stMax, P.st + 12 * dt);
      if ((this.beatT -= dt) <= 0) {
        this.beatT = 0.82;
        this.a.play('heart');
      }
      if (Math.random() < dt * 34)
        this.g.puff(P.c.world(Math.random() < 0.5 ? 'handL' : 'handR'), 1, { c: [2.6, 0.12, 0.05], a: 0, sp: 0.6, up: 1.5, s: 0.03, life: 0.6, g: -1, j: 0.15 });
    }
    if (P.rage <= 0) {
      P.rage = 0.001;
      this.endFury();
    }
  },
  /* ---------- the Hunter: lunges ---------- */
  lungeAt() {
    const P = this.P;
    if (!this.red() || !(P.lungeT > 0) || !(P.lunges > 0)) return null;
    let b = null,
      bs = 0.6;
    for (const e of this.foes) {
      if (e.dead || e.air || e.locked || !e.vis || Math.abs(e.p.y - P.p.y) > 1.2 || dist2(P.p, e.p) - e.r > 3) continue;
      const an = Math.abs(angDiff(this.yaw, Math.atan2(e.p.x - P.p.x, e.p.z - P.p.z)));
      if (an < bs && this.W.canReach(P.p, e.p)) ((bs = an), (b = e));
    }
    return b;
  },
  aimLunge() {
    const e = this.lungeAt();
    if (!e && !this.mark) return;
    if (!this.mark) {
      this.mark = new THREE.Mesh(new THREE.RingGeometry(0.82, 1, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff4a2a, transparent: true, opacity: 0.9, depthWrite: false }));
      this.g.scene.add(this.mark);
    }
    this.mark.visible = Boolean(e);
    if (e) {
      this.mark.position.set(e.p.x, e.p.y + 0.05, e.p.z);
      this.mark.scale.setScalar(e.r + 0.35);
    }
  },
  lunge(e) {
    const P = this.P,
      yaw = Math.atan2(e.p.x - P.p.x, e.p.z - P.p.z),
      gap = Math.max(0, dist2(P.p, e.p) - e.r - 0.75),
      b = V(P.p.x + Math.sin(yaw) * gap, P.p.y, P.p.z + Math.cos(yaw) * gap);
    this.W.resolve(b, 0.32);
    P.lunges--;
    P.lungeT = 0;
    P.yaw = yaw;
    P.next = null;
    this.a.play('swing', P.p);
    // no protection on the way in: this is a fast step, not a dodge
    P.tw = {
      a: P.p.clone(), b, t: 0, d: 0.1 + gap * 0.045, lin: 1, lunge: 1,
      done: () => {
        P.c.play('slash3', { speed: 1.5 });
        P.sw = { n: 'slash3', hit: false, k: 'light', A: this.strike(), lunge: 1 };
        P.lock = e.dead ? null : e;
        P.face = yaw;
      }
    };
  },
  /* ---------- Mara: rounds that pass through ---------- */
  pierce(o, q, wall, back, hits) {
    const line = [];
    for (const e of this.foes) {
      if (e.dead || !e.vis) continue;
      const h = struck(e, o, q, back, wall);
      if (h) line.push([e, h]);
    }
    line.sort((a, b) => a[1].t - b[1].t);
    line.slice(0, PIERCE.length).forEach(([e, h], i) => hits.set(e, { d: 31 * PIERCE[i] * (h.head ? 2.3 : 1), head: h.head ? 1 : 0, at: o.clone().addScaledVector(q, h.t) }));
    // the third body stops it
    return line.length >= PIERCE.length ? line[PIERCE.length - 1][1].t : wall;
  },
  tracer(from, to) {
    const L = (this.lines ||= []);
    let m = L.find((x) => !x.visible);
    if (!m) {
      if (L.length > 9) return;
      m = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1, 6, 1, true).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 3.4, 3), transparent: true, depthWrite: false, blending: 2 }));
      L.push(m);
      this.g.scene.add(m);
    }
    m.visible = true;
    m.t = 0.22;
    m.position.lerpVectors(from, to, 0.5);
    m.scale.set(1, 1, Math.max(0.1, from.distanceTo(to)));
    m.lookAt(to);
  },
  /* ---------- Cole: the grave marker ---------- */
  plant(p, by) {
    if (this.wards.some((w) => w.by === by)) return;
    this.wardId = (this.wardId || 0) + 1;
    const w = { id: this.wardId, x: p.x, y: p.y, z: p.z, t: HUNTERS.cole.time, used: 0, by };
    this.wards.push(w);
    this.raiseWard(w);
  },
  raiseWard(w) {
    const g = (w.g = new THREE.Group()),
      stone = new THREE.MeshStandardMaterial({ color: 0x6d6a62, roughness: 0.95 }),
      add = (geo, mat, x, y, z) => {
        const m = new THREE.Mesh(geo, mat);
        m.position.set(x, y, z);
        g.add(m);
        return m;
      };
    add(new THREE.BoxGeometry(0.52, 0.62, 0.13), stone, 0, 0.31, 0).castShadow = true;
    add(new THREE.CylinderGeometry(0.26, 0.26, 0.13, 20, 1, false, 0, Math.PI).rotateX(Math.PI / 2).rotateZ(Math.PI / 2), stone, 0, 0.62, 0);
    w.bars = [0, 1, 2].map((i) => {
      const b = [];
      for (const s of [1, -1]) b.push(add(new THREE.BoxGeometry(0.3, 0.055, 0.01), new THREE.MeshBasicMaterial({ color: 0x1c1a16 }), 0, 0.2 + i * 0.13, s * 0.069));
      return b;
    });
    w.ring = add(new THREE.RingGeometry(WARD.r - 0.09, WARD.r, 72).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xf4e6c4, transparent: true, opacity: 0.75, depthWrite: false }), 0, 0.05, 0);
    w.wall = add(new THREE.CylinderGeometry(WARD.r, WARD.r, 0.5, 72, 1, true), new THREE.MeshBasicMaterial({ color: 0xf7d79a, transparent: true, opacity: 0.09, side: 2, depthWrite: false, blending: 2 }), 0, 0.25, 0);
    g.position.set(w.x, w.y, w.z);
    this.g.scene.add(g);
    this.a.play('shovel', V(w.x, w.y, w.z));
    this.g.puff(V(w.x, w.y + 0.1, w.z), 24, { c: [0.3, 0.26, 0.2], a: 0.5, sp: 3, s: 0.06, life: 0.8 });
  },
  dropWard(w) {
    this.wards = this.wards.filter((q) => q !== w);
    w.g?.traverse((m) => (m.geometry?.dispose(), m.material?.dispose()));
    w.g?.removeFromParent();
    if (w.by === (this.co ? this.co.id : 0) && this.is('cole')) this.endFury();
  },
  clearWards() {
    for (const w of [...this.wards]) this.dropWard(w);
  },
  // Overlapping markers help once: the oldest one in range takes the hit.
  shelter(p, d, pad = 0) {
    const w = this.wards?.find((q) => q.t > 0 && q.used < WARD.cap && dist2(q, p) <= WARD.r + pad && Math.abs((p.y || 0) - q.y) < 2.5);
    if (!w || !(d > 0)) return d;
    const cut = Math.min(d * WARD.cut, WARD.cap - w.used);
    w.used += cut;
    if (this.co?.guest) this.co.send({ t: 'soak', id: w.id, d: Math.round(cut * 100) / 100 });
    return d - cut;
  },
  shelterFence(s, d) {
    const along = Math.abs(s.nx) > 0.5,
      h = s.L / 2;
    // the nearest stretch of the fence decides whether a marker covers it
    for (const w of this.wards || []) {
      const p = V(along ? s.x : clamp(w.x, s.x - h, s.x + h), w.y, along ? clamp(w.z, s.z - h, s.z + h) : s.z);
      if (w.t > 0 && dist2(w, p) <= WARD.r) return this.shelter(p, d);
    }
    return d;
  },
  burst(at) {
    this.a.play('burst', at);
    this.shake = Math.max(this.shake, 0.35);
    this.g.puff(at.clone().setY(at.y + 0.5), 60, { c: [2.2, 1.7, 0.8], a: 0.15, sp: 9, s: 0.05, life: 0.6, g: 1 });
  },
  wardTick(dt) {
    for (const m of this.lines || [])
      if (m.visible) {
        m.t -= dt;
        m.material.opacity = clamp(m.t / 0.22);
        m.visible = m.t > 0;
      }
    for (const w of [...this.wards]) {
      w.t -= dt;
      const owner = this.co && w.by !== this.co.id ? this.co.mate(w.by) : this.P;
      if (!this.co?.guest) {
        if (!owner || owner.down || owner.dead) {
          this.dropWard(w);
          continue;
        }
        if (w.t <= 0 || w.used >= WARD.cap) {
          const at = V(w.x, w.y, w.z);
          this.dropWard(w);
          this.burst(at);
          this.co?.send({ t: 'burst', at: at.toArray() });
          for (const e of [...this.foes])
            if (!e.dead && !e.air && dist2(e.p, at) - e.r <= WARD.r && Math.abs(e.p.y - at.y) < 2.5)
              e.hurt(8, { type: 'fury', dir: V(e.p.x - at.x, 0, e.p.z - at.z).normalize(), poise: e.D.boss ? 0.01 : 120, by: w.by });
          continue;
        }
      }
      const full = w.used / WARD.cap,
        late = w.t < 1.2 || full > 0.88;
      if (late && !w.cracked) {
        w.cracked = true;
        this.a.play('crack', V(w.x, w.y, w.z));
      }
      const flick = late ? 0.55 + 0.45 * Math.sin(this.t * 34) : 1;
      w.bars.forEach((b, i) => {
        const k = clamp(full * 3 - i);
        for (const m of b) m.material.color.setRGB(0.05 + 2.6 * k * flick, 0.045 + 1.7 * k * flick, 0.04 + 0.6 * k * flick);
      });
      w.ring.material.opacity = 0.75 * flick * smooth(0, 0.3, HUNTERS.cole.time - w.t);
      w.wall.material.opacity = (0.07 + 0.1 * full) * flick;
    }
  },
  // a guest shows the markers the host describes
  readWards(list) {
    const seen = new Set();
    for (const r of list) {
      if (!Array.isArray(r) || r.length !== 7 || !r.every(Number.isFinite)) continue;
      const [id, x, y, z, t, used, by] = r;
      seen.add(id);
      let w = this.wards.find((q) => q.id === id);
      if (!w) {
        w = { id, x: clamp(x, -400, 400), y: clamp(y, -50, 60), z: clamp(z, -400, 400), by };
        this.wards.push(w);
        this.raiseWard(w);
      }
      w.t = t;
      w.used = used;
    }
    for (const w of [...this.wards]) if (!seen.has(w.id)) this.dropWard(w);
    this.wards.sort((a, b) => a.id - b.id);
  }
};
