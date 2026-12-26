// Weapons, thrown things and fury. Mixed into Game.
import { V, clamp, rand, dist2 } from './util.js';
import { GUNS, DIFFICULTY } from './data.js';

export const BLADES = {
  axes: { name: 'Twin axes', light: ['slash1', 'slash2', 'slash3'], heavy: 'heavy', cost: [9, 24], speed: [1.12, 1], dmg: [27, 62, 38], poise: [17, 58], reach: [2.05, 2.45], arc: 1.1, wide: 1.5 },
  cleaver: { name: 'Hangman’s cleaver', light: ['cleave1', 'cleave2'], heavy: 'cleaveH', cost: [16, 34], speed: [1, 1], dmg: [54, 128, 54], poise: [52, 130], reach: [2.75, 3], arc: 1.75, wide: 1.75 }
};

export const arsenal = {
  gunInfo() {
    return GUNS[this.P.gun];
  },
  owns(k) {
    return k === 'shotgun' || Boolean(this.S[k]);
  },
  blade() {
    return BLADES[this.S.cleaver && this.S.blade === 'cleaver' ? 'cleaver' : 'axes'];
  },
  cycleGun(step) {
    const L = Object.keys(GUNS).filter((k) => this.owns(k));
    this.swap(L[(L.indexOf(this.P.gun) + step + L.length) % L.length]);
  },
  swapBlade() {
    if (!this.S.cleaver || this.busy() || this.P.sw) return;
    this.S.blade = this.S.blade === 'cleaver' ? 'axes' : 'cleaver';
    this.P.combo = 0;
    this.a.play('draw', this.P.p);
    this.ui.toast(this.blade().name);
  },
  // the throwable in hand, falling back to whichever one is left
  thrown() {
    const k = this.S.thr === 'bottle' ? 'bottle' : 'purge',
      o = k === 'bottle' ? 'purge' : 'bottle';
    return this.count(k) || !this.count(o) ? k : o;
  },
  swapThrown() {
    this.S.thr = this.thrown() === 'purge' ? 'bottle' : 'purge';
    this.a.play('ui');
    this.ui.toast(this.S.thr === 'purge' ? 'Purge charges ready' : 'Fire bottles ready');
  },
  /* ---------- fury ---------- */
  addFury(n) {
    if (this.P.rage > 0) return;
    const S = this.S,
      was = S.fury || 0;
    S.fury = clamp(was + n * (S.sk.mist ? 1.5 : 1), 0, 100);
    if (was < 100 && S.fury >= 100) {
      this.a.play('furyReady');
      if (!S.seen.fury) {
        S.seen.fury = 1;
        this.ui.hint('Your fury is full. Press <kbd>Y</kbd> or the middle mouse button to let it out.', 10);
      }
    }
  },
  rage() {
    const P = this.P,
      S = this.S;
    if ((S.fury || 0) < 100 || P.rage > 0 || this.busy()) return;
    P.rage = 9;
    this.slow = 0.35;
    this.shake = 0.5;
    P.c.play('roar', { speed: 2.2 });
    P.sw = P.next = null;
    this.a.play('fury', P.p);
    this.g.puff(P.c.world('chest'), 40, { c: [1.4, 0.03, 0.02], a: 0.3, sp: 7, s: 0.05, life: 0.7, g: 2 });
    for (const e of this.foes)
      if (!e.dead && !e.air && dist2(e.p, P.p) < 4.2 && Math.abs(e.p.y - P.p.y) < 2)
        e.hurt(12, { type: 'fury', dir: V(e.p.x - P.p.x, 0, e.p.z - P.p.z).normalize(), poise: 90 });
  },
  rageTick(dt) {
    const P = this.P;
    if (!(P.rage > 0)) return;
    P.rage -= dt;
    this.S.fury = Math.max(0, (P.rage / 9) * 100);
    P.st = Math.min(P.stMax, P.st + 12 * dt);
    if (Math.random() < dt * 34)
      this.g.puff(P.c.world(Math.random() < 0.5 ? 'handL' : 'handR'), 1, { c: [2.6, 0.12, 0.05], a: 0, sp: 0.6, up: 1.5, s: 0.03, life: 0.6, g: -1, j: 0.15 });
    if (P.rage <= 0) this.S.fury = 0;
  },
  // damage with no attacker: acid and flame underfoot
  scald(d) {
    const P = this.P;
    if (P.dead || P.down || P.ex || P.tw || this.god || P.roll > 0 || P.scaldT > this.t) return;
    P.scaldT = this.t + 0.42;
    P.hp -= d * (DIFFICULTY[this.opt.diff] || DIFFICULTY.hunter)[1] * (P.rage > 0 ? 0.6 : 1);
    P.hurtT = Math.max(P.hurtT, 0.6);
    this.damageAngle = null;
    this.a.play('sizzle', P.p);
    if (P.hp <= 0) this.die('The ground itself had teeth.');
  },
  shootBolt(o, d) {
    const P = this.P,
      S = this.S,
      m = this.guns.crossbow;
    m.updateMatrixWorld(true);
    const from = V(0, 0.05, 0.45).applyMatrix4(m.matrixWorld),
      far = o.clone().addScaledVector(d, 55),
      k = this.W.ray(o.clone().addScaledVector(d, o.distanceTo(P.p)), far),
      aim = k < 1 ? o.clone().addScaledVector(d, o.distanceTo(P.p) + k * (55 - o.distanceTo(P.p))) : far;
    for (const e of this.foes) {
      if (e.dead || !e.vis) continue;
      const c = e.c.world('chest').sub(o),
        t = c.dot(d);
      if (t > 1 && t < aim.distanceTo(o) && c.addScaledVector(d, -t).length() < 0.8) aim.copy(o).addScaledVector(d, t);
    }
    const v = aim.sub(from).normalize().multiplyScalar(64);
    this.haz.shot('bolt', from, v, {
      g: 2.5,
      hit: (e, head, at, dir) => {
        const quiet = !e.hunting && e.st !== 'siege',
          D = 118 * this.gunDmg() * (S.up.barbs ? 1.5 : 1) * (head ? 2.4 : 1) * (quiet ? 2.2 : 1);
        if (S.up.barbs) e.bleedT = 6;
        e.hurt(D, { type: 'bolt', dir: V(dir.x, 0, dir.z).normalize(), at, head, poise: head ? 90 : 48, silent: quiet && D * (e.D.armor && !quiet ? 0.5 : 1) >= e.hp, big: true });
        this.hitT = 0.16;
        this.hitKind = e.dead ? 'kill' : head ? 'head' : 'hit';
        this.addFury(3);
      }
    });
  },
  pickup(k) {
    const S = this.S;
    if (k === 'crossbow') {
      S.crossbow = true;
      this.P.mag.crossbow = 1;
      this.give('bolts', 9);
      this.ui.news('Crossbow');
      this.ui.hint('<kbd>3</kbd> draws the crossbow. Bolts are silent, and an enemy that has not seen you rarely survives one.', 12);
    }
    if (k === 'cleaver') {
      S.cleaver = true;
      S.blade = 'cleaver';
      this.ui.news('The Hangman’s cleaver');
      this.ui.hint('<kbd>4</kbd> changes between the axes and the cleaver. It is slow, it reaches further, and very little stays standing.', 12);
    }
    this.a.play('quest');
    this.xp(40, 'weapon found');
  }
};
