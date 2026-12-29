// The crowd in the field on siege nights. Far away they are cheap instanced bodies playing a baked walk;
// close to the hunter, or when shot, each one is swapped for a real enemy.
// In survival the field is part of the wave: everyone in it walks to the wire and comes over.
import * as THREE from 'three';
import { bakeClips, charMaterial } from './characters.js';
import { rand, clamp, dist2, V } from './util.js';
import { HUSK } from './coop.js';

const N = 300,
  F = 12,
  WAKE = 14,
  HOLD = 9.5;
const _m = new THREE.Matrix4(),
  _q = new THREE.Quaternion(),
  _p = new THREE.Vector3(),
  _s = new THREE.Vector3(),
  UP = new THREE.Vector3(0, 1, 0);

export class Horde {
  constructor(G) {
    this.G = G;
    this.on = false;
    this.meshes = [0, 1, 2].map((v) => this.body(v));
    this.list = Array.from({ length: N }, (_, i) => ({
      x: 0, z: 0, hx: 0, hz: 0, yaw: 0, v: 0, w: 0, ph: Math.random(), m: i % 3, h: rand(0.93, 1.08),
      pace: rand(0.6, 1.15), rush: rand(1.5, 2.3), t: rand(0, 6), wx: 0, wz: 0, out: null, gone: 0, side: i % 2 ? 1 : -1
    }));
  }
  body(v) {
    const { geo, anim, w } = bakeClips('husk', v, 3, F),
      m = charMaterial(),
      base = m.onBeforeCompile;
    m.fog = true;
    geo.setAttribute('iAn', new THREE.InstancedBufferAttribute(new Float32Array(N * 2), 2).setUsage(THREE.DynamicDrawUsage));
    m.onBeforeCompile = (s) => {
      base(s);
      s.uniforms.uAnim = { value: anim };
      s.uniforms.uSize = { value: new THREE.Vector2(geo.attributes.position.count, w) };
      s.vertexShader = s.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
          attribute vec2 iAn; uniform highp sampler2D uAnim; uniform vec2 uSize;
          vec3 aGet(float row,int k){ int w=int(uSize.y),i=gl_VertexID+int(row)*int(uSize.x); i=i*2+k; return texelFetch(uAnim,ivec2(i%w,i/w),0).xyz; }
          vec3 aClip(float at,int k){ float f=fract(iAn.x)*${F}.,a=floor(f),b=mod(a+1.,${F}.); return mix(aGet(at+a,k),aGet(at+b,k),f-a); }
          vec3 aPose(int k){ return iAn.y<.01?aClip(${F}.,k):iAn.y>.99?aClip(0.,k):mix(aClip(${F}.,k),aClip(0.,k),iAn.y); }`
        )
        .replace('#include <beginnormal_vertex>', 'vec3 objectNormal=normalize(aPose(1));')
        .replace('#include <begin_vertex>', 'vec3 transformed=aPose(0);');
    };
    m.customProgramCacheKey = () => 'horde';
    const M = new THREE.InstancedMesh(geo, m, N);
    M.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    M.layers.set(1);
    M.frustumCulled = false;
    M.visible = false;
    M.count = 0;
    this.G.g.scene.add(M);
    return M;
  }
  place(a, far = 0) {
    const P = this.G.P.p;
    for (let i = 0; i < 12; i++) {
      const t = rand(Math.PI * 2),
        r = rand(36, 64);
      a.hx = Math.cos(t) * r;
      a.hz = clamp(80 + Math.sin(t) * r * 0.95, 44 + rand(6), 142);
      if (this.G.W.crowd) [a.hx, a.hz] = this.G.W.crowd();
      if (!this.blocked(a.hx, a.hz) && Math.hypot(a.hx - P.x, a.hz - P.z) > far) break;
    }
    a.x = a.wx = a.hx;
    a.z = a.wz = a.hz;
    a.yaw = Math.atan2(-a.x, 80 - a.z);
  }
  show(on, wave = 0) {
    this.on = on;
    this.wave = wave;
    this.wakeT = 9;
    for (const m of this.meshes) m.visible = on;
    if (on) this.list.forEach((a, i) => {
      a.out = null;
      a.gone = wave && i >= wave ? Infinity : 0;
      a.wait = rand(1, 4 + i * 0.4);
      this.place(a);
    });
  }
  blocked(x, z) {
    const W = this.G.W;
    return (Math.abs(x) < 25 && z > 57 && z < 103) || Boolean(W.blk[Math.floor(x - W.nx0) + Math.floor(z - W.nz0) * W.nw]);
  }
  // survival: how many are still out there
  waiting() {
    let n = 0;
    if (this.wave) for (const a of this.list) if (!a.out && a.gone <= 0) n++;
    return n;
  }
  wild() {
    let n = 0;
    for (const e of this.G.foes) if (e.wild && !e.dead) n++;
    return n;
  }
  wake(a, provoked) {
    const G = this.G,
      e = G.addFoe('husk', a.x, a.z, { hunt: 1, variant: a.m, side: this.wave ? 1 : undefined, hpx: this.wave ? 1 + G.S.nights * 0.08 : undefined });
    e.yaw = a.yaw;
    e.c.ph = a.ph;
    e.wild = a;
    if (G.co) e.net = HUSK + this.list.indexOf(a);
    e.provoked = provoked;
    e.cd = rand(0.2, 0.9);
    if (provoked && G.inside(G.P.p)) e.st = 'siege';
    e.c.update(0.016, { alert: 1, speed: a.v });
    e.sync();
    e.c.root.updateMatrixWorld(true);
    a.out = e;
    return e;
  }
  // how far from the yard's edge
  toWire(a) {
    return Math.hypot(Math.max(0, Math.abs(a.x) - 25), Math.max(0, 57 - a.z, a.z - 103));
  }
  // survival: whoever is nearest the wire starts to climb it, a few at a time
  muster(dt, room) {
    if ((this.wakeT -= dt) > 0 || room <= 0) return;
    const G = this.G,
      n = G.S.nights;
    this.wakeT = (rand(0.5, 1.5) * ([1.9, 1.4, 1.1][n] || Math.max(0.5, 0.95 - n * 0.03))) / (1 + (G.co ? G.co.mates.length * 0.5 : 0));
    let best = null,
      bd = 1e9;
    for (const a of this.list) {
      if (a.out || a.gone > 0) continue;
      const d = this.toWire(a) + a.ph * 4 + (a.z > 97 && Math.abs(a.x) < 28 ? 18 : 0);
      if (d < bd) ((bd = d), (best = a));
    }
    if (best) this.wake(best);
  }
  // A shot at the crowd: whoever stands in the line of fire becomes real before the bullet is traced.
  aimed(o, d, wide = 0.42) {
    if (!this.on || this.wild() > 23) return;
    let best = null,
      bt = 56;
    for (const a of this.list) {
      if (a.out || a.gone > 0) continue;
      const x = a.x - o.x,
        z = a.z - o.z,
        l = d.x * d.x + d.z * d.z,
        t = (x * d.x + z * d.z) / l;
      if (t < 1 || t > bt) continue;
      const y = o.y + d.y * t;
      if (y < -0.1 || y > 1.9 || Math.hypot(x - d.x * t, z - d.z * t) > wide) continue;
      bt = t;
      best = a;
    }
    if (best && this.G.W.ray(o, _p.set(best.x, 1.1, best.z)) > 0.97) this.G.co?.guest ? this.G.co.husk(this.list.indexOf(best), best) : this.wake(best, 1);
  }
  // a guest shot at this one
  call(i) {
    const a = this.list[i];
    if (this.on && a && !a.out && a.gone <= 0) this.wake(a, 1);
  }
  // the whole crowd in 1800 bytes: where, which way, how fast, and who has stepped out of it
  write() {
    const b = new Int16Array(N * 3);
    this.list.forEach((a, i) => {
      b[i * 3] = Math.round(a.x * 100);
      b[i * 3 + 1] = Math.round(a.z * 100);
      b[i * 3 + 2] = (Math.round((a.yaw * 256) / (Math.PI * 2)) & 255) | ((a.out ? 1 : a.gone > 0 ? 2 : 0) << 8) | (Math.min(15, Math.round(a.v * 6)) << 10);
    });
    return b.buffer;
  }
  read(buf) {
    if (buf.byteLength !== N * 6) return;
    const b = new Int16Array(buf);
    this.list.forEach((a, i) => {
      const q = b[i * 3 + 2];
      a.tx = b[i * 3] / 100;
      a.tz = b[i * 3 + 1] / 100;
      a.ty = ((q & 255) / 256) * Math.PI * 2;
      a.away = (q >> 8) & 3;
      a.tv = (q >> 10) / 6;
      if (Math.hypot(a.tx - a.x, a.tz - a.z) > 4) ((a.x = a.tx), (a.z = a.tz), (a.yaw = a.ty));
    });
  }
  near(p, r) {
    if (!this.on) return;
    for (const a of this.list) if (!a.out && a.gone <= 0 && Math.hypot(a.x - p.x, a.z - p.z) < r && this.wild() < 24) this.wake(a, 1);
  }
  update(dt) {
    if (!this.on) return;
    const G = this.G,
      guest = G.co?.guest,
      out = [G.P, ...(G.co?.mates || [])].filter((q) => !q.dead && !q.down && !G.inside(q.p)),
      open = out.length > 0 && !G.movie;
    // real ones that no longer need to be: back into the crowd
    let siege = 0;
    if (!guest) for (const e of G.foes) {
      if (e.dead) continue;
      if (!e.wild) {
        siege++;
        continue;
      }
      const busy = e.atk || e.air || e.st === 'stag' || e.locked || e.fin || G.inside(e.p);
      if (open) {
        if (e.st === 'siege') e.st = 'hunt';
        e.hunting = true;
      } else if (e.st === 'hunt' && !e.last) e.st = 'siege';
      if (!this.wave && !busy && !e.provoked && e.hp === e.maxHp && e.dist > (open ? 30 : 10)) {
        const a = e.wild;
        a.x = e.p.x;
        a.z = e.p.z;
        a.yaw = e.yaw;
        a.out = null;
        e.gone = true;
      }
    }
    let room = (this.wave ? Math.max(6, Math.min(14, 20 - siege)) : Math.max(5, Math.min(11, 17 - siege))) - this.wild();
    if (this.wave && !guest && !G.movie) this.muster(dt, room);
    const cam = G.g.cam,
      dir = cam.getWorldDirection(V()),
      n = [0, 0, 0];
    this.k = ((this.k || 0) + 1) % 5;
    for (let i = 0; i < N; i++) {
      const a = this.list[i];
      if (guest) {
        if (a.out && (a.out.dead || !G.foes.includes(a.out))) a.out = null;
        if (a.away || a.out || a.tx === undefined) continue;
        const e = Math.min(1, dt * 5);
        a.x += (a.tx - a.x) * e;
        a.z += (a.tz - a.z) * e;
        a.tx += Math.sin(a.ty) * a.tv * dt;
        a.tz += Math.cos(a.ty) * a.tv * dt;
        a.yaw += Math.atan2(Math.sin(a.ty - a.yaw), Math.cos(a.ty - a.yaw)) * e;
        a.v = a.tv;
      } else {
      if (a.out) {
        if (!a.out.dead && G.foes.includes(a.out)) continue;
        a.out = null;
        a.gone = this.wave ? Infinity : rand(18, 40);
      }
      if (a.gone > 0) {
        if ((a.gone -= dt) <= 0) this.place(a, 38);
        continue;
      }
      let P = out[0] || G.P;
      for (const q of out) if (dist2(q.p, a) < dist2(P.p, a)) P = q;
      const px = P.p.x - a.x,
        pz = P.p.z - a.z,
        pd = Math.hypot(px, pz);
      let want = 0,
        dx = 0,
        dz = 0;
      if (open && pd < 44) {
        if (pd < WAKE && room > 0) {
          room--;
          this.wake(a);
          continue;
        }
        dx = px / pd;
        dz = pz / pd;
        want = a.rush;
        if (pd < HOLD) {
          dx = -dx;
          dz = -dz;
        } else if (pd < HOLD + 3) {
          [dx, dz] = [dz * a.side, -dx * a.side];
          want = 1.1;
        }
        a.t = 0;
      } else if (this.wave) {
        // on to the wire, and up against it
        a.wait -= dt;
        // the back of the yard is a solid wall, so those behind it come round the side
        const back = a.z > 97 && Math.abs(a.x) < 28,
          gx = back ? (a.x < 0 || (a.x === 0 && a.side < 0) ? -31 : 31) : 0,
          gz = back ? a.z - 1 : 80,
          l = Math.hypot(gx - a.x, gz - a.z) || 1;
        if (a.wait < 0 && (back || this.toWire(a) > 1.6)) {
          dx = (gx - a.x) / l;
          dz = (gz - a.z) / l;
          want = a.pace * 1.4;
        }
      } else {
        a.t -= dt;
        const x = a.wx - a.x,
          z = a.wz - a.z,
          l = Math.hypot(x, z);
        if (l > 0.5 && a.t > 0) {
          dx = x / l;
          dz = z / l;
          want = a.pace;
        } else if (a.t <= 0) {
          a.t = rand(4, 11);
          if (Math.random() < 0.72) {
            a.wx = a.hx + rand(-7, 7);
            a.wz = a.hz + rand(-7, 7);
          }
        }
      }
      if (want) {
        const x = a.x + dx * 0.9,
          z = a.z + dz * 0.9;
        if (this.blocked(x, z)) {
          if (this.wave || (open && pd < 44)) {
            const c = [dz * a.side, -dx * a.side];
            if (this.blocked(a.x + c[0] * 0.9, a.z + c[1] * 0.9)) {
              want = 0;
              a.side *= -1;
            } else [dx, dz] = c;
          } else {
            want = 0;
            a.wx = a.x;
            a.wz = a.z;
          }
        }
      }
      a.v += (want - a.v) * Math.min(1, dt * 4);
      const face = want ? Math.atan2(dx, dz) : pd < 60 ? Math.atan2(px, pz) : a.yaw,
        df = Math.atan2(Math.sin(face - a.yaw), Math.cos(face - a.yaw));
      a.yaw += clamp(df, -2.6 * dt, 2.6 * dt);
      if (a.v > 0.03) {
        a.x += Math.sin(a.yaw) * a.v * dt;
        a.z += Math.cos(a.yaw) * a.v * dt;
      }
      }
      a.w += ((a.v > 0.15 ? 1 : 0) - a.w) * Math.min(1, dt * 5);
      a.ph += dt * (a.w > 0.3 ? Math.max(0.2, a.v / 1.25) : 0.27);
      if (i % 5 === this.k && !guest)
        for (let j = 0; j < N; j++) {
          const b = this.list[j];
          if (b === a || b.out || b.gone > 0) continue;
          const x = a.x - b.x,
            z = a.z - b.z,
            l = x * x + z * z;
          if (l < 0.72 && l > 1e-4) {
            const k = (0.85 - Math.sqrt(l)) * 0.5;
            a.x += x * k;
            a.z += z * k;
          }
        }
      const cx = a.x - cam.position.x,
        cz = a.z - cam.position.z;
      if (cx * dir.x + cz * dir.z < -3) continue;
      const M = this.meshes[a.m],
        k = n[a.m]++;
      _m.compose(_p.set(a.x, 0, a.z), _q.setFromAxisAngle(UP, a.yaw), _s.set(1, a.h, 1));
      M.setMatrixAt(k, _m);
      M.geometry.attributes.iAn.setXY(k, a.ph % 1, a.w);
    }
    this.meshes.forEach((M, i) => {
      M.count = n[i];
      M.instanceMatrix.needsUpdate = M.geometry.attributes.iAn.needsUpdate = true;
    });
  }
}
