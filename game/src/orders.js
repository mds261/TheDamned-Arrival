// Orders for the hunters who fight beside you, and what they do when left to themselves.
// `orders` is mixed into Game; `errands` into Ally. The host moves them, so a guest's order is sent to the host.
import * as THREE from 'three';
import { V, rand, dist2, pick } from './util.js';

// places in the yard that can be named in an order
export const SPOTS = [
  { name: 'the generator', x: 0, z: 76.4 },
  { name: 'the gate', x: 0, z: 65 },
  { name: 'the west fence', x: -17.2, z: 78 },
  { name: 'the east fence', x: 17.2, z: 78 }
];
export const KINDS = ['follow', 'guard', 'patrol'];
const LINES = {
  follow: ['Right behind you.', 'With you.', 'Lead on.'],
  guard: ['Nothing gets past me.', 'I will hold it.', 'Consider it held.'],
  patrol: ['I will walk the ground.', 'I will keep moving.', 'Going round. Shout if you need me.']
};
const YARD = { x: 0, z: 80 };
const fits = (W, x, z) => !W.blk[Math.floor(x - W.nx0) + Math.floor(z - W.nz0) * W.nw];

// what the panel beside a name says
export function orderText(a) {
  const o = a.order;
  if (!o) return '';
  if (o.k === 'follow') return 'following';
  if (o.k === 'patrol') return 'on patrol';
  return 'guarding ' + (SPOTS[o.n]?.name || 'a spot');
}

