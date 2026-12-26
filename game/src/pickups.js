// Small models for the things enemies leave behind. Built once each and then cloned.
import * as THREE from 'three';
import { flat } from './gfx.js';

const std = (color, roughness = 0.6, metalness = 0, o = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...o });
const made = {};
function build(k) {
  const g = new THREE.Group(),
    add = (geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
      const q = new THREE.Mesh(geo, m);
      q.position.set(x, y, z);
      q.rotation.set(rx, ry, rz);
      q.castShadow = true;
      g.add(q);
    },
    box = (w, h, d) => new THREE.BoxGeometry(w, h, d),
    cyl = (a, b, h, n = 12) => new THREE.CylinderGeometry(a, b, h, n),
    H = Math.PI / 2;
  if (k === 'shells') {
    const card = std(0x5d1713, 0.8),
      paper = std(0xc9bfa4, 0.9),
      red = std(0xa31d14, 0.45),
      brass = std(0xb88a34, 0.3, 0.7);
    add(box(0.17, 0.075, 0.12), card, 0, 0.038, 0);
    add(box(0.172, 0.03, 0.122), paper, 0, 0.042, 0);
    for (const [x, z, r] of [[0.14, 0.03, 0.3], [0.15, -0.04, -0.6], [-0.02, 0.11, 1.2], [0.05, 0.1, 1.5]]) {
      const s = Math.sin(r),
        c = Math.cos(r);
      add(cyl(0.011, 0.011, 0.05), red, x, 0.011, z, 0, -r, H);
      add(cyl(0.0122, 0.0122, 0.014), brass, x - c * 0.031, 0.012, z - s * 0.031, 0, -r, H);
    }
  } else if (k === 'rounds') {
    const m = std(0x23262a, 0.42, 0.75),
      brass = std(0xb88a34, 0.3, 0.7);
    add(box(0.035, 0.026, 0.19), m, 0, 0.014, 0);
    add(box(0.035, 0.026, 0.17), m, 0.055, 0.014, 0.01, 0, 0.35, 0);
    add(cyl(0.006, 0.006, 0.05), brass, 0, 0.026, -0.1, H, 0, 0);
    for (let i = 0; i < 4; i++) add(cyl(0.006, 0.006, 0.045), brass, -0.06 - i * 0.014, 0.007, 0.04 - i * 0.03, H, i, 0);
  } else if (k === 'medkit') {
    const tin = std(0xcfc9b8, 0.45, 0.25),
      red = std(0x9c1712, 0.5);
    add(box(0.21, 0.07, 0.14), tin, 0, 0.036, 0);
    add(box(0.213, 0.006, 0.143), std(0x8d8878, 0.5, 0.3), 0, 0.045, 0);
    add(box(0.075, 0.004, 0.024), red, 0, 0.073, 0);
    add(box(0.024, 0.004, 0.075), red, 0, 0.0732, 0);
    add(cyl(0.028, 0.028, 0.045), std(0xd8d0bd, 0.95), 0.15, 0.028, 0.03, 0, 0.6, H);
  } else if (k === 'purge') {
    const iron = std(0x2a2c30, 0.4, 0.8),
      glow = std(0x150a2a, 0.2, 0, { emissive: 0x7a3cff, emissiveIntensity: 3 });
    add(cyl(0.036, 0.036, 0.11), glow, 0, 0.04, 0, 0, 0.4, H);
    for (const x of [-0.05, 0, 0.05]) add(cyl(0.041, 0.041, 0.014), iron, x * 0.92, 0.041, x * -0.39, 0, 0.4, H);
    add(cyl(0.012, 0.012, 0.03), iron, 0.075, 0.042, -0.03, 0, 0.4, H);
  } else if (k === 'bottle') {
    const glass = std(0x5a2c0a, 0.12, 0, { emissive: 0x2c1002 }),
      rag = std(0xb8ab90, 0.95);
    add(cyl(0.036, 0.038, 0.13, 14), glass, 0, 0.038, 0, 0, 0, H);
    add(cyl(0.013, 0.034, 0.045, 14), glass, -0.087, 0.038, 0, 0, 0, H);
    add(cyl(0.012, 0.012, 0.04, 10), glass, -0.125, 0.038, 0, 0, 0, H);
    add(box(0.07, 0.012, 0.028), rag, -0.17, 0.024, 0.006, 0, 0.3, 0.35);
  } else {
    const wood = std(0x4a3018, 0.7),
      steel = std(0x9aa2a8, 0.3, 0.85),
      tie = std(0x6a2018, 0.9);
    for (let i = 0; i < 5; i++) {
      const z = (i % 3) * 0.018 - 0.018,
        y = 0.01 + Math.floor(i / 3) * 0.016;
      add(cyl(0.006, 0.006, 0.34, 7), wood, 0, y, z, 0, 0, H);
      add(new THREE.ConeGeometry(0.011, 0.045, 6), steel, 0.19, y, z, 0, 0, -H);
    }
    add(box(0.03, 0.036, 0.062), tie, -0.03, 0.018, 0);
  }
  g.scale.setScalar(1.35);
  return flat(g);
}
export function makePickup(k) {
  const g = (made[k] ||= build(k)).clone();
  return g;
}
