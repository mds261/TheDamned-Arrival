// The Vampire Lord: matt's winged model on a skeleton of his own. He hangs, wakes, roars and flies; he does not fight yet.
// A pose says which way each bone points in his own space (x to his left, y up, z ahead), so a wing can be drawn without
// thinking about what it hangs from. 3 numbers: the direction. 6: also the way that side of the wing faces.
// 5: a plain turn against the bone before it. The right side mirrors the left.
import * as THREE from 'three';
import { V, clamp, damp, smooth } from './util.js';
import { actor } from './actor-assets.js';
import { charMaterial } from './characters.js';

const legs = { thighA: [-0.02, -1, 0.02], shinA: [0, -1, -0.02], footA: [0, -0.95, 0.3], toeA: [0, -0.9, 0.4], thighB: [0, -1, 0.1], shinB: [0, -1, 0.12], footB: [0, -0.95, 0.3], toeB: [0, -0.9, 0.4] };
const wrap = {
  ...legs,
  armL: [0.35, -0.55, 0.75, -0.3, -0.6, -0.5],
  foreL: [-0.75, 0.45, 0.25, -0.4, -0.9, 0.1],
  handL: [-0.55, 0.3, -0.75, -0.4, -0.9, 0.1],
  clawL: [-0.15, -0.35, -0.9, -0.6, -0.5, 0.1],
  lowL: [0.35, -0.85, 0.25],
  elbL: [0.1, -0.75, 0.6],
  side0L: [-0.3, -0.92, 0.2],
  side1L: [-0.4, -0.9, -0.05],
  undL: [-0.1, -0.97, 0.2],
  tailL: [0.05, -0.98, 0.15],
  neck: [0, 0.75, 0.5],
  head: [0, 0.75, 0.5]
};
const trail = { thighA: [-0.05, -0.95, -0.3], shinA: [0, -0.85, -0.55], footA: [0, -0.9, -0.4], toeA: [0, -0.95, -0.2], thighB: [0.08, -0.9, -0.42], shinB: [0.04, -0.75, -0.65], footB: [0, -0.9, -0.4], toeB: [0, -0.95, -0.2] };
export const POSES = {
  rest: {},
  hang: { ...wrap },
  loose: { ...legs, armL: [0.5, -0.6, 0.6], foreL: [0.1, 0.85, 0.6], handL: [0.2, 0.8, 0.5], clawL: [-0.1, 0.7, 0.7], lowL: [0.35, -0.85, 0.25], elbL: [0.2, -0.8, 0.4], side0L: [0.35, -0.9, 0.4], side1L: [0.2, -0.95, 0.2], undL: [0.3, -0.93, 0.1], tailL: [0.35, -0.9, 0.05], neck: [0, 0.75, 0.5], head: [0, 0.9, 0.35] },
  roar: {
    armL: [0.85, 0.3, -0.1],
    foreL: [0.55, 0.85, 0.2],
    handL: [0.6, 0.6, 0.4],
    clawL: [0.6, 0.3, 0.7],
    side0L: [0.85, 0.5, 0.1],
    side1L: [0.93, 0.3, 0.1],
    undL: [0.95, -0.2, 0.05],
    tailL: [0.8, -0.5, -0.2],
    chest: [-0.18, 0, 0, 0, 0],
    neck: [-0.12, 0, 0, 0, 0],
    head: [-0.22, 0, 0, 0, 0],
    thighA: [-0.12, -0.95, 0.3],
    shinA: [-0.05, -0.9, -0.4],
    thighB: [0.1, -0.95, 0.05],
    shinB: [0.05, -0.8, -0.5]
  },
  fly: { ...trail, neck: [0, 0.8, 0.6], head: [0, 0.75, 0.65], armL: [0.85, 0.25, -0.25], foreL: [0.5, 0.87, 0], handL: [0.65, 0.7, -0.05], clawL: [0.6, 0.6, 0.1], lowL: [0.6, -0.7, 0], elbL: [0.85, 0.05, -0.3], side0L: [0.8, 0.5, -0.15], side1L: [0.88, 0.42, -0.1], undL: [0.9, -0.2, -0.2], tailL: [0.75, -0.6, -0.25] }
};
// the way the skin beside each wing bone faces at rest
const SIDE = { arm: [0, -1, 0], fore: [1, 0, 0], hand: [0.6, -0.8, 0], claw: [0.6, -0.8, 0], side0: [0.3, -0.95, 0], side1: [0.3, -0.95, 0], und: [0.2, -1, 0], low: [0.8, 0.6, 0], elb: [0, -1, 0], tail: [-0.5, -0.8, 0] };
// how far each part of a wing swings in a beat, how late it follows, and when it opens as he unfolds
const WING = { arm: [0.78, 0, 0], fore: [0.92, 0.35, 0.25], hand: [1.12, 0.75, 0.5], claw: [1.2, 1, 0.65], low: [0.4, 0, 0.1], elb: [0.66, 0.15, 0.2], side0: [1, 0.45, 0.35], side1: [1.22, 0.9, 0.6], und: [0.94, 0.5, 0.4], tail: [0.55, 0.4, 0.3] };

