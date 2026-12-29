// Leather back harness. Weapons lie flat against the hunter's back instead of hanging behind it.
// Its frame: x to the hunter's right, y up along the back, z straight out from it; the origin sits between the shoulder blades.
import * as THREE from 'three';

const std = (color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const X = new THREE.Vector3(),
  Y = new THREE.Vector3(),
  Z = new THREE.Vector3(),
  M = new THREE.Matrix4();

export function backRig() {
  const g = new THREE.Group(),
    hide = std(0x2b1d13, 0.72),
    edge = std(0x1a120c, 0.8),
    iron = std(0x6d6a62, 0.42, 0.85);
  // the back slopes out a little from the shoulders to the coat tails
  Z.set(0, 0.09, -1).normalize();
  X.set(-1, 0, 0);
  Y.crossVectors(Z, X);
  g.quaternion.setFromRotationMatrix(M.makeBasis(X, Y, Z));
  g.position.set(0, 0.4, -0.128);
  const add = (geo, m, x, y, z, r = 0) => {
    const q = new THREE.Mesh(geo, m);
    q.position.set(x, y, z);
    q.rotation.z = r;
    q.castShadow = q.receiveShadow = true;
    g.add(q);
    return q;
  };
  const plate = new THREE.Shape();
  plate.moveTo(-0.1, -0.02);
  plate.quadraticCurveTo(0, 0.02, 0.1, -0.02);
  plate.lineTo(0.125, -0.2);
  plate.lineTo(0.085, -0.5);
  plate.quadraticCurveTo(0, -0.54, -0.085, -0.5);
  plate.lineTo(-0.125, -0.2);
  const geo = new THREE.ExtrudeGeometry(plate, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.008, bevelSegments: 2 });
  g.userData.plate = add(geo, hide, 0, 0, -0.062);
  // two loops that hold the guns down
  for (const [x, y, w] of [[0.012, -0.12, 0.27], [-0.03, -0.33, 0.25]]) {
    add(new THREE.BoxGeometry(w, 0.032, 0.006), edge, x, y, 0.083, -0.44);
    for (const s of [-1, 1]) {
      const c = Math.cos(-0.44),
        n = Math.sin(-0.44);
      add(new THREE.BoxGeometry(0.006, 0.032, 0.09), edge, x + (s * w * c) / 2, y + (s * w * n) / 2, 0.04, -0.44);
    }
    add(new THREE.BoxGeometry(0.036, 0.042, 0.006), iron, x + 0.07, y - 0.033, 0.087, -0.44);
  }
  return g;
}
// a hunter who carries a pack has the weapons strapped to the outside of it, so the plate stays off
export function seat(rig, pack = 0) {
  rig.userData.plate.visible = !pack;
  rig.position.set(0, 0.4, -0.128 - pack);
}
// u, v: where the grip lies; lift: distance from the leather; a: lean of the barrel from straight down; flat: top side out; tip: butt leans in
export function sling(rig, o, { u, v, lift, a, flat, tip = 0 }) {
  Z.set(Math.sin(a), -Math.cos(a), 0);
  if (flat) {
    Y.set(0, 0, 1);
    X.crossVectors(Y, Z);
  } else {
    X.set(0, 0, 1);
    Y.crossVectors(Z, X);
  }
  o.quaternion.setFromRotationMatrix(M.makeBasis(X, Y, Z));
  o.rotateX(-tip);
  o.position.set(u, v, lift);
  rig.add(o);
}
