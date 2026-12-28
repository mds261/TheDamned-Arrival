// What the harbour's dead wear and carry: weed on the drowned, a lantern and an oar for the Ferryman.
// Geometry and materials are made once and shared by every one of them.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

let kit = null;
const at = (g, x, y, z, rx = 0, ry = 0, rz = 0) => g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z));
// a strand hanging from a point, bending outward and curling at the end
function strand(x, y, z, a, len, w, curl) {
  const g = new THREE.PlaneGeometry(w, len, 1, 6),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = 0.5 - p.getY(i) / len;
    p.setXYZ(i, p.getX(i) * (1 - t * 0.75) + Math.sin(t * 7 + a * 3) * 0.018, -t * len, Math.sin(t * 2.4) * curl + Math.sin(t * 11 + a) * 0.012);
  }
  g.computeVertexNormals();
  return at(g, x, y, z, 0, a);
}
function make() {
  const weed = new THREE.MeshStandardMaterial({ color: 0x1d2a14, roughness: 0.28, side: 2 }),
    iron = new THREE.MeshStandardMaterial({ color: 0x22282a, roughness: 0.45, metalness: 0.7 }),
    wood = new THREE.MeshStandardMaterial({ color: 0x2b2219, roughness: 0.62 }),
    fire = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.7, 4.2, 2.1) }),
    drape = [],
    hair = [];
  for (let i = 0; i < 13; i++) {
    const a = (i / 13) * Math.PI * 2 + Math.sin(i * 5) * 0.2;
    drape.push(strand(Math.sin(a) * 0.17, 0.17 + Math.sin(i * 3) * 0.03, Math.cos(a) * 0.12, a, 0.34 + 0.3 * Math.abs(Math.sin(i * 7.7)), 0.05, 0.07));
  }
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * 0.35 + (i / 8) * Math.PI * 1.3;
    hair.push(strand(Math.sin(a) * 0.085, 0.19, Math.cos(a) * 0.09, a, 0.24 + 0.16 * Math.abs(Math.sin(i * 4.1)), 0.05, 0.06));
  }
  const cage = [at(new THREE.CylinderGeometry(0.1, 0.12, 0.03, 8), 0, -0.52, 0), at(new THREE.ConeGeometry(0.13, 0.1, 8), 0, -0.2, 0), at(new THREE.TorusGeometry(0.05, 0.008, 5, 12), 0, -0.11, 0), at(new THREE.CylinderGeometry(0.006, 0.006, 0.12, 5), 0, -0.04, 0)];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    cage.push(at(new THREE.CylinderGeometry(0.007, 0.007, 0.28, 4), Math.sin(a) * 0.1, -0.38, Math.cos(a) * 0.1));
  }
  const oar = [at(new THREE.CylinderGeometry(0.026, 0.03, 2.5, 8), 0, 0, 0.55, Math.PI / 2), at(new THREE.BoxGeometry(0.24, 0.72, 0.035), 0, 0, 2.05, Math.PI / 2), at(new THREE.BoxGeometry(0.12, 0.2, 0.05), 0, 0, 1.68, Math.PI / 2)];
  return {
    drape: [mergeGeometries(drape), weed],
    hair: [mergeGeometries(hair), weed],
    cage: [mergeGeometries(cage), iron],
    glow: [at(new THREE.SphereGeometry(0.06, 10, 8), 0, -0.38, 0).scale(1, 1, 1), fire],
    oar: [mergeGeometries(oar), wood]
  };
}
const WEAR = { drowned: [['chest', 'drape'], ['head', 'hair']], ferryman: [['chest', 'drape'], ['handL', 'cage'], ['handL', 'glow'], ['handR', 'oar']] };
export function dressFoe(c, k) {
  if (!WEAR[k]) return;
  kit ||= make();
  c.kit = WEAR[k].map(([bone, part]) => {
    const m = new THREE.Mesh(...kit[part]);
    m.castShadow = part === 'oar' || part === 'cage';
    m.part = part;
    c.b[bone].add(m);
    return m;
  });
}
const _q = new THREE.Quaternion();
// the lantern hangs straight down however the arm swings; everything goes when the body turns to ash
export function tickKit(c) {
  const on = c.u.uDis.value < 0.25;
  for (const m of c.kit) {
    m.visible = on;
    if (m.part === 'cage' || m.part === 'glow') m.quaternion.copy(m.parent.getWorldQuaternion(_q).invert());
  }
}
