// Severed limbs, spurting stumps, blood on walls, shell casings, blade trails and startled crows.
import * as THREE from 'three';
import { V, clamp, rand, pick } from './util.js';
import { charMaterial } from './characters.js';

const _m = new THREE.Matrix4(),
  _q = new THREE.Quaternion(),
  _a = V(),
  _b = V();

// Triangles that belong to a bone and everything below it. The attributes stay shared with the body.
function limbGeometry(c, bone) {
  const K = c.K,
    store = (K.A.limbs ||= {});
  if (store[bone]) return store[bone];
  const own = new Set();
  c.b[bone].traverse((b) => own.add(c.bones.indexOf(b)));
  const g = K.g,
    J = g.attributes.skinIndex,
    W = g.attributes.skinWeight,
    P = g.attributes.position,
    [from, count] = K.A.lod[Math.min(1, K.A.lod.length - 1)],
    src = g.index.array,
    out = [],
    mid = V();
  const inside = (v) => {
    let w = 0;
    for (let k = 0; k < 4; k++) if (own.has(J.getComponent(v, k))) w += W.getComponent(v, k);
    return w > 0.5;
  };
  for (let i = from; i < from + count; i += 3) {
    const [a, b, d] = [src[i], src[i + 1], src[i + 2]];
    if (inside(a) + inside(b) + inside(d) < 2) continue;
    out.push(a, b, d);
    mid.add(_a.fromBufferAttribute(P, a));
  }
  const G = new THREE.BufferGeometry();
  for (const n of ['position', 'normal', 'uv', 'aCol', 'aMat', 'aCrv']) if (g.attributes[n]) G.setAttribute(n, g.attributes[n]);
  G.setIndex(out);
  mid.multiplyScalar(3 / Math.max(3, out.length));
  return (store[bone] = { g: G, mid, n: out.length });
}

