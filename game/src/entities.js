import { trust } from './district.js';
import * as THREE from 'three';
import { V, clamp, damp, turnTo, angDiff, rand, pick, dist2, smooth } from './util.js';
import { Character, makeGun, TRACKS } from './characters.js';
import { errands } from './orders.js';
import { give } from './motion.js';
import { FOES } from './data.js';
import { dressFoe, tickKit } from './foekit.js';
import { HUNTERS } from './hunters.js';
import { wander, search, loseTrail } from './roam.js';
import { feigns, lieStill, sabotage, tactics, track } from './tactics.js';
const _a = V(),
  _b = V(),
  _d = V();
export class Body {
  init(G, kind, x, z, scale = 1, variant) {
    this.G = G;
    this.p = V(x, 0, z);
    this.c = new Character(kind, scale, variant);
    this.c.live = true;
    G.g.scene.add(this.c.root);
    this.v = V();
    this.yaw = rand(6.28);
    this.sp = 0;
    this.t = rand(10);
    this.sync();
  }
  sync() {
    this.c.root.position.copy(this.p);
    this.c.root.rotation.y = this.yaw;
    const q = this.G.P?.p;
    this.c.ground = q && dist2(q, this.p) < 14 ? this.G.ground : null;
  }
  go(dir, speed, dt, face = true, turn = 7) {
    speed *= this.buff || 1;
    const k = 1 - Math.exp(-9 * dt);
    this.v.x += (dir.x * speed - this.v.x) * k;
    this.v.z += (dir.z * speed - this.v.z) * k;
    if (face && speed > 0.1 && (dir.x || dir.z))
      this.turn(Math.atan2(dir.x, dir.z), turn, dt);
  }
  // turning gathers speed and eases off, like anything with weight
  turn(to, rate, dt) {
    const e = angDiff(this.yaw, to);
    if (dt > 0.3) return (this.yaw += e);
    this.yv = damp(this.yv || 0, clamp(e * 9, -rate, rate), 16, dt);
    const q = this.yv * dt;
    this.yaw += Math.abs(q) > Math.abs(e) ? e : q;
  }
  stop(dt) {
    const k = Math.exp(-10 * dt);
    this.v.x *= k;
    this.v.z *= k;
  }
  step(dt, r, st = 0.45) {
    const W = this.G.W,
      ox = this.p.x,
      oz = this.p.z;
    this.p.x += this.v.x * dt;
    this.p.z += this.v.z * dt;
    this.hitCol = W.resolve(this.p, r, st);
    const f = W.floor(this.p.x, this.p.z, this.p.y);
    this.p.y =
      this.p.y > f + 0.02
        ? Math.max(f, this.p.y - (this.vy = Math.min((this.vy || 0) + 18 * dt, 16)) * dt)
        : ((this.vy = 0), damp(this.p.y, f, 14, dt));
    this.sp = Math.hypot(this.p.x - ox, this.p.z - oz) / Math.max(dt, 0.001);
  }
  face(q, dt, turn = 6) {
    this.turn(Math.atan2(q.x - this.p.x, q.z - this.p.z), turn, dt);
  }
  dispose() {
    this.G.g.scene.remove(this.c.root);
    this.c.dispose();
  }
}
export class Foe extends Body {
  constructor(G, k, x, z, o = {}) {
    super();
    this.k = k;
    const D = (this.D = FOES[k]);
    this.init(G, D.model || k, x, z, (D.scale || 1) * (o.scale || (D.boss ? 1 : rand(0.95, 1.05))), o.variant);
    this.callT = this.healthT = this.fl = 0;
    this.hp = this.maxHp = D.hp * (o.hpx || 1) * (G.foeHp || 1);
    this.poise = D.poise;
    this.st = o.st || 'idle';
    this.aw = 0;
    this.hunting = false;
    this.cd = rand(0.5, 1.5);
    this.home = V(x, 0, z);
    this.feed = o.feed;
    this.id = o.id;
    this.side = o.side;
    this.r = D.r;
    this.los = false;
    this.lt = rand(0.2);
    this.wp = null;
    this.vis = true;
    this.stT = 0;
    this.goal = null;
    this.burn = 0;
    this.phase = 0;
    if (D.tint) this.c.mat.color.set(D.tint);
    if (D.iris) this.c.u.uIris.value.set(D.iris);
    if (D.ember) this.c.u.uGlowC.value.set(D.ember);
    dressFoe(this.c, k);
    if (k === 'stalker' && !o.side && !o.free) this.cling();
  }
  cling() {
    const W = this.G.W;
    let b = null;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4,
        q = V(this.p.x + Math.sin(a) * 12, 3.4, this.p.z + Math.cos(a) * 12),
        t = W.ray(V(this.p.x, 3.4, this.p.z), q);
      if (t < 1 && W.rayHit.y1 > 5 && (!b || t < b.t)) b = { t, a };
    }
    if (b) {
      this.st = 'cling';
      this.p.set(
        this.p.x + Math.sin(b.a) * (b.t * 12 - 0.45),
        2.9,
        this.p.z + Math.cos(b.a) * (b.t * 12 - 0.45)
      );
      this.yaw = b.a + Math.PI;
    }
  }
  target() {
    const G = this.G;
    let b = G.P,
      bd = G.P.dead || G.P.down ? 1e9 : dist2(this.p, G.P.p) * 0.8 + Math.abs(G.P.p.y - this.p.y) * 2;
    for (const m of G.co?.mates || [])
      if (!m.dead && !m.down) {
        const d = dist2(this.p, m.p) * 0.8 + Math.abs(m.p.y - this.p.y) * 2;
        if (d < bd) {
          bd = d;
          b = m;
        }
      }
    for (const a of G.allies)
      if (a.on && !a.down) {
        const d = dist2(this.p, a.p);
        if (d < bd) {
          bd = d;
          b = a;
        }
      }
    return b;
  }
  alert(loud = true) {
    if (this.hunting || this.dead) return;
    this.hunting = true;
    this.aw = 1;
    if (this.st !== 'cling' && this.st !== 'siege') this.st = 'hunt';
    if (loud) {
      this.G.a.play({ stalker: 'click', knight: 'knight', brute: 'bellow', hangman: 'bellow', spitter: 'gurgle', matriarch: 'shriek', ferryman: 'horn', snuffer: 'whisper' }[this.k] || 'alert', this.p);
      for (const e of this.G.foes)
        if (e !== this && !e.dead && !e.hunting && dist2(e.p, this.p) < 11)
          ((e.aw = Math.max(e.aw, 0.7)), (e.wp = this.G.nearest(this.p).p.clone()), e.st === 'idle' && (e.st = 'sus'));
    }
  }
  hear(p, r) {
    if (this.hunting || this.dead || this.st === 'siege') return;
    const d = this.p.distanceTo(p);
    if (d > r) return;
    if (d < r * 0.45) {
      this.aw = 1;
      this.alert();
    } else {
      this.aw = Math.max(this.aw, 0.55);
      this.wp = p.clone();
      if (this.st === 'idle') this.st = 'sus';
      this.stT = 0;
      this.spot0 = this.cast = undefined;
    }
  }
  see(dt) {
    const G = this.G,
      P = G.nearest(this.p),
      d = this.dist;
    this.lt -= dt;
    if (this.lt <= 0) {
      this.lt = 0.18;
      _a.copy(this.p);
      _a.y += 1.5;
      _b.copy(P.p);
      _b.y += P.crouch > 0.5 ? 0.8 : 1.4;
      this.los = d < 34 && G.W.ray(_a, _b) >= 1;
    }
    let R = this.k === 'stalker' ? 20 : 17;
    if (P.crouch > 0.5) R *= 0.62;
    if (P.hid) R = 3.2;
    if (P.torch) R *= 1.3;
    if (this.feed) R *= 0.7;
    const an = Math.abs(angDiff(this.yaw, Math.atan2(P.p.x - this.p.x, P.p.z - this.p.z)));
    const sees = !P.dead && !P.down && this.los && d < R && (an < 1.05 || (d < 1.4 && P.crouch < 0.5));
    if (sees) {
      this.aw += dt * ((1 - d / R) * 2.4 + 0.35) * (G.S.sk.ghost ? 0.65 : 1);
      if (this.aw > 0.45 && this.st === 'idle') {
        this.st = 'sus';
        this.stT = 0;
      }
      this.wp = P.p.clone();
      if (this.aw >= 1) this.alert();
    } else this.aw = Math.max(0, this.aw - dt * 0.14);
    return sees;
  }
  attack(n, T) {
    this.atk = { n, tr: TRACKS[n], h: 0, T };
    this.c.play(n, { speed: this.k === 'thrall' ? 1.05 : 1.15 });
    this.st0 = this.st;
    if (Math.random() < 0.5) this.G.a.play(this.D.armor ? 'knight' : 'growl', this.p);
  }
  // A glint and a click 0.42 s before a blow that can be parried: time enough to see it and answer.
  tell(a, T) {
    if (this.told === a.id || T !== this.G.P || this.k === 'warlord') return;
    const h = a.tr.hit[0];
    if (!a.tr.front || a.n === 'slam' || a.t >= h || (h - a.t) / a.sp > 0.42) return;
    this.told = a.id;
    this.G.a.play('tell', this.p);
    this.G.g.puff(this.c.world(/L$/.test(a.n) ? 'handL' : 'handR'), 7, { c: [3.2, 2.3, 1.2], a: 0, sp: 1.6, s: 0.016, life: 0.22, g: 0 });
  }
  strike(n, T) {
    const G = this.G,
      D = this.D;
    if (n === 'slam') {
      this.shock(7.5, D.dmg);
      return;
    }
    G.a.play('swing', this.p);
    if (D.heavy) G.shake = Math.max(G.shake, 0.16);
    if (T.structure) {
      T.structure(D.dmg * (this.k === 'thrall' ? 0.9 : D.heavy ? 1.5 : 0.75));
      return;
    }
    const re = D.reach * (n === 'lunge' ? 1.2 : 1) + 0.3;
    for (const q of G.party()) {
      if (q.dead || q.down || q.on === false) continue;
      const d = dist2(this.p, q.p);
      if (
        d < re &&
        G.W.canReach(this.p, q.p) &&
        Math.abs(q.p.y - this.p.y) < 1.6 &&
        Math.abs(angDiff(this.yaw, Math.atan2(q.p.x - this.p.x, q.p.z - this.p.z))) < (D.armor || D.heavy ? 1.25 : 0.85)
      )
        q.hurt(D.dmg * (n === 'lunge' ? 1.2 : 1) * rand(0.85, 1.15) * (G.director?.enemyBuff() || 1), this);
    }
  }
  shock(R, dmg) {
    const G = this.G;
    G.a.play('slam', this.p);
    G.shake = 0.6;
    _a.set(this.p.x + Math.sin(this.yaw) * 2.4, 0.1, this.p.z + Math.cos(this.yaw) * 2.4);
    G.g.puff(_a, 60, { c: [0.2, 0.17, 0.14], a: 0.5, sp: 9, s: 0.22, life: 0.9, g: 5, up: 0.3, grow: 0.6 });
    G.g.sparks(_a, 30);
    for (const q of G.party())
      if (
        !q.dead &&
        !q.down &&
        q.on !== false &&
        dist2(_a, q.p) < R &&
        q.p.y < 1.2 &&
        G.W.canReach(this.p, q.p)
      )
        q.hurt(dmg * (1 - (dist2(_a, q.p) / R) * 0.5) * (G.director?.enemyBuff() || 1), this, true);
  }
  hurt(d, o = {}) {
    if (this.dead) return;
    if (o.type !== 'burn') this.by = o.by ?? 0;
    const G = this.G,
      D = this.D;
    this.healthT = 1.65;
    if (this.gone_ > 0) return;
    if (this.callT > 0 && o.type !== 'burn') {
      this.callT = 0;
      this.cd = 4;
      this.c.act = null;
      G.broke?.(o);
      G.ui.toast('Call interrupted');
    }
    if (G.pow?.('might') && o.type !== 'burn') d *= 2;
    if (this.k === 'ferryman' && o.head) d *= 1.7;
    let m = 1;
    if (D.armor && this.st !== 'stag' && o.dir) {
      const fr = Math.abs(angDiff(this.yaw, Math.atan2(-o.dir.x, -o.dir.z))) < 1.2;
      if (o.type === 'gun') m = o.head ? 0.85 : 0.42;
      else if (o.type === 'axe' && fr) m = 0.5;
      if (m < 1) {
        G.a.play('clang', this.p);
        G.g.sparks(o.at || this.c.world('chest'), 12);
      }
    }
    d *= m;
    if (o.type !== 'burn' && o.type !== 'fire') G.co?.mark(this, o, m < 1);
    this.hp -= d;
    if (o.mark) this.markT = 3;
    this.c.u.uFlash.value.setRGB(...(D.boss ? [0.035, 0.005, 0.003] : [0.16, 0.02, 0.01]));
    this.fl = 0.12;
    if (o.type !== 'burn') {
      this.poise -= (o.poise || d) * (m < 1 ? 0.7 : 1);
      if (o.type !== 'fire' && (m === 1 || Math.random() < 0.4)) {
        G.a.play('flesh', this.p);
        G.g.blood(o.at || this.c.world('chest'), o.dir, o.big ? 34 : 16);
        this.c.u.uGore.value = Math.min(0.62, 0.7 * (1 - this.hp / this.maxHp));
      }
    }
    if (this.hp <= 0) {
      if (!this.hunting && !o.silent && this.st !== 'siege') this.alert();
      return this.die(o);
    }
    if (!this.hunting && this.st !== 'siege') this.alert();
    const [side, back] = give(this.yaw, o.dir),
      reel = back < -0.35 ? 'hitB' : 'hit';
    if (o.type !== 'burn') this.c.jolt(o.big ? 1.1 : 0.6, o.dir ? side : rand(-1, 1), back);
    if (this.poise <= 0 && this.st !== 'stag' && !this.air) {
      this.poise = D.poise;
      G.reeled?.(o);
      this.st1 = this.st === 'siege' ? 'siege' : 'hunt';
      this.st = 'stag';
      this.stT = D.boss ? 3.2 : D.armor || D.heavy ? 2.8 : 2;
      this.chg = null;
      this.spitT = 0;
      if (D.heavy || D.armor) G.a.play('stagger', this.p);
      this.atk = null;
      this.c.act = null;
      // reel back a step or two
      if (o.dir) this.v.addScaledVector(o.dir, D.boss ? 0.8 : D.armor || D.heavy ? 1.8 : 4.6);
    } else if (!D.armor && !D.heavy && o.type !== 'burn' && !this.atk) {
      if (this.spitT > 0) this.spitT = 0;
      this.c.play(reel);
      // a full load of shot shoves harder than one bullet
      this.v.addScaledVector(o.dir || V(), o.type === 'gun' ? clamp(d / 16, 1.8, 6) : o.type === 'heavy' ? 4 : 2.2);
    } else if (!D.armor && !D.heavy && (o.type === 'axe' || o.type === 'bolt') && this.atk && (d > 60 || Math.random() < 0.3)) {
      this.atk = null;
      this.c.play(reel);
      this.cd = 0.7;
    }
  }
  die(o = {}) {
    const G = this.G;
    o.by ??= this.by;
    if (feigns(this, o)) return;
    this.dead = true;
    this.dt = 0;
    this.atk = this.chg = null;
    this.spitT = 0;
    this.c.act = null;
    this.c.u.uDis.value = 0;
    this.c.fallDir = o.dir && Math.cos(Math.atan2(o.dir.x, o.dir.z) - this.yaw) > 0 ? -1 : 1;
    if (o.dir) this.v.copy(o.dir).multiplyScalar(this.D.armor || this.D.heavy ? 1 : 3);
    this.v.y = 0;
    G.a.play(this.D.boss ? 'roar' : this.D.heavy ? 'bellow' : 'die', this.p);
    G.gore?.death(this, o);
    G.killed(this, o);
  }
  update(dt) {
    const G = this.G,
      P = G.nearest(this.p),
      W = G.W,
      D = this.D,
      c = this.c;
    this.healthT -= dt;
    if (this.markT > 0) this.markT -= dt;
    this.buff = G.director?.enemyBuff() || 1;
    this.t += dt;
    this.dist = this.p.distanceTo(P.p);
    if (c.kit) tickKit(c);
    if (this.fl > 0 && (this.fl -= dt) <= 0) c.u.uFlash.value.setRGB(0, 0, 0);
    if (this.dead) {
      this.dt += dt;
      this.stop(dt * 0.5);
      this.step(dt, this.r * 0.5);
      c.update(dt, { dead: 1 });
      const k = D.boss ? 3.5 : 1.5,
        s = D.boss ? 2 : 2.4;
      if (!this.bled && this.dt > 0.5) {
        this.bled = 1;
        if (this.dist < 40) {
          c.world('chest', _a);
          G.g.bleed(_a.x, _a.z, D.boss ? 2.2 : D.heavy || D.armor ? 1.3 : rand(0.6, 0.95));
        }
      }
      if (this.dt > s) {
        c.u.uDis.value = (this.dt - s) / k;
        if (Math.random() < dt * 40)
          G.g.puff(c.world(pick(['chest', 'hips', 'head', 'thighL'])), 1, {
            c: [3, 0.7, 0.1],
            sp: 0.7,
            up: 2,
            g: -1,
            s: 0.018,
            life: 1.2,
            j: 0.2
          });
      }
      this.sync();
      if (this.dt > s + k) this.gone = true;
      return;
    }
    const far = this.dist > 58;
    c.root.visible = !far || (this.st === 'siege' && this.dist < 80);
    this.vis = !far;
    if (far && this.st !== 'siege' && !this.hunting) return;
    const s = { alert: this.hunting || this.st === 'siege' };
    this.cd -= dt;
    if (this.burn > 0) {
      this.burn -= dt;
      this.hp -= 14 * dt;
      if (Math.random() < dt * 20)
        G.g.puff(c.world('chest'), 1, {
          c: [1.6, 0.5, 4],
          sp: 1,
          up: 1.5,
          g: -1,
          s: 0.03,
          life: 0.6,
          j: 0.25
        });
      if (this.hp <= 0) return this.die();
    }
    if (this.fireT > 0) {
      this.fireT -= dt;
      this.hp -= (D.boss ? 9 : 17) * dt;
      if (Math.random() < dt * 40) {
        const q = c.world(pick(['chest', 'hips', 'head', 'foreL', 'foreR']));
        G.g.puff(q, 1, { c: [2.8, 0.8, 0.13], a: 0, sp: 0.7, up: 2, sprd: 0.4, s: 0.13, life: 0.5, g: -2, grow: -0.1, j: 0.14 });
      }
      if (this.hp <= 0) return this.die({ type: 'fire' });
    }
    if (this.bleedT > 0) {
      this.bleedT -= dt;
      this.hp -= 9 * dt;
      if (Math.random() < dt * 5) G.g.puff(c.world('chest'), 2, { sp: 0.7, s: 0.02, life: 0.6 });
      if (this.hp <= 0) return this.die();
    }
    if (this.blinkT !== undefined && this.blink(dt, s)) return;
    if (this.air) {
      const A = this.air;
      A.t += dt / A.d;
      const t = Math.min(1, A.t);
      this.p.lerpVectors(A.a, A.b, t);
      this.p.y += Math.sin(t * Math.PI) * A.h;
      s.air = 1;
      if (t >= 1) {
        this.air = null;
        this.cd = 0.5;
        this.v.set(0, 0, 0);
        W.resolve(this.p, this.r);
        if (this.k === 'warlord' || this.k === 'hangman' || this.k === 'precentor' || this.k === 'ferryman') this.shock(this.k === 'warlord' ? 6.5 : 4.5, D.dmg * 0.9);
        else {
          G.a.play('step', this.p);
          if (this.k === 'stalker' && !A.safe && !this.side) this.fade = rand(3.4, 5);
          if (!A.safe)
            for (const q of G.party())
              if (!q.dead && !q.down && q.on !== false && this.p.distanceTo(q.p) < 1.7) {
                q.hurt(D.dmg * 1.3, this);
                break;
              }
        }
      }
      this.sync();
      c.update(dt, s);
      return;
    }
    if (this.st === 'feign') return lieStill(this, dt);
    if (this.locked) {
      this.stop(dt);
      s.stag = 1;
      this.sync();
      c.update(dt, s);
      return;
    }
    if (this.st === 'stag') {
      this.stT -= dt;
      this.stop(dt);
      this.step(dt, this.r);
      s.stag = 1;
      s.speed = this.sp;
      s.rel = this.sp > 0.2 ? angDiff(this.yaw, Math.atan2(this.v.x, this.v.z)) : 0;
      if (this.stT <= 0) {
        this.st = this.st1 || 'hunt';
        this.cd = 0.4;
      }
      this.sync();
      c.update(dt, s);
      return;
    }
    if (this.callT > 0) {
      this.callT -= dt;
      this.stop(dt);
      this.face(P.p, dt);
      if (this.callT <= 0) {
        G.a.play('roar', this.p);
        G.noise(30, this.p);
        if (G.siege) {
          G.siege.t = 0;
          for (const foe of G.foes) if (!foe.dead && dist2(foe.p, this.p) < 22) foe.ralliedUntil = G.t + 5;
          G.ui.toast('Screamer rallied the horde');
        }
        this.cd = 6;
      }
      this.sync();
      c.update(dt, s);
      return;
    }
    if (this.spitT > 0 && this.spit(dt, s)) return;
    if (this.chg) return this.charge(dt, s);
    if (this.atk) {
      const A = this.atk,
        a = c.act,
        T = A.T;
      if (!a || a.n !== A.n) {
        this.atk = null;
        this.cd = D.cd * rand(0.7, 1.3);
      } else {
        const h = A.tr.hit[0];
        this.tell(a, T);
        if (a.t < h - 0.12) this.face(T.p, dt, D.armor || D.heavy ? 2.6 : 5);
        if (a.t > h - 0.25 && a.t < h && !T.structure && dist2(this.p, T.p) > D.reach * 0.55) {
          this.v.x = Math.sin(this.yaw) * (A.tr.push || 2) * (c.scale > 2 ? 1.8 : 1);
          this.v.z = Math.cos(this.yaw) * (A.tr.push || 2) * (c.scale > 2 ? 1.8 : 1);
        } else this.stop(dt);
        if (!A.h && a.t >= h) {
          A.h = 1;
          this.strike(A.n, T);
        }
      }
      this.step(dt, this.r, this.k === 'warlord' ? 2.4 : 0.45);
      s.speed = this.sp;
      this.sync();
      c.update(dt, s);
      return;
    }
    const see = !this.hunting && this.st !== 'siege' ? this.see(dt) : false;
    let sp = 0;
    _d.set(0, 0, 0);
    switch (this.st) {
      case 'cling':
        s.cling = 1;
        if (this.hunting && this.dist < 13 && this.los !== false) {
          this.leap(P.p, false);
          this.st = 'hunt';
        } else if (this.hunting) {
          this.leap(
            _a
              .copy(this.p)
              .setY(0)
              .add(V(Math.sin(this.yaw) * 2, 0, Math.cos(this.yaw) * 2)),
            true
          );
          this.st = 'hunt';
        }
        this.sync();
        c.update(dt, s);
        return;
      case 'idle':
        if (this.feed) s.crouch = 1;
        else sp = wander(this, dt, s, _d);
        break;
      case 'sus':
        this.stT += dt;
        if (see) (this.face(P.p, dt, 3), (this.spot0 = undefined));
        else sp = search(this, dt, s, _d);
        if (this.stT > 11 || this.aw <= 0) {
          this.st = 'idle';
          this.stT = 0;
          this.wp = this.spot0 = this.cast = undefined;
        }
        break;
      case 'hunt':
        sp = this.hunt(dt);
        break;
      case 'siege':
        sp = this.siege(dt);
        break;
    }
    if (this.air) return;
    for (const e of G.foes)
      if (e !== this && !e.dead && !e.air && e.vis) {
        const dx = this.p.x - e.p.x,
          dz = this.p.z - e.p.z,
          d = Math.hypot(dx, dz),
          m = this.r + e.r + 0.12;
        if (d < m && d > 0.001) {
          const big = D.armor || D.heavy, f = (m - d) * ((e.D.armor || e.D.heavy) && !big ? 1 : big && !(e.D.armor || e.D.heavy) ? 0.12 : 0.5);
          this.p.x += (dx / d) * f * Math.min(1, dt * 10);
          this.p.z += (dz / d) * f * Math.min(1, dt * 10);
        }
      }
    if (this.ralliedUntil > G.t) sp *= 1.2;
    if (this.slow > 0) {
      this.slow -= dt;
      sp *= 0.4;
    }
    if (D.tint && W.wet?.(this.p)) sp *= 1.5; // at home in the water
    sp ? this.go(_d, sp, dt, !this.strafe) : this.stop(dt);
    if (this.strafe) {
      this.face(this.strafe, dt);
      s.rel = angDiff(this.yaw, Math.atan2(this.v.x, this.v.z));
    }
    this.strafe = null;
    this.step(dt, this.r, this.k === 'warlord' ? 2.4 : 0.45);
    s.speed = this.sp;
    this.sync();
    c.update(dt, s);
    if (c.step && this.dist < 24) G.a.play(D.armor || D.heavy ? 'heavy' : 'step', this.p);
    if ((this.k === 'warlord' || this.k === 'hangman') && c.step) G.shake = Math.max(G.shake, 0.12);
    this.sync();
    if (Math.random() < dt * 0.05 && this.dist < 26)
      G.a.play({ stalker: 'click', spitter: 'gurgle', screamer: 'weep' }[this.k] || 'growl', this.p);
  }
  leap(to, safe, h = 1.6) {
    const a = this.p.clone(),
      b = V(to.x, 0, to.z),
      d = a.distanceTo(b);
    if (!safe) b.lerp(V(a.x, 0, a.z), Math.min(0.12, 0.7 / d));
    b.y = this.G.W.floor(b.x, b.z, to.y || 0);
    this.air = { a, b, t: 0, d: clamp(d / 13, 0.45, 1.1), h, safe };
    this.face(to, 1, 50);
    this.G.a.play(this.D.boss ? 'roar' : 'alert', this.p);
  }
  path(T, dt) {
    const W = this.G.W;
    _a.copy(this.p);
    _a.y += 0.9;
    _b.copy(T.p);
    _b.y += 0.9;
    this.pt = (this.pt || 0) - dt;
    if (this.pt <= 0) {
      this.pt = 0.25;
      this.clear = W.ray(_a, _b, true) >= 1;
    }
    if (this.clear) _d.subVectors(T.p, this.p).setY(0).normalize();
    else {
      if (!W.dirTo(this.p.x, this.p.z, _d, T.fld, this.p.y)) _d.subVectors(T.p, this.p).setY(0).normalize();
    }
    if (this.hitCol && Math.sin(this.t * 1.3) > 0.2) {
      const x = _d.x;
      _d.x = _d.x * 0.6 - _d.z * 0.8;
      _d.z = _d.z * 0.6 + x * 0.8;
    }
  }
  callHorde(message) {
    this.callT = 1.6;
    this.c.play('roar', { speed: 1.25 });
    this.G.a.play('alert', this.p);
    this.G.ui.toast(message);
    return 0;
  }
  hunt(dt) {
    const G = this.G,
      D = this.D,
      T = this.target(),
      d = dist2(this.p, T.p),
      dy = Math.abs(T.p.y - this.p.y);
    if (this.k === 'warlord') return this.boss(dt, T, d);
    this.path(T, dt);
    if (T.dead || T.down) return 0;
    if (loseTrail(this, T, d, dt, _d)) return 0;
    const plan = this.tracker ? track(this, T, d, dt, _d) : tactics(this, T, d, dt, _d);
    if (plan !== null) return plan;
    if (this.k === 'matriarch') return this.matriarch(dt, T, d);
    if (this.k === 'hangman' && this.hangman(dt, T, d)) return 0;
    if (this.k === 'ferryman' && G.ferrymanMind(this, dt, T, d)) return 0;
    if (this.k === 'spitter') {
      if (this.clear && d > 4.5 && d < 18 && this.cd <= 0 && G.token(this)) return this.windup(T);
      if (d < 6.5 && this.cd > 0 && d > 2.2) {
        this.strafe = T.p;
        _d.multiplyScalar(-1);
        return D.sp * 0.9;
      }
      if (this.clear && d < 11 && this.cd > 0) {
        this.strafe = T.p;
        const x = _d.x, w = Math.sin(this.t * 0.6 + this.home.z) > 0 ? 1 : -1;
        _d.set(-_d.z * w, 0, x * w);
        return D.sp * 0.4;
      }
    }
    if ((this.k === 'brute' || this.k === 'hangman') && this.clear && d > 5 && d < 17 && dy < 1 && this.cd <= 0 && !G.inside(this.p) && G.token(this)) {
      this.rush(T);
      return 0;
    }
    if (this.k === 'screamer' && this.clear && d > 7 && d < 24 && this.cd <= 0 && G.token(this)) {
      return this.callHorde('Screamer • Hit it to silence the call');
    }
    if (
      dy < 1.4 &&
      d < D.reach + (this.k === 'ripper' ? 0.1 : 0) &&
      this.cd <= 0 &&
      G.W.canReach(this.p, T.p) &&
      G.token(this)
    ) {
      this.attack(this.k === 'ripper' ? pick(['clawR', 'clawL']) : pick(D.atk), T);
      return 0;
    }
    if (this.k === 'ripper' && this.clear && d > 2.6 && d < 4.6 && this.cd <= 0 && dy < 1 && G.token(this)) {
      this.attack('lunge', T);
      return 0;
    }
    if ((this.k === 'stalker' || this.k === 'gargoyle') && this.clear && d > 4 && d < 10 && this.cd <= -0.4 && G.token(this)) {
      this.leap(T.p, false);
      return 0;
    }
    if (this.cd > 0 && d < 4 && this.k !== 'thrall') {
      this.strafe = T.p;
      const s = Math.sin(this.t * 0.7 + this.home.x) > 0 ? 1 : -1,
        x = _d.x,
        z = _d.z,
        b = d < 2.7 ? -0.7 : 0.1;
      _d.set(x * b - z * s, 0, z * b + x * s).normalize();
      return D.sp * 0.42;
    }
    if (d < D.reach * 0.72) {
      this.face(T.p, dt);
      return 0;
    }
    if (this.dist > 75 && this.st !== 'siege') {
      this.hunting = false;
      this.st = 'idle';
      this.aw = 0;
    }
    if (this.k === 'chorister' && G.foes.some(e => e !== this && e.k === 'chorister' && !e.dead && dist2(e.p, this.p) < 6)) return D.sp * 1.22;
    return D.sp * (this.k === 'thrall' && d > 9 ? 1.15 : 1);
  }
  /* ---------- special moves ---------- */
  windup(T) {
    this.spitT = this.k === 'matriarch' ? 0.75 : 0.95;
    this.spitAt = T;
    this.c.play('spit', { speed: this.k === 'matriarch' ? 1.25 : 1 });
    this.G.a.play('gurgle', this.p);
    return 0;
  }
  spit(dt, s) {
    const G = this.G,
      T = this.spitAt;
    this.spitT -= dt;
    this.face(T.p, dt, 6);
    this.stop(dt);
    if (this.spitT <= 0) {
      const from = this.c.world('head').add(V(Math.sin(this.yaw) * 0.25, -0.05, Math.cos(this.yaw) * 0.25)),
        n = this.k === 'matriarch' ? 3 + this.phase : 1;
      for (let i = 0; i < n; i++) {
        const a = (i - (n - 1) / 2) * 1.9,
          lead = n === 1 ? 0.35 : 0.1,
          to = V(T.p.x + (T.v?.x || 0) * lead + Math.cos(this.yaw) * a, T.p.y + 0.5, T.p.z + (T.v?.z || 0) * lead - Math.sin(this.yaw) * a);
        G.haz.lob('acid', from, to, { from: this, dmg: this.D.dmg * 0.8, r: 1.35 });
      }
      G.a.play('spit', this.p);
      this.cd = this.D.cd * rand(1, 1.5);
    }
    this.step(dt, this.r);
    this.sync();
    this.c.update(dt, s);
    return true;
  }
  rush(T) {
    this.chg = { t: 0, T, hit: 0 };
    this.c.play('roar', { speed: 1.9 });
    this.G.a.play('bellow', this.p);
  }
  charge(dt, s) {
    const G = this.G,
      C = this.chg,
      c = this.c;
    C.t += dt;
    if (C.t < 0.85) {
      this.face(C.T.p, dt, 5);
      this.stop(dt);
    } else {
      if (!C.d) {
        C.d = V(Math.sin(this.yaw), 0, Math.cos(this.yaw));
        c.act = null;
      }
      this.v.set(C.d.x * 10.5, 0, C.d.z * 10.5);
      s.ram = 1;
      if (c.step) {
        G.shake = Math.max(G.shake, 0.24);
        G.a.play('heavy', this.p);
        G.g.puff(this.p, 6, { c: [0.16, 0.15, 0.14], a: 0.4, sp: 2, s: 0.12, life: 0.7, g: 1, grow: 0.6 });
      }
      for (const q of G.party())
        if (!C.hit && !q.dead && !q.down && q.on !== false && Math.abs(q.p.y - this.p.y) < 1.2 && dist2(q.p, this.p) < this.r + 0.75) {
          const hp = q.hp;
          q.hurt(this.D.dmg * 1.15, this, true);
          if (q.hp < hp) {
            C.hit = 1;
            q.v.addScaledVector(C.d, 9);
            G.a.play('slam', this.p);
          }
        }
    }
    this.hitCol = null;
    this.step(dt, this.r * 0.8);
    const W = this.hitCol;
    if (C.d && W && W.y1 > 1 && C.t > 1) {
      const seg = G.W.segs.find((q) => q.col === W);
      G.shake = 0.5;
      G.a.play('slam', this.p);
      G.g.puff(c.world('chest'), 30, { c: [0.2, 0.18, 0.15], a: 0.5, sp: 5, s: 0.16, life: 0.9, g: 3, grow: 0.5 });
      if (seg) G.hitSeg(seg, 70, this);
      this.chg = null;
      if (this.dead) return;
      this.st1 = this.st === 'siege' ? 'siege' : 'hunt';
      this.st = 'stag';
      this.stT = this.D.boss ? 2.6 : 2.4;
      this.cd = 1;
    } else if (C.t > 2.3 || C.hit) {
      this.chg = null;
      this.cd = 1.4;
    }
    s.speed = this.sp;
    this.sync();
    c.update(dt, s);
  }
  // The Matriarch comes apart into ash and gathers herself somewhere else.
  blink(dt, s) {
    const c = this.c,
      G = this.G;
    this.blinkT += dt;
    const t = this.blinkT,
      D = 0.38;
    this.gone_ = t > D * 0.6 && t < D + 0.45 ? 1 : 0;
    c.u.uDis.value = t < D ? t / D : t < D + 0.45 ? 1 : Math.max(0, 1 - (t - D - 0.45) / 0.3);
    if (Math.random() < dt * 70) G.g.puff(c.world('chest'), 3, { c: [0.05, 0.01, 0.012], a: 0.8, sp: 2.4, s: 0.12, life: 0.7, g: -1, grow: 0.5, j: 0.5 });
    if (t >= D && !this.moved) {
      this.moved = 1;
      const P = this.target(),
        W = G.W;
      let b = null;
      for (let i = 0; i < 14; i++) {
        const a = rand(6.28),
          d = rand(4.5, 8),
          q = V(P.p.x + Math.sin(a) * d, 0, P.p.z + Math.cos(a) * d);
        const o = q.clone();
        W.resolve(q, this.r + 0.1);
        if (q.distanceTo(o) < 0.05 && W.canReach(P.p, q)) {
          b = q;
          break;
        }
      }
      if (b) this.p.copy(b);
      this.yaw = Math.atan2(P.p.x - this.p.x, P.p.z - this.p.z);
      this.v.set(0, 0, 0);
      G.a.play('whisper', this.p);
    }
    this.stop(dt);
    this.sync();
    c.update(dt, s);
    if (t > D + 0.75) {
      this.blinkT = undefined;
      this.gone_ = 0;
      c.u.uDis.value = 0;
      this.cd = 0.1;
      this.after = pick(['lunge', 'spit']);
    }
    return true;
  }
  vanish() {
    this.blinkT = 0;
    this.moved = 0;
    this.atk = null;
    this.c.act = null;
    this.G.a.play('whisper', this.p);
    return 0;
  }
  matriarch(dt, T, d) {
    const G = this.G,
      f = this.hp / this.maxHp;
    if (this.phase < 2 && f < [0.66, 0.33][this.phase]) {
      this.phase++;
      this.c.play('roar');
      this.atk = { n: 'roar', tr: { hit: [9] }, h: 1, T };
      G.a.play('shriek', this.p);
      G.shake = 0.5;
      G.a.play('roar', this.p);
      G.ui.say(G.allies[0].tag, this.phase === 1 ? 'She is waking the ones on the train. Watch the doors!' : 'She is coming apart. Keep at it!');
      for (let i = 0; i < 2 + this.phase; i++) G.addFoe(i === 0 && this.phase > 1 ? 'ripper' : 'thrall', this.home.x - 8 - i * 5, i % 2 ? -5 : 1.6, { hunt: 1 });
      this.blinkCd = 3;
      return 0;
    }
    this.blinkCd = (this.blinkCd ?? 5) - dt;
    if (this.after && this.cd <= 0) {
      const a = this.after;
      this.after = null;
      if (a === 'spit' && this.clear) return this.windup(T);
      if (d < 7) {
        this.attack('lunge', T);
        return 0;
      }
    }
    if (this.blinkCd <= 0) {
      this.blinkCd = rand(5, 8) - this.phase;
      return this.vanish();
    }
    if (this.cd <= 0) {
      if (d < this.D.reach) {
        this.attack(pick(['clawR', 'clawL']), T);
        return 0;
      }
      if (this.clear && d > 6 && Math.random() < dt * 1.6) return this.windup(T);
      if (this.clear && d > 3 && d < 5.5) {
        this.attack('lunge', T);
        return 0;
      }
    }
    if (d < 1.9) {
      this.face(T.p, dt);
      return 0;
    }
    return this.D.sp * (this.cd > 0 && d < 5 ? 0.35 : 1);
  }
  hangman(dt, T, d) {
    const G = this.G;
    if (this.phase < 1 && this.hp < this.maxHp * 0.5) {
      this.phase = 1;
      this.D = { ...this.D, cd: 1.05, sp: 3.8 };
      this.c.play('roar');
      this.atk = { n: 'roar', tr: { hit: [9] }, h: 1, T };
      G.a.play('bellow', this.p);
      G.a.play('roar', this.p);
      G.shake = 0.6;
      G.ui.say(G.allies[1].tag, 'Now he is angry. When he runs, put a wall behind you!');
      for (let i = 0; i < 3; i++) G.addFoe('thrall', -48 + i * 11, -26 - (i % 2) * 28, { hunt: 1 });
      return true;
    }
    return false;
  }
  boss(dt, T, d) {
    const G = this.G,
      f = this.hp / this.maxHp;
    if (this.phase < 2 && f < [0.68, 0.35][this.phase]) {
      this.phase++;
      this.c.play('roar');
      this.atk = { n: 'roar', tr: { hit: [9] }, h: 1, T };
      G.a.play('roar', this.p);
      G.shake = 0.5;
      G.ui.say(
        'INES',
        this.phase === 1 ? 'He is calling them. Watch your back!' : 'He is bleeding. Do not let up!'
      );
      G.bossAdds(this.phase);
      return 0;
    }
    this.path(T, dt);
    if (this.phase && (this.rite = (this.rite ?? 4) - dt) <= 0) {
      // from the second phase on he pulls the blood out of the floor
      this.rite = 8.5 - this.phase * 1.7;
      for (let i = 0; i < 2 + this.phase * 2; i++) {
        const a = i ? rand(6.28) : 0,
          r = i ? rand(2, 5) : 0;
        G.haz.spikes(clamp(G.P.p.x + Math.sin(a) * r, -14, 14), G.P.p.z + Math.cos(a) * r, 26, this, 1.1 + i * 0.16);
      }
      G.a.play('whisper', this.p);
    }
    if (this.cd <= 0) {
      if (d < 5.4) {
        this.attack(pick(this.D.atk), T);
        return 0;
      }
      if (d > 8.5 && Math.random() < dt * 1.4) {
        this.leap(T.p, false, 4.2);
        return 0;
      }
    }
    return d < 3.4 ? (this.face(T.p, dt, 2.5), 0) : this.D.sp * (1 + (1 - f) * 0.45);
  }
  siege(dt) {
    const G = this.G,
      W = G.W,
      D = this.D,
      T = this.target(),
      d = dist2(this.p, T.p),
      ins = G.inside(this.p),
      near = d < (ins ? 11 : 6.5);
    if (this.k === 'spitter' && d > 4 && d < 19 && this.cd <= 0 && G.token(this)) return this.windup(T);
    if (this.k === 'brute' && !ins && this.seg && !this.seg.broken && !this.seg.open && this.cd <= 0 && !this.rammed) {
      const g = this.seg,
        e = Math.abs((this.p.x - g.x) * g.nx + (this.p.z - g.z) * g.nz);
      if (e > 5 && e < 15 && dist2(this.p, g) < 17) {
        this.rammed = 1;
        this.rush({ p: V(this.p.x - g.nx * 9, 0, this.p.z - g.nz * 9) });
        return 0;
      }
    }
    if (this.k === 'screamer' && !ins && d > 7 && d < 24 && this.cd <= 0 && G.token(this)) {
      return this.callHorde('Screamer • Shoot through the wire to interrupt');
    }
    if (near) {
      _a.copy(this.p);
      _a.y += 1;
      _b.copy(T.p);
      _b.y += 1;
      this.pt2 = (this.pt2 || 0) - dt;
      if (this.pt2 <= 0) {
        this.pt2 = 0.3;
        this.cl2 = W.ray(_a, _b, true) >= 1;
      }
      if (this.cl2) return this.hunt(dt);
    }
    const plan = ins ? sabotage(this, dt, _d) : null;
    if (plan !== null) return plan;
    if (ins) {
      const g = W.gen,
        q = V(g.x, 0, g.z);
      if (dist2(this.p, q) < 2.1) {
        if (this.cd <= 0) this.attack(pick(D.atk), { p: q, structure: (n) => G.hitGen(n) });
        this.face(q, dt);
        return 0;
      }
      _d.subVectors(q, this.p).setY(0).normalize();
      // caught between crates: back out along the walkable grid for a moment
      const left = dist2(this.p, q);
      if ((this.wedge = left < (this.best ?? 1e9) - 0.3 ? 0 : (this.wedge || 0) + dt) === 0) this.best = left;
      if (this.wedge > 1.4) {
        if (this.wedge > 3.4) {
          this.wedge = 0;
          this.best = 1e9;
        }
        if (this.wedgeA === undefined || Math.random() < dt * 1.5) this.wedgeA = rand(Math.PI * 2);
        if (!W.dirTo(this.p.x, this.p.z, _d, undefined, this.p.y) || this.wedge < 2.2) _d.set(Math.sin(this.wedgeA), 0, Math.cos(this.wedgeA));
        return D.sp;
      }
      if (this.hitCol) {
        const x = _d.x,
          s = this.home.x > 0 ? 1 : -1;
        _d.x = _d.x * 0.3 - _d.z * s;
        _d.z = _d.z * 0.3 + x * s;
      }
      return D.sp;
    }
    // behind the yard there is only wall: round the side first
    if (this.p.z > 97 && Math.abs(this.p.x) < 23) {
      _d.set(this.p.x < 0 ? -1 : 1, 0, this.hitCol ? 0.6 : 0.05).normalize();
      return D.sp;
    }
    if (!this.seg || (this.t2 = (this.t2 || 0) - dt) <= 0) {
      this.t2 = 3;
      let b = 1e9;
      for (const s of W.segs) {
        const q = dist2(this.p, s) - (s.broken || s.open ? 14 : 0) + rand(3);
        if (q < b) {
          b = q;
          this.seg = s;
        }
      }
      this.off ??= rand(-1, 1);
    }
    const s = this.seg,
      L = s.L * 0.42 * this.off,
      al = Math.abs(s.nx) > 0.5;
    const pass = s.broken || s.open,
      q = V(
        s.x + (al ? 0 : L * (pass ? 0.5 : 1)) + s.nx * (pass ? -3 : 0.3),
        0,
        s.z + (al ? L * (pass ? 0.5 : 1) : 0) + s.nz * (pass ? -3 : 0.3)
      );
    const e = dist2(this.p, q);
    if (!pass) {
      if (this.k === 'stalker' && e < 5.5 && this.cd <= 0) {
        this.leap(V(this.p.x - s.nx * 9, 0, this.p.z - s.nz * 9), true, 4.2);
        return 0;
      }
      if (e < 0.95 + this.r) {
        if (this.cd <= 0) {
          this.attack(pick(D.atk), { p: q, structure: (n) => G.hitSeg(s, n, this) });
        }
        this.face(V(this.p.x - s.nx, 0, this.p.z - s.nz), dt);
        return 0;
      }
    }
    _d.subVectors(q, this.p).setY(0).normalize();
    if (this.hitCol && this.hitCol !== s.col) {
      const x = _d.x,
        k = this.off > 0 ? 1 : -1;
      _d.x = _d.x * 0.5 - _d.z * k;
      _d.z = _d.z * 0.5 + x * k;
    }
    return D.sp * (this.k === 'thrall' ? 1.05 : 0.85);
  }
}
export class Ally extends Body {
  constructor(G, k, x, z) {
    super();
    this.k = k;
    this.who = k;
    this.init(G, HUNTERS[k].model, x, z);
    this.names();
    this.hp = this.max = 150;
    this.on = false;
    this.met = false;
    this.cd = 1;
    this.c.gripL = this.c.gripR = 1;
    this.gun = makeGun(HUNTERS[k].gun);
    G.g.scene.add(this.gun);
    this.r = 0.34;
    this.post = k === 'mara' ? V(-4.5, 0, 69) : V(4.5, 0, 69);
    this.shotT = 0;
    this.wait = V(x, 0, z);
  }
  names() {
    const { name, mid, tag } = HUNTERS[this.who];
    Object.assign(this, { name, mid, tag });
  }
  // `k` is the place this ally waits in; `who` is the hunter found there
  become(who) {
    if (this.who === who) return;
    this.who = who;
    this.names();
    const scene = this.G.g.scene;
    scene.remove(this.c.root, this.gun);
    this.c = new Character(HUNTERS[who].model);
    this.c.live = true;
    this.c.gripL = this.c.gripR = 1;
    this.gun = makeGun(HUNTERS[who].gun);
    scene.add(this.c.root, this.gun);
    this.sync();
  }
  hurt(d) {
    if (this.down || this.G.co?.guest) return;
    this.hp -= this.G.shelter(this.p, d * 0.7);
    this.G.g.blood(this.c.world('chest'), null, 8);
    if (this.hp <= 0) {
      this.down = true;
      this.dT = 30;
      this.hp = 0;
      this.G.ui.say(this.tag, pick(['I am down! Get over here!', 'I can’t stand. Help me!']));
    } else if (!this.c.act) this.c.play('hit');
  }
  up() {
    this.down = false;
    this.hp = this.max * 0.6;
  }
  // between fights: keep an eye on whatever is stirring, or watch their own side of the street
  watch(dt, s, sp, far) {
    const G = this.G,
      P = G.P,
      side = this.k === 'mara' ? 1 : -1;
    this.still = sp ? 0 : (this.still || 0) + dt;
    const sweep = Math.sin(this.t * 0.45 + side * 1.7);
    let threat = null,
      bd = 15;
    for (const e of G.foes)
      if (!e.dead && e.vis && e.aw > 0.2) {
        const d = this.p.distanceTo(e.p);
        if (d < bd) ((bd = d), (threat = e));
      }
    if (threat) return this.face(threat.p, dt, 3);
    if (!this.on && far < 9) return this.face(P.p, dt, 3);
    s.look = sweep * (sp ? 0.25 : 0.65);
    const O = this.order;
    if (O?.k === 'guard' && !sp) this.turn(O.yaw + sweep * 0.5, 2, dt);
    else if (O?.k === 'patrol' || this.rest > 5) !sp && (this.yaw += Math.sin(this.t * 0.31 + side) * 0.35 * dt);
    else if (this.on && this.still > 2.5) this.turn(G.yaw + side * (1.1 + Math.sin(this.t * 0.17) * 0.5), 1.6, dt);
  }
  // two survivors do not stand inside each other
  apart(dt) {
    for (const a of this.G.allies)
      if (a !== this && !a.down) {
        const dx = this.p.x - a.p.x,
          dz = this.p.z - a.p.z,
          d = Math.hypot(dx, dz);
        if (d < 1.15 && d > 0.001) {
          const f = (1.15 - d) * Math.min(1, dt * 10);
          this.p.x += (dx / d) * f;
          this.p.z += (dz / d) * f;
        }
      }
  }
  update(dt) {
    const G = this.G,
      P = G.P,
      W = G.W,
      c = this.c;
    if (G.co?.guest) return G.co.ally(this, dt);
    this.t += dt;
    this.cd -= dt;
    const s = {};
    const far = this.p.distanceTo(P.p);
    c.root.visible = this.gun.visible = far < 70 && this.show !== false;
    if (!c.root.visible && !this.on) return;
    if (this.down) {
      s.down = 1;
      this.stop(dt);
      this.dT -= dt;
      if (this.dT <= 0) {
        this.up();
        G.ui.say(this.tag, 'Still breathing. Keep moving.');
      }
      this.gun.visible = false;
      this.sync();
      c.update(dt, s);
      return;
    }
    this.hp = Math.min(this.max, this.hp + dt * (G.S.night ? 1.2 : 4));
    let T = null,
      bd = 24;
    if (this.on || far < 14)
      for (const e of G.foes) {
        if (e.dead || e.st === 'feign' || !e.vis || !(e.hunting || e.st === 'siege' || e.st === 'stag')) continue;
        const d = this.p.distanceTo(e.p) - (e.st === 'stag' ? -4 : 0) - (e.markT > 0 ? 8 : 0);
        if (d < bd) {
          bd = d;
          T = e;
        }
      }
    if (T) {
      this.lt = (this.lt || 0) - dt;
      if (this.lt <= 0) {
        this.lt = 0.25;
        _a.copy(this.p);
        _a.y += 1.5;
        _b.copy(T.p);
        _b.y += 1.2;
        this.los = W.ray(_a, _b) >= 1;
      }
      if (!this.los) T = null;
    }
    let sp = 0;
    _d.set(0, 0, 0);
    const L = this.lead(),
      job = this.on && !this.holdP && (this.order || !G.S.night || !G.inside(P.p)) ? this.errand(dt, T, L) : null;
    const hold = !this.on || this.holdP || (!this.order && G.S.night && G.inside(P.p));
    const goal = !this.on ? this.wait : this.holdP || (hold ? this.post : null);
    if (job) {
      sp = this.toward(job, _d);
      // far out of everyone's sight there is no need to watch them walk
      if (far > 62 && dist2(this.p, job) > 40) this.p.set(job.x, W.floor(job.x, job.z, 0.5), job.z);
    } else if (goal) {
      const d = dist2(this.p, goal);
      if (d > 1) {
        _d.subVectors(goal, this.p).setY(0).normalize();
        sp = d > 4 ? 4.6 : 2.4;
        if (this.hitCol) {
          const x = _d.x;
          _d.x = _d.x * 0.4 - _d.z;
          _d.z = _d.z * 0.4 + x;
        }
        if (d > 40 && this.on) this.p.copy(goal);
      }
    } else {
      const ly = L === P ? G.yaw : L.yaw,
        d = dist2(this.p, L.p),
        side = this.k === 'mara' ? 1 : -1;
      if (d > 26 || (Math.abs(L.p.y - this.p.y) > 3 && d > 12)) {
        const b = V(L.p.x - Math.sin(ly) * 5 + side, 0, L.p.z - Math.cos(ly) * 5);
        if (!W.blk[Math.floor(b.x - W.nx0) + Math.floor(b.z - W.nz0) * W.nw]) {
          this.p.copy(b);
          this.p.y = W.floor(b.x, b.z, L.p.y);
        }
      }
      const spacing = L === P && G.S.corruption >= 75 ? 6 : 3.6;
      if (d > spacing || (d > spacing - 1 && L.sp > 2)) {
        _a.copy(this.p);
        _a.y += 0.8;
        _b.copy(L.p);
        _b.y += 0.8;
        if (W.ray(_a, _b, true) >= 1)
          _d.set(
            L.p.x - this.p.x + Math.cos(ly) * side * 1.4,
            0,
            L.p.z - this.p.z - Math.sin(ly) * side * 1.4
          ).normalize();
        else if (L === P) W.dirTo(this.p.x, this.p.z, _d, undefined, this.p.y);
        else this.toward(L.p, _d);
        sp = d > 7 ? 5.6 : L.crouch > 0.5 ? 1.9 : Math.max(2.6, L.sp);
      } else if (d < 1.1) {
        _d.subVectors(this.p, L.p).setY(0).normalize();
        sp = 1.5;
      }
    }
    s.crouch = !job && !G.S.night && L.crouch > 0.5 && !T ? 1 : 0;
    if (T) {
      sp *= 0.6;
      const mel = this.p.distanceTo(T.p) < (T.D.heavy ? 5 : 1.9);
      sp ? this.go(_d, sp, dt, false) : this.stop(dt);
      this.face(T.p, dt, 9);
      s.aim = 1;
      if (mel && !T.D.armor) {
        _d.subVectors(this.p, T.p).setY(0).normalize();
        this.go(_d, 2.6, dt, false);
      }
      _a.copy(this.p);
      _a.y += 1.45;
      const q = T.c.world('chest', _b);
      s.pitch = Math.atan2(q.y - _a.y, dist2(q, _a));
      s.rel = angDiff(this.yaw, Math.atan2(this.v.x, this.v.z));
      if (
        this.cd <= 0 &&
        Math.abs(angDiff(this.yaw, Math.atan2(T.p.x - this.p.x, T.p.z - this.p.z))) < 0.25
      ) {
        const sg = HUNTERS[this.who].gun === 'shotgun';
        this.cd = sg ? rand(1.2, 1.7) : rand(0.45, 0.8);
        if (!sg || bd < 13) {
          this.shots = (this.shots || 0) + 1;
          G.a.play(sg ? 'shotgun' : 'carbine', this.p);
          const dir = V().subVectors(q, _a).normalize();
          G.muzzle(this.gun, dir);
          if (Math.random() < 0.82)
            T.hurt((sg ? 30 * clamp(1.3 - bd / 14, 0.3, 1) : 13) * trust(G.S), {
              type: 'gun',
              dir,
              at: q.clone(),
              ally: 1,
              head: Math.random() < 0.15
            });
          this.kick = 1;
        }
      }
    } else {
      sp ? this.go(_d, sp, dt, true, 9) : this.stop(dt);
      this.watch(dt, s, sp, far);
    }
    this.apart(dt);
    this.step(dt, this.r);
    s.speed = this.sp;
    this.sync();
    c.update(dt, s);
    // raise and lower the gun instead of snapping it up
    this.low = damp(this.low ?? 0.5, T ? 0 : 0.5, 10, dt);
    this.gp = damp(this.gp ?? -0.55, T ? s.pitch : -0.55, 12, dt);
    G.holdGun(this, this.gp, this.low < 0.01 ? 0 : this.low);
  }
}
Object.assign(Ally.prototype, errands);

// Someone who stands in the safehouse and talks.
export class Npc extends Body {
  constructor(G, k, x, z, yaw) {
    super();
    this.k = k;
    this.init(G, k, x, z);
    this.yaw = this.y0 = yaw;
    this.name = 'Ines';
  }
  update(dt) {
    const far = this.p.distanceTo(this.G.P.p);
    this.c.root.visible = far < 46 && !this.hide;
    if (!this.c.root.visible) return;
    if (far < 4.5) this.face(this.G.P.p, dt, 2.4);
    else this.yaw = turnTo(this.yaw, this.y0, 1.5 * dt);
    this.t = (this.t || 0) + dt;
    const look = far < 8 ? clamp(angDiff(this.yaw, Math.atan2(this.G.P.p.x - this.p.x, this.G.P.p.z - this.p.z)), -0.8, 0.8) : Math.sin(this.t * 0.35) * 0.55;
    this.sync();
    this.c.update(dt, { speed: 0, look, down: this.kneel ? 1 : 0 });
  }
}
