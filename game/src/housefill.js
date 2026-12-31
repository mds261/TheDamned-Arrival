// What stands in the old house and its yard, and what has grown over it.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { V, lerp, clamp, noise2, rng } from './util.js';
import { MAT, U } from './gfx.js';
import { car, railing, statue } from './city.js';
import { candles, cross } from './dressing.js';
import { TONES, bake, charMaterial } from './characters.js';
import * as K from './kit.js';
import * as H from './housekit.js';
import { UP, HANG, HOLES } from './house.js';

const { OAK, WALNUT, EBONY, BRASS, IRON } = H,
  PI = Math.PI,
  C3 = (c) => new THREE.Color(c),
  STONE = 0x8d877c;

// a piece of furniture: where, which way it faces, the block it takes up, and how to make it
function piece(W, x, z, ry, w, d, h, f, y = 0, o = {}) {
  f(W.k.at(x, y, z, ry, o.rx, o.rz));
  if (h) W.col(x, z, w, d, y + h, { rot: ry, y0: y });
}
function lustre(k, x, y, z, top, W, lit = 0, r = 0.8) {
  const t = k.at(x, y, z, 0.2, 0.03, 0.05),
    n = 8;
  t.turn('metal', [[0, 0], [0.05, 0.02], [0.09, 0.09], [0.05, 0.17], [0.03, 0.3], [0.07, 0.42], [0.03, 0.55], [0.02, 0.8], [0.05, 0.86], [0, 0.92]], 0, -0.1, 0, BRASS, 12);
  k.bar('metal', V(x, y + 0.7, z), V(x, top, z), 0.014, IRON, 5);
  k.turn('plaster', [[0.5, 0], [0.42, -0.03], [0.4, -0.06], [0.2, -0.07], [0.12, -0.12], [0, -0.13]].reverse(), x, top, z, 0x8e8878, 22);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * PI * 2,
      p = (q, h) => V(Math.cos(a) * q, h, Math.sin(a) * q);
    t.tube('metal', [p(0.04, 0.3), p(r * 0.4, 0.05), p(r * 0.8, 0.02), p(r, 0.16)], 0.013, BRASS, 5, 12);
    t.turn('metal', [[0.01, 0], [0.05, 0.015], [0.055, 0.024], [0.016, 0.02]], Math.cos(a) * r, 0.16, Math.sin(a) * r, BRASS, 9);
    const h = k.R.range(0.05, 0.14);
    t.turn('plaster', [[0.014, 0], [0.013, h], [0, h]], Math.cos(a) * r, 0.18, Math.sin(a) * r, 0xcfc2a0, 7);
    if (lit && k.R() < 0.75) W.flames.push([...p(r, 0.18 + h + 0.045).applyMatrix4(t.M).toArray(), 0.045]);
    // drops of glass, half of them gone
    for (let j = 0; j < 5; j++) if (k.R() < 0.55) t.turn('glass', [[0, 0], [0.013, 0.02], [0.009, 0.045], [0, 0.05]], Math.cos(a + j * 0.13) * r * (0.95 - j * 0.02), 0.06 - k.R() * 0.05, Math.sin(a + j * 0.13) * r * 0.95, 0xffffff, 5);
    const e = (i + 1) / n;
    t.tube('metal', [p(r, 0.12), V(Math.cos((a + e * PI * 2) / 2) * r * 0.9, 0.0, Math.sin((a + e * PI * 2) / 2) * r * 0.9), V(Math.cos(e * PI * 2) * r, 0.12, Math.sin(e * PI * 2) * r)], 0.005, BRASS, 4, 8);
  }
}
const spill = (k, x, z, r, n, y = 0) => {
  for (let i = 0; i < n; i++) {
    const a = k.R() * 7,
      d = Math.sqrt(k.R()) * r,
      c = C3([0x4a1c18, 0x1f2c24, 0x26303c, 0x5a4428, 0x33261c, 0x6a5a3c][(k.R() * 6) | 0]).multiplyScalar(k.R.range(0.5, 1.1)),
      px = x + Math.cos(a) * d,
      pz = z + Math.sin(a) * d,
      h = y + k.R() * 0.12 * (1 - d / r);
    if (k.R() < 0.3) {
      // open, face down
      for (const s of [-1, 1]) k.at(px, h + 0.03, pz, a).box('cloth', s * 0.075, 0, 0, 0.15, 0.02, 0.22, c, 0, 0, -s * 0.34);
    } else k.box('cloth', px, h, pz, 0.17, k.R.range(0.025, 0.055), 0.24, c, k.R() * 6, k.R.range(-0.15, 0.15), k.R.range(-0.15, 0.15));
  }
};