const Q = () => new THREE.Quaternion(),
  X = V(1, 0, 0),
  Y = V(0, 1, 0),
  _q = Q(),
  _r = Q(),
  _v = V(),
  _w = V();
const frame = (d, a) => {
  const y = d.clone().normalize(),
    x = a.clone().addScaledVector(y, -a.dot(y)).normalize();
  return new THREE.Matrix4().makeBasis(x, y, V().crossVectors(x, y));
};
const mirror = (P) => {
  const o = { ...P };
  for (const n in P) if (n.endsWith('L')) o[n.slice(0, -1) + 'R'] ||= P[n].map((v, i) => (i % 3 ? v : -v));
  return o;
};

export class Lord {
  constructor() {
    const A = actor('lord');
    this.at = Object.fromEntries(A.names.map((n, i) => [n, i]));
    this.up = A.up;
    this.dir = A.dir.map((d) => V(...d).normalize());
    this.part = A.names.map((n) => /[LR]$/.test(n) && [n.slice(0, -1), n.endsWith('L') ? -1 : 1]);
    this.bones = A.names.map((n, i) => {
      const b = new THREE.Bone();
      if (i) b.position.fromArray(A.off[i]);
      return b;
    });
    this.bones.forEach((b, i) => i && this.bones[A.up[i]].add(b));
    this.mat = charMaterial(0, 'lord');
    this.u = this.mat.userData.u;
    this.mesh = new THREE.SkinnedMesh(A.g, this.mat);
    this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    // the root sits at his hips, so he can turn over in the air; `stand` is how high they are above his feet
    this.root = new THREE.Group();
    this.root.rotation.order = 'YXZ';
    this.root.add(this.bones[0], this.mesh);
    this.mesh.bind(new THREE.Skeleton(this.bones, A.inv), new THREE.Matrix4());
    this.stand = A.off[0][1];
    this.poses = Object.fromEntries(Object.entries(POSES).map(([k, P]) => [k, this.shape(P)]));
    this.now = this.poses.rest.map((q) => q.clone());
    this.from = this.poses.rest.map((q) => q.clone());
    this.out = this.now.map(Q);
    this.t = 0;
    this.phase = 0;
    this.beat = this.jaw = this.lid = this.lookK = 0;
    this.k = 1;
    this.sway = V(0, -1, 0);
    this.swing = V();
    this.last = null;
    this.set('rest');
  }
  // where every bone of a pose ends up, in his own space
  shape(P) {
    P = mirror(P);
    const out = [];
    this.dir.forEach((rest, i) => {
      const n = this.bones[i] && Object.keys(this.at)[i],
        d = P[n],
        up = i ? out[this.up[i]] : Q();
      if (!d) return out.push(up.clone());
      if (d.length === 5) return out.push(Q().setFromEuler(new THREE.Euler(d[0], d[1], d[2], 'YXZ')).premultiply(up));
      if (d.length === 3) return out.push(Q().setFromUnitVectors(rest, V(...d).normalize()));
      const [k, s] = this.part[i],
        a = SIDE[k],
        from = frame(rest, V(-a[0] * s, a[1], a[2]));
      out.push(Q().setFromRotationMatrix(frame(V(d[0], d[1], d[2]), V(d[3], d[4], d[5])).multiply(from.invert())));
    });
    return out;
  }
  set(name) {
    this.to = this.poses[name];
    this.now.forEach((q, i) => q.copy(this.to[i]));
    this.k = 1;
  }
  // `spread` opens the wings from the shoulder outward instead of all at once; `snap` overshoots a little
  go(name, dur = 1, spread = 0, snap = 0) {
    this.from.forEach((q, i) => q.copy(this.now[i]));
    this.to = this.poses[name];
    this.k = 0;
    this.dur = dur;
    this.spread = spread;
    this.snap = snap;
  }
  update(dt) {
    this.t += dt;
    if (this.k < 1) {
      this.k = Math.min(1, this.k + dt / this.dur);
      this.now.forEach((q, i) => {
        const late = this.part[i] ? (WING[this.part[i][0]]?.[2] || 0) * this.spread : 0,
          t = clamp((this.k - late) / (1 - late)),
          e = smooth(0, 1, t);
        q.copy(this.from[i]).slerp(this.to[i], e + this.snap * Math.sin(t * Math.PI) * t * 0.25);
      });
    }
    // cloth and chains fall the way the world pulls them, and lag behind when he moves
    const p = this.root.position;
    this.last ||= p.clone();
    _v.subVectors(this.last, p).divideScalar(Math.max(dt, 1e-3) * 7).clampLength(0, 1.6);
    this.last.copy(p);
    _v.y -= 1;
    _v.applyQuaternion(_q.copy(this.root.quaternion).invert()).normalize();
    this.swing.addScaledVector(_w.subVectors(_v, this.sway), 60 * dt).multiplyScalar(Math.exp(-6 * dt));
    this.sway.addScaledVector(this.swing, dt);

    this.phase += dt * Math.PI * 2 * (this.rate || 1.5);
    const breath = Math.sin(this.t * 1.7) * 0.022 * (1 - this.lid * 0.6),
      chest = Q().setFromAxisAngle(X, -breath),
      neck = chest.clone(),
      head = chest.clone();
    if (this.look && this.lookK > 0.01) {
      this.bones[this.at.head].getWorldPosition(_w);
      _v.copy(this.look).sub(_w).applyQuaternion(_q.copy(this.root.quaternion).invert());
      const yaw = clamp(Math.atan2(_v.x, _v.z), -1.1, 1.1) * this.lookK,
        pitch = clamp(-Math.atan2(_v.y, Math.hypot(_v.x, _v.z)), -0.7, 0.8) * this.lookK;
      this.yaw = damp(this.yaw || 0, yaw, 5, dt);
      this.pitch = damp(this.pitch || 0, pitch, 5, dt);
      for (const [q, k] of [[neck, 0.45], [head, 1]]) q.multiply(_q.setFromAxisAngle(Y, this.yaw * k)).multiply(_r.setFromAxisAngle(X, this.pitch * k));
    }
    this.now.forEach((q, i) => {
      const o = this.out[i].copy(q),
        [k, s] = this.part[i] || [],
        w = WING[k];
      if (w) {
        const at = this.phase - w[1];
        if (this.beat > 0.01) {
          // the wing pulls in on its way back and opens for the stroke
          o.slerp(this.poses.loose[i], this.beat * 0.34 * Math.max(0, -Math.cos(at)) * Math.min(1, w[1] * 2));
          o.premultiply(_q.setFromAxisAngle(Y, s * this.beat * w[0] * (Math.sin(at) + 0.12)));
        }
        o.premultiply(_q.setFromAxisAngle(Y, s * Math.sin(this.t * 1.7 - w[1]) * 0.02 * w[0])).premultiply(chest);
      } else if (k === 'chain') o.setFromUnitVectors(this.dir[i], _v.copy(this.sway).normalize());
      else if (i === this.at.chest) o.premultiply(chest);
      else if (i === this.at.neck) o.premultiply(neck);
      else if (i === this.at.head) o.premultiply(head);
      else if (i === this.at.jaw) o.copy(this.out[this.at.head]).multiply(_q.setFromAxisAngle(X, this.jaw * 0.5));
      else if (i >= this.at.cloth0 && i <= this.at.cloth2) {
        // the loincloth stays in front of his legs, and clears his belt when he hangs
        const c = i - this.at.cloth0,
          d = _v.copy(this.sway);
        d.z = Math.max(d.z * (0.6 + c * 0.3), 0) + (c ? 0.05 : 0.08) + (c ? 0 : 0.5 * Math.max(0, d.y));
        o.setFromUnitVectors(this.dir[i], d.normalize());
      }
    });
    this.bones.forEach((b, i) => (i ? b.quaternion.copy(this.out[this.up[i]]).invert().multiply(this.out[i]) : b.quaternion.copy(this.out[0])));
    this.u.uLid.value = this.lid;
  }
  head(o = V()) {
    this.root.updateMatrixWorld(true);
    return this.bones[this.at.head].getWorldPosition(o);
  }
}
