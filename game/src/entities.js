import * as THREE from 'three';
import { V, clamp, damp, turnTo, angDiff, rand, pick, dist2, smooth } from './util.js';
import { Character, makeGun, TRACKS } from './characters.js';
import { FOES } from './data.js';
const _a = V(),
  _b = V(),
  _d = V();
class Body {
  init(G, kind, x, z, scale = 1) {
    this.G = G;
    this.p = V(x, 0, z);
    this.c = new Character(kind, scale);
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
  }
  go(dir, speed, dt, face = true, turn = 7) {
    speed *= this.buff || 1;
    const k = 1 - Math.exp(-9 * dt);
    this.v.x += (dir.x * speed - this.v.x) * k;
    this.v.z += (dir.z * speed - this.v.z) * k;
    if (face && speed > 0.1 && (dir.x || dir.z))
      this.yaw = turnTo(this.yaw, Math.atan2(dir.x, dir.z), turn * dt);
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
    this.yaw = turnTo(this.yaw, Math.atan2(q.x - this.p.x, q.z - this.p.z), turn * dt);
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
    this.init(G, k, x, z, (D.scale || 1) * (k === 'warlord' ? 1 : rand(0.95, 1.05)));
    this.callT = this.healthT = this.fl = 0;
    this.hp = this.maxHp = D.hp * (o.hpx || 1);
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
      bd = G.P.dead ? 1e9 : dist2(this.p, G.P.p) * 0.8 + Math.abs(G.P.p.y - this.p.y) * 2;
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
      this.G.a.play(this.k === 'stalker' ? 'click' : this.k === 'knight' ? 'knight' : 'alert', this.p);
      for (const e of this.G.foes)
        if (e !== this && !e.dead && !e.hunting && dist2(e.p, this.p) < 11)
          ((e.aw = Math.max(e.aw, 0.7)), (e.wp = this.G.P.p.clone()), e.st === 'idle' && (e.st = 'sus'));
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
    }
  }
  see(dt) {
    const G = this.G,
      P = G.P,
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
    const sees = !P.dead && this.los && d < R && (an < 1.05 || (d < 1.4 && P.crouch < 0.5));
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
  strike(n, T) {
    const G = this.G,
      D = this.D;
    if (n === 'slam') {
      this.shock(7.5, D.dmg);
      return;
    }
    G.a.play('swing', this.p);
    if (T.structure) {
      T.structure(D.dmg * (this.k === 'thrall' ? 0.9 : 0.75));
      return;
    }
    const re = D.reach * (n === 'lunge' ? 1.2 : 1) + 0.3;
    for (const q of [G.P, ...G.allies]) {
      if (q.dead || q.down || q.on === false) continue;
      const d = dist2(this.p, q.p);
      if (
        d < re &&
        G.W.canReach(this.p, q.p) &&
        Math.abs(q.p.y - this.p.y) < 1.6 &&
        Math.abs(angDiff(this.yaw, Math.atan2(q.p.x - this.p.x, q.p.z - this.p.z))) < (D.armor ? 1.25 : 0.85)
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
    for (const q of [G.P, ...G.allies])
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
    const G = this.G,
      D = this.D;
    this.healthT = 1.65;
    if (this.callT > 0 && o.type !== 'burn') {
      this.callT = 0;
      this.cd = 4;
      this.c.act = null;
      G.ui.toast('Call interrupted');
    }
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
    this.hp -= d;
    this.c.u.uFlash.value.setRGB(...(this.k === 'warlord' ? [0.035, 0.005, 0.003] : [0.16, 0.02, 0.01]));
    this.fl = 0.12;
    if (o.type !== 'burn') {
      this.poise -= (o.poise || d) * (m < 1 ? 0.7 : 1);
      if (m === 1 || Math.random() < 0.4) {
        G.a.play('flesh', this.p);
        G.g.blood(o.at || this.c.world('chest'), o.dir, o.big ? 34 : 16);
      }
    }
    if (!this.hunting && this.st !== 'siege') this.alert();
    if (this.hp <= 0) return this.die(o);
    if (o.type !== 'burn') this.c.jolt(o.big ? 1.1 : 0.6, rand(-1, 1));
    if (this.poise <= 0 && this.st !== 'stag' && !this.air) {
      this.poise = D.poise;
      this.st1 = this.st === 'siege' ? 'siege' : 'hunt';
      this.st = 'stag';
      this.stT = this.k === 'warlord' ? 3.2 : D.armor ? 2.8 : 2;
      this.atk = null;
      this.c.act = null;
    } else if (!D.armor && o.type !== 'burn' && !this.atk) {
      this.c.play('hit');
      this.v.addScaledVector(o.dir || V(), 2.2);
    } else if (!D.armor && o.type === 'axe' && this.atk && (d > 60 || Math.random() < 0.3)) {
      this.atk = null;
      this.c.play('hit');
      this.cd = 0.7;
    }
  }
  die(o = {}) {
    const G = this.G;
    this.dead = true;
    this.dt = 0;
    this.atk = null;
    this.c.act = null;
    this.c.fallDir = o.dir && Math.cos(Math.atan2(o.dir.x, o.dir.z) - this.yaw) > 0 ? -1 : 1;
    if (o.dir) this.v.copy(o.dir).multiplyScalar(this.D.armor ? 1 : 3);
    this.v.y = 0;
    G.a.play(this.k === 'warlord' ? 'roar' : 'die', this.p);
    G.killed(this, o);
  }
  update(dt) {
    const G = this.G,
      P = G.P,
      W = G.W,
      D = this.D,
      c = this.c;
    this.healthT -= dt;
    this.buff = G.director?.enemyBuff() || 1;
    this.t += dt;
    this.dist = this.p.distanceTo(P.p);
    if (this.fl > 0 && (this.fl -= dt) <= 0) c.u.uFlash.value.setRGB(0, 0, 0);
    if (this.dead) {
      this.dt += dt;
      this.stop(dt * 0.5);
      this.step(dt, this.r * 0.5);
      c.update(dt, { dead: 1 });
      const k = this.k === 'warlord' ? 3.5 : 1.5,
        s = this.k === 'warlord' ? 2 : 0.9;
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
        if (this.k === 'warlord') this.shock(6.5, D.dmg * 0.9);
        else {
          G.a.play('step', this.p);
          if (!A.safe)
            for (const q of [P, ...G.allies])
              if (!q.dead && !q.down && q.on !== false && this.p.distanceTo(q.p) < 1.7) {
                q.hurt(D.dmg * 1.3, this);
                break;
              }
        }
      }
      c.update(dt, s);
      this.sync();
      return;
    }
    if (this.locked) {
      this.stop(dt);
      s.stag = 1;
      c.update(dt, s);
      this.sync();
      return;
    }
    if (this.st === 'stag') {
      this.stT -= dt;
      this.stop(dt);
      this.step(dt, this.r);
      s.stag = 1;
      if (this.stT <= 0) {
        this.st = this.st1 || 'hunt';
        this.cd = 0.4;
      }
      c.update(dt, s);
      this.sync();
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
      c.update(dt, s);
      this.sync();
      return;
    }
    if (this.atk) {
      const A = this.atk,
        a = c.act,
        T = A.T;
      if (!a || a.n !== A.n) {
        this.atk = null;
        this.cd = D.cd * rand(0.7, 1.3);
      } else {
        const h = A.tr.hit[0];
        if (a.t < h - 0.12) this.face(T.p, dt, D.armor ? 2.6 : 5);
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
      c.update(dt, s);
      this.sync();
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
        c.update(dt, s);
        this.sync();
        return;
      case 'idle':
        if (this.feed) {
          s.crouch = 1;
          break;
        }
        this.stT -= dt;
        if (this.stT <= 0) {
          this.stT = rand(3, 8);
          this.wp = Math.random() < 0.6 ? V(this.home.x + rand(-5, 5), 0, this.home.z + rand(-5, 5)) : null;
        }
        if (this.wp && dist2(this.p, this.wp) > 0.6) {
          _d.subVectors(this.wp, this.p).setY(0).normalize();
          sp = D.armor ? 1.1 : 0.8;
          if (this.hitCol) this.wp = null;
        }
        break;
      case 'sus':
        this.stT += dt;
        if (see) this.face(P.p, dt, 3);
        else if (this.wp && dist2(this.p, this.wp) > 1 && this.stT > 0.7) {
          _d.subVectors(this.wp, this.p).setY(0).normalize();
          sp = D.sp * 0.5;
          if (this.hitCol) {
            this.stT += dt * 4;
          }
        }
        if (this.stT > 9 || this.aw <= 0) {
          this.st = 'idle';
          this.stT = 0;
          this.wp = null;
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
          const f = (m - d) * (e.D.armor && !D.armor ? 1 : 0.5);
          this.p.x += (dx / d) * f * Math.min(1, dt * 10);
          this.p.z += (dz / d) * f * Math.min(1, dt * 10);
        }
      }
    if (this.ralliedUntil > G.t) sp *= 1.2;
    if (this.slow > 0) {
      this.slow -= dt;
      sp *= 0.4;
    }
    sp ? this.go(_d, sp, dt, !this.strafe) : this.stop(dt);
    if (this.strafe) {
      this.face(this.strafe, dt);
      s.rel = angDiff(this.yaw, Math.atan2(this.v.x, this.v.z));
    }
    this.strafe = null;
    this.step(dt, this.r, this.k === 'warlord' ? 2.4 : 0.45);
    s.speed = this.sp;
    c.update(dt, s);
    if (c.step && this.dist < 24) G.a.play(D.armor ? 'heavy' : 'step', this.p);
    if (this.k === 'warlord' && c.step) G.shake = Math.max(G.shake, 0.12);
    this.sync();
    if (Math.random() < dt * 0.05 && this.dist < 26)
      G.a.play(this.k === 'stalker' ? 'click' : 'growl', this.p);
  }
  leap(to, safe, h = 1.6) {
    const a = this.p.clone(),
      b = V(to.x, 0, to.z),
      d = a.distanceTo(b);
    if (!safe) b.lerp(V(a.x, 0, a.z), Math.min(0.12, 0.7 / d));
    b.y = this.G.W.floor(b.x, b.z, to.y || 0);
    this.air = { a, b, t: 0, d: clamp(d / 13, 0.45, 1.1), h, safe };
    this.face(to, 1, 50);
    this.G.a.play(this.k === 'warlord' ? 'roar' : 'alert', this.p);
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
      if (!W.dirTo(this.p.x, this.p.z, _d)) _d.subVectors(T.p, this.p).setY(0).normalize();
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
    if (T === G.P && G.P.dead) return 0;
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
    if (this.k === 'stalker' && this.clear && d > 4 && d < 10 && this.cd <= -0.4 && G.token(this)) {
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
    return D.sp * (this.k === 'thrall' && d > 9 ? 1.15 : 1);
  }
  boss(dt, T, d) {
    const G = this.G,
      f = this.hp / this.D.hp;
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
    if (ins) {
      const g = W.gen,
        q = V(g.x, 0, g.z);
      if (dist2(this.p, q) < 2.1) {
        if (this.cd <= 0) this.attack(pick(D.atk), { p: q, structure: (n) => G.hitGen(n) });
        this.face(q, dt);
        return 0;
      }
      _d.subVectors(q, this.p).setY(0).normalize();
      if (this.hitCol) {
        const x = _d.x,
          s = this.home.x > 0 ? 1 : -1;
        _d.x = _d.x * 0.3 - _d.z * s;
        _d.z = _d.z * 0.3 + x * s;
      }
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
    this.name = k === 'mara' ? 'Mara' : 'Cole';
    this.init(G, k, x, z);
    this.hp = this.max = 150;
    this.on = false;
    this.met = false;
    this.cd = 1;
    this.c.gripL = this.c.gripR = 1;
    this.gun = makeGun(k === 'mara' ? 'carbine' : 'shotgun');
    G.g.scene.add(this.gun);
    this.r = 0.34;
    this.post = k === 'mara' ? V(-4.5, 0, 69) : V(4.5, 0, 69);
    this.shotT = 0;
    this.wait = V(x, 0, z);
  }
  hurt(d) {
    if (this.down) return;
    this.hp -= d * 0.7;
    this.G.g.blood(this.c.world('chest'), null, 8);
    if (this.hp <= 0) {
      this.down = true;
      this.dT = 30;
      this.hp = 0;
      this.G.ui.say(this.name.toUpperCase(), pick(['I am down! Get over here!', 'I can’t stand. Help me!']));
    } else if (!this.c.act) this.c.play('hit');
  }
  up() {
    this.down = false;
    this.hp = this.max * 0.6;
  }
  update(dt) {
    const G = this.G,
      P = G.P,
      W = G.W,
      c = this.c;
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
        G.ui.say(this.name.toUpperCase(), 'Still breathing. Keep moving.');
      }
      this.gun.visible = false;
      c.update(dt, s);
      this.sync();
      return;
    }
    this.hp = Math.min(this.max, this.hp + dt * (G.S.night ? 1.2 : 4));
    let T = null,
      bd = 24;
    if (this.on || far < 14)
      for (const e of G.foes) {
        if (e.dead || !e.vis || !(e.hunting || e.st === 'siege' || e.st === 'stag')) continue;
        const d = this.p.distanceTo(e.p) - (e.st === 'stag' ? -4 : 0);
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
    const hold = !this.on || this.holdP || (G.S.night && G.inside(P.p));
    const goal = !this.on ? this.wait : this.holdP || (hold ? this.post : null);
    if (goal) {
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
      const d = dist2(this.p, P.p),
        side = this.k === 'mara' ? 1 : -1;
      if (d > 26 || (Math.abs(P.p.y - this.p.y) > 3 && d > 12)) {
        const b = V(P.p.x - Math.sin(G.yaw) * 5 + side, 0, P.p.z - Math.cos(G.yaw) * 5);
        if (!W.blk[Math.floor(b.x - W.nx0) + Math.floor(b.z - W.nz0) * W.nw]) {
          this.p.copy(b);
          this.p.y = W.floor(b.x, b.z, P.p.y);
        }
      }
      if (d > 3.6 || (d > 2.6 && P.sp > 2)) {
        _a.copy(this.p);
        _a.y += 0.8;
        _b.copy(P.p);
        _b.y += 0.8;
        if (W.ray(_a, _b, true) >= 1)
          _d.set(
            P.p.x - this.p.x + Math.cos(G.yaw) * side * 1.4,
            0,
            P.p.z - this.p.z - Math.sin(G.yaw) * side * 1.4
          ).normalize();
        else W.dirTo(this.p.x, this.p.z, _d);
        sp = d > 7 ? 5.6 : P.crouch > 0.5 ? 1.9 : Math.max(2.6, P.sp);
      } else if (d < 1.1) {
        _d.subVectors(this.p, P.p).setY(0).normalize();
        sp = 1.5;
      }
    }
    s.crouch = !G.S.night && P.crouch > 0.5 && !T ? 1 : 0;
    if (T) {
      sp *= 0.6;
      const mel = this.p.distanceTo(T.p) < 1.9;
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
        const sg = this.k === 'cole';
        this.cd = sg ? rand(1.2, 1.7) : rand(0.45, 0.8);
        if (!sg || bd < 13) {
          G.a.play(sg ? 'shotgun' : 'carbine', this.p);
          const dir = V().subVectors(q, _a).normalize();
          G.muzzle(this.gun, dir);
          if (Math.random() < 0.82)
            T.hurt(sg ? 30 * clamp(1.3 - bd / 14, 0.3, 1) : 13, {
              type: 'gun',
              dir,
              at: q.clone(),
              ally: 1,
              head: Math.random() < 0.15
            });
          this.kick = 1;
        }
      }
    } else sp ? this.go(_d, sp, dt, true, 9) : this.stop(dt);
    if (!this.on && !T && far < 9) this.face(P.p, dt, 3);
    this.step(dt, this.r);
    s.speed = this.sp;
    c.update(dt, s);
    this.sync();
    G.holdGun(this, T ? s.pitch : -0.55, T ? 0 : 0.5);
  }
}