export const orders = {
  crew() {
    return this.allies.filter((a) => a.on);
  },
  openOrders() {
    if (!this.crew().length) return this.ui.toast('No one is with you yet');
    this.ord = { who: -1, i: 0, t: 12 };
    this.a.play('ui');
  },
  orderList() {
    const home = this.S.home && dist2(this.P.p, YARD) < 60;
    return [
      { k: 'follow', t: 'Follow me' },
      { k: 'guard', t: 'Guard where I am looking', look: 1 },
      { k: 'patrol', t: this.inside(this.P.p) ? 'Patrol the yard' : 'Patrol around here' },
      ...(home ? SPOTS.map((s, n) => ({ k: 'guard', t: 'Protect ' + s.name, n })) : [])
    ];
  },
  // true when the open menu used the key
  orderKey(k) {
    const o = this.ord;
    if (!o) return false;
    const L = this.orderList(),
      n = /^Digit([1-7])$/.exec(k);
    o.t = 12;
    if (n) {
      if (L[n[1] - 1]) this.giveOrder(L[n[1] - 1]);
      return true;
    }
    if (k === 'KeyZ' || k === 'OrdWho') {
      // everyone, then each by name, then away
      const on = this.allies.map((a, i) => (a.on ? i : -2)).filter((i) => i >= 0),
        next = o.who < 0 ? 0 : on.indexOf(o.who) + 1;
      if (on.length > 1 && next < on.length) o.who = on[next];
      else if (k === 'OrdWho') o.who = -1;
      else this.ord = null;
      this.a.play('ui');
      return true;
    }
    if (k === 'OrdUp') o.i = (o.i + L.length - 1) % L.length;
    else if (k === 'OrdDown') o.i = (o.i + 1) % L.length;
    else if (k === 'OrdOk') this.giveOrder(L[o.i]);
    else if (k === 'OrdBack' || k === 'Escape') this.ord = null;
    else return false;
    return true;
  },
  // the ground under the middle of the screen, or just short of the wall in the way
  lookSpot() {
    const o = V(),
      d = V();
    this.aimRay(o, d);
    const P = this.P,
      y = P.p.y,
      flat = Math.hypot(d.x, d.z) || 1,
      far = d.y < -0.02 ? Math.min(30, ((o.y - y) / -d.y) * flat) : 30,
      from = V(P.p.x, y + 1, P.p.z),
      to = V(o.x + (d.x / flat) * far, y + 1, o.z + (d.z / flat) * far),
      l = from.distanceTo(to),
      k = this.W.ray(from, to, true),
      q = from.lerp(to, k < 1 ? Math.max(0, k - 0.9 / Math.max(1, l)) : 1);
    return this.freeSpot(q.x, q.z);
  },
  freeSpot(x, z) {
    for (let r = 0; r < 5; r += 0.5)
      for (let i = 0; i < (r ? 10 : 1); i++) {
        const a = x + Math.cos(i * 0.628) * r,
          b = z + Math.sin(i * 0.628) * r;
        if (fits(this.W, a, b)) return { x: a, z: b };
      }
    return { x, z };
  },
  giveOrder(o) {
    const who = this.ord?.who ?? -1,
      s = SPOTS[o.n] || (o.look ? this.lookSpot() : this.P.p),
      m = { k: o.k, n: o.n ?? -1, x: s.x, z: s.z, yaw: this.yaw };
    this.ord = null;
    this.a.play('ui');
    if (this.co?.guest) {
      this.co.send({ t: 'order', who, ...m });
      this.ui.toast('Order sent');
    } else this.command(who, m, this.co?.id || 0);
  },
  // host: `who` is one ally, or -1 for everyone
  command(who, m, by) {
    let said = 0;
    this.allies.forEach((a, i) => {
      if (!a.on || (who >= 0 && who !== i)) return;
      if (m.k === 'guard' && !a.reaches(m)) {
        this.ui.say(a.tag, 'I cannot get there from here. Is the gate shut?');
        return;
      }
      a.order = { k: m.k, n: m.n, x: m.x, z: m.z, yaw: SPOTS[m.n] ? Math.atan2(m.x, m.z - YARD.z) : m.yaw, by, home: this.inside(V(m.x, 0, m.z)) };
      a.holdP = null;
      a.point = null;
      a.pause = 0;
      a.showT = 4;
      if (!said++) this.ui.say(a.tag, pick(LINES[m.k]), 2);
    });
  },
  ring(i) {
    const L = (this.rings ||= []);
    if (!L[i]) {
      L[i] = new THREE.Mesh(
        new THREE.RingGeometry(0.5, 0.62, 32).rotateX(-Math.PI / 2),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(0.4, 1.7, 1.6), transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
      );
      this.g.scene.add(L[i]);
    }
    return L[i];
  },
  ordersTick(dt) {
    if (this.ord && ((this.ord.t -= dt) <= 0 || this.P.dead || this.P.down || !this.crew().length)) this.ord = null;
    const show = (i, s, on) => {
      if (!on && !this.rings?.[i]) return;
      const r = this.ring(i);
      r.visible = Boolean(on);
      if (on) {
        r.position.set(s.x, this.W.floor(s.x, s.z, this.P.p.y + 0.5) + 0.05, s.z);
        r.scale.setScalar(1 + Math.sin(this.t * 5) * 0.07);
      }
    };
    this.allies.forEach((a, i) => {
      a.showT = Math.max(0, (a.showT || 0) - dt);
      show(i, a.order, a.on && a.order?.k === 'guard' && (this.ord || a.showT > 0));
    });
    show(2, this.ord && this.lookSpot(), this.ord);
  }
};