export function furnish(W) {
  const k = W.k,
    R = W.R,
    P = (...a) => piece(W, ...a),
    wall = (ax, s, at, u, y = 0) => W.on(ax, s, at, u, u, y)[0]; // a frame on a wall, its origin at u
  const D = HOLES.filter((h) => !h.win);

  /* the doors that still hang */
  W.hang(D[1], -1, 1.75, 2.6);
  W.hang(D[2], 1, 2.9, 1.5);
  W.hang(D[3], 1, 1.7, null);
  W.hang(D[4], 1, 2.8, 2.9);
  W.hang(D[5], -1, 2.7, 1.8);
  W.hang(D[6], 1, 1.6, 2.7);
  W.hang(D[8], 1, 2.7, 2.4);
  W.hang(D[9], -1, 2.9, 1.2, 0x8a8676);
  W.hang(D[10], 1, 1.9, 2.8);
  // and doors that will not open
  const shut = (ax, s, at, u, y, c = WALNUT, boards = 0) => {
    const q = wall(ax, s, at, u, y).at(0, 0, 0.002);
    H.casing(q, 1, 2.3, c === WALNUT ? OAK : c);
    H.leaf(q.at(-0.49, 0.01, 0.01), 0.98, 2.28, c);
    if (boards) H.boardUp(q.at(0, 0.3, 0.05), 1, 1.8, boards);
  };
  shut('x', 1, -5, 5.6, UP, WALNUT, 3);
  shut('x', -1, 5, 12.3, UP, WALNUT, 0);
  shut('x', 1, 5.3, 13.2, 0, 0x8a7a5c);

  /* hall */
  P(1.65, -4.82, 0, 0.55, 0.32, 2.1, (t) => H.clockTall(t));
  P(7.2, -4.7, 0, 1.3, 0.45, 0.8, (t) => {
    H.table(t, 1.3, 0.42, 0.8);
    H.candelabra(t, -0.25, 0.8, 0, W, 1);
    H.goblet(t, 0.3, 0.8, 0.05, 1);
    H.books(t, 0.2, 0.5, 0.8, -0.08, 0.2);
  });
  H.mirror(wall('x', 1, -5, 7.2, 1.75), 0, 0, 0.9, 1.25, { tilt: -0.05 });
  W.lamp_('hall', 6.95, 1.75, -4.3, 0xff9a48, 8, 7);
  P(7.6, 4.68, PI, 1.7, 0.5, 0.9, (t) => {
    // a hall settle with a coat thrown over its end
    t.box('varnish', 0, 0.42, 0, 1.7, 0.05, 0.48, WALNUT);
    t.box('varnish', 0, 0.42, -0.23, 1.7, 0.75, 0.04, WALNUT);
    for (const s of [-0.82, 0.82]) t.box('varnish', s, 0, 0, 0.06, 0.72, 0.48, WALNUT);
    for (let i = 0; i < 3; i++) t.soft('varnish', -0.54 + i * 0.54, 0.6, -0.2, 0.44, 0.46, 0.03, 0.012, OAK);
    H.drape(t.at(0.4, 0.74, 0.22), 0, 0, 0.42, 0.55, 1, { c: 0x2e2a26, tie: 0, z: 0, folds: 3 });
  });
  H.picture(wall('x', 1, -5, 9.6, 2.0), 0, 0, 0.85, 1.1, 0);
  H.picture(wall('x', 1, -5, 11.8, 2.05), 0, 0, 0.85, 1.1, 1, { tilt: 0.09 });
  H.picture(wall('x', -1, 5, 10.2, 2.0), 0, 0, 0.9, 1.15, 2);
  H.picture(wall('x', -1, 5, 1.7, 1.95), 0, 0, 1.25, 0.85, 3, { tilt: -0.04 });
  H.rug(k, 3, 0, 3.6, 2.5, 0.05);
  lustre(k, 7.25, 5.1, 0, UP + 4.4, W, 0, 1.05);
  for (const s of [-1, 1]) {
    // a lamp on each newel, one of them out
    const t = k.at(5.08, 1.42, s * 1.41);
    H.lantern(t);
    if (s < 0) W.flames.push([5.08, 1.57, -1.41, 0.05]);
  }
  W.lamp_('hall', 4.6, 1.75, -1.5, 0xff9a48, 6, 6.5);
  H.plasterFall(k, 2.6, 3.2, 1.1, 34);
  H.plasterFall(k, 10.4, -3.6, 0.9, 26);
  P(1.3, 3.6, 0, 0.4, 0.4, 0, (t) => {
    // a hat stand gone over
    t.at(0.2, 0.1, 0, 0.9, 0, PI / 2 - 0.06).turn('varnish', [[0.16, 0], [0.05, 0.05], [0.025, 0.4], [0.03, 1], [0.02, 1.7], [0.04, 1.75], [0, 1.8]], 0, 0, 0, WALNUT, 9);
  });

  /* parlour */
  P(7.3, -5.3, PI, 1.95, 0.9, 1.25, (t) => {
    H.fireplace(t, 1.7, { paper: 0xb0604e });
    H.candelabra(t, -0.6, 1.26, 0.2, W, 1, 0.9);
    H.goblet(t, 0.1, 1.26, 0.22);
    H.bottle(t, 0.42, 1.26, 0.2);
    H.mirror(t.at(0, 2.2, 0.17), 0, 0, 1, 1.3, { tilt: 0.06 });
  });
  W.lamp_('parlour', 7.8, 1.85, -6.1, 0xff9440, 8, 7);
  H.rug(k, 6.4, -8.4, 3.6, 2.6, -0.08);
  P(6.7, -9.8, 0.06, 2, 0.8, 0.9, (t) => H.sofa(t, 2, 0x56674f));
  P(4.7, -7.1, 1.9, 0.75, 0.75, 1, (t) => H.wingChair(t, 0x74412f));
  piece(W, 2.2, -6.5, 0.5, 0.8, 1, 0.7, (t) => H.wingChair(t, 0x74412f), 0.36, { rx: -PI / 2 + 0.08 });
  P(8.5, -11, 0, 0.8, 0.8, 0.7, (t) => {
    H.roundTable(t);
    H.candelabra(t, 0, 0.7, 0, W, 0, 0.8);
    H.bottle(t, 0.22, 0.7, 0.12, 0x2a2016, 1);
    H.goblet(t, -0.2, 0.7, 0.14);
  });
  P(4.9, -12.66, 0, 1.55, 0.6, 1.25, (t) => {
    H.upright(t);
    H.candelabra(t, -0.5, 1.28, -0.1, W, 0, 0.8);
  });
  P(5.1, -11.9, 0.5, 0.4, 0.4, 0, (t) => H.roundTable(t, 0.2, 0.5));
  P(0.78, -9.3, PI / 2, 1.5, 0.52, 1, (t) => {
    H.sideboard(t, 1.5);
    H.bottle(t, 0.3, 0.99, 0.02);
    H.plate(t, -0.3, 0.99, 0);
  });
  H.picture(wall('z', 1, 0.45, -9.3, 2.15), 0, 0, 0.95, 1.2, 4, { tilt: 0.05 });
  H.picture(wall('z', -1, 9.5, -6.7, 2.05), 0, 0, 0.8, 1.05, 5);
  H.plasterFall(k, 2.4, -11.4, 0.9, 22);

  /* library */
  for (const x of [10.7, 12.25, 13.8]) P(x, -5.48, PI, 1.5, 0.36, 2.7, (t) => H.bookcase(t, 1.5, 2.75, { bad: x > 13 }));
  P(9.98, -6.55, PI / 2, 1.5, 0.36, 2.7, (t) => H.bookcase(t, 1.5, 2.75));
  P(9.98, -11.7, PI / 2, 1.5, 0.36, 2.7, (t) => H.bookcase(t, 1.5, 2.75, { full: 0.6 }));
  for (const x of [13.85, 15.3]) P(x, -12.82, 0, 1.4, 0.36, 2.7, (t) => H.bookcase(t, 1.4, 2.75));
  P(18.7, -12.82, 0, 1.4, 0.36, 2.7, (t) => H.bookcase(t, 1.4, 2.75, { full: 0.7 }));
  for (const z of [-7.9, -6.35]) P(19.57, z, -PI / 2, 1.5, 0.36, 2.7, (t) => H.bookcase(t, 1.5, 2.75));
  // one has come down against its neighbours
  H.bookcase(k.at(12.5, 0.3, -8.35, 0.16, 0.98), 1.6, 2.6, { full: 0.35 });
  W.col(12.4, -7.4, 1.7, 2.4, 1.6, { rot: 0.16 });
  spill(k, 12.5, -9.3, 1.5, 70);
  spill(k, 15, -7, 1.6, 26);
  P(16.5, -10, -0.12, 1.7, 0.9, 0.8, (t) => {
    H.table(t, 1.7, 0.85, 0.78);
    for (const s of [-1, 1]) t.soft('varnish', s * 0.56, 0.1, 0, 0.42, 0.56, 0.7, 0.012, WALNUT);
    H.candelabra(t, 0.6, 0.78, -0.18, W, 1, 0.9);
    H.books(t, -0.75, -0.42, 0.78, -0.22, 0.24, 1);
    // the family Bible, open
    for (const s of [-1, 1]) t.box('plaster', s * 0.15, 0.785, 0.04, 0.29, 0.035, 0.4, 0xa89c7c, 0, 0, -s * 0.09);
    t.box('cloth', 0, 0.78, 0.04, 0.64, 0.012, 0.44, 0x2a1512);
  });
  W.lamp_('library', 17.1, 1.75, -10.1, 0xff9a48, 7, 6);
  piece(W, 16.7, -9.0, 2.9, 0.5, 0.5, 0, (t) => H.chair(t, WALNUT, 0x3a4634));
  P(18.8, -11.6, 0.4, 0.6, 0.6, 0.9, (t) => {
    // a globe
    H.roundTable(t, 0.3, 0.5);
    t.put('art', new THREE.SphereGeometry(0.3, 20, 14).rotateZ(0.4).translate(0, 0.88, 0), 0x9a8a68);
    t.put('metal', new THREE.TorusGeometry(0.33, 0.012, 6, 30).rotateY(0.6).translate(0, 0.88, 0), BRASS);
  });
  {
    // the rolling steps
    const t = k.at(13.2, 0, -6.15, 0, 0.2);
    for (const s of [-0.22, 0.22]) t.box('varnish', s, 0, 0, 0.05, 2.6, 0.06, OAK);
    for (let i = 0; i < 8; i++) t.box('varnish', 0, 0.28 + i * 0.29, 0, 0.42, 0.03, 0.09, OAK);
  }

  /* dining room */
  P(0.45, 9.3, PI / 2, 1.95, 0.9, 1.25, (t) => {
    H.fireplace(t, 1.8, { paper: 0x5d7f8c });
    H.candelabra(t, 0.62, 1.26, 0.2, W, 0, 0.9);
    H.plate(t, -0.1, 1.26, 0.2, 0.15, 0x7c6f58);
  });
  W.fx.push({ p: V(0.72, 0.16, 9.3), kind: 'fire', s: 0.34 }, { p: V(0.8, 0.2, 9.3), kind: 'ember', s: 0.4 });
  W.lamp_('dining', 1.35, 0.7, 9.3, 0xff6a22, 13, 6.5, 0.4);
  H.picture(wall('z', 1, 0.45, 9.3, 2.35), 0, 0, 1.3, 0.9, 7 - 4);
  P(6, 9.4, 0, 4.6, 2.2, 0.8, (t) => {
    H.table(t, 4.6, 1.25, 0.78, WALNUT, 6);
    H.drape(t.at(-2.32, 0.79, 0.66, PI / 2), 0, 0, 1.3, 0.62, 1, { c: 0x8c8672, tie: 0, z: 0.02, folds: 5, rag: 0.4 });
    t.box('cloth', 0.35, 0.782, 0, 3.7, 0.006, 1.26, 0x8c8672);
    for (const [x, l] of [[-1.1, 1], [1, 1]]) H.candelabra(t, x, 0.79, 0, W, l);
    for (let i = 0; i < 5; i++)
      for (const s of [-1, 1]) {
        const x = -1.8 + i * 0.9;
        if (R() < 0.8) H.plate(t, x + R.range(-0.06, 0.06), 0.79, s * 0.42, 0.13, 0x9c9482, R() < 0.2 ? 0.3 : 0);
        if (R() < 0.7) H.goblet(t, x + 0.2, 0.79, s * 0.3, R() < 0.4);
        // chairs, not all of them on their feet
        const down = (i === 1 && s > 0) || (i === 4 && s < 0);
        H.chair(down ? t.at(x + 0.3, 0.24, s * 1.3, 0.7, 0, PI / 2 - 0.05) : t.at(x, 0, s * (0.86 + R() * 0.2), (s > 0 ? PI : 0) + R.range(-0.3, 0.3)), WALNUT, 0x35464c);
      }
    // what they were given to eat
    H.lump(t, -0.15, 0.83, 0.06, 0.22, 0.6);
    H.lump(t, 0.14, 0.81, -0.1, 0.14, 0.6);
  });
  W.lamp_('dining', 6, 1.65, 9.4, 0xff9a48, 11, 7.5);
  lustre(k, 6, 2.3, 9.4, 3.68, W, 0, 0.8);
  P(8.4, 5.62, 0, 2.2, 0.55, 1, (t) => {
    H.sideboard(t, 2.2);
    H.bottle(t, -0.7, 0.99, 0);
    H.bottle(t, -0.56, 0.99, 0.08, 0x2a1a12);
    H.plate(t, 0.2, 0.99, 0, 0.18);
    H.candelabra(t, 0.75, 0.99, 0, W, 0);
  });
  H.picture(wall('x', 1, 5.3, 8.4, 2.1), 0, 0, 1.1, 1.3, 6);
  H.picture(wall('x', -1, 13, 5.25, 2.1), 0, 0, 0.95, 1.2, 0, { tilt: 0.12 });
  H.plasterFall(k, 9.6, 11.8, 1, 26);

  /* kitchen */
  P(19.38, 7.5, -PI / 2, 1.6, 0.76, 1, (t) => {
    H.range(t);
    H.pot(t, -0.5, 0.92, 0.08, 1.1, 0x4a4038);
    H.pot(t, 0.42, 0.92, 0.08, 0.8);
  });
  P(15.3, 9.2, 0, 2.5, 1.05, 0.82, (t) => {
    H.table(t, 2.5, 1.05, 0.8, 0x7a6248);
    H.pot(t, 0.8, 0.8, 0.2, 1, 0x5a3c28, 0.9);
    H.plate(t, -0.7, 0.8, -0.2);
    H.plate(t, -0.68, 0.815, -0.18);
    t.box('metal', 0.1, 0.8, 0.1, 0.32, 0.01, 0.09, 0x8a8a88, 0.5);
    t.box('wood', -0.1, 0.8, 0.14, 0.14, 0.03, 0.035, 0x33241c, 0.5);
    H.bottle(t, -1, 0.8, 0.3, 0x1f2f22, 1);
  });
  {
    // pans over the table
    const t = k.at(15.3, 2.5, 9.2);
    for (const s of [-0.35, 0.35]) t.bar('metal', V(-1, 0, s), V(1, 0, s), 0.014, IRON);
    for (const s of [-1, 1]) for (const e of [-0.35, 0.35]) t.bar('metal', V(s * 0.9, 0, e), V(s * 0.9, 1.2, e), 0.008, IRON, 4);
    for (let i = 0; i < 8; i++) if (i !== 3) H.pot(t.at(-0.85 + i * 0.24, -0.14, i % 2 ? 0.35 : -0.35, 0, 0, -PI / 2), -0.3, 0, 0, R.range(0.65, 1), [0x6a4a34, 0x3a3632][i % 2]);
  }
  P(15.5, 12.7, PI, 1.5, 0.6, 0.9, (t) => {
    t.soft('stone', 0, 0.62, 0, 1.4, 0.26, 0.56, 0.02, 0x7c776c);
    t.box('dark', 0, 0.8, 0, 1.24, 0.085, 0.42, 0x0c0b0a);
    for (const s of [-0.58, 0.58]) t.box('brick', s, 0, 0, 0.2, 0.62, 0.5, 0x6a4a40);
    t.tube('metal', [V(0, 1.0, -0.26), V(0, 1.25, -0.22), V(0, 1.27, -0.05), V(0, 1.15, 0)], 0.016, BRASS, 6, 12);
  });
  P(12.75, 12.75, PI, 1.7, 0.46, 2.1, (t) => {
    // a dresser with what is left of the plates
    H.sideboard(t, 1.7, 0x7a6248);
    for (const s of [-0.83, 0.83]) t.box('varnish', s, 0.98, -0.12, 0.04, 1.2, 0.24, 0x7a6248);
    for (let i = 0; i < 3; i++) {
      t.box('varnish', 0, 1.32 + i * 0.4, -0.12, 1.66, 0.03, 0.24, 0x7a6248);
      for (let j = 0; j < 6; j++) if (R() < 0.62) H.plate(t.at(-0.68 + j * 0.27, 1.42 + i * 0.4 + 0.06, -0.17, 0, PI / 2 - 0.2), 0, 0, 0, 0.115);
    }
  });
  // flour sacks
  for (const [x, z, s] of [[19.1, 12.4, 1.1], [18.55, 12.65, 0.85], [19.3, 11.7, 0.8]]) H.sack(k.at(x, 0, z, R() * 3, 0.06, 0.08, s));
  W.col(19, 12.4, 1.2, 1, 0.6);
  W.barrel(11.8, 6, 0x5a4030);
  H.lantern(k.at(16.6, 0, 12.5));
  W.flames.push([16.6, 0.15, 12.5, 0.06]);
  W.lamp_('kitchen', 16.6, 0.45, 12.35, 0xffa050, 4, 6.5);

  /* back passage */
  {
    const t = wall('z', 1, 14.3, -1.5, 2.5);
    t.box('varnish', 0, 0, 0.03, 3, 0.16, 0.05, 0x4a3a2e);
    for (let i = 0; i < 9; i++) {
      // the servants' bells
      const x = -1.3 + i * 0.325;
      t.tube('metal', [V(x, 0.05, 0.05), V(x, 0.12, 0.12), V(x + 0.05, 0.06, 0.16), V(x, -0.02, 0.14)], 0.006, IRON, 4, 8);
      t.turn('metal', [[0.045, 0], [0.034, 0.02], [0.026, 0.06], [0.012, 0.08], [0, 0.082]], x, -0.1, 0.14, BRASS, 10, 0, 0, i === 4 ? 0.5 : 0);
    }
    const h = wall('z', 1, 14.3, -3.7, 1.75);
    h.box('varnish', 0, 0, 0.02, 1.6, 0.12, 0.03, 0x4a3a2e);
    for (let i = 0; i < 4; i++) {
      h.tube('metal', [V(-0.6 + i * 0.4, 0.05, 0.03), V(-0.6 + i * 0.4, 0.02, 0.1), V(-0.6 + i * 0.4, 0.08, 0.13)], 0.008, IRON, 5, 8);
      if (i !== 2) H.drape(h, -0.78 + i * 0.4, 0.03, 0.36, R.range(0.8, 1.25), 1, { c: [0x2e2a26, 0x3a2f24, 0, 0x26303a][i], tie: 0, z: 0.13, folds: 2.5 });
    }
  }
  P(19.45, -2.4, -PI / 2, 1.9, 0.45, 1.9, (t) => {
    for (const s of [-0.92, 0.92]) t.box('varnish', s, 0, 0, 0.05, 1.9, 0.42, 0x6e5a48);
    for (let i = 0; i < 4; i++) t.box('varnish', 0, 0.12 + i * 0.52, 0, 1.84, 0.035, 0.42, 0x6e5a48, 0, 0, i === 2 ? -0.05 : 0);
    for (let i = 0; i < 7; i++) H.pot(t, R.range(-0.7, 0.6), 0.16 + ((R() * 3) | 0) * 0.52, R.range(-0.05, 0.05), R.range(0.6, 0.9), 0x4a4038);
    for (let i = 0; i < 7; i++) H.bottle(t, R.range(-0.8, 0.8), 0.16 + ((R() * 3) | 0) * 0.52, R.range(-0.12, 0.12));
  });
  for (let i = 0; i < 3; i++) H.chair(k.at(18.9, i * 0.42, 3.7, 0.4 + i * 0.12, 0.02, 0.03 * i), WALNUT);
  W.col(18.9, 3.7, 0.7, 0.7, 1.4);
  W.crate(15, 0.4, 0.8, 0.3);
  P(15, -0.6, 0.2, 0.8, 0.5, 0.45, (t) => {
    t.soft('varnish', 0, 0, 0, 0.95, 0.42, 0.5, 0.03, 0x4a3426);
    for (const s of [-0.3, 0.3]) t.box('metal', s, 0, 0, 0.05, 0.43, 0.515, IRON);
  });
  H.plasterFall(k, 17, 0.6, 1.3, 36);

  W.lamp_('passage', 17, 2.7, 0, 0x9c2412, 5, 5.5, 0.12);

  /* gallery: nothing burns up here, all the way to his doors */
  P(0.95, 0, PI / 2, 1.8, 0.75, 0.9, (t) => H.sofa(t, 1.75, 0x5a3a34), UP);
  H.rug(k, 7, -4, 7.5, 1.2, 0, { y: UP, part: [1, 0.3] });
  H.rug(k, 7, 4, 7.5, 1.2, 0.01, { y: UP, part: [1, 0.3] });
  for (const [x, n, t] of [[2.2, 5, 0], [8.4, 2, 0.05]]) H.picture(wall('x', 1, -5, x, UP + 1.95), 0, 0, 0.95, 1.2, n, { tilt: t });
  for (const [x, n, t] of [[3.4, 4, -0.1], [9.9, 1, 0]]) H.picture(wall('x', -1, 5, x, UP + 1.95), 0, 0, 0.95, 1.2, n, { tilt: t });
  P(13.4, -4.4, -PI / 2, 0.8, 0.8, 0.75, (t) => {
    H.roundTable(t, 0.34, 0.75);
    H.candelabra(t, 0, 0.75, 0, W, 0);
  }, UP);
  P(1, 4.4, 0, 0.6, 0.6, 1.2, (t) => t.turn('stone', [[0.28, 0], [0.28, 0.08], [0.2, 0.12], [0.18, 0.9], [0.26, 0.96], [0.26, 1.02], [0, 1.02]], 0, 0, 0, STONE, 14), UP);
  for (const g of [K.urn()]) W.part(k.at(1, UP + 1.02, 4.4, 0, 0, 0, 0.6), 'stone', g, STONE);
  H.plasterFall(k, 4, -4, 0.8, 22, UP);
  H.plasterFall(k, 13, 3.6, 0.9, 24, UP);

  /* nursery */
  P(15.1, -9.7, 0.5, 0.6, 0.95, 0.7, (t) => H.cradle(t, 0x9a968a), UP);
  // on its own, since it will move
  W.horse = W.group((t) => H.rocker(t));
  W.horse.position.set(12.9, UP, -10.2);
  W.horse.rotation.y = 2.2;
  W.col(12.9, -10.2, 0.4, 1.2, UP + 0.9, { rot: 2.2, y0: UP });
  H.rug(k, 14.2, -9.8, 3.2, 2.4, 0.2, { y: UP, c: 0x9aa6b0 });
  P(18.7, -7.2, -PI / 2, 1, 1.95, 0.6, (t) => {
    // an iron cot, its blankets thrown back
    for (const z of [-0.95, 0.95]) {
      const h = z < 0 ? 1.15 : 0.8;
      t.tube('metal', [V(-0.45, 0, z), V(-0.45, h - 0.15, z), V(-0.36, h, z), V(0.36, h, z), V(0.45, h - 0.15, z), V(0.45, 0, z)], 0.017, 0x8c897e, 7, 20);
      for (let i = 0; i < 6; i++) t.bar('metal', V(-0.32 + i * 0.128, 0.3, z), V(-0.32 + i * 0.128, h, z), 0.007, 0x8c897e, 5);
    }
    for (const s of [-0.45, 0.45]) t.bar('metal', V(s, 0.32, -0.95), V(s, 0.32, 0.95), 0.014, 0x8c897e);
    t.soft('cloth', 0, 0.33, 0, 0.86, 0.16, 1.84, 0.06, 0x8d8670, 2);
    t.soft('cloth', 0.05, 0.48, -0.72, 0.6, 0.12, 0.32, 0.055, 0x959079, 3, 0.2);
    H.drape(t.at(-0.4, 0.55, 0.1, PI / 2, 0.35), 0, 0, 0.8, 0.6, 1, { c: 0x5c6470, tie: 0, z: 0 });
  }, UP);
  P(17.2, -10, 0.2, 1, 0.7, 0.55, (t) => {
    H.table(t, 0.95, 0.65, 0.54, 0x9a968a);
    t.box('plaster', 0.1, 0.545, 0.04, 0.2, 0.004, 0.28, 0xb5ab8c, 0.3);
    for (const [x, z, a] of [[0, 0.55, PI], [-0.75, 0, PI / 2]]) H.chair(t.at(x, 0, z, a, 0, 0, 0.62), 0x9a968a, 0x5c6470);
  }, UP);
  for (let i = 0; i < 16; i++) k.soft('paint', 14 + R.range(-1.2, 1.4), UP + 0.012, -8.4 + R.range(-0.9, 0.7), 0.09, 0.09, 0.09, 0.008, C3([0x8a3a2a, 0x3a5a7a, 0x9a8240, 0x5a7a4a][i % 4]).multiplyScalar(0.6), 1, R() * 6);
  P(10.4, -12.3, 0.3, 0.9, 0.7, 0.9, (t) => {
    // a dolls' house: this house
    t.box('varnish', 0, 0, 0, 0.8, 0.5, 0.5, 0x7a5148);
    for (const s of [-1, 1]) t.box('varnish', 0, 0.56, s * 0.13, 0.86, 0.02, 0.36, 0x4c5058, 0, s * 0.62);
    t.box('varnish', 0.3, 0.5, 0.2, 0.16, 0.42, 0.16, 0x7a5148);
    t.put('varnish', new THREE.ConeGeometry(0.14, 0.28, 4).rotateY(PI / 4).translate(0.3, 1.06, 0.2), 0x4c5058);
    for (let i = 0; i < 5; i++) for (const y of [0.08, 0.3]) t.box('dark', -0.32 + i * 0.16, y, 0.251, 0.07, 0.12, 0.004, 0x0a0a0c);
  }, UP);
  {
    // the child's own picture of what comes at night
    const q = wall('z', 1, 9.8, -9.2, UP + 1.35).at(0, 0, 0.012, 0, 0, 0.05),
      g = new THREE.PlaneGeometry(0.62, 0.62),
      uv = g.attributes.uv;
    for (let i = 0; i < 4; i++) uv.setXY(i, 0.752 + uv.getX(i) * 0.246, 0.002 + uv.getY(i) * 0.496);
    q.put('art', g);
  }

  /* bedroom */
  P(9.5, 9.6, -PI / 2, 1.85, 2.25, 0.9, (t) => H.bed(t, 1.75, 2.15), UP);
  P(2.2, 5.62, 0, 1.4, 0.6, 2.2, (t) => H.wardrobe(t), UP);
  H.rug(k, 5.4, 9.4, 3.4, 2.4, 0.1, { y: UP });
  P(5.25, 12.68, PI, 1.2, 0.5, 0.8, (t) => {
    H.table(t, 1.2, 0.5, 0.76);
    H.mirror(t.at(0, 1.35, -0.12, 0, -0.1), 0, 0, 0.6, 0.8);
    H.candelabra(t, -0.42, 0.76, 0, W, 0, 0.85);
    H.bottle(t, 0.3, 0.76, 0.05, 0x3a2f42);
    t.box('metal', 0.1, 0.76, 0.12, 0.2, 0.012, 0.05, BRASS, 0.4);
  }, UP);
  P(5.2, 11.8, 0.2, 0.5, 0.5, 0, (t) => H.chair(t.at(0, 0.23, 0, 0, 0, PI / 2 - 0.04), WALNUT, 0x4c2742), UP);
  P(2, 9.3, 1.1, 0.75, 0.75, 1, (t) => H.wingChair(t, 0x5a4a5e), UP);
  P(7.6, 9.6, -PI / 2, 1.3, 0.5, 0.5, (t) => {
    t.soft('varnish', 0, 0.06, 0, 1.3, 0.42, 0.5, 0.03, 0x4a3426);
    for (const s of [-0.45, 0.45]) t.box('metal', s, 0.05, 0, 0.05, 0.44, 0.515, IRON);
  }, UP);
  H.picture(wall('x', 1, 5.3, 9.6, UP + 1.95), 0, 0, 1.2, 0.85, 3);

  /* what is left in his room */
  H.rug(k, 25.5, 0, 6.4, 4, 0.03, { y: UP });
  lustre(k.at(24.6, UP + 0.32, 4.6, 0.6, 0.35, 0.5), 0, 0, 0, 1.2, W, 0, 1.25);
  W.col(24.6, 4.6, 2.2, 2.2, UP + 0.6, { y0: UP });
  for (const [x, z, a, down] of [[22.2, -6.9, 0.5, 0], [23.4, -7.1, -0.2, 0], [22.8, 6.6, 2.7, 1], [31.6, -6.4, 0.9, 1], [33.4, 6.6, 3.3, 0]]) H.chair(down ? k.at(x, UP + 0.24, z, a, 0, PI / 2 - 0.05) : k.at(x, UP, z, a), EBONY, 0x5a1c1a);
  P(34.6, 6.9, PI, 1.6, 0.7, 1.25, (t) => H.upright(t), UP);
  webs(W);
}

