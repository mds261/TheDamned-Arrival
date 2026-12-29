// The Ascended: what a hunter who drank all the way gets, what it costs, and what stops it.
// One key does three things, and the prompt says which: climb a low roof, leap on prey, or turn to mist.
import { V, dist2, angDiff, clamp } from './util.js';
import { stage, inCrypt } from './district.js';

// feeds: finishers fed on since ascending. cost: hunger it adds. wait: seconds until the next gift.
export const GIFTS = {
  leap: { name: 'Leap', feeds: 0, cost: 16, wait: 5 },
  mist: { name: 'Mist', feeds: 3, cost: 26, wait: 11, time: 1.7 },
  climb: { name: 'Climb', feeds: 6, cost: 10, wait: 3 }
};
const REACH = 9.5,
  HIGH = 6.5;
const _f = V();

export const ascended = {
  ascendedNow() {
    return stage(this.S) === 4;
  },
  // a flat roof in front, low enough to climb and wide enough to stand on. City streets only: indoors,
  // underground, at the cathedral doors and in the harbour a wall may be keeping the story in order.
  ledge() {
    const { P, W, S } = this,
      p = P.p;
    if (W.id !== 'city' || this.inz >= 0 || inCrypt(p) || p.z < -84 || !S.crossed) return null;
    const x = p.x + Math.sin(this.yaw) * 1.5,
      z = p.z + Math.cos(this.yaw) * 1.5;
    let b = null;
    for (const c of W.near(x, z)) {
      if (!c.on || c.thin || c.hw < 1.1 || c.hd < 1.1 || c.y1 < p.y + 1.5 || c.y1 > p.y + HIGH) continue;
      const [lx, lz] = W.loc(c, x, z),
        [ux, uz] = W.loc(c, p.x, p.z);
      if (Math.abs(lx) > c.hw || Math.abs(lz) > c.hd || (Math.abs(ux) < c.hw && Math.abs(uz) < c.hd)) continue;
      if (!b || c.y1 > b.y1) b = c;
    }
    if (!b) return null;
    const to = V(p.x + Math.sin(this.yaw) * 2.4, b.y1 + 0.02, p.z + Math.cos(this.yaw) * 2.4),
      q = to.clone();
    W.resolve(q, 0.3, 0.1);
    return q.distanceTo(to) < 0.4 && Math.abs(W.floor(to.x, to.z, to.y + 0.2) - b.y1) < 0.1 ? to : null;
  },
  prey() {
    const P = this.P;
    let b = null,
      bs = 0.45;
    for (const e of this.foes) {
      const d = e.dead || e.air || e.locked ? 99 : dist2(P.p, e.p) - e.r;
      if (d > REACH || d < 2 || Math.abs(e.p.y - P.p.y) > 1.5) continue;
      const an = Math.abs(angDiff(this.yaw, Math.atan2(e.p.x - P.p.x, e.p.z - P.p.z)));
      if (an < bs && this.W.canReach(P.p, e.p)) ((bs = an), (b = e));
    }
    return b;
  },
  // what the key would do now
  gift() {
    if (!this.ascendedNow()) return null;
    const fed = this.S.fed || 0,
      at = fed >= GIFTS.climb.feeds && this.ledge();
    if (at) return ['climb', at];
    const e = this.prey();
    if (e) return ['leap', e];
    return fed >= GIFTS.mist.feeds ? ['mist'] : null;
  },
  bloodGift() {
    const { P, S } = this,
      now = this.gift();
    if (!this.ascendedNow() || this.busy() || P.mist > 0) return;
    if (!now) return this.ui.toast(`Nothing in reach · Mist after ${GIFTS.mist.feeds} feeds`);
    const [k, at] = now,
      G = GIFTS[k];
    if (P.giftT > 0) return this.ui.toast(`Your blood is still slow · ${Math.ceil(P.giftT)}s`);
    if ((S.hunger || 0) + G.cost > 100) return this.ui.toast('Too hungry · feed with a finisher');
    S.hunger = (S.hunger || 0) + G.cost;
    P.giftT = G.wait;
    P.sw = P.next = null;
    P.reT = 0;
    this.a.play(k === 'mist' ? 'whisper' : 'swing', P.p);
    this.g.puff(P.p.clone().add(V(0, 1, 0)), 26, { c: [0.5, 0.06, 0.9], a: 0.35, sp: 2.4, s: 0.07, life: 0.7, g: -0.5 });
    if (k === 'mist') {
      P.mist = G.time;
      P.aim = 0;
      return;
    }
    if (k === 'climb') {
      P.yaw = this.yaw;
      P.c.act = null;
      P.tw = { a: P.p.clone(), b: at, t: 0, d: 0.35 + (at.y - P.p.y) * 0.11, up: 1 };
      return;
    }
    const e = at,
      yaw = Math.atan2(e.p.x - P.p.x, e.p.z - P.p.z),
      gap = Math.max(0, dist2(P.p, e.p) - e.r - 0.75),
      b = V(P.p.x + Math.sin(yaw) * gap, P.p.y, P.p.z + Math.cos(yaw) * gap);
    this.W.resolve(b, 0.32);
    P.yaw = yaw;
    P.tw = {
      a: P.p.clone(), b, t: 0, d: 0.12 + gap * 0.035, lin: 1, lunge: 1, h: Math.min(1.1, gap * 0.14),
      done: () => {
        P.c.play('slash3', { speed: 1.6 });
        P.sw = { n: 'slash3', hit: false, k: 'heavy', A: this.strike(), lunge: 1 };
        P.lock = e.dead ? null : e;
        P.face = yaw;
      }
    };
  },
  // every blade hit gives a little back, never enough to replace feeding
  siphon(n) {
    const { P, S } = this;
    if (!n || !this.ascendedNow()) return;
    P.hp = Math.min(P.max, P.hp + 3 * Math.min(3, n));
    S.hunger = clamp((S.hunger || 0) - 2 * Math.min(3, n), 0, 100);
  },
  ascendTick(dt) {
    const P = this.P;
    P.giftT = Math.max(0, (P.giftT || 0) - dt);
    if (!(P.mist > 0)) return;
    P.mist = P.dead || P.down || !this.ascendedNow() ? 0 : Math.max(0, P.mist - dt);
    if (Math.random() < dt * 24) this.g.puff(_f.copy(P.p).setY(P.p.y + Math.random() * 1.6), 1, { c: [0.2, 0.09, 0.32], a: 0.45, sp: 0.5, s: 0.2, life: 0.7, g: -0.2, grow: 0.5, j: 0.4 });
  }
};
