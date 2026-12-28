// Power-ups in survival: vampires drop them now and then, and walking over one takes it. Mixed into Game.
// The host decides what drops and who took it; every machine plays the effect for its own hunter.
import * as THREE from 'three';
import { V, rand, clamp, dist2 } from './util.js';
import { GUNS, POWERS, pickPower } from './data.js';
import { makeGun } from './characters.js';

const LIFE = 28,
  _p = new THREE.Vector3();
let look;
function looks() {
  if (look) return look;
  const col = new THREE.CylinderGeometry(0.2, 0.46, 4.6, 20, 1, true).translate(0, 2.3, 0),
    y = col.attributes.position,
    c = new Float32Array(y.count * 3);
  for (let i = 0; i < y.count; i++) c.fill(Math.pow(1 - y.getY(i) / 4.6, 1.8), i * 3, i * 3 + 3);
  col.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return (look = { col, ring: new THREE.RingGeometry(0.62, 0.74, 32).rotateX(-Math.PI / 2), badge: {}, light: {} });
}
function badge(k) {
  const L = looks();
  if (L.badge[k]) return L.badge[k];
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d'),
    tone = '#' + POWERS[k].c.toString(16).padStart(6, '0');
  x.beginPath();
  x.arc(64, 64, 58, 0, 7);
  x.fillStyle = 'rgba(10,12,16,.88)';
  x.fill();
  x.lineWidth = 7;
  x.strokeStyle = tone;
  x.stroke();
  x.translate(28, 28);
  x.scale(3, 3);
  x.fillStyle = tone;
  x.fill(new Path2D(POWERS[k].i), 'evenodd');
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = 'srgb';
  return (L.badge[k] = new THREE.SpriteMaterial({ map: t, depthWrite: false, depthTest: false, toneMapped: false, fog: false }));
}
function model(k) {
  const L = looks(),
    g = new THREE.Group(),
    m = (L.light[k] ||= new THREE.MeshBasicMaterial({ color: new THREE.Color(POWERS[k].c).multiplyScalar(0.42), vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })),
    r = (L.light[k + '_'] ||= new THREE.MeshBasicMaterial({ color: new THREE.Color(POWERS[k].c).multiplyScalar(1.6), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })),
    ring = new THREE.Mesh(L.ring, r),
    s = new THREE.Sprite(badge(k));
  ring.position.y = 0.04;
  s.position.y = POWERS[k].gun ? 1.55 : 1.05;
  s.scale.setScalar(0.62);
  s.renderOrder = 9;
  g.add(new THREE.Mesh(L.col, m), ring, s);
  if (POWERS[k].gun) {
    const w = (g.userData.w = makeGun(k));
    w.position.y = 0.9;
    w.scale.setScalar(1.25);
    g.add(w);
  }
  return g;
}

