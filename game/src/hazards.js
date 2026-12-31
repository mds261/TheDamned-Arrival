// Things in the air and on the ground that hurt: acid, fire, bolts, and strikes that announce themselves.
import * as THREE from 'three';
import { V, clamp, rand, dist2 } from './util.js';
import { U } from './gfx.js';

const KIND = {
  acid: { col: [0.5, 1.1, 0.12], tick: 7, light: 0x8ae020, power: 12 },
  fire: { col: [3, 0.9, 0.16], tick: 34, light: 0xff7a2a, power: 46 },
  warn: { col: [2.4, 0.1, 0.06] }
};
const disc = new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2);
const poolMaterial = (kind) =>
  new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    uniforms: {
      uT: U.uT,
      uNoise: U.uNoise,
      uCol: { value: new THREE.Vector3(...KIND[kind].col) },
      uK: { value: 0 },
      uA: { value: 0 }
    },
    vertexShader:
      'varying vec2 u; varying vec3 w; void main(){ u=position.xz; vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }',
    fragmentShader:
      `uniform float uT,uK,uA; uniform vec3 uCol; uniform sampler2D uNoise; varying vec2 u; varying vec3 w; void main(){
      float d=length(u), n=texture2D(uNoise,w.xz*.31+vec2(uT*.05,0.)).r, m=texture2D(uNoise,w.xz*.83-vec2(0.,uT*.09)).g;` +
      (kind === 'warn'
        ? `float ring=smoothstep(.05,0.,abs(d-.95)), fill=smoothstep(uK,uK-.06,d)*.5; float vein=smoothstep(.09,0.,abs(n-m))*step(d,.96);
        gl_FragColor=vec4(uCol*(ring+fill*.32+vein*(.35+uK))*uA,(ring+fill)*.4*uA); }`
        : `float e=d+(n-.5)*.75, a=smoothstep(1.,.72,e)*uA; float rim=smoothstep(.55,.9,e); float bub=smoothstep(.62,.8,m);
        ` +
          (kind === 'acid'
            ? 'vec3 c=uCol*(.07+.16*rim+.5*bub*bub); gl_FragColor=vec4(c*a,a*.82); }'
            : 'vec3 c=uCol*(.12+1.1*pow(m,3.)+.35*rim); gl_FragColor=vec4(c*a,a*.75); }'))
  });

