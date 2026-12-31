// Weapons, thrown things and fury. Mixed into Game.
import { V } from './util.js';
import { GUNS, DIFFICULTY } from './data.js';

export const BLADES = {
  axes: { name: 'Twin axes', light: ['slash1', 'slash2', 'slash3'], heavy: 'heavy', cost: [9, 24], speed: [1.12, 1], dmg: [27, 62, 38], poise: [17, 58], reach: [2.05, 2.45], arc: 1.1, wide: 1.5 },
  cleaver: { name: 'Hangman’s cleaver', light: ['cleave1', 'cleave2'], heavy: 'cleaveH', cost: [16, 34], speed: [1, 1], dmg: [54, 128, 54], poise: [52, 130], reach: [2.75, 3], arc: 1.75, wide: 1.75 },
  // the blade Cole starts with, until he takes the Hangman's
  grave: { name: 'Gravedigger’s cleaver', light: ['cleave1', 'cleave2'], heavy: 'cleaveH', cost: [14, 32], speed: [1, 1], dmg: [40, 94, 40], poise: [36, 96], reach: [2.45, 2.7], arc: 1.6, wide: 1.6 }
};

export const arsenal = {
  gunInfo() {
    return GUNS[this.P.gun];
  },
  owns(k) {
    if (this.S.house) return false; // nothing but blades until the bridge
    if (GUNS[k]?.power) return this.P.power?.k === k;
    return k === 'shotgun' ? this.S.shotgun !== false : Boolean(this.S[k]);
  },
  blade() {
    return BLADES[!this.bigBlade() ? 'axes' : this.S.cleaver ? 'cleaver' : 'grave'];
  },
  ownsBig() {
    return Boolean(this.S.cleaver) || this.S.who === 'cole';
  },
  bigBlade() {
    return this.ownsBig() && (this.S.axes === false || this.S.blade === 'cleaver');
  },
  // a gun you have not found yet has no use for its ammunition
  ammo(k, n) {
    return k === 'shells' && !this.owns('shotgun') ? ['rounds', n * 3] : k === 'rounds' && !this.owns('carbine') ? ['shells', Math.ceil(n / 3)] : [k, n];
  },
  cycleGun(step) {
    const L = Object.keys(GUNS).filter((k) => this.owns(k));
    this.swap(L[(L.indexOf(this.P.gun) + step + L.length) % L.length]);
  },
  swapBlade() {
    if (!this.ownsBig() || this.S.axes === false || this.busy() || this.P.sw) return;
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
  // damage with no attacker: acid and flame underfoot
  scald(d) {
    const P = this.P;
    if (P.dead || P.down || P.ex || P.tw || this.god || P.roll > 0 || P.scaldT > this.t) return;
    P.scaldT = this.t + 0.42;
    P.hp -= this.shelter(P.p, d * (DIFFICULTY[this.opt.diff] || DIFFICULTY.hunter)[1] * (this.red() ? 0.6 : 1));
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
    const A = this.strike();
    const v = aim.sub(from).normalize().multiplyScalar(64);
    this.haz.shot('bolt', from, v, {
      g: 2.5,
      hit: (e, head, at, dir) => {
        const quiet = !e.hunting && e.st !== 'siege',
          D = 118 * this.gunDmg() * (S.up.barbs ? 1.5 : 1) * (head ? 2.4 : 1) * (quiet ? 2.2 : 1);
        if (S.up.barbs) e.bleedT = 6;
        const silent = quiet && D * (e.D.armor && !quiet ? 0.5 : 1) >= e.hp;
        if (this.is('mara')) this.award(silent ? 12 : head ? 10 : 0, A);
        e.hurt(D, { type: 'bolt', dir: V(dir.x, 0, dir.z).normalize(), at, head, poise: head ? 90 : 48, silent, big: true, a: A.id });
        this.hitT = 0.16;
        this.hitKind = e.dead ? 'kill' : head ? 'head' : 'hit';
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
      this.ui.hint(S.axes === false ? 'It is heavier than your own, it reaches further, and very little stays standing.' : '<kbd>4</kbd> changes between the axes and the cleaver. It is slow, it reaches further, and very little stays standing.', 12);
    }
    this.a.play('quest');
    this.xp(40, 'weapon found');
  }
};