function webs(W) {
  const k = W.k,
    w = (x, y, z, s, ry, roll = 0) => H.web(k, x, y, z, s, ry, W.sheer, roll);
  // corners of ceilings, spun down into the room at forty-five degrees
  for (const [x, z, a] of [[0.5, -4.95, -PI / 4], [13.95, 4.95, (3 * PI) / 4]]) w(x, 3.68, z, 0.9, a, -PI / 2);
  for (const [x, z, a] of [[0.5, -12.95, -PI / 4], [9.45, -5.35, (3 * PI) / 4], [9.85, -12.95, -PI / 4], [19.7, -5.35, (3 * PI) / 4], [0.5, 5.35, -PI / 4], [10.95, 12.95, (3 * PI) / 4], [11.35, 5.35, -PI / 4], [19.7, 12.95, (3 * PI) / 4], [14.35, -4.95, -PI / 4]]) w(x, 3.68, z, 1.1, a, -PI / 2);
  for (const [x, z, a] of [[0.5, -4.95, -PI / 4], [13.95, -4.95, -(3 * PI) / 4], [9.85, -12.95, -PI / 4], [19.7, -12.95, -(3 * PI) / 4], [0.5, 12.95, PI / 4], [10.95, 5.35, -(3 * PI) / 4]]) w(x, UP + 3.38, z, 1.2, a, -PI / 2);
  for (const x of [23, 26, 32]) for (const s of [-1, 1]) w(x, 11.8, s * 0.4, 1.7, s > 0 ? -PI / 2 : PI / 2, -PI / 2);
  w(7.3, 5.2, 0.9, 1.1, PI / 2 + 0.3, -PI / 2);
  w(6, 0.85, 8.9, 0.7, 0.4);
}

