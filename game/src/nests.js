import * as THREE from 'three';
import { V, rng } from './util.js';
import { U, flat, MAT } from './gfx.js';
import { sacGeo } from './kit.js';

const SITES = [
  [-38, -34], [34, -32], [92, -3], [-32, 26],
  [42, 28], [22, -56], [-48, -48], [76, 4]
];

function nestMaterial() {
  const m = new THREE.MeshStandardMaterial({ color: 0x5c2f2b, roughness: .42, metalness: 0, emissive: 0, normalMap: MAT.flesh.normalMap, map: MAT.flesh.map });
  m.onBeforeCompile = s => {
    s.uniforms.uT = U.uT;
    s.uniforms.uUV = U.uUV; s.uniforms.uNoise = U.uNoise;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vNestPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvNestPos=position;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vNestPos; uniform float uT,uUV; uniform sampler2D uNoise;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float a=texture2D(uNoise,vNestPos.xy*.55+vNestPos.z*.31).r, b=texture2D(uNoise,vNestPos.zy*.62-vNestPos.x*.27).g;
        float vein=smoothstep(.05,0.,abs(a-b))*smoothstep(1.9,.5,length(vNestPos.xz)); float beat=.55+.45*pow(.5+.5*sin(uT*2.6-vNestPos.y*1.7),3.);
        diffuseColor.rgb*=1.; totalEmissiveRadiance+=vec3(1.3,.07,.035)*vein*beat+vec3(.55,.2,1.)*uUV*(.25+vein);`);
  };
  m.customProgramCacheKey = () => 'damned-nest-v2';
  return m;
}

export class NestField {
  constructor(gfx, world, sites = SITES) {
    this.g = gfx;
    this.W = world;
    this.scene = gfx.scene;
    this.list = [];
    this.r = rng(741);
    this.material = nestMaterial();
    sites.forEach(([x, z], id) => {
      const R = this.r, group = new THREE.Group();
      const add = (g) => { const m = new THREE.Mesh(g, this.material); m.castShadow = m.receiveShadow = true; group.add(m); };
      // a cluster of egg sacs, the tallest in the middle, on a mat of roots
      for (let j = 0; j < 8; j++) {
        const a = j * 2.4, d = j ? .45 + .11 * j : 0, s = j ? R.range(.42, .85) : 1.05, { g } = sacGeo(.62, j * 3 + id, 0);
        add(g.clone().scale(s, s * R.range(1.15, 1.6), s).rotateZ(Math.cos(a) * -.16 * d).rotateY(R() * 6).translate(Math.sin(a) * d, s * .62, Math.cos(a) * d));
      }
      for (let j = 0; j < 13; j++) {
        const a = j * .483 + R.range(-.2, .2), L = R.range(1.3, 2.9), p = [], up = j % 3 === 0;
        for (let k = 0; k < 7; k++) { const t = k / 6, q = a + Math.sin(t * 5 + j) * .28; p.push(up ? V(Math.sin(q) * (1.1 - t * .7), t * 2.1, Math.cos(q) * (1.1 - t * .7)) : V(Math.sin(q) * L * t, .16 * (1 - t) + .02, Math.cos(q) * L * t)); }
        const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 14, .1, 5), P = g.attributes.position; // taper towards the tip
        for (let i = 0; i < P.count; i++) { const t = Math.floor(i / 6) / 14, c = new THREE.CatmullRomCurve3(p).getPointAt(Math.min(1, t)), f = 1.1 - t; P.setXYZ(i, c.x + (P.getX(i) - c.x) * f, c.y + (P.getY(i) - c.y) * f, c.z + (P.getZ(i) - c.z) * f); }
        add(g);
      }
      flat(group);
      group.position.set(x, .03, z);
      group.visible = false;
      this.scene.add(group);
      const light = gfx.light(V(x, 1.1, z), 0xff1838, 16, 10, .5);
      light.on = false;
      this.list.push({ id, x, z, group, light, active: false, dead: false, hp: 120, maxHp: 120, spawnT: 8, spawned: 0 });
    });
  }

  reset(saved, seed, nights) {
    this.r = rng((seed || 1897) + (nights || 0) * 131);
    const old = new Map((saved || []).map(s => [s.id, s]));
    const order = this.list.map(n => n.id);
    for (let i = order.length - 1; i > 0; i--) {
      const j = this.r() * (i + 1) | 0;
      [order[i], order[j]] = [order[j], order[i]];
    }
    const desired = Math.min(4, 2 + Math.floor((nights || 0) / 2));
    this.list.forEach(n => {
      const s = old.get(n.id);
      n.dead = !!s?.dead;
      n.active = !n.dead && (s ? !!s.active : order.indexOf(n.id) < desired);
      n.hp = s?.hp ?? n.maxHp;
      n.spawned = s?.spawned || 0;
      n.spawnT = 4 + this.r() * 8;
      n.group.visible = false;
      n.light.on = false;
    });
  }

  serialize() {
    return this.list.map(({ id, active, dead, hp, spawned }) => ({ id, active, dead, hp, spawned }));
  }

  activate(n) {
    if (!n || n.dead) return null;
    n.active = true;
    n.hp = n.maxHp;
    n.spawned = 0;
    n.spawnT = 3 + this.r() * 5;
    n.group.visible = true;
    n.light.on = true;
    return n;
  }

  emerge() {
    const available = this.list.filter(n => !n.active && !n.dead);
    return available.length ? this.activate(available[this.r() * available.length | 0]) : null;
  }

  grow() {
    return this.emerge();
  }

  onDawn() {
    this.list.forEach(n => {
      if (n.active && !n.dead) {
        n.spawned = 0;
        n.spawnT = 5 + this.r() * 7;
      }
    });
  }

  update(dt, G) {
    for (const n of this.list) {
      if (!n.active || n.dead) continue;
      const N = G.nearest(n).p, d = Math.hypot(n.x - N.x, n.z - N.z), visible = d < 65;
      n.group.visible = visible;
      n.light.on = visible;
      if (!visible) continue;
      n.group.rotation.y += dt * .025;
      n.group.scale.setScalar(1 + Math.sin(G.t * 2 + n.id) * .025);
      if (G.co?.guest) continue;
      n.spawnT -= dt;
      if (n.spawnT <= 0 && n.spawned < 5 && d < 48 && G.foes.length < 38) {
        n.spawnT = (G.S.night ? 8 : 14) + this.r() * 7;
        n.spawned++;
        const a = this.r() * Math.PI * 2, { x, z } = G.settle(n.x + Math.sin(a) * 2, n.z + Math.cos(a) * 2);
        const e = G.addFoe(this.r() < .18 ? 'screamer' : 'thrall', x, z, { hunt: 1 });
        e.home.set(n.x, 0, n.z);
        e.nest = n.id;
        G.g.puff(V(n.x, 1, n.z), 10, { c: [.35, .015, .03], a: .65, sp: 2, s: .08, life: .8, g: 2 });
      }
    }
  }

  hurt(n, d, G) {
    if (!n.active || n.dead) return;
    if (G.co?.guest) { G.co.send({ t: 'nest', i: this.list.indexOf(n), d }); d = 0; }
    n.hp -= d;
    if (n.hp > 0) {
      G.g.puff(V(n.x, 1, n.z), 5, { c: [.35, .015, .03], a: .6, sp: 2, s: .06, life: .5, g: 2 });
      return;
    }
    this.fall(n, G);
  }

  fall(n, G) {
    n.dead = true;
    n.active = false;
    n.group.visible = false;
    n.light.on = false;
    const p = V(n.x, 1, n.z);
    G.g.blood(p, null, 35);
    G.g.puff(p, 35, { c: [.35, .015, .03], a: .8, sp: 5, s: .12, life: 1, g: 4 });
    G.drop(V(n.x, 0, n.z), 'purge', 1);
    G.S.nk = (G.S.nk || 0) + 1;
    G.xp(90, 'brood nest destroyed');
    G.ui.news('Brood nest destroyed');
  }
}