export const errands = {
  // can this one walk there?
  reaches(q) {
    const W = this.G.W;
    this.chart(q);
    // someone leaning on a wall stands in a cell that counts as wall, so its neighbours count too
    const i = Math.floor(this.p.x - W.nx0) + Math.floor(this.p.z - W.nz0) * W.nw;
    return [0, 1, -1, W.nw, -W.nw].some((n) => this.fld[i + n] < 65535);
  },
  // the walkable way to `q`, drawn again now and then because gates and fences change
  chart(q) {
    const W = this.G.W;
    this.fld ||= new Uint16Array(W.nw * W.nh);
    // the wire is too thin for the walk map, so whatever stands of it is drawn in for a moment
    const drawn = [];
    for (const s of W.segs)
      if (!s.broken && !s.open)
        for (let k = -Math.max(s.col.hw, s.col.hd); k < Math.max(s.col.hw, s.col.hd); k++) {
          const long = s.col.hw > s.col.hd,
            i = Math.floor(s.x + (long ? k : s.x < 0 ? -1 : 0) - W.nx0) + Math.floor(s.z + (long ? -1 : k) - W.nz0) * W.nw;
          if (!W.blk[i]) drawn.push(i), (W.blk[i] = 1);
        }
    W.flow(q.x, q.z, 200, this.fld);
    for (const i of drawn) W.blk[i] = 0;
    this.to = { x: q.x, z: q.z, t: this.t + 3 + rand(1) };
  },
  // whom they follow: whoever gave the order, or the one whose game it is
  lead() {
    const G = this.G,
      m = this.order?.by ? G.co?.mate(this.order.by) : null;
    return m && !m.dead ? m : G.P;
  },
  // where to be, or null to keep close to the leader
  errand(dt, T, L) {
    const G = this.G,
      O = this.order;
    if (O?.k === 'guard') {
      const two = G.allies.filter((a) => a.on && a.order?.k === 'guard' && dist2(a.order, O) < 1.5).length > 1,
        s = two ? (this.k === 'mara' ? -1.1 : 1.1) : 0,
        at = { x: O.x + Math.cos(O.yaw) * s, z: O.z - Math.sin(O.yaw) * s };
      if (T) return { ...at, run: 1 };
      // a few steps this way and that around the post
      if (dist2(this.p, at) > 4) return { ...at, run: 1 };
      return this.stroll(dt, at, 2.4) || at;
    }
    if (O?.k === 'patrol') {
      const c = O.home ? YARD : O;
      if (T && dist2(T.p, c) < 32) return this.p.distanceTo(T.p) > 9 ? { x: T.p.x, z: T.p.z, run: 1 } : { x: this.p.x, z: this.p.z };
      if (dist2(this.p, c) > (O.home ? 30 : 18)) return { x: c.x, z: O.home ? 70 : c.z, run: 1 };
      return this.stroll(dt, c, O.home ? 0 : 13, 1.7) || { x: this.p.x, z: this.p.z };
    }
    // nothing to do: when the leader stands about, so do they, but not like statues
    this.rest = !T && L.sp < 0.4 && !G.S.night && !(L.crouch > 0.5) && !G.foes.some((e) => !e.dead && e.hunting && e.dist < 40) ? (this.rest || 0) + dt : 0;
    if (this.rest < 5) return null;
    const d = dist2(this.p, L.p);
    if (d > 11) return null;
    return this.stroll(dt, L.p, G.inside(L.p) ? 9 : 5) || { x: this.p.x, z: this.p.z };
  },
  // pick somewhere near, walk to it, look round for a while, pick again. No radius means anywhere in the yard.
  stroll(dt, c, r, wait = 1) {
    const G = this.G;
    if (this.point && dist2(this.p, this.point) > 0.7 && (this.walk = (this.walk || 0) + dt) < 16) return this.point;
    if (this.point) {
      this.point = null;
      this.walk = 0;
      this.pause = rand(2.5, 7) / wait;
    }
    if ((this.pause = (this.pause || 0) - dt) > 0) return null;
    for (let i = 0; i < 8; i++) {
      const a = rand(6.283),
        l = r * (0.35 + 0.65 * Math.random()),
        q = r ? { x: c.x + Math.cos(a) * l, z: c.z + Math.sin(a) * l } : { x: rand(-17, 17), z: rand(64, 95) };
      if (!fits(G.W, q.x, q.z) || Math.hypot(q.x - G.P.p.x, q.z - G.P.p.z) < 1.4 || dist2(q, this.p) < 1.5) continue;
      if (G.inside(this.p) !== G.inside(V(q.x, 0, q.z))) continue;
      if (this.reaches(q)) return (this.point = q);
    }
    this.pause = 2;
    return null;
  },
  // sets `out` to the way there and returns the speed
  toward(q, out) {
    const W = this.G.W,
      d = dist2(this.p, q);
    if (d < (q.run ? 0.9 : 0.6)) return 0;
    if (!this.to || dist2(this.to, q) > 0.8 || this.t > this.to.t) this.chart(q);
    const a = V(this.p.x, this.p.y + 0.8, this.p.z),
      b = V(q.x, this.p.y + 0.8, q.z);
    if (!((d < 9 && W.ray(a, b, true) >= 1 && !this.hitCol) || !W.dirTo(this.p.x, this.p.z, out, this.fld))) return q.run ? (d > 4 ? 5 : 2.8) : 1.35;
    out.set(q.x - this.p.x, 0, q.z - this.p.z).normalize();
    return q.run ? (d > 4 ? 5 : 2.8) : 1.35;
  }
};