export const powers = {
  clearPowers() {
    for (const q of this.gifts || []) this.g.scene.remove(q.m);
    this.gifts = [];
    this.giftN = this.giftN || 0;
    this.dry = 0;
    this.sun = null;
    this.sunT = 0;
    this.P.power = null;
    this.P.pow = {};
  },
  pow(k) {
    return (this.P.pow?.[k] || 0) > 0;
  },
  // host: a vampire has fallen
  rollPower(e) {
    if (this.S.mode !== 'hold' || this.co?.guest) return;
    this.dry++;
    if (this.gifts.length > 1 || Math.random() > clamp((this.dry - 5) * 0.012, 0, 0.3)) return;
    this.dry = 0;
    const W = this.W,
      hurt = W.segs.some((s) => s.broken || s.hp < s.max * 0.6) || W.gen.hp < W.gen.max * 0.7;
    this.lastGift = pickPower(Math.random(), this.lastGift, hurt);
    this.dropPower(this.lastGift, e.p);
  },
  dropPower(k, from) {
    const a = [from.x, from.y || 0, from.z],
      b = this.giftSpot(from),
      id = ++this.giftN;
    this.co?.send({ t: 'pw', id, k, a, b });
    this.addPower(id, k, a, b);
  },
  // where it comes to rest: somewhere you can walk to, and inside the wire if that is where you are
  giftSpot(p) {
    const W = this.W,
      home = this.inside(this.nearest(p).p) && !this.inside(p),
      x0 = home ? clamp(p.x, -15, 15) : p.x,
      z0 = home ? clamp(p.z, 66, 94) : p.z;
    for (let r = 0; r < 7; r += 0.6)
      for (let i = 0; i < 9; i++) {
        const t = rand(6.283),
          x = x0 + Math.cos(t) * r,
          z = z0 + Math.sin(t) * r;
        if (home && !this.inside(V(x, 0, z))) continue;
        if (!W.blk[Math.floor(x - W.nx0) + Math.floor(z - W.nz0) * W.nw]) return [x, z];
      }
    return home ? [0, 74] : [p.x, p.z];
  },
  addPower(id, k, a, b) {
    const m = model(k);
    m.position.set(...a);
    this.g.scene.add(m);
    this.gifts.push({ id, k, m, a, b, t: 0 });
    this.a.play('powerDrop', V(b[0], 1, b[1]));
    if (!this.giftHint) {
      this.giftHint = 1;
      this.ui.hint('A power-up has dropped. Walk into the light to take it before it fades.', 9);
    }
  },
  // host: the first hunter to reach it has it
  givePower(id, by) {
    const q = this.gifts.find((o) => o.id === id);
    if (!q) return;
    this.co?.send({ t: 'took', id, k: q.k, by });
    this.tookPower(id, q.k, by);
  },
  // id -1: not from the ground, so nobody else hears of it
  tookPower(id, k, by) {
    const P = this.P,
      D = POWERS[k],
      mine = by === (this.co?.id || 0),
      mate = mine ? null : this.co?.mate(by),
      q = this.gifts.find((o) => o.id === id);
    if (q) {
      this.g.scene.remove(q.m);
      this.gifts = this.gifts.filter((o) => o !== q);
      this.g.puff(q.m.position.clone().setY(1), 40, { c: new THREE.Color(D.c).multiplyScalar(2).toArray(), a: 0, sp: 5, s: 0.03, life: 0.8, g: 1 });
    }
    this.a.play('power');
    this.ui.news(D.name);
    this.ui.toast(mate ? `${mate.label} took ${D.name}` : D.d);
    if (D.gun) {
      if (!mine || P.down || P.dead) return;
      if (!GUNS[P.gun].power) P.oldGun = P.gun;
      P.power = { k, t: D.t };
      P.gun = k;
      P.reT = 0;
      return;
    }
    if (D.t && !P.dead) P.pow[k] = D.t;
    if (k === 'heart' && !P.dead) {
      this.co?.up(1);
      P.hp = P.max;
    } else if (k === 'supplies') this.resupply();
    else if (k === 'mend' && !this.co?.guest) {
      for (const s of this.W.segs) {
        if (s.broken) this.mend(s);
        s.hp = s.max;
      }
      this.W.gen.hp = this.W.gen.max;
    } else if (k === 'daybreak') {
      const at = mate ? mate.p : P.p;
      this.sun = { p: at.clone(), r: 0, by, hit: new Set() };
      this.sunT = 1;
      this.shake = 0.5;
      this.g.shockwave(at, 0xffd27a, 1.6);
      this.a.play('purge', at);
    }
  },
  resupply() {
    const got = { medkit: 1, purge: 1, bottle: 1 };
    for (const [g, n] of [['shotgun', 10], ['carbine', 40], ['crossbow', 6]]) if (this.owns(g)) got[GUNS[g].ammo] = n;
    for (const k in got) {
      // what does not fit in the satchel goes to the stash
      const l = this.give(k, got[k], 1);
      if (l > 0) this.S.stash[k] = (this.S.stash[k] || 0) + l;
    }
  },
  endPower() {
    const P = this.P;
    if (!P.power) return;
    if (P.gun === P.power.k) P.gun = this.owns(P.oldGun) && !GUNS[P.oldGun].power ? P.oldGun : this.owns('shotgun') ? 'shotgun' : 'carbine';
    P.power = null;
    P.aim = Math.min(P.aim, 0.4);
    this.a.play('powerEnd');
  },
  powersTick(dt) {
    const P = this.P;
    for (const k in P.pow) if (P.pow[k] > 0 && (P.pow[k] -= dt) <= 0) this.a.play('powerEnd');
    if (P.power && ((P.power.t -= dt) <= 0 || P.down || P.dead)) this.endPower();
    if (P.power) this.guns[P.power.k].userData.spin?.rotateZ((this.md ? 26 : 3) * dt);
    if (this.pow('speed') && P.sp > 4 && Math.random() < dt * 40) this.g.puff(_p.copy(P.p).setY(rand(0.2, 1.4)), 1, { c: [0.5, 1.5, 2.2], a: 0, sp: 0.3, s: 0.02, life: 0.45, g: 0 });
    for (const q of this.gifts) {
      q.t += dt;
      const f = Math.min(1, q.t / 0.75);
      q.m.position.set(q.a[0] + (q.b[0] - q.a[0]) * f, q.a[1] * (1 - f) + Math.sin(f * Math.PI) * 3.4, q.a[2] + (q.b[1] - q.a[2]) * f);
      if (q.m.userData.w) q.m.userData.w.rotation.y += dt * 1.5;
      // the last few seconds flicker
      q.m.visible = q.t < LIFE - 7 || Math.sin(q.t * (q.t > LIFE - 3 ? 26 : 13)) > -0.35;
      if (f === 1 && !P.dead && !P.down && dist2(q.m.position, P.p) < 1.5 && !(q.ask > this.t)) {
        if (this.co?.guest) {
          q.ask = this.t + 1;
          this.co.send({ t: 'take', id: q.id });
        } else {
          this.givePower(q.id, this.co?.id || 0);
          break;
        }
      }
      if (q.t > LIFE) {
        this.g.scene.remove(q.m);
        q.x = 1;
      }
    }
    this.gifts = this.gifts.filter((q) => !q.x);
    this.sunT = Math.max(0, this.sunT - dt * 0.7);
    const s = this.sun;
    if (!s) return;
    // daylight rolls outward and burns whatever it passes
    s.r += dt * 42;
    this.g.flash.position.copy(s.p).setY(3);
    this.g.flash.intensity = 90 * this.sunT;
    for (const e of [...this.foes])
      if (!e.dead && !s.hit.has(e) && dist2(e.p, s.p) < s.r) {
        s.hit.add(e);
        this.g.puff(_p.copy(e.p).setY(e.p.y + 1), 14, { c: [3, 1.9, 0.7], a: 0, sp: 3, up: 2, s: 0.06, life: 0.7, g: -2 });
        if (!this.co?.guest) e.hurt(e.D.boss ? 300 : 460, { type: 'sun', by: s.by, poise: 400, dir: V(e.p.x - s.p.x, 0, e.p.z - s.p.z).normalize() });
      }
    if (s.r > 75) this.sun = null;
  },
  // the flamethrower: a cone of fire that also sets alight whatever it touches
  flame(o, d) {
    const P = this.P,
      m = this.flames(this.guns.flamer, d),
      flat = Math.hypot(d.x, d.z) || 1;
    this.noise(GUNS.flamer.noise);
    if ((P.lick = (P.lick || 0) + 1) % 2) return;
    this.co?.send({ t: 'shot', id: this.co.id, g: Object.keys(GUNS).indexOf('flamer'), d: d.toArray(), s: 0 });
    this.co?.guest ? this.horde.aimed(o, d, 1) : this.horde.near(_p.copy(P.p).add(V((d.x / flat) * 5.5, 0, (d.z / flat) * 5.5)), 2.6);
    const pr = this.props.ray(o, d, 9);
    if (pr) this.props.hit(pr.p, 14, 'gun');
    for (const e of [...this.foes]) {
      if (e.dead || !e.vis) continue;
      const x = e.p.x - P.p.x,
        z = e.p.z - P.p.z,
        l = Math.hypot(x, z),
        f = (x * d.x + z * d.z) / flat;
      if (l > 9.5 || f < 0 || Math.abs(x * d.z - z * d.x) / flat > 0.45 + e.r + l * 0.17) continue;
      if (Math.abs(e.p.y + 1 - (m.y + (d.y / flat) * l)) > 2.2 || this.W.ray(_p.copy(P.p).setY(P.p.y + 1.2), V(e.p.x, e.p.y + 1.1, e.p.z), true) < 0.97) continue;
      if (!(e.fireT > 1)) e.fireT = 3;
      e.hurt((l < 4 ? 26 : 19) * this.gunDmg(), { type: 'fire', poise: 13, dir: V(x / (l || 1), 0, z / (l || 1)) });
      this.hitT = 0.12;
      this.hitKind = e.dead ? 'kill' : 'hit';
    }
  },
  flames(gun, d) {
    gun.updateMatrixWorld(true);
    const m = V(0, 0.02, gun.userData.muzzle).applyMatrix4(gun.matrixWorld);
    this.g.flash.position.copy(m).addScaledVector(d, 2.5);
    this.g.flash.intensity = 20;
    this.muT = 0.09;
    this.g.puff(m, 7, { c: [3, 0.95, 0.16], a: 0, dir: d, sp: 15, up: 0.03, sprd: 0.12, s: 0.1, life: 0.55, g: -3, grow: 1.1, j: 0.03 });
    this.g.puff(m, 1, { c: [0.08, 0.07, 0.07], a: 0.35, dir: d, sp: 9, up: 0.12, sprd: 0.2, s: 0.2, life: 1, g: -3, grow: 1 });
    return m;
  }
};