/* ---------- the yard ---------- */
export function yard(W) {
  const R = W.R,
    k = W.k,
    B = W.B;
  for (const r of [[-100, -100, 0, 100], [0, -100, 37.4, -13.4], [0, 13.4, 37.4, 100], [20.2, -13.4, 37.4, -8.4], [20.2, 8.4, 37.4, 13.4], [37.4, -100, 140, 100]]) W.ground('ground', ...r, { wet: 0.85 });
  // the flagged walk, wider round the fountain
  W.ground('flag', -37, -1.5, -20.5, 1.5, { y: 0.012, wet: 0.9 });
  W.ground('flag', -13.5, -1.5, -3.5, 1.5, { y: 0.012, wet: 0.9 });
  W.ground('flag', -20.5, -3.6, -13.5, 3.6, { y: 0.012, wet: 0.9 });
  W.ground('flag', -3.6, -3.5, 0.1, 3.5, { y: 0.014, wet: 0.5, tint: 0xa09a8c });

  /* porch */
  const c = STONE,
    f = W.on('z', -1, -3.3, 0, 0)[0]; // x along the front, z towards the gate
  for (const z of [-3.05, -1.45, 1.45, 3.05]) {
    k.box('stone', -3.3, 0, z, 0.46, 0.42, 0.46, c);
    k.turn('stone', [[0.2, 0.42], [0.22, 0.46], [0.16, 0.52], [0.155, 0.6], [0.17, 1.6], [0.14, 3.0], [0.17, 3.05], [0.15, 3.1], [0.22, 3.2], [0.22, 3.26]], -3.3, 0, z, c, 16);
    W.col(-3.3, z, 0.46, 0.46, 3.3);
  }
  for (const s of [-1, 1]) {
    k.box('stone', -0.16, 0, s * 3.05, 0.24, 3.26, 0.42, c);
    k.box('stone', -1.7, 3.26, s * 3.05, 3.1, 0.36, 0.4, c);
    // rails at the sides
    H.balustrade(k, V(-3.1, 0, s * 3.05), V(-0.2, 0, s * 3.05), 0.12, 0x8d867a);
    W.col(-1.7, s * 3.05, 3.2, 0.2, 1, { thin: 1 });
    for (const a of [2.25]) H.balustrade(k, V(-3.3, 0, s * (a - 0.6)), V(-3.3, 0, s * (a + 0.6)), 0.1, 0x8d867a);
    W.col(-3.3, s * 2.25, 0.2, 1.3, 1, { thin: 1 });
  }
  k.box('stone', -3.3, 3.26, 0, 0.44, 0.36, 6.5, c);
  W.part(f.at(0, 3.45, 0.18), 'stone', K.moulding('course', 6.9), c);
  k.box('plaster', -1.7, 3.6, 0, 3.7, 0.1, 6.9, 0x8f8b80);
  W.sheet('metal', -3.62, -3.45, 0, 3.45, 3.72, 0x5c6064);
  for (const [a, b] of [[V(-3.35, 3.7, -3.2), V(-3.35, 3.7, 3.2)], [V(-3.35, 3.7, 3.2), V(-0.1, 3.7, 3.2)], [V(-3.35, 3.7, -3.2), V(-0.1, 3.7, -3.2)]]) H.balustrade(k, a, b, 0.14, 0x8d867a);
  for (const z of [-3.2, 3.2]) W.part(k.at(-3.35, 3.7, z, 0, 0, 0, 0.62), 'stone', K.urn(), c);
  // the lantern by the door still burns
  {
    const t = k.at(-0.42, 2.1, 1.75);
    H.lantern(t);
    k.tube('metal', [V(-0.1, 2.75, 1.75), V(-0.3, 2.8, 1.75), V(-0.42, 2.66, 1.75), V(-0.42, 2.52, 1.75)], 0.014, IRON, 6, 10);
    W.flames.push([-0.42, 2.25, 1.75, 0.07]);
    W.lamp_('yard', -0.9, 2.2, 1.7, 0xff9a4a, 12, 8, 0.3);
  }
  // a candle in the window over the porch, which will go out
  W.omen = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 1.8).rotateY(-PI / 2).translate(0.02, 9.45, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.55, 0.2, 0.05), transparent: true }));
  W.scene.add(W.omen);

  /* fountain */
  const F = [-17, 0];
  k.turn('stone', [[0.0, 0.12], [1.5, 0.12], [1.56, 0.5], [1.66, 0.56], [1.86, 0.56], [1.9, 0.48], [1.8, 0.4], [1.78, 0.1], [1.92, 0.04], [1.92, 0]].reverse(), ...[F[0], 0, F[1]], c, 28);
  k.turn('stone', [[0.34, 0.1], [0.34, 0.3], [0.2, 0.4], [0.15, 0.9], [0.24, 1], [0.7, 1.16], [0.78, 1.24], [0.72, 1.26], [0.2, 1.16], [0, 1.16]], F[0], 0, F[1], c, 20);
  k.turn('dark', [[0, 0.16], [1.5, 0.16]].reverse(), F[0], 0, F[1], 0x0a0c0a, 24);
  statue(W, 'pray', F[0], 1.14, F[1], -PI / 2, { s: 0.95, plinth: 0, wings: true });
  W.col(F[0], F[1], 3.3, 3.3, 0.56);
  W.col(F[0], F[1], 0.7, 0.7, 3);

  /* fence and gate */
  const pier = (x, z, h = 2.2, cap = 1) => {
    k.box('brick', x, 0, z, 0.62, h, 0.62, 0x6d5248);
    k.box('stone', x, 0, z, 0.72, 0.3, 0.72, c);
    k.box('stone', x, h, z, 0.8, 0.12, 0.8, c);
    if (cap) W.part(k.at(x, h + 0.1, z, 0, 0, 0, 0.55), 'stone', K.urn(), c);
    else k.put('stone', new THREE.ConeGeometry(0.5, 0.35, 4).rotateY(PI / 4).translate(x, h + 0.29, z), c);
    W.col(x, z, 0.72, 0.72, h);
  };
  const run = (x0, z0, x1, z1) => {
    const L = Math.hypot(x1 - x0, z1 - z0),
      n = Math.round(L / 5),
      ry = Math.atan2(-(z1 - z0), x1 - x0);
    for (let i = 0; i < n; i++) {
      const a = (i + 0.5) / n,
        x = lerp(x0, x1, a),
        z = lerp(z0, z1, a),
        lean = R.range(-0.07, 0.07);
      k.box('brick', x, 0, z, L / n, 0.45, 0.4, 0x6d5248, ry);
      k.box('stone', x, 0.45, z, L / n, 0.08, 0.48, c, ry);
      railing(W, L / n - 0.6, 1.75, K.mat4(x, 0.5, z, ry, lean));
      if (i) pier(lerp(x0, x1, i / n), lerp(z0, z1, i / n), 2.3, 0);
    }
    W.col((x0 + x1) / 2, (z0 + z1) / 2, L, 0.5, 3, { rot: ry });
  };
  run(-36.6, -21, -36.6, -2.3);
  run(-36.6, 2.3, -36.6, 21);
  run(-36.6, -21, 1, -21);
  run(-36.6, 21, 1, 21);
  run(1, -21, 1, -13.5);
  run(1, 13.5, 1, 21);
  for (const s of [-1, 1]) {
    pier(-36.6, s * 2.3, 3);
    pier(-36.6, s * 21, 2.3, 0);
    // the gates, pushed to behind them and chained
    railing(W, 1.95, 2.7, K.mat4(-36.5, 0.08, s * 1.0, PI / 2 + s * 0.05, 0, 0));
  }
  k.tube('metal', [V(-36.45, 1.3, -0.2), V(-36.38, 1.1, 0), V(-36.45, 1.3, 0.2), V(-36.56, 1.35, 0), V(-36.45, 1.3, -0.2)], 0.02, 0x55504a, 5, 20);
  W.col(-36.6, 0, 0.3, 4.6, 3, { thin: 1 });

  /* family graves, one of them open */
  for (const [x, z, h, t] of [[-11, -16.5, 1.3, 0.06], [-9, -17, 1.1, -0.1], [-12.6, -14, 1.2, 0.12], [-7.4, -14.4, 1.35, 0]]) cross(W, x, z, PI / 2 + R.range(-0.2, 0.2), h, t);
  for (const [x, z] of [[-9.6, -13.4], [-14.4, -16.6]]) {
    const s = new THREE.Shape();
    s.moveTo(-0.36, 0);
    s.lineTo(0.36, 0);
    s.lineTo(0.36, 0.85);
    s.quadraticCurveTo(0.3, 1.15, 0, 1.18);
    s.quadraticCurveTo(-0.3, 1.15, -0.36, 0.85);
    W.part(k.at(x, 0, z, PI / 2 + R.range(-0.2, 0.2), 0, R.range(-0.1, 0.1)), 'stone', K.extrude(s, 0.14, { bevel: 0.015 }), 0x7f7b70);
    W.col(x, z, 0.3, 0.8, 1.1);
  }
  k.box('dark', -10.2, 0.004, -15, 1.9, 0.012, 0.9, 0x050403, 0.05);
  for (let i = 0; i < 60; i++) {
    const a = R() * 7,
      d = R() * 0.9;
    k.put('bark', new THREE.IcosahedronGeometry(R.range(0.06, 0.2), 0).applyMatrix4(K.mat4(-10.3 + Math.cos(a) * d * 1.3, 0.04, -13.95 + Math.sin(a) * d * 0.5, R() * 6)), 0x3a3026);
  }
  statue(W, 'guard', -5.2, 0, 11.2, -PI / 2, { s: 1.15, plinth: 1 });
  W.col(-5.2, 11.2, 1.5, 1.5, 3);
  car(W, -28.5, -9.2, 1.9, 0x4a3a2e, { type: 'wagon' });
  for (const [x, z, h] of [[-27, 10.5, 8.5], [-11.5, 16, 7.5], [-23.5, -15.5, 9.5], [-5.6, -18.6, 7], [-32.4, -17.5, 8], [-31.5, 17, 7.5], [-14, 9, 6.5]]) W.tree(x, z, h);
  // beyond the fence: trees all round, thicker to the sides
  for (let i = 0; i < 46; i++) {
    const a = (i / 46) * PI * 2 + R() * 0.1,
      r = R.range(1, 1.6),
      x = -8 + Math.cos(a) * 44 * r * 1.25,
      z = Math.sin(a) * 29 * r;
    if (x > 0 && x < 56 && Math.abs(z) < 24) continue;
    if (Math.abs(z) < 7 && x < 0) continue;
    W.tree(x, z, R.range(8, 13));
  }
  treeline(W);

  /* grass: rank where nobody walks, and long enough to hide in either side of the walk */
  W.tall = [[-27, 4.6, -14, 14], [-25, -13.5, -14.5, -4.6]];
  const n = W.g.q.px < 1 ? 1500 : 2600;
  for (let i = 0; i < n * 2.2 && W.grass.length < n; i++) {
    const x = R.range(-40, 6),
      z = R.range(-26, 26),
      tall = W.tall.some(([a, b, c2, d]) => x > a && x < c2 && z > b && z < d);
    if (Math.abs(z) < 1.75 + noise2(x * 0.9 + 50, 3) * 0.5 || (x > -21 && x < -13 && Math.abs(z) < 3.9)) continue;
    if (x > -4 && Math.abs(z) < 13.8) continue;
    if (!tall && noise2(x * 0.16 + 30, z * 0.16 + 60) < 0.34 + R() * 0.2) continue;
    W.grass.push([x, z, tall ? R.range(0.95, 1.35) : R.range(0.28, 0.75)]);
  }
  for (const [x, z] of [[-30, -6], [-22, 8], [-12, -9], [-8, 7], [-26, 0], [-40, 10], [-40, -12], [10, -20], [48, 0], [52, -16], [46, 14]]) W.fx.push({ p: V(x, 0.6, z), kind: 'mist', s: 8 });
  // dead leaves
  for (let i = 0; i < 260; i++) {
    const x = R.range(-36, -0.5),
      z = R.range(-6, 6),
      s = R.range(0.05, 0.1);
    k.put('sheet', new THREE.PlaneGeometry(s, s * 1.4).applyMatrix4(K.mat4(x, 0.03, z, R() * 6, -PI / 2 + R.range(-0.35, 0.35))), C3([0x3a2814, 0x2c1e10, 0x46301a][i % 3]).multiplyScalar(R.range(0.6, 1)));
  }
}
// a painted ring of wood beyond the real trees
function treeline(W) {
  const w = 2048,
    h = 256,
    c = document.createElement('canvas'),
    x = c.getContext('2d'),
    R = W.R;
  c.width = w;
  c.height = h;
  x.fillStyle = x.strokeStyle = '#fff';
  x.fillRect(0, h - 26, w, 26);
  const twig = (a, b, t, L, d) => {
    const e = a + Math.cos(t) * L,
      f = b - Math.sin(t) * L;
    x.lineWidth = d * 1.1;
    x.beginPath();
    x.moveTo(a, b);
    x.lineTo(e, f);
    x.stroke();
    if (d > 0.7) for (let i = 0; i < 3; i++) twig(e, f, t + R.range(-0.75, 0.75), L * R.range(0.55, 0.8), d * 0.6);
  };
  for (let i = 0; i < 90; i++) {
    const a = R() * w,
      H0 = R.range(60, 190);
    if (R() < 0.45)
      for (let y = 0; y < H0; y += 5) {
        const s = (1 - y / H0) * 24 * R.range(0.55, 1.15) + 1;
        x.beginPath();
        x.moveTo(a - s, h - y - 10);
        x.lineTo(a, h - y - 26);
        x.lineTo(a + s, h - y - 10);
        x.fill();
      }
    else twig(a, h - 6, PI / 2 + R.range(-0.1, 0.1), H0 * 0.3, 4.6);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  t.repeat.x = 2;
  for (const [r, H0, col, o] of [[72, 15, 0x05080a, 0], [104, 24, 0x0a0f12, 0.4]]) {
    const q = t.clone();
    q.offset.x = o;
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, H0, 64, 1, true).translate(6, H0 / 2 - 1, 0), new THREE.MeshBasicMaterial({ color: col, alphaMap: q, alphaTest: 0.42, side: 1, transparent: false }));
    m.layers.set(1);
    m.frustumCulled = false;
    W.scene.add(m);
  }
}