export class Wounds {
  constructor(G) {
    this.G = G;
    this.parts = [];
    this.stumps = [];
    this.meat = new THREE.MeshStandardMaterial({ color: 0x4a0505, roughness: 0.25, metalness: 0, emissive: 0x120000 });
    const lump = new THREE.IcosahedronGeometry(1, 1),
      p = lump.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const k = 1 + 0.22 * Math.sin(p.getX(i) * 7 + p.getY(i) * 11 + p.getZ(i) * 5);
      p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 0.7, p.getZ(i) * k);
    }
    lump.computeVertexNormals();
    this.lump = lump;
    this.bone = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.022, 0.06, 7),
      new THREE.MeshStandardMaterial({ color: 0xb9a98a, roughness: 0.6 })
    );
    this.shells();
    this.trails = [this.ribbon(), this.ribbon()];
    this.crows();
  }

  /* ---------- limbs ---------- */
  sever(e, bone, dir, force = 1, o = {}) {
    const c = e.c;
    if (e.cut?.[bone] || !c.b[bone] || !c.K.g.attributes.skinIndex) return false;
    (e.cut ||= {})[bone] = 1;
    c.root.updateMatrixWorld(true);
    const S = this.G.g.scene,
      B = c.b[bone],
      at = c.world(bone, V()),
      size = { head: 0.062, armL: 0.07, armR: 0.07, foreL: 0.045, foreR: 0.045, shinL: 0.062, shinR: 0.062 }[bone] || 0.06;
    if (!o.burst) {
      const L = limbGeometry(c, bone),
        m = charMaterial(c.K.glow || 0, c.K.A.skin),
        u = m.userData.u;
      m.color.copy(c.mat.color);
      for (const k in c.u) if (k !== 'uGore') u[k] = c.u[k];
      u.uGore.value = 0.75;
      const mesh = new THREE.Mesh(L.g, m),
        M0 = B.matrixWorld.clone().multiply(c.K.A.inv[c.bones.indexOf(B)]),
        mid = L.mid.clone().applyMatrix4(M0);
      mesh.matrixAutoUpdate = false;
      mesh.frustumCulled = false;
      mesh.matrix.copy(M0);
      const cap = new THREE.Mesh(this.lump, this.meat);
      cap.scale.setScalar(size * 0.9);
      cap.position.setFromMatrixPosition(c.K.A.inv[c.bones.indexOf(B)]).negate().lerp(L.mid, bone === 'head' ? 0.34 : 0.2);
      mesh.add(cap);
      S.add(mesh);
      const v = (dir ? dir.clone().setY(0).normalize() : V(rand(-1, 1), 0, rand(-1, 1))).multiplyScalar(rand(1.4, 2.8) * force);
      v.y = rand(2.4, 4.2) * Math.sqrt(force);
      v.x += rand(-0.8, 0.8);
      v.z += rand(-0.8, 0.8);
      this.parts.push({
        e, mesh, m, M0, mid, p: mid.clone(), v, q: new THREE.Quaternion(), t: 0, rest: 0,
        ax: V(rand(-1, 1), rand(-0.6, 0.6), rand(-1, 1)).normalize(), w: rand(6, 13), r: bone === 'head' ? 0.12 : 0.07
      });
      if (this.parts.length > 10) this.drop(this.parts[0]);
    } else {
      this.G.g.puff(at, 26, { dir, sp: 5, up: 1.4, s: 0.05, life: 0.9, c: [0.2, 0.006, 0.004] });
      this.G.g.puff(at, 6, { dir, sp: 1.2, s: 0.3, life: 0.6, a: 0.7, g: 1, grow: 0.5, c: [0.12, 0.004, 0.003] });
    }
    B.scale.setScalar(0.0001);
    const cap = new THREE.Mesh(this.lump, this.meat);
    cap.scale.setScalar(size);
    cap.position.copy(B.position);
    const nub = this.bone.clone();
    nub.scale.setScalar(1 / size);
    nub.position.set(0, bone === 'head' ? 0.7 : -0.7, 0);
    cap.add(nub);
    B.parent.add(cap);
    this.stumps.push({ e, cap, t: 0, up: bone === 'head' ? 1.7 : 0.4 });
    this.G.a.play('sever', at);
    return true;
  }
  drop(p) {
    this.G.g.scene.remove(p.mesh);
    p.m.dispose();
    this.parts.splice(this.parts.indexOf(p), 1);
  }
  // Decide what a killing blow takes off.
  death(e, o) {
    const D = e.D;
    if (D.boss || this.G.opt?.gore === false || !o.dir) return;
    const limbs = ['armL', 'armR', 'foreL', 'foreR', 'head'];
    if (o.type === 'exec') {
      if (!o.silent && Math.random() < 0.7) this.sever(e, 'head', o.dir, 1.1);
    } else if (o.type === 'axe') {
      const odds = (o.big ? 0.75 : 0.34) * (D.armor ? 0.4 : 1);
      if (Math.random() < odds) this.sever(e, o.big && Math.random() < 0.45 ? 'head' : pick(limbs), o.dir, o.big ? 1.3 : 0.9);
      if (o.big && Math.random() < 0.3) this.sever(e, pick(['shinL', 'shinR', 'foreL', 'foreR']), o.dir, 0.8);
    } else if (o.type === 'gun' && o.big && e.dist < 9) {
      if (o.head) this.sever(e, 'head', o.dir, 1, { burst: 1 });
      else if (e.dist < 5 && Math.random() < 0.6) this.sever(e, pick(limbs.slice(0, 4)), o.dir, 1.5);
    }
  }
  // Blood carried past the body onto whatever stands behind it.
  spray(p, dir, n = 1) {
    const W = this.G.W,
      g = this.G.g;
    for (let i = 0; i < n; i++) {
      const d = V(dir.x + rand(-0.35, 0.35), rand(-0.25, 0.3), dir.z + rand(-0.35, 0.35)).normalize(),
        end = p.clone().addScaledVector(d, 3.4),
        f = W.ray(p, end);
      if (f >= 1 || !W.rayHit) continue;
      const at = p.clone().lerp(end, f),
        nrm = this.normal(W.rayHit, at);
      if (Math.abs(nrm.y) < 0.5) g.decalAt(at.addScaledVector(nrm, 0.012), nrm, rand(0.14, 0.42) * (1.2 - f * 0.6), 0, 1.6);
    }
  }
  normal(c, p) {
    const [x, z] = this.G.W.loc(c, p.x, p.z),
      ex = c.hw - Math.abs(x),
      ez = c.hd - Math.abs(z);
    if (c.y1 - p.y < 0.02 && Math.min(ex, ez) > 0.02) return V(0, 1, 0);
    const l = ex < ez ? [Math.sign(x), 0] : [0, Math.sign(z)];
    return V(l[0] * c.cs + l[1] * c.sn, 0, -l[0] * c.sn + l[1] * c.cs);
  }
  // A mark where a pellet or bullet lands.
  mark(p, dir) {
    const c = this.G.W.rayHit;
    if (!c) return;
    const n = this.normal(c, p);
    if (n.y < 0.5) this.G.g.decalAt(p.clone().addScaledVector(n, 0.01), n, rand(0.05, 0.09), 1);
    this.G.g.puff(p, 2, { c: [0.16, 0.155, 0.15], a: 0.5, dir: n, sp: 1.3, s: 0.07, life: 0.7, g: 0.6, grow: 0.7 });
  }

  /* ---------- casings ---------- */
  shells() {
    const n = 48,
      g = new THREE.CylinderGeometry(0.009, 0.009, 0.05, 7);
    this.brass = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ roughness: 0.32, metalness: 0.75, envMapIntensity: 1.4 }), n);
    this.brass.frustumCulled = false;
    this.brass.castShadow = false;
    this.case = Array.from({ length: n }, () => ({ l: 0, p: V(), v: V(), q: new THREE.Quaternion(), ax: V(1, 0, 0), w: 0, s: 1 }));
    this.ci = 0;
    _m.makeScale(0, 0, 0);
    for (let i = 0; i < n; i++) {
      this.brass.setMatrixAt(i, _m);
      this.brass.setColorAt(i, new THREE.Color(0xc79a3a));
    }
    this.G.g.scene.add(this.brass);
  }
  casing(p, yaw, shell) {
    const o = this.case[(this.ci = (this.ci + 1) % this.case.length)],
      r = V(-Math.cos(yaw), 0, Math.sin(yaw));
    o.l = 14;
    o.p.copy(p);
    o.v.copy(r).multiplyScalar(rand(1.3, 2.2)).add(V(rand(-0.3, 0.3), rand(1.6, 2.6), rand(-0.3, 0.3)));
    o.ax.set(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize();
    o.w = rand(14, 30);
    o.s = shell ? 1.5 : 1;
    o.n = 0;
    this.brass.setColorAt(this.ci, new THREE.Color(shell ? 0xa8231a : 0xd0a246));
    this.brass.instanceColor.needsUpdate = true;
  }

  /* ---------- blade trails ---------- */
  ribbon() {
    const N = 40,
      g = new THREE.BufferGeometry(),
      P = new THREE.BufferAttribute(new Float32Array(N * 6), 3),
      A = new THREE.BufferAttribute(new Float32Array(N * 4), 2),
      ix = [];
    for (let i = 0; i < N - 1; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    P.usage = A.usage = THREE.DynamicDrawUsage;
    g.setAttribute('position', P);
    g.setAttribute('uv', A);
    g.setIndex(ix);
    const m = new THREE.Mesh(
      g,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: 2,
        blending: 2,
        uniforms: { uC: { value: new THREE.Color() } },
        vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
        fragmentShader:
          'uniform vec3 uC; varying vec2 u; void main(){ float a=pow(u.x,2.6)*smoothstep(0.,.7,u.y)*(.22+.78*smoothstep(.82,.98,u.y))*smoothstep(1.,.985,u.y); gl_FragColor=vec4(uC*a,1.); }'
      })
    );
    m.frustumCulled = false;
    m.visible = false;
    m.renderOrder = 8;
    this.G.g.scene.add(m);
    return { m, P, A, N, pts: [] };
  }
  trail(i, blade, on, col, dt) {
    const T = this.trails[i];
    for (const q of T.pts) q.a -= dt * 6.5;
    while (T.pts.length && T.pts[0].a <= 0) T.pts.shift();
    if (on) {
      const box = (blade.userData.ext ||= this.extent(blade));
      blade.updateMatrixWorld(true);
      T.pts.push({ a: 1, p: box[0].clone().applyMatrix4(blade.matrixWorld), q: box[1].clone().applyMatrix4(blade.matrixWorld) });
      if (T.pts.length > 16) T.pts.shift();
      T.m.material.uniforms.uC.value.copy(col);
    }
    T.m.visible = T.pts.length > 2;
    if (!T.m.visible) return;
    // a smooth curve through the sampled blade positions
    const L = T.pts.length,
      at = (i) => T.pts[clamp(i, 0, L - 1)],
      cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
    for (let k = 0; k < T.N; k++) {
      const f = (k / (T.N - 1)) * (L - 1),
        i = Math.min(L - 2, Math.floor(f)),
        t = f - i,
        [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
      for (const [w, n] of [[0, 'p'], [1, 'q']])
        T.P.setXYZ(k * 2 + w, cr(a[n].x, b[n].x, c[n].x, d[n].x, t), cr(a[n].y, b[n].y, c[n].y, d[n].y, t), cr(a[n].z, b[n].z, c[n].z, d[n].z, t));
      const al = b.a + (c.a - b.a) * t;
      T.A.setXY(k * 2, al, 0);
      T.A.setXY(k * 2 + 1, al, 1);
    }
    T.P.needsUpdate = T.A.needsUpdate = true;
  }
  extent(blade) {
    blade.updateMatrixWorld(true);
    const inv = blade.matrixWorld.clone().invert(),
      box = new THREE.Box3(),
      v = V();
    blade.traverse((o) => {
      const p = o.geometry?.attributes.position;
      if (!p) return;
      _m.multiplyMatrices(inv, o.matrixWorld);
      for (let i = 0; i < p.count; i += 2) box.expandByPoint(v.fromBufferAttribute(p, i).applyMatrix4(_m));
    });
    const z = box.max.z > -box.min.z ? box.max.z : box.min.z;
    return [V(0, 0, z * 0.45), V(0, 0, z)];
  }

  /* ---------- crows ---------- */
  crows() {
    const wing = 0.34,
      g = new THREE.BufferGeometry();
    // body, tail, then two wings whose tips are lifted in the shader
    const v = [0, 0.03, 0.17, 0.045, 0, 0, -0.045, 0, 0, 0, 0.05, -0.04, 0.05, 0, -0.24, -0.05, 0, -0.24, 0.03, 0.02, 0.08, 0.03, 0.02, -0.09, wing, 0.02, -0.06, -0.03, 0.02, 0.08, -0.03, 0.02, -0.09, -wing, 0.02, -0.06];
    g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    g.setIndex([0, 1, 3, 0, 3, 2, 3, 1, 4, 3, 5, 2, 3, 4, 5, 0, 2, 1, 1, 2, 5, 1, 5, 4, 6, 7, 8, 9, 11, 10]);
    this.fa = new THREE.InstancedBufferAttribute(new Float32Array(48), 1);
    const inst = new THREE.InstancedMesh(
      g,
      new THREE.ShaderMaterial({
        side: 2,
        uniforms: { uL: { value: new THREE.Color(0x0b0d10) } },
        vertexShader:
          'attribute float flap; varying float s; void main(){ vec3 p=position; float w=smoothstep(.05,.34,abs(p.x)); p.y+=w*flap*.3; p.x*=1.-w*(1.-abs(flap))*step(flap,-1.5)*.7; s=w; vec4 m=modelViewMatrix*instanceMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; }',
        fragmentShader: 'uniform vec3 uL; varying float s; void main(){ gl_FragColor=vec4(uL*(.7+s*.8),1.); }'
      }),
      48
    );
    g.setAttribute('flap', this.fa);
    inst.frustumCulled = false;
    this.G.g.scene.add(inst);
    this.flock = inst;
    this.birds = [];
    const seat = [
      [-126, 3.5, 7],
      [-70, -3, 6],
      [-24, 5, 5],
      [4, -26, 7],
      [34, -40, 6],
      [-36, -50, 6],
      [3, -66, 7],
      [30, 6, 4]
    ];
    for (const [x, z, n] of seat)
      for (let i = 0; i < n && this.birds.length < 48; i++) {
        const p = V(x + rand(-2, 2), 0, z + rand(-2, 2));
        this.birds.push({ home: p.clone(), g: x, p, v: V(), yaw: rand(6.28), fly: 0, t: rand(9), ph: rand(6), wait: 0 });
      }
    this.settled = false;
  }
  scare(p, r) {
    for (const b of this.birds)
      if (!b.fly && Math.abs(b.p.x - p.x) < r && Math.abs(b.p.z - p.z) < r) {
        b.wait = b.wait || rand(0.01, 0.35);
      }
  }
  birdTick(dt) {
    const G = this.G,
      P = G.P.p,
      _s = _b.set(1, 1, 1);
    if (!this.settled && G.W.floor) {
      this.settled = true;
      for (const b of this.birds) b.home.y = b.p.y = G.W.floor(b.p.x, b.p.z, 1.2) + 0.03;
    }
    this.birds.forEach((b, i) => {
      b.t += dt;
      const d = Math.hypot(b.p.x - P.x, b.p.z - P.z);
      if (!b.fly) {
        if (d < 7 + (G.P.crouch > 0.5 ? -3 : 0) && !b.wait) this.scare(b.p, 5), (b.first = 1);
        if (b.wait && (b.wait -= dt) <= 0) {
          b.fly = 1;
          b.wait = 0;
          b.ft = 0;
          const a = Math.atan2(b.p.x - P.x, b.p.z - P.z) + rand(-0.7, 0.7);
          b.yaw = a;
          b.v.set(Math.sin(a) * rand(3, 5), rand(3.4, 5), Math.cos(a) * rand(3, 5));
          if (i % 3 === 0) G.a.play('crow', b.p);
        }
        if (Math.random() < dt * 0.3) b.yaw += rand(-0.8, 0.8);
        this.fa.array[i] = -2;
      } else {
        b.ft += dt;
        const turn = Math.sin(b.t * 0.7 + b.ph) * 0.8 * dt;
        b.yaw += turn;
        b.v.x = Math.sin(b.yaw) * 7;
        b.v.z = Math.cos(b.yaw) * 7;
        b.v.y += (clamp(16 - b.p.y, -1, 3.4) - b.v.y) * dt * 0.7;
        b.p.addScaledVector(b.v, dt);
        this.fa.array[i] = Math.sin(b.t * 17 + b.ph);
        if (b.ft > 40 && d > 45) {
          b.fly = 0;
          b.p.copy(b.home);
        }
      }
      const peck = !b.fly && Math.sin(b.t * 1.7 + b.ph) > 0.75 ? 0.7 : 0;
      _q.setFromEuler(new THREE.Euler(b.fly ? -b.v.y * 0.05 : peck, b.yaw, 0, 'YXZ'));
      _s.setScalar(b.fly || d < 60 ? 1.15 : 0);
      this.flock.setMatrixAt(i, _m.compose(b.p, _q, _s));
    });
    this.flock.count = this.birds.length;
    this.flock.instanceMatrix.needsUpdate = this.fa.needsUpdate = true;
  }

  /* ---------- per frame ---------- */
  update(dt) {
    const G = this.G,
      W = G.W;
    for (const p of [...this.parts]) {
      p.t += dt;
      if (p.e.gone || p.t > 14) {
        this.drop(p);
        continue;
      }
      if (p.rest) continue;
      p.v.y -= 11 * dt;
      _a.copy(p.p).addScaledVector(p.v, dt);
      const f = W.floor(_a.x, _a.z, Math.max(_a.y, 0.4)) + p.r;
      if (W.ray(p.p, _b.set(_a.x, Math.max(_a.y, f + 0.05), _a.z)) < 1) {
        p.v.x *= -0.3;
        p.v.z *= -0.3;
        _a.x = p.p.x;
        _a.z = p.p.z;
      }
      if (_a.y < f) {
        _a.y = f;
        G.g.decal(_a.x, _a.z, rand(0.25, 0.5));
        if (Math.abs(p.v.y) > 1.6) G.a.play('thud', _a);
        p.v.y *= -0.28;
        p.v.x *= 0.55;
        p.v.z *= 0.55;
        p.w *= 0.45;
        if (p.v.lengthSq() < 0.2) p.rest = 1;
      }
      p.p.copy(_a);
      p.q.premultiply(_q.setFromAxisAngle(p.ax, p.w * dt));
      if (p.t < 1.2 && Math.random() < dt * 45) G.g.puff(p.p, 1, { sp: 0.5, s: 0.03, life: 0.5 });
      p.mesh.matrix.makeTranslation(p.p.x, p.p.y, p.p.z).multiply(_m.makeRotationFromQuaternion(p.q)).multiply(_m.makeTranslation(-p.mid.x, -p.mid.y, -p.mid.z)).multiply(p.M0);
      p.mesh.matrixWorldNeedsUpdate = true;
    }
    for (const s of this.stumps) {
      s.t += dt;
      if (s.t < 2.2 && !s.e.gone) {
        const beat = Math.max(0, Math.sin(s.t * 11)) * (1 - s.t / 2.2);
        s.cap.getWorldPosition(_a);
        if (Math.random() < beat * dt * 130) G.g.puff(_a, 3, { sp: 1.5, up: s.up * (0.5 + beat), sprd: 0.35, s: 0.032, life: 0.8 });
        if (Math.random() < dt * 2.5) G.g.decal(_a.x + rand(-0.5, 0.5), _a.z + rand(-0.5, 0.5), rand(0.2, 0.5));
      }
      if (s.e.c.u.uDis.value > 0.35) s.cap.visible = false;
    }
    this.stumps = this.stumps.filter((s) => !s.e.gone);
    let moved = false;
    this.case.forEach((o, i) => {
      if (o.l <= 0) return;
      o.l -= dt;
      moved = true;
      if (o.n < 4) {
        o.v.y -= 9.8 * dt;
        o.p.addScaledVector(o.v, dt);
        o.q.premultiply(_q.setFromAxisAngle(o.ax, o.w * dt));
        const f = W.floor(o.p.x, o.p.z, Math.max(o.p.y, 0.3)) + 0.012;
        if (o.p.y < f) {
          o.p.y = f;
          if (o.n === 0) G.a.play('tink', o.p);
          o.n++;
          o.v.y = Math.abs(o.v.y) * 0.35;
          o.v.x *= 0.5;
          o.v.z *= 0.5;
          o.w *= 0.5;
          if (o.n >= 4) o.q.setFromEuler(new THREE.Euler(Math.PI / 2, 0, rand(6.28)));
        }
      }
      this.brass.setMatrixAt(i, _m.compose(o.p, o.q, _b.setScalar(o.l > 0 ? o.s : 0)));
    });
    if (moved) this.brass.instanceMatrix.needsUpdate = true;
    this.birdTick(dt);
  }
  clear() {
    for (const p of [...this.parts]) this.drop(p);
    this.stumps = [];
  }
}