export class Hazards {
  constructor(G) {
    this.G = G;
    this.pools = [];
    this.shots = [];
    this.warns = [];
    this.stuck = [];
    this.boltGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.42, 6).rotateX(Math.PI / 2);
    this.boltMat = new THREE.MeshStandardMaterial({ color: 0xa9a294, roughness: 0.4, metalness: 0.7 });
    this.goo = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.7, 1.7, 0.2) });
    this.glass = new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 1.6, 0.4) });
  }
  clear() {
    const s = this.G.g.scene;
    for (const p of this.pools) this.drop(p);
    for (const q of [...this.shots, ...this.warns, ...this.stuck]) s.remove(q.m);
    this.pools = [];
    this.shots = [];
    this.warns = [];
    this.stuck = [];
  }
  disc(kind, x, z, r) {
    const m = new THREE.Mesh(disc, poolMaterial(kind));
    m.position.set(x, this.G.g.under(x, z) + 0.035 + rand(0.01), z);
    m.scale.set(r, 1, r);
    m.layers.set(1);
    m.renderOrder = 2;
    this.G.g.scene.add(m);
    return m;
  }
  drop(p) {
    this.G.g.scene.remove(p.m);
    p.m.material.dispose();
    if (p.L) this.G.g.drop(p.L);
    for (const f of p.flames || []) {
      this.G.g.scene.remove(f);
      f.geometry.dispose();
    }
  }
  pool(kind, x, z, r, life, from) {
    if (this.pools.length > 14) this.drop(this.pools.shift());
    const K = KIND[kind],
      y = this.G.g.under(x, z),
      L = this.G.g.light(V(x, y + 0.9, z), K.light, K.power, r * 3.4 + 3, kind === 'fire' ? 0.4 : 0.1);
    const flames = [];
    if (kind === 'fire') {
      const list = [];
      for (let i = 0; i < 9; i++) {
        const a = i * 2.4,
          d = Math.sqrt(i / 9) * r * 0.85;
        list.push({ p: V(x + Math.sin(a) * d, y + 0.02, z + Math.cos(a) * d), kind: 'fire', s: rand(0.55, 0.95) });
      }
      list.push({ p: V(x, y + 0.1, z), kind: 'ember', s: 1.2 });
      flames.push(...this.G.g.fires(list));
    }
    this.pools.push({ kind, x, y, z, r, life, t: 0, n: 0, from, L, flames, m: this.disc(kind, x, z, r) });
  }
  // a strike that shows where it will land first
  warn(x, z, r, delay, fn) {
    this.warns.push({ x, z, r, delay, t: 0, fn, m: this.disc('warn', x, z, r) });
  }
  // blood drawn up out of the floor in spikes
  spikes(x, z, dmg, foe, delay = 1.05) {
    this.warn(x, z, 1.9, delay, () => {
      const G = this.G,
        p = V(x, 0.1, z);
      G.a.play('spike', p);
      G.shake = Math.max(G.shake, 0.32);
      G.g.puff(p, 34, { c: [0.5, 0.012, 0.008], a: 0.95, sp: 9, up: 1.5, sprd: 0.35, s: 0.07, life: 0.8, g: 16 });
      G.g.puff(p, 12, { c: [0.16, 0.005, 0.004], a: 0.8, sp: 5, up: 1, sprd: 0.7, s: 0.2, life: 0.7, g: 8, grow: 0.5 });
      G.g.decal(x, z, 1.5);
      for (const q of [G.P, ...G.allies])
        if (!q.dead && !q.down && q.on !== false && q.p.y < 1.4 && dist2(q.p, p) < 1.95) q.hurt(dmg, foe, true);
    });
  }
  // lob from a to b, landing after a time that suits the distance
  lob(kind, a, b, o = {}) {
    const d = a.distanceTo(b),
      t = clamp(d / (o.speed || 13), 0.4, 1.5),
      g = 14,
      v = V((b.x - a.x) / t, (b.y - a.y) / t + 0.5 * g * t, (b.z - a.z) / t);
    this.shot(kind, a, v, { g, ...o });
  }
  shot(kind, p, v, o = {}) {
    const bolt = kind === 'bolt',
      m = new THREE.Mesh(
        bolt ? this.boltGeo : (this.ball ||= new THREE.IcosahedronGeometry(0.1, 1)),
        bolt ? this.boltMat : kind === 'acid' ? this.goo : this.glass
      );
    m.position.copy(p);
    m.layers.set(bolt ? 0 : 1);
    if (bolt) m.lookAt(V().copy(p).add(v));
    this.G.g.scene.add(m);
    if (kind === 'acid' && this.G.co && !this.G.co.guest) this.G.co.send({ t: 'acid', at: p.toArray(), v: v.toArray(), d: o.dmg, r: o.r });
    this.shots.push({ kind, m, p: p.clone(), v: v.clone(), t: 0, g: 0, ...o });
  }
  burst(s) {
    const G = this.G,
      p = s.p;
    if (s.kind === 'acid') {
      G.a.play('splat', p);
      G.g.puff(p, 26, { c: [0.32, 0.62, 0.08], a: 0.75, sp: 4.5, s: 0.06, life: 0.7, g: 9 });
      G.g.puff(p, 8, { c: [0.2, 0.34, 0.06], a: 0.4, sp: 1.6, s: 0.22, life: 1.2, g: -0.6, grow: 0.7 });
      if (p.y < 1.8) this.pool('acid', p.x, p.z, s.r || 1.5, 6, s.from);
      for (const q of [G.P, ...G.allies])
        if (!q.dead && !q.down && q.on !== false && Math.hypot(q.p.x - p.x, q.p.y + 1 - p.y, q.p.z - p.z) < 1.5)
          if (!(q.acidT > G.t)) {
            q.acidT = G.t + 0.7;
            q.hurt(s.dmg || 14, s.from, true);
          }
    } else if (s.kind === 'bottle') {
      const big = s.big ? 1.35 : 1,
        ours = !G.co?.guest,
        r = 2.5 * big;
      G.a.play('glass', p);
      G.a.play('whoomp', p);
      G.shake = Math.max(G.shake, 0.3);
      G.noise(22, p);
      G.g.puff(p, 46, { c: [4.5, 1.5, 0.25], a: 0, sp: 7, s: 0.05, life: 0.7, g: 5 });
      G.g.puff(p, 16, { c: [1.6, 0.5, 0.12], a: 0.2, sp: 3, up: 1.4, s: 0.32, life: 0.8, g: -2, grow: 0.7 });
      G.g.puff(p, 12, { c: [0.03, 0.03, 0.032], a: 0.6, sp: 2, up: 2, s: 0.4, life: 2.2, g: -1.6, grow: 0.8 });
      this.pool('fire', p.x, p.z, r, 8 * big, G.P);
      if (ours) for (const e of G.foes) if (!e.dead && dist2(e.p, p) < r + 0.4 && Math.abs(e.p.y - p.y) < 2.5) {
        e.fireT = 4;
        e.hurt(46, { type: 'fire', dir: V(e.p.x - p.x, 0, e.p.z - p.z).normalize(), poise: 50, by: s.by });
      }
      if (ours) for (const n of G.nests?.list || [])
        if (n.active && !n.dead && Math.hypot(n.x - p.x, n.z - p.z) < r + 0.8) G.nests.hurt(n, 70, G);
      for (const q of G.W.sacs) if (!q.dead && Math.hypot(q.x - p.x, q.z - p.z) < r + 0.6) G.hitSac(q, 34);
      G.props?.near(p, r + 0.5, 30, 'fire', s.by);
    }
  }
  stick(s, at, e) {
    s.m.position.copy(at);
    if (e) {
      const b = e.c.b[s.bone || 'chest'];
      b.updateWorldMatrix(true, false);
      b.attach(s.m);
    } else this.stuck.push({ m: s.m, t: 25 });
    if (this.stuck.length > 24) this.G.g.scene.remove(this.stuck.shift().m);
  }
  update(dt) {
    const G = this.G;
    for (const s of this.shots) {
      s.t += dt;
      s.v.y -= s.g * dt;
      const n = V().copy(s.p).addScaledVector(s.v, dt);
      if (s.kind === 'bolt') s.m.lookAt(V().copy(n).add(s.v));
      else {
        s.m.rotation.x += dt * 9;
        if (s.kind === 'acid') G.g.puff(n, 1, { c: [0.35, 0.7, 0.08], a: 0.5, sp: 0.5, s: 0.05, life: 0.5, g: 3 });
        else G.g.puff(n, 2, { c: [3.5, 1.2, 0.2], a: 0, sp: 0.7, s: 0.04, life: 0.35, g: -1 });
      }
      let hit = null;
      const targets = s.kind === 'acid' ? G.party() : G.foes;
      const L = n.distanceTo(s.p) || 1e-4,
        q = V().subVectors(n, s.p).divideScalar(L);
      const k = G.W.ray(s.p, n);
      let best = k < 1 ? k * L : n.y < 0.05 && s.v.y < 0 ? L : 1e9;
      for (const e of targets) {
        if (e.dead || e.down || e.on === false || e.vis === false) continue;
        const parts = s.kind === 'bolt' ? [['head', 0.19], ['chest', 0.34], ['hips', 0.3], ['shinL', 0.2], ['shinR', 0.2]] : [['chest', 0.6]];
        for (const [b, r] of parts) {
          const c = e.c.world(b),
            x = c.sub(s.p),
            t = clamp(x.dot(q), 0, L),
            rr = r * (e.c.scale || 1);
          if (x.addScaledVector(q, -t).lengthSq() < rr * rr && t < best) {
            best = t;
            hit = e;
            s.bone = b;
          }
        }
      }
      const pr = s.kind !== 'acid' && G.props?.ray(s.p, q, L);
      if (pr && pr.t < (hit ? best : best + 0.3)) {
        best = pr.t;
        hit = null;
        s.prop = pr.p;
      }
      if (best < 1e8 || s.t > 4) {
        const at = V().copy(s.p).addScaledVector(q, Math.min(best, L));
        s.p.copy(at);
        s.x = 1;
        if (s.kind === 'bolt') {
          if (s.t > 4) G.g.scene.remove(s.m);
          else {
            this.stick(s, at.addScaledVector(q, hit ? 0.05 : -0.1), hit);
            if (hit) s.hit(hit, s.bone === 'head', at, q);
            else {
              if (s.prop) G.props.hit(s.prop, 40, 'gun');
              G.a.play('thunk', at);
              G.noise(5, at);
              G.g.puff(at, 3, { c: [0.2, 0.19, 0.17], a: 0.4, sp: 1, s: 0.04, life: 0.4, grow: 0.4 });
            }
          }
        } else {
          G.g.scene.remove(s.m);
          if (k < 1) s.p.addScaledVector(q, -0.15);
          this.burst(s);
        }
      } else {
        s.p.copy(n);
        s.m.position.copy(n);
      }
    }
    this.shots = this.shots.filter((s) => !s.x);
    for (const w of this.warns) {
      w.t += dt;
      const u = w.m.material.uniforms;
      u.uK.value = clamp(w.t / w.delay);
      u.uA.value = clamp(w.t * 6);
      if (w.t >= w.delay) {
        w.x = 1;
        G.g.scene.remove(w.m);
        w.m.material.dispose();
        w.fn();
      }
    }
    this.warns = this.warns.filter((w) => !w.x);
    for (const p of this.pools) {
      p.t += dt;
      p.n -= dt;
      const a = Math.min(clamp(p.t * 5), clamp((p.life - p.t) / 1.2));
      p.m.material.uniforms.uA.value = a;
      p.L.i = KIND[p.kind].power * a;
      const near = dist2(p, G.P.p) < 40;
      if (p.flames.length && p.t > p.life - 0.9) for (const f of p.flames) f.visible = false;
      if (near && p.kind === 'fire' && Math.random() < dt * 16 * a) {
        const f = rand(6.28),
          d = Math.sqrt(Math.random()) * p.r * 0.85,
          q = V(p.x + Math.sin(f) * d, p.y + 0.1, p.z + Math.cos(f) * d);
        G.g.puff(q, 2, { c: [2.6, 0.75, 0.12], a: 0, sp: 0.9, up: 2.2, sprd: 0.3, s: 0.1, life: 0.6, g: -2.4, grow: -0.1 });
        if (Math.random() < 0.6) G.g.puff(q.setY(p.y + 1.2), 1, { c: [0.025, 0.025, 0.027], a: 0.5, sp: 1, up: 2, s: 0.3, life: 1.8, g: -1.4, grow: 0.8 });
      }
      if (near && p.kind === 'acid' && Math.random() < dt * 9 * a)
        G.g.puff(V(p.x + rand(-1, 1) * p.r * 0.7, p.y + 0.06, p.z + rand(-1, 1) * p.r * 0.7), 1, { c: [0.3, 0.55, 0.1], a: 0.35, sp: 0.4, up: 1.5, s: 0.09, life: 1, g: -0.5, grow: 0.5 });
      if (p.n <= 0) {
        p.n = 0.5;
        const T = KIND[p.kind].tick * 0.5;
        for (const q of [G.P, ...G.allies])
          if (!q.dead && !q.down && q.on !== false && Math.abs(q.p.y - p.y) < 0.8 && dist2(q.p, p) < p.r * 0.9)
            q === G.P ? G.scald(p.kind === 'fire' ? 5 : T * 1.6) : q.hurt(T * 0.8);
        if (p.kind === 'fire' && !G.co?.guest)
          for (const e of G.foes)
            if (!e.dead && !e.air && dist2(e.p, p) < p.r + e.r * 0.5 && Math.abs(e.p.y - p.y) < 1) {
              e.fireT = Math.max(e.fireT || 0, 2.5);
              e.hurt(T, { type: 'burn' });
            }
      }
      if (p.t >= p.life) {
        p.x_ = 1;
        this.drop(p);
      }
    }
    this.pools = this.pools.filter((p) => !p.x_);
    for (const s of this.stuck) if ((s.t -= dt) <= 0) G.g.scene.remove(s.m);
    this.stuck = this.stuck.filter((s) => s.t > 0);
  }
}