/* ---------- the nest ---------- */
// a surface that burns away from its thin places inwards as `u` goes from 0 to 1
function burning(u) {
  const m = MAT.flesh.clone();
  m.onBeforeCompile = (s) => {
    s.uniforms.uNoise = U.uNoise;
    s.uniforms.uBurn = u;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWp; uniform sampler2D uNoise; uniform float uBurn; float bK;')
      .replace('#include <color_fragment>', '#include <color_fragment>\n{ float n=texture2D(uNoise,vec2(vWp.x+vWp.z*.6,vWp.y)*.35).r*.6+texture2D(uNoise,(vWp.xz+vWp.y)*1.1).g*.4; bK=(n-.18)*1.6-uBurn*1.25+vWp.y*.04; if(uBurn>.001&&bK<0.) discard; diffuseColor.rgb*=mix(1.,smoothstep(0.,.22,bK),step(.001,uBurn)); }')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif(uBurn>.001) totalEmissiveRadiance+=vec3(7.,1.5,.2)*smoothstep(.07,.0,bK);');
  };
  m.customProgramCacheKey = () => 'burning';
  return m;
}
export function growOver(W) {
  const k = W.k,
    R = W.R,
    root = (a, b, r, o) => H.root(k, a, b, r, o),
    lump = (...a) => H.lump(k, ...a),
    keep = (ax, lo, hi) => (q) => (q[ax] = clamp(q[ax], lo, hi));

  /* on the stairs: this one can be burnt */
  W.burnU = { value: 0 };
  W.growth = W.group((q) => {
    for (let i = 0; i < 26; i++) {
      const s = R() < 0.5 ? -1 : 1,
        x = R.range(6.3, 8.2),
        a = V(x + R.range(-0.5, 0.5), ((x - 5.2) / 6.8) * 4 + R.range(-0.2, 0.1), s * R.range(1.1, 1.7)),
        b = V(x + R.range(-0.7, 0.7), R.range(2.4, 4.4), -s * R.range(0.4, 1.7));
      H.root(q, a, b, R.range(0.05, 0.14), { wob: 0.5, thin: 0.7 });
    }
    for (let i = 0; i < 12; i++) H.root(q, V(R.range(6, 8.2), R.range(1.6, 3.6), -1.6), V(R.range(6, 8.4), R.range(1.2, 3.8), 1.6), R.range(0.04, 0.1), { wob: 0.35, thin: 0.9 });
    for (let i = 0; i < 13; i++) {
      const x = R.range(6.4, 8);
      H.lump(q, x, ((x - 5.2) / 6.8) * 4 + R.range(0.2, 1.7), R.range(-1.1, 1.1), R.range(0.28, 0.62));
    }
    // ropes that hold it up, from the roof light and the chandelier
    for (const [a, b, r] of [
      [V(11.3, 7.36, -2.1), V(8.2, 2.9, -1.2), 0.11],
      [V(11.2, 7.36, 0.9), V(8.3, 3.3, 0.8), 0.13],
      [V(11.3, 7.36, 1.9), V(8, 2.8, 1.5), 0.09],
      [V(7.3, 5.3, 0.1), V(7.5, 3.4, 0.3), 0.07]
    ]) H.root(q, a, b, r, { sag: 0.7, wob: 0.3, n: 6 });
  });
  W.growth.traverse((o) => o.isMesh && (o.material = burning(W.burnU)));
  W.growC = W.col(7.15, 0, 1.7, 3.2, 4.4);
  W.growC.o.step = 1; // the way up the stairs is not a matter of cells
  // violet fire, when it burns
  W.fireL = W.lamp_('hall', 7.2, 2.6, 0, 0xa060ff, 1, 11, 0.4);
  W.fireL.out = true;
  // what feeds it runs over the ceiling to the edge of the roof light
  for (const [a, b, r] of [
    [V(13.8, 7.3, -4.6), V(11.4, 7.36, -2.2), 0.12],
    [V(13.8, 7.2, 1.4), V(11.3, 7.36, 0.9), 0.14],
    [V(13.8, 7.3, 4.6), V(11.4, 7.36, 1.9), 0.1]
  ]) root(a, b, r, { n: 6, hug: keep('y', 7.28, 7.4) });

  /* the gallery: it creeps out round the door it comes from */
  for (let i = 0; i < 22; i++) {
    const s = R() < 0.5 ? -1 : 1,
      a = V(13.95, UP + R.range(0.2, 3), s * R.range(1, 1.5)),
      b = V(13.93, UP + clamp(a.y - UP + R.range(-1.5, 1.7), 0.05, 3.3), s * R.range(2, 4.8));
    root(a, b, R.range(0.04, 0.12), { hug: keep('x', 13.85, 13.97) });
  }
  for (let i = 0; i < 12; i++) root(V(R.range(12.6, 13.8), UP + 0.03, R.range(-1.1, 1.1)), V(R.range(9, 12.2), UP + 0.03, (R() < 0.5 ? -1 : 1) * R.range(3.3, 4.7)), R.range(0.04, 0.1), { hug: keep('y', UP + 0.01, UP + 0.05) });
  for (const [x, y, z, s] of [[13.7, UP + 0.2, 1.7, 0.4], [13.75, UP + 2.4, -1.7, 0.34], [13.7, UP + 3.1, 0.4, 0.42], [13.4, UP + 0.1, -2.2, 0.3], [13.75, UP + 1.6, 2.4, 0.28]]) lump(x, y, z, s);

  /* below, it has come through the ceiling of the back passage */
  for (let i = 0; i < 26; i++) {
    const a = R() * 7,
      b = V(17 + Math.cos(a) * R.range(1.4, 2.6), 3.62, Math.sin(a) * R.range(1.6, 4.6));
    root(V(17 + R.range(-0.4, 0.4), 3.6, R.range(-0.5, 0.5)), b, R.range(0.05, 0.13), { hug: keep('y', 3.52, 3.68) });
  }
  for (let i = 0; i < 9; i++) {
    const e = R() < 0.5 ? 14.4 : 19.65,
      z = R.range(-4.6, 1.6);
    root(V(e, 3.6, z), V(e, R.range(0.2, 1.8), z + R.range(-0.8, 0.8)), R.range(0.05, 0.1), { hug: keep('x', e - 0.05, e + 0.05) });
  }
  for (const [x, z, s] of [[17, 0, 0.6], [16.4, 0.8, 0.45], [17.7, -0.7, 0.5], [16.6, -1.2, 0.36], [18, 0.9, 0.34]]) lump(x, 3.62, z, s, 0.7);
  for (const [x, z, s, L] of [[16.2, -2.2, 0.72, 0.6], [18.4, 1.6, 0.66, 0.9]]) pod(W, x, 3.7 - L, z, s, L);

  /* the room before his */
  const A = [14.4, 19.65, -4.9, 4.9];
  for (let i = 0; i < 62; i++) {
    const w = (R() * 4) | 0,
      y0 = UP + R.range(0.1, 3.3),
      y1 = UP + R.range(0.05, 3.35);
    if (w < 2) {
      // whatever would cross a doorway goes over the top of it
      const a = V(w ? A[1] : A[0], y0, R.range(-4.8, 4.8)),
        b = V(a.x, y1, R.range(-4.8, 4.8)),
        over = Math.min(a.z, b.z) < 1.35 && Math.max(a.z, b.z) > -1.35;
      root(a, b, R.range(0.05, 0.16), { n: 7, hug: (q) => ((q.x = clamp(q.x, w ? A[1] - 0.1 : A[0] - 0.02, w ? A[1] + 0.02 : A[0] + 0.1)), over && (q.y = Math.max(q.y, UP + 3.05))) });
    }
    else root(V(R.range(14.5, 19.5), y0, w > 2 ? A[3] : A[2]), V(R.range(14.5, 19.5), y1, w > 2 ? A[3] : A[2]), R.range(0.05, 0.16), { n: 7, hug: keep('z', w > 2 ? A[3] - 0.1 : A[2] - 0.02, w > 2 ? A[3] + 0.02 : A[2] + 0.1) });
  }
  for (let i = 0; i < 30; i++) root(V(R.range(14.5, 19.5), UP + 3.33, R.range(-4.8, 4.8)), V(R.range(14.5, 19.5), UP + 3.33, R.range(-4.8, 4.8)), R.range(0.05, 0.15), { n: 6, hug: keep('y', UP + 3.24, UP + 3.38) });
  for (let i = 0; i < 24; i++) {
    const s = R() < 0.5 ? -1 : 1;
    root(V(R.range(14.6, 19.4), UP + 0.03, s * 4.7), V(R.range(14.6, 19.4), UP + 0.02, s * R.range(1.2, 3)), R.range(0.04, 0.11), { hug: keep('y', UP, UP + 0.05) });
  }
  for (let i = 0; i < 34; i++) {
    const s = R() < 0.5 ? -1 : 1,
      hi = R() < 0.4;
    lump(R.range(14.7, 19.4), hi ? UP + 3.3 : UP + R.range(0, 0.25), s * (hi ? R.range(1.5, 4.7) : R.range(3.3, 4.8)), R.range(0.18, 0.5), hi ? 0.7 : 0.9);
  }
  for (const [x, z, s, L] of [[15.4, -3.4, 0.78, 0.5], [18.6, -3.7, 0.7, 0.9], [15.8, 3.6, 0.7, 0.8], [18.8, 3.2, 0.8, 0.4]]) pod(W, x, UP + 3.4 - L, z, s, L);
  // candles set out before the doors, and bowls
  const alight = W.flames.length;
  for (const s of [-1, 1]) {
    candles(W, 19.1, UP, s * 1.7, 12, 0.5);
    candles(W, 16.6, UP, s * 1.5, 5, 0.25);
    H.goblet(k, 18.5, UP, s * 1.15);
    H.pot(k, 18.9, UP, s * 1.2, 0.8, 0x4a4038);
  }
  W.flames.length = alight; // they went out long ago

  /* his room: everything runs to the beam he hangs from */
  for (let i = 0; i < 30; i++) {
    const s = R() < 0.5 ? -1 : 1,
      x = R.range(21, 36.6);
    root(V(x, UP + R.range(0, 6.5), s * 7.95), V(x + R.range(-2.5, 2.5), UP + R.range(4.5, 8), s * 7.9), R.range(0.07, 0.2), { n: 7, hug: (q) => (q.z = s * clamp(Math.abs(q.z), 7.8, 8)) });
  }
  for (let i = 0; i < 20; i++) {
    const s = R() < 0.5 ? -1 : 1,
      x = R.range(24, 35);
    root(V(x, 11.8, s * 7.8), V(HANG.x + R.range(-0.8, 0.8), 12.05, s * R.range(0.3, 1.6)), R.range(0.08, 0.17), { n: 8, sag: R.range(0, 0.8), wob: 0.5, thin: 0.6 });
  }
  for (let i = 0; i < 16; i++) root(V(HANG.x, 11.95, R.range(-7.8, 7.8)), V(HANG.x, 11.9, R.range(-1, 1)), R.range(0.06, 0.13), { n: 6, wob: 0.28 });
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) root(V(37, UP + R.range(0, 1), s * R.range(3.4, 7.8)), V(36.95, UP + R.range(3, 7.6), s * R.range(3.5, 7)), R.range(0.07, 0.18), { hug: keep('x', 36.86, 37.02) });
  for (let i = 0; i < 44; i++) {
    const s = R() < 0.5 ? -1 : 1;
    lump(R.range(21, 36.5), UP + R.range(0, 0.3), s * R.range(6, 7.8), R.range(0.25, 0.75), 0.9);
  }
  for (let i = 0; i < 30; i++) {
    const s = R() < 0.5 ? -1 : 1;
    root(V(R.range(21.5, 36.5), UP + 0.04, s * 7.7), V(R.range(21.5, 36.5), UP + 0.02, s * R.range(2.4, 5)), R.range(0.05, 0.14), { hug: keep('y', UP, UP + 0.07) });
  }
  // his larder: an aisle of cocoons on the beams, with the great one hanging at the end of it
  for (const [x, z, s, L] of [[23, -4.4, 0.95, 2.6], [23, 3.4, 0.85, 1.6], [23, -6.6, 0.8, 3.6], [26, 4.8, 1.05, 2.9], [26, -3.6, 0.9, 1.4], [26, -6, 1.0, 3.2], [26, 7, 0.8, 4.2], [29, 5.6, 0.95, 2.4], [29, -5.4, 1.05, 2], [32, 4.2, 0.9, 1.4], [32, -4, 0.95, 2.6], [32, -6.8, 0.85, 3.9], [35, 3.4, 0.9, 2.2], [35, -3.6, 0.9, 3], [35, 6.4, 1, 1.5]]) pod(W, x, 11.86 - L, z, s, L);
  // lights set out round the place where he hangs
  for (const [x, z] of [[27.6, 2.6], [31.4, -2.4], [24.4, -2.2], [26.2, 2.1], [26.5, -2.3]]) candles(W, x, UP, z, 7, 0.4);
  W.lamp_('chamber', 25.7, UP + 0.9, 1.5, 0xffa868, 7, 8, 0.3);
  W.lamp_('chamber', 29, UP + 1.4, -6, 0x9c2412, 7, 7, 0.1);
  W.lamp_('chamber', 33, UP + 1.4, 6, 0x9c2412, 6, 7, 0.1);
}
// something wrapped and hung up; now and then a hand has worked loose
function pod(W, x, y, z, s, L) {
  const k = W.k,
    R = W.R,
    t = k.at(x, y - s * 0.95, z, R() * 7);
  H.lump(t, 0, 0.18 * s, 0, s * 0.4, 1.75);
  H.lump(t, 0, -0.34 * s, 0.02, s * 0.34, 1.7);
  H.lump(t, 0.02, 0.62 * s, 0, s * 0.27, 1.4);
  for (let i = 0; i < 9; i++) {
    // bindings
    const a = R() * 7,
      h = R.range(-0.7, 0.7) * s,
      p = [];
    for (let j = 0; j < 6; j++) p.push(V(Math.cos(a + j * 0.9) * s * (0.42 - Math.abs(h) * 0.12), h + j * 0.06 * s, Math.sin(a + j * 0.9) * s * (0.42 - Math.abs(h) * 0.12)));
    t.put('flesh', H.limb(p, 0.022, 0.012, 5, 14, 0.2), 0x8a6456);
  }
  H.root(k, V(x, y - s * 0.3, z), V(x + R.range(-0.1, 0.1), y + L, z + R.range(-0.1, 0.1)), 0.07, { wob: 0.05, thin: 1.4 });
  for (let i = 0; i < 3; i++) H.root(k, V(x + R.range(-0.1, 0.1), y - s * 0.2, z), V(x + R.range(-0.8, 0.8), y + L, z + R.range(-0.5, 0.5)), 0.022, { wob: 0.05 });
}

