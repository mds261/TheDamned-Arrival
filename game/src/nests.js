import * as THREE from 'three';
import { V, rng } from './util.js';
import { U, flat } from './gfx.js';

const SITES = [
  [-38, -34], [34, -32], [92, -3], [-32, 26],
  [42, 28], [22, -56], [-48, -48], [76, 4]
];

function nestMaterial() {
  const m = new THREE.MeshStandardMaterial({ color: 0x6b2530, roughness: .3, metalness: .08, emissive: 0x260309 });
  m.onBeforeCompile = s => {
    s.uniforms.uT = U.uT;
    s.uniforms.uUV = U.uUV;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vNestPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvNestPos=position;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vNestPos; uniform float uT,uUV;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float vein=.5+.5*sin(vNestPos.x*9.+vNestPos.y*7.+vNestPos.z*5.+uT*2.4);
        totalEmissiveRadiance+=vec3(.8,.025,.055)*(vein*.22+uUV*.75);`);
  };
  m.customProgramCacheKey = () => 'damned-nest-v1';
  return m;
}

export class NestField {
  constructor(gfx, world) {
    this.g = gfx;
    this.W = world;
    this.scene = gfx.scene;
    this.list = [];
    this.r = rng(741);
    this.material = nestMaterial();
    SITES.forEach(([x, z], id) => {
      const R = this.r, group = new THREE.Group();
      for (let j = 0; j < 7; j++) {
        const m = new THREE.Mesh(new THREE.IcosahedronGeometry(R.range(.35, .82), 1), this.material);
        m.position.set(R.range(-1.1, 1.1), R.range(.25, 1.25), R.range(-1.1, 1.1));
        m.scale.set(R.range(.7, 1.4), R.range(.8, 1.6), R.range(.7, 1.4));
        m.rotation.set(R() * 3, R() * 3, R() * 3);
        m.castShadow = m.receiveShadow = true;
        group.add(m);
      }
      for (let j = 0; j < 3; j++) {
        const a = R() * Math.PI * 2, points = [];
        for (let k = 0; k < 5; k++) points.push(V(Math.sin(a + k * .35) * k * .28, k * .22, Math.cos(a + k * .35) * k * .28));
        group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 8, .055, 5, false), this.material));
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
      const d = Math.hypot(n.x - G.P.p.x, n.z - G.P.p.z), visible = d < 65;
      n.group.visible = visible;
      n.light.on = visible;
      if (!visible) continue;
      n.group.rotation.y += dt * .025;
      n.group.scale.setScalar(1 + Math.sin(G.t * 2 + n.id) * .025);
      n.spawnT -= dt;
      if (n.spawnT <= 0 && n.spawned < 5 && d < 48 && G.foes.length < 28) {
        n.spawnT = (G.S.night ? 8 : 14) + this.r() * 7;
        n.spawned++;
        const a = this.r() * Math.PI * 2, x = n.x + Math.sin(a) * 2, z = n.z + Math.cos(a) * 2;
        const e = G.addFoe(this.r() < .18 ? 'screamer' : 'thrall', x, z, { hunt: 1 });
        e.home.set(n.x, 0, n.z);
        e.nest = n.id;
        G.g.puff(V(n.x, 1, n.z), 10, { c: [.35, .015, .03], a: .65, sp: 2, s: .08, life: .8, g: 2 });
      }
    }
  }

  hurt(n, d, G) {
    if (!n.active || n.dead) return;
    n.hp -= d;
    if (n.hp > 0) {
      G.g.puff(V(n.x, 1, n.z), 5, { c: [.35, .015, .03], a: .6, sp: 2, s: .06, life: .5, g: 2 });
      return;
    }
    n.dead = true;
    n.active = false;
    n.group.visible = false;
    n.light.on = false;
    const p = V(n.x, 1, n.z);
    G.g.blood(p, null, 35);
    G.g.puff(p, 35, { c: [.35, .015, .03], a: .8, sp: 5, s: .12, life: 1, g: 4 });
    G.drop(V(n.x, 0, n.z), 'purge', 1);
    G.xp(90, 'brood nest destroyed');
    G.ui.news('Brood nest destroyed');
  }
}