/* ---------- the dead ---------- */
export function dead(W) {
  const FALLEN = [[2.9, -10.1, 0], [9.2, 11.4, 0], [17.4, -3.2, 0], [12.9, -7.6, UP], [2.9, 11.6, UP], [16.1, 3.4, UP], [22.6, 2.6, UP], [30.4, 3.2, UP], [33.2, -1.6, UP], [-21, -10.6, 0]],
    M = TONES.map(([c]) => {
      const m = charMaterial(0, 'thrall');
      m.color.set(c).multiplyScalar(0.7);
      m.userData.u.uLid.value = 1;
      return m;
    }),
    lie = (q) => (c) => {
      for (let i = 0; i < 20; i++) c.update(0.05, { dead: 1 });
      c.fall = 1;
      c.body.rotation.x = -1.52 * (q % 2 ? 1 : -1);
      c.body.position.y = 0.13;
      const r = (n, x, y, z) => c.b[n].rotation.set(x, y, z);
      r('armL', -0.3 - q * 0.2, 0, 1.2 - q * 0.3);
      r('armR', 0.1, 0, -1.6 + q * 0.4);
      r('foreL', -0.9, 0, 0);
      r('foreR', -0.5, 0, 0);
      r('thighL', -0.5 * (q % 3), 0, 0.3);
      r('thighR', -0.1, 0, -0.35);
      r('shinL', 0.9, 0, 0);
      r('shinR', 0.2, 0, 0);
      r('spine', 0, 0.2, 0.2);
      r('head', 0, 0.8, 0.2);
    },
    G = [0, 1, 2].map((q) => bake('thrall', lie(q))),
    coat = charMaterial(0, 'thrall'),
    crown = W.group((k) => H.hat(k));
  coat.color.set(0x3a2e24);
  coat.userData.u.uLid.value = 1;
  // the last of the hunters who came before, sitting where he bled out
  G.push(
    bake('thrall', (c) => {
      for (let i = 0; i < 20; i++) c.update(0.05, { dead: 1 });
      c.fall = 1;
      c.body.rotation.x = -0.22;
      c.body.position.y = -0.8;
      const r = (n, x, y, z) => c.b[n].rotation.set(x, y, z);
      r('thighL', -1.42, 0, 0.16);
      r('thighR', -1.3, 0, -0.2);
      r('shinL', 0.12, 0, 0);
      r('shinR', 0.55, 0, 0);
      r('spine', 0.1, 0, 0.05);
      r('head', 0.55, 0.25, 0.12);
      r('armL', -0.25, 0, 0.25);
      r('armR', -0.5, 0, -0.2);
      r('foreL', -0.5, 0, 0);
      r('foreR', -0.8, 0, 0);
      c.root.updateMatrixWorld(true);
      c.b.head.matrixWorld.decompose(crown.position, crown.quaternion, crown.scale);
      crown.translateY(0.1).translateZ(0.02);
      crown.scale.multiplyScalar(1.12);
    })
  );
  G.forEach((g) => g.computeBoundingSphere());
  [...FALLEN, [17.3, 12.45, 0]].forEach(([x, z, y], i) => {
    const sat = i === FALLEN.length,
      m = new THREE.Mesh(G[sat ? 3 : i % 3], sat ? coat : M[i % 3]);
    if (sat) m.add(crown);
    m.rotation.y = sat ? PI + 0.12 : W.R() * 7;
    m.position.set(x, y, z);
    m.receiveShadow = true;
    m.layers.set(1);
    W.scene.add(m);
    W.bodies.push(m);
    // decals lie flat at the height they are given
    for (let j = 0; j < 2; j++) W.g.decalAt(V(x + W.R.range(-0.6, 0.6), y + 0.02 + j * 0.002, z + W.R.range(-0.6, 0.6)), V(0, 1, 0), W.R.range(0.6, 1.2));
  });
}

// What is on the bed for a moment: the same woman twice, first bent over in the middle of it, then up on her feet.
// Her face is never seen.
export function guest(W) {
  const R = rng(13),
    hair = new THREE.MeshStandardMaterial({ color: 0x0d0a09, roughness: 0.4 }),
    skin = charMaterial(0, 'vamp'),
    lock = (p, n, len) => {
      // a wet lock follows the skull, then hangs
      const at = p.clone(),
        path = [p.clone()],
        d = n.clone(),
        c = p.clone().addScaledVector(n, -0.105);
      for (let i = 0; i < 9; i++) {
        d.lerp(V(0, -1, 0), 0.5).normalize();
        at.addScaledVector(d, len / 9);
        const o = at.clone().sub(c);
        if (o.length() < 0.112) at.copy(c).addScaledVector(o.normalize(), 0.112);
        // it hangs closer together the further it falls
        else if (o.y < 0) (at.x = lerp(at.x, c.x, 0.07) + R.range(-0.007, 0.007)), (at.z = lerp(at.z, c.z, 0.07) + R.range(-0.007, 0.007));
        path.push(at.clone());
      }
      const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path), 12, R.range(0.0016, 0.0048), 3),
        q = g.attributes.position;
      for (let i = 0, m; i < q.count; i++) {
        const t = Math.floor(i / 4) / 12;
        if (i % 4 === 0) m = g.parameters.path.getPointAt(t);
        const v = V().fromBufferAttribute(q, i).lerp(m, t * t * 0.85);
        q.setXYZ(i, v.x, v.y, v.z);
      }
      return g;
    };
  skin.color.set(0x6a6763);
  W.guest = [
    (r, c) => {
      c.body.position.y = -0.8;
      for (const [q, s] of [['L', 1], ['R', -1]]) {
        r('thigh' + q, -1.52, 0, s * 0.1);
        r('shin' + q, 0.08);
        r('foot' + q, 0.5);
        r('arm' + q, 0.05, 0, s * 0.2);
        r('fore' + q, -0.3);
      }
      // the skirt lies along the legs
      r('skF0', -1.08);
      r('skB0', -1.8);
      r('skL0', -1.4, 0, -0.3);
      r('skR0', -1.4, 0, 0.3);
      r('spine', 0.16);
      r('chest', 0.2);
      r('neck', 0.3);
      r('head', 0.4, 0, 0.16);
    },
    (r) => {
      for (const [q, s] of [['L', 1], ['R', -1]]) {
        r('arm' + q, -0.06, 0, s * 0.1);
        r('fore' + q, -0.12);
        r('thigh' + q, -0.2, 0, s * 0.03);
        r('shin' + q, 0.34);
        r('foot' + q, 0.4);
      }
      r('spine', 0.2);
      r('chest', 0.26);
      r('neck', 0.45, 0, 0.22);
      r('head', 0.35, 0, 0.45);
    }
  ].map((pose) => {
    const M = new THREE.Matrix4(),
      g = bake('screamer', (c) => {
        for (let i = 0; i < 20; i++) c.update(0.05, { dead: 1 });
        c.fall = 1;
        c.body.rotation.set(0, 0, 0);
        c.body.position.set(0, 0, 0);
        for (const n in c.b) if (!/^f\d/.test(n)) c.b[n].rotation.set(0, 0, 0);
        pose((n, x, y = 0, z = 0) => c.b[n].rotation.set(x, y, z), c);
        c.root.updateMatrixWorld(true);
        M.copy(c.b.head.matrixWorld);
      }, 0.92, 0, true),
      L = [];
    for (let i = 0; i < 850; i++) {
      const a = R() * 6.283,
        e = R.range(0.55, 1.5),
        n = V(Math.cos(e) * Math.sin(a), Math.sin(e), Math.cos(e) * Math.cos(a)),
        p = V(0, 0.1, 0.015).addScaledVector(n, 0.105).applyMatrix4(M);
      L.push(lock(p, n.transformDirection(M), R.range(0.42, 0.72)));
    }
    const o = new THREE.Mesh(g, skin);
    o.add(new THREE.Mesh(mergeGeometries(L), hair));
    o.traverse((q) => {
      q.castShadow = q.receiveShadow = true;
      q.layers.set(1);
    });
    o.position.set(9.6, UP + 0.66, 9.6);
    o.visible = false;
    W.scene.add(o);
    return o;
  });
}

/* ---------- things to find ---------- */
export function finds(W) {
  // what the dead hunter was carrying: a leather satchel in place of the usual case
  const L = (W.satchel = W.addLoot(18.02, 12.3, 'house', 'bag', PI + 0.3));
  L.stock = { purge: 1, medkit: 1 };
  const none = new THREE.MeshBasicMaterial({ visible: false });
  for (const o of L.g.children) if (o.isMesh) o.material = none;
  L.trim = [];
  const hide = W.group((k) => {
    k.soft('cloth', 0, 0, 0, 0.46, 0.3, 0.2, 0.06, 0x3a2416, 3, 0, -0.08);
    k.soft('cloth', 0, 0.12, 0.085, 0.47, 0.19, 0.05, 0.02, 0x442b1a, 2, 0, -0.08);
    for (const s of [-0.13, 0.13]) k.box('metal', s, 0.12, 0.115, 0.035, 0.045, 0.012, BRASS);
    k.tube('cloth', [V(-0.23, 0.24, 0), V(-0.34, 0.05, 0.12), V(-0.1, 0.015, 0.34), V(0.26, 0.015, 0.3), V(0.34, 0.06, 0.1), V(0.23, 0.24, 0)], 0.014, 0x3a2416, 6, 28);
  });
  L.g.add(hide);
  // his friends got no further than the parlour and the bedroom
  W.addLoot(1.5, -11.6, 'house', 'ammo', 0.6).stock = { cloth: 2, alcohol: 1 };
  W.addLoot(1.6, 11.4, 'house', 'ammo', 1.9, UP).stock = { powder: 2, medkit: 1 };
  for (const [x, y, z, t, b] of [
    [16.36, 0.84, -9.86, 'The Harrow family Bible', 'Births, a hundred years of them, all in the same brown ink. Four names are crossed through. The fifth has been cut out of the page with a knife, and under the hole someone has written: he came up from the crypt on the third night and asked to be let in. He is not ours now.'],
    [17.62, 0.035, 11.8, 'A hunter’s field book', 'Eleven of us went in. Six came as far as the stairs. It sleeps in the old ballroom, hung from the roof beam, and they carry food up to it as if it were a king. The roots on the stairs are part of it. They burn. One charge left, and I cannot feel my legs. Whoever finds this: do it for me.'],
    [17.3, UP + 0.56, -9.93, 'Letter from the nurse', 'Madam, I must give notice. The boy says it comes down from the beams when the candle is out, and sings to him. He is not afraid of it. Last night I listened at the door and there were two voices. He says it has promised him a city.'],
    [9.45, UP + 0.72, 9.02, 'Mrs Harrow’s last letter', 'I locked the ballroom and threw the key down the well. He laughed through the door. He says a lock is only for those who have not been told yet: let them read what the nurse wrote, and then this, and it will open for them. When the candle is out he lies down on the bed beside me. It does not creak. He weighs nothing at all.']
  ]) W.notes.push({ x, y, z, t, b, nights: 0, got: false });
}
