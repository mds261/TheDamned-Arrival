// The three hunters. They are seen close up all game, so their gear is modeled piece by piece.
import path from 'node:path';
import { Actor, LAYER as L, hex, mixc, prim } from './kit.mjs';
import { clamp, lerp, smooth, smin, smax, noise, fbm, ridge, v3 } from './lib.mjs';
import { both, M, steel, spike, pouch, beltBuckle, frontZ, hairCap, beard } from './cast.mjs';
const { box, ell, cap } = prim, TAU = Math.PI * 2;
const HAIR = [0.5, 0.5, 0.5, 0.5], LASH = [0.5, 0.25, 0.25, 0.25];
const asset = (n) => path.join(process.env.MH_ASSETS || '.', n);
const iron = [L.metal, 0.36, 0.92, 0], hide = [L.leather, 0.5, 0, 0], weave = [L.cloth, 0.86, 0, 0];
const worn = (a, b, s = 9, k = 0.2) => { const A = hex(a), B = hex(b); return (p) => mixc(A, B, clamp(k + 0.85 * fbm(p[0] * s + 3, p[1] * s, p[2] * s))); };
// a groove of the given half width around zero
const cut = (x, w) => smooth(w, 0, Math.abs(x));
const saw = (x) => Math.abs(x - Math.round(x));
const lashes = (n) => ({ file: asset(`eyelashes/${n}/${n}`), uv: LASH, w: () => ({ head: 1 }), near: 1, rough: 0.6 });

// z of the clothed surface on the front (or back) of the body at x, y
function face(A, x, y, off, back) { const s = back ? -1 : 1; let z = 0.34 * s; while (z * s > -0.12 && A.d([x, y, z]) > off) z -= 0.002 * s; return z; }
function stud(A, bone, at, r, c = 0x8a8478, n = 26) { A.solid('stud', bone, (p) => v3.len(v3.sub(p, at)) - r, at, [r + 0.006, r + 0.006, r + 0.006], n, c, iron, Math.max(0.0022, r * 0.5)); }
function buckle(A, bone, at, w = 0.02, h = 0.018, tilt = 0, c = 0x83796a) {
  const cs = Math.cos(tilt), sn = Math.sin(tilt), yaw = Math.atan2(at[0], Math.max(0.06, at[2])) * 0.8, cy = Math.cos(yaw), sy = Math.sin(yaw);
  A.solid('buckle', bone, (p) => { const d = v3.sub(p, at), x = d[0] * cy - d[2] * sy, z = d[0] * sy + d[2] * cy, q = [x * cs + d[1] * sn, d[1] * cs - x * sn, z]; const g = Math.max(box(q, [0, 0, 0], [w, h, 0.0045], 0.003), -box(q, [0, 0, 0], [w * 0.62, h * 0.55, 0.03], 0.002)); return Math.min(g, box(q, [w * 0.2, 0, 0.004], [w * 0.75, 0.0028, 0.0028], 0.001)); }, at, [w + 0.02, w + 0.02, w + 0.02], 190, c, iron, 0.0028);
}

// Boots with a welted sole, a heel, a toe cap, laces and a turned cuff
function boots(A, o = {}) {
  const s = A.s, top = o.top ?? 1.3, off = 0.014;
  const f = (p) => {
    const [l] = A.leg(p), y = p[1], q = p[0] >= 0 ? 'L' : 'R', a = s['foot' + q], tz = p[2] - a[2], sx = Math.sign(p[0]), ax = a[0] + sx * 0.012;
    const crease = 0.0035 * ridge(p[0] * 9, y * 30, p[2] * 12, 2) * smooth(0.06, 0.13, y) * smooth(0.32, 0.17, y);
    let g = A.d(p) - off - crease;
    g = smin(g, ell(p, [ax + sx * 0.004, 0.05, a[2] + 0.125], [0.05, 0.043, 0.09]), 0.025);
    // toe cap seam and counter seam at the heel
    const cap2 = tz - 0.128 + 9 * (p[0] - ax) ** 2; g += -0.0045 * smooth(-0.003, 0.003, cap2) * smooth(0.1, 0.08, y) + 0.003 * cut(cap2 - 0.012, 0.003) + 0.002 * cut(tz + 0.012, 0.004) * smooth(0.13, 0.11, y);
    // laces
    const front = smooth(0.035, 0.018, Math.abs(p[0] - ax)) * smooth(0.0, 0.03, tz) * smooth(0.13, 0.1, tz);
    if (y > 0.06 && y < 0.36) g -= front * (0.003 + 0.0062 * smooth(0.28, 0.42, saw(y / 0.026 + (p[0] - ax) * 9 * sx) ));
    g = smax(g, (top - l) * 0.42, 0.004);
    g = smin(g, smax(Math.abs(A.d(p) - off - 0.007) - 0.0065, Math.abs(l - top - 0.055) * 0.42 - 0.024, 0.006), 0.004);
    for (const b of o.straps || [1.5, 1.72]) g = Math.min(g, smax(A.d(p) - off - 0.0085, Math.abs(l - b) * 0.42 - 0.011, 0.003));
    // sole: the outline of the foot at the welt, pushed down
    const h = [p[0], 0.045, p[2]], out = smin(A.d(h) - 0.025, ell([p[0], 0.05, p[2]], [ax + sx * 0.004, 0.05, a[2] + 0.125], [0.061, 0.043, 0.103]), 0.03), arch = 0.013 * smooth(0.035, 0.055, tz) * smooth(0.115, 0.085, tz), lug = 0.004 * smooth(0.3, 0.4, saw(tz / 0.028));
    g = smax(g, 0.028 - y, 0.003);
    const sole = smax(out, Math.max(y - 0.035, 0.0 + arch + lug * smooth(0.012, 0.004, y) - y), 0.0025);
    return Math.max(Math.min(g, sole), y - s.shinL[1] - 0.03);
  };
  const c = worn(o.c ?? 0x2c1f16, 0x120d0a, 11, 0.15);
  A.add({ n: 'boots', f, ...A.box(-0.012, s.shinL[1] + 0.02, 0.4, 0.3), h: 0.0036, tris: o.tris || 7600, w: 'body', col: (p) => { const y = p[1], a = s['foot' + (p[0] >= 0 ? 'L' : 'R')], tz = p[2] - a[2], ax = a[0] + Math.sign(p[0]) * 0.012; if (y < 0.029) return hex(0x0d0b0a); if (y < 0.037) return hex(0x6e5230); if (y > 0.06 && y < 0.36 && tz > 0.012 && Math.abs(p[0] - ax) < 0.026 && saw(y / 0.026 + (p[0] - ax) * 9 * Math.sign(p[0])) > 0.33) return hex(0x5a4a34); return tz - 0.128 + 9 * (p[0] - ax) ** 2 > 0 && y < 0.1 ? mixc(c(p), hex(0x0c0908), 0.55) : c(p); }, mat: (p) => [L.leather, p[1] < 0.03 ? 0.8 : 0.46, 0, 0] });
}
// steel over the shins: a keel down the front, a rolled edge and two straps
function greaves(A, o = {}) {
  const s = A.s;
  for (const q of ['L', 'R']) {
    const k = s['shin' + q], a = s['foot' + q], sg = q === 'L' ? 1 : -1, y0 = a[1] + 0.11, y1 = k[1] - 0.085;
    const mask = (p) => { const [t] = A.leg(p), y = p[1], m = lerp(a[0], k[0], clamp((y - a[1]) / (k[1] - a[1]))), z = lerp(a[2], k[2], clamp((y - a[1]) / (k[1] - a[1]))), an = Math.abs(Math.atan2((p[0] - m) * sg, p[2] - z)); return Math.max((an - 1.15 - 0.25 * smooth(y0, y1, y)) * 0.05, y0 + 0.03 * smooth(0, 1, an) - y, y - y1 - 0.035 * smooth(0.7, 0, an), t < 1 ? 0.01 : -1); };
    const f = (p) => { const m = mask(p), y = p[1], mx = lerp(a[0], k[0], clamp((y - a[1]) / (k[1] - a[1]))); let g = A.d(p) - (o.off ?? 0.032) - 0.011 * smooth(0.028, 0, Math.abs(p[0] - mx)) - 0.0035 * smooth(-0.013, -0.006, m); g = smax(g, m, 0.003); return Math.max(g, (o.off ?? 0.032) - 0.012 - A.d(p)); };
    A.add({ n: 'greave', f, lo: [Math.min(a[0], k[0]) - 0.13, y0 - 0.02, a[2] - 0.12], hi: [Math.max(a[0], k[0]) + 0.13, y1 + 0.06, k[2] + 0.16], h: 0.004, tris: 1300, w: 'bone:shin' + q, col: steel(o.c ?? 0x46433e, 0x3a2214, 0.4), mat: () => [L.metal, 0.38, 0.9, 0] });
    A.solid('knee', 'shin' + q, (p) => { const c = [k[0], k[1] + 0.005, k[2] + 0.055], e = ell(p, c, [0.062, 0.078, 0.07]); let g = smax(A.d(p) - 0.036 - 0.012 * smooth(0.03, 0, Math.abs(p[0] - k[0])) - 0.004 * smooth(-0.014, -0.006, e), e, 0.004); return Math.max(g, 0.022 - A.d(p)); }, [k[0], k[1], k[2] + 0.05], [0.09, 0.11, 0.1], 700, steel(o.c ?? 0x46433e, 0x3a2214, 0.4), [L.metal, 0.38, 0.9, 0], 0.0038);
  }
}
// overlapping plates with a rolled lip, a keel and a row of rivets
function lames(A, o) {
  const at = (p) => (o.leg ? A.leg(p) : A.arm(p))[0], len = o.leg ? 0.43 : 0.27, side = o.q === 'L' ? 1 : -1;
  const f = (p) => {
    if (p[0] * side < 0.02) return 0.05;
    const t = at(p), u = ((t - o.from) / (o.to - o.from)) * o.n, q = u - Math.floor(u), d = A.d(p);
    let g = d - (o.off + 0.013 * (1 - q) * (o.lip ?? 1) + 0.0032 * smooth(0.2, 0.08, q));
    g = smax(g, (o.from - t) * len, 0.004); g = smax(g, (t - o.to) * len, 0.004); if (o.mask) { g = smax(g, o.mask(p, t), 0.004); g = smax(g, (A.s['arm' + o.q][0] * side - 0.005 - p[0] * side) * smooth(0.12, 0.3, t) - 3 * Math.max(0, p[1] - A.s['arm' + o.q][1] + 0.05), 0.004); }
    return Math.max(g, o.off - 0.014 - d);
  };
  const a = A.s[o.a + o.q], b = A.s[o.b + o.q];
  A.add({ n: 'lames', solo: 0.12, f, lo: a.map((x, i) => Math.min(x, b[i]) - 0.15), hi: a.map((x, i) => Math.max(x, b[i]) + 0.15), h: o.h || 0.004, tris: o.tris || 2400, w: o.w || 'body', col: o.col || steel(0x46433e, 0x3b2416, 0.42), mat: () => o.mat || [L.metal, 0.36, 0.9, 0] });
}
// something laid along a strap across the chest: x is measured across the body
function onStrap(A, n, y0, off, xs, make) { for (const x of xs) { const y = y0 - (x * n[0]) / n[1], z = face(A, x, y, off); make([x, y, z], x); } }

// a breastplate: keel, sunken border, rolled neck and arm edges
function cuirass(A, o) {
  const s = A.s, w = A.waist, mid = s.neck[1] - 0.2, top = s.neck[1] - 0.045, bot = w + 0.075;
  const mask = (p) => { const x = Math.abs(p[0]), y = p[1]; return Math.max(x - lerp(0.105, 0.148, smooth(bot, mid, y)) + 0.06 * smooth(mid + 0.05, top, y), y - top + 0.05 * smooth(0.08, 0, x), bot - 0.035 * smooth(0.1, 0, x) - y, 0.03 - p[2]); };
  const f = (p) => { const m = mask(p), x = Math.abs(p[0]), y = p[1], d = Math.min(A.d(p), A.torso(p, 0) + 0); let g = d - o.off - 0.012 * smooth(0.05, 0, x) * smooth(top, bot, y) - 0.004 * smooth(-0.016, -0.008, m); g += 0.0025 * cut(m + 0.026, 0.003); for (const k of o.lines || []) g += 0.003 * cut(y - k - x * 0.25, 0.0035); return Math.max(smax(g, m, 0.003), o.off - 0.014 - A.d(p)); };
  A.add({ n: 'cuirass', f, lo: [-0.19, bot - 0.06, 0], hi: [0.19, top + 0.03, 0.26], h: 0.0042, tris: o.tris || 3600, w: 'body', col: o.col || steel(o.c ?? 0x3d3b38, 0x3a2214, 0.45), mat: () => [L.metal, 0.36, 0.9, 0] });
  for (const k of [-1, 1]) for (let i = 0; i < 4; i++) { const y = lerp(bot + 0.03, top - 0.09, i / 3), x = k * (lerp(0.105, 0.148, smooth(bot, mid, y)) - 0.013); stud(A, y > s.chest[1] - 0.03 ? 'chest' : 'spine', [x, y, face(A, x, y, o.off + 0.004)], 0.0052); }
}
// standing collar, open at the throat
function collar(A, o) {
  const s = A.s, c = [0, s.neck[1] + (o.y ?? 0.005), s.neck[2] + 0.005], gap = o.gap ?? 0.5;
  A.sheet({ n: 'collar', nu: 96, nv: 14, th: o.th ?? 0.007, tris: 900, at: (u, v) => { const a = gap + u * (TAU - 2 * gap), b = Math.abs(a - Math.PI) / Math.PI, h = (o.h ?? 0.085) * (1 - 0.35 * b), y = c[1] + v * h; let q = 0.03; while (q < 0.3 && A.d([Math.sin(a) * q, Math.min(y, s.neck[1] + 0.05), c[2] + Math.cos(a) * q]) < (o.off ?? 0.024)) q += 0.002; q = Math.min(q, o.max ?? 0.115) + v * v * (o.flare ?? 0.022) + 0.002 * noise(a * 3, v * 3, 2); return [Math.sin(a) * q, y, c[2] + Math.cos(a) * q]; }, keep: () => true, w: () => ({ chest: 0.62, neck: 0.38 }), col: (p) => (p[1] > c[1] + (o.h ?? 0.085) * 0.6 && o.trim ? hex(o.trim) : worn(o.c, o.dirt ?? 0x0e0a08)(p)), mat: () => [o.layer ?? L.leather, o.rough ?? 0.5, 0, 0] });
}
// a cloth wrap with deep turns; `tail` hangs down the chest
function scarf(A, o) {
  const s = A.s, y = s.neck[1] + 0.036;
  A.solid('scarf', 'neck', (p) => { const a = Math.atan2(p[0], p[2] - s.neck[2]), turn = Math.sin((p[1] - y) * 105 + a * 1.4 + 1.5 * noise(a * 1.5, p[1] * 12, 1)); let g = A.d(p) - 0.024 - 0.007 * turn * Math.abs(turn) - 0.004 * ridge(p[0] * 14, p[1] * 30, p[2] * 14, 2) - 0.012 * smooth(0.02, 0.1, p[2]) * smooth(y + 0.03, y - 0.03, p[1]); g = smax(g, Math.abs(p[1] - y + 0.01 * Math.cos(a)) - (o.h ?? 0.045), 0.034); return Math.max(g, A.noArm(p, -0.2)); }, [0, y, s.neck[2] + 0.02], [0.18, 0.1, 0.18], 2600, worn(o.c, o.dirt), weave, 0.0038);
  if (o.tail) for (const [x, l] of [[o.tail, 0.24], [o.tail * 0.45, 0.17]]) A.sheet({ n: 'tail', nu: 9, nv: 30, th: 0.004, tris: 260, at: (u, v) => { const X = x + (u - 0.5) * (0.05 + 0.012 * v) + 0.006 * Math.sin(v * 9), Y = y - 0.02 - v * l; return [X, Y, face(A, X, Y, o.over ?? 0.045) + 0.004 + 0.005 * Math.sin(u * 7 + v * 3)]; }, keep: (p, u, v) => v < 0.9 + 0.14 * noise(u * 9, x * 40, 1), w: () => ({ chest: 1 }), col: worn(o.c, o.dirt), mat: (p) => [L.cloth, 0.88, 0, 0.7 * smooth(y - 0.05, y - 0.24, p[1])] });
}

export const HUNTERS = {
  hero(B) {
    const A = new Actor(B, 'hero', [...M('male', { body: { 'averagemuscle-averageweight': 0.35, 'maxmuscle-averageweight': 0.65 } }), ['macrodetails/proportions/male-young-averagemuscle-averageweight-idealproportions', 0.6], ['macrodetails/height/male-young-averagemuscle-averageweight-maxheight', 0.22], ['head/head-rectangular', 0.4], ['chin/chin-prominent-incr', 0.4], ['chin/chin-width-incr', 0.35], ...both('cheek/*-cheek-bones-incr', 0.6), ...both('cheek/*-cheek-volume-decr', 0.5), ['nose/nose-hump-incr', 0.4]]);
    const s = A.s, w = A.waist, v = [0, s.neck[1] - 0.2, s.chest[2]], coat = worn(0x3a2719, 0x110b08, 7), trim = hex(0x6a4c2c);
    A.pants({ c: 0x24221f, off: 0.012, loose: 0.014, tris: 3400, fold: 1.7, h: 0.0048 });
    boots(A, { c: 0x2e1f15, top: 1.24 }); greaves(A, { c: 0x413e3a });
    // coat: panel seams, a double front and padded upper sleeves
    A.top_({ off: 0.017, y0: w - 0.05, sleeve: 1.93, neck: s.neck[1] + 0.03, loose: 0.005, h: 0.0044, tris: 9000, fold: 1.25,
      disp: (p, a) => { const x = Math.abs(p[0]), t = smooth(0.12, 0.05, a); return -0.0032 * t * (cut(x - 0.088 - 0.25 * Math.max(0, p[1] - v[1]), 0.0045) + cut(p[2] + 0.01, 0.005)) + 0.006 * t * smooth(0.03, 0.02, Math.abs(p[0] + 0.022)) * smooth(0.02, 0.05, p[2]) + (a > 0.25 && a < 0.92 ? 0.0062 * Math.sqrt(Math.abs(Math.sin(a * 21))) * smooth(0.25, 0.35, a) * smooth(0.92, 0.82, a) : 0); },
      col: (p) => { const [a] = A.arm(p); return a > 0.25 && a < 0.92 ? worn(0x2a211b, 0x0d0a08, 12)(p) : coat(p); } });
    A.skirt({ y0: w + 0.02, y1: s.shinL[1] - 0.05, rx: 0.19, rz: 0.142, flare: 0.21, th: 0.007, n: 6, pleat: 0.055, jag: 0.045, layer: L.leather, rough: 0.62, slit: (d) => 0.02 + d * 0.33, tris: 5200, col: (p) => { const c = coat(p), y = p[1] - (s.shinL[1] - 0.05); return y < 0.052 ? mixc(c, trim, 0.55) : mixc(c, hex(0x120c08), 0.45 * smooth(w - 0.1, s.shinL[1], p[1])); } });
    A.gloves({ c: 0x1b1510, from: 1.88, tris: 2000 });
    // hood: a deep cowl with a stitched, rolled edge
    { const h = s.head, top = A.top, zc = h[2] + 0.02, yc = (h[1] + top) / 2 + 0.014, fz = A.P.reduce((m, p, i) => (p[1] > h[1] && p[1] < top && Math.abs(p[0]) < 0.05 && i < 13380 ? Math.max(m, p[2]) : m), 0);
      const hole = (p) => smin(ell(p, [0, yc - 0.004, zc + 0.002], [0.096, 0.131, 0.128]), smax(ell(p, [0, yc - 0.028, fz + 0.058], [0.075, 0.103, 0.13]), -0.5, 0.01), 0.02);
      const f = (p) => { const y = p[1], ax = Math.abs(p[0]), fo = 0.0055 * ridge(p[0] * 5 + 2, y * 9 + ax * 10 - p[2] * 5, p[2] * 5, 2) + 0.0022 * ridge(p[0] * 14, y * 26 + ax * 20, p[2] * 12, 2); let g = ell(p, [0, yc, zc - 0.012], [0.111, 0.149, 0.147]); g = smin(g, cap(p, [0, yc + 0.078, zc - 0.03], [0, yc + 0.05, zc - 0.15], 0.07, 0.028), 0.07); g = smin(g, cap(p, [0, h[1] + 0.02, h[2] - 0.05], [0, s.neck[1], s.neck[2] - 0.045], 0.095, 0.122), 0.07);
        const hem = s.neck[1] - 0.105 + 0.02 * noise(p[0] * 13, 8, p[2] * 13) - 0.1 * smooth(0.05, -0.1, p[2]), sh = smax(smax(A.d(p) - 0.036 - 0.5 * fo - 0.004 * smooth(0.016, 0.01, y - hem), (A.arm(p)[0] - 0.2 - 0.04 * noise(p[2] * 22, 3, 1)) * 0.27, 0.008), hem - y, 0.006); g = smin(g, Math.max(sh, y - s.neck[1] - 0.05), 0.04) - fo;
        const q = hole(p); g -= 0.0045 * smooth(0.019, 0.013, q); g += 0.0022 * cut(q - 0.021, 0.003) + 0.002 * cut(p[0], 0.0035) * smooth(yc, yc + 0.05, y); g = smax(g, -q, 0.006); g = smax(g, -(A.d(p) - 0.005), 0.006); return Math.max(g, y > s.neck[1] + 0.03 ? -1 : A.noArm(p, 0.3)); };
      const c = worn(0x322b25, 0x0e0b09, 8);
      A.add({ n: 'hood', f, lo: [-0.3, s.neck[1] - 0.25, -0.29], hi: [0.3, top + 0.1, fz + 0.1], h: 0.0042, tris: 6800, w: (p) => { const t = smooth(s.neck[1], s.head[1] + 0.03, p[1]), q = A.weights(p); if (t <= 0) return q; const r = {}; for (const k in q) if (!/head|jaw/.test(k)) r[k] = q[k] * (1 - t); r.head = (r.head || 0) + t + (1 - t) * ((q.head || 0) + (q.jaw || 0)); return r; }, col: (p) => { const q = p[1] > s.neck[1] + 0.02 ? hole(p) : 1; return q < 0.019 && q > -0.004 ? mixc(c(p), trim, 0.35) : c(p); }, mat: () => [L.cloth, 0.84, 0, 0] });
      A._in = (p) => ell(p, [0, yc - 0.004, zc + 0.002], [0.092, 0.127, 0.124]); }
    scarf(A, { c: 0x4a1512, dirt: 0x16070a, h: 0.038 });
    cuirass(A, { off: 0.043, c: 0x35332f, lines: [v[1] - 0.045, v[1] - 0.085] });
    // belts
    A.band({ at: [0, w + 0.015, 0], n_: [0, 1, 0.06], w: 0.03, off: 0.036, y0: w - 0.07, y1: w + 0.1, c: 0x20140d, tris: 1500 });
    A.band({ at: [0, w - 0.035, 0], n_: v3.nrm([0.22, 1, 0]), w: 0.016, off: 0.042, y0: w - 0.14, y1: w + 0.09, c: 0x3a2516, tris: 1200 });
    buckle(A, 'hips', [0, w + 0.015, face(A, 0, w + 0.015, 0.038)], 0.034, 0.03);
    for (const x of [-0.12, -0.08, 0.075, 0.115]) { const y = w + 0.015; stud(A, 'hips', [x, y, face(A, x, y, 0.037)], 0.006); }
    // strap of stakes across the chest
    const n = v3.nrm([0.72, 0.7, 0]), y0 = v[1] + 0.055; A.band({ at: [0, y0, 0], n_: n, w: 0.021, off: 0.054, y0: w - 0.02, y1: s.neck[1] + 0.02, c: 0x4d3419, cut: 0, tris: 1500 });
    onStrap(A, n, y0, 0.058, [-0.085, -0.045, -0.005, 0.035], (at) => { const a = v3.add(at, v3.add(v3.mul(n, 0.05), [0, 0, 0.007])), b = v3.add(at, v3.add(v3.mul(n, -0.052), [0, 0, 0.005])), t = v3.add(at, v3.add(v3.mul(n, -0.088), [0, 0, 0.006])); spike(A, 'stake', 'chest', a, b, 0.0088, worn(0x6b4a2c, 0x2a1a0e, 40), [L.leather, 0.7, 0, 0], 90); A.solid('tip', 'chest', (p) => cap(p, b, t, 0.0095, 0.0012), v3.mul(v3.add(b, t), 0.5), [0.03, 0.03, 0.02], 90, 0x9a948a, iron, 0.003); });
    buckle(A, 'chest', [0.1, y0 - 0.103, face(A, 0.1, y0 - 0.103, 0.056)], 0.022, 0.026, 0.8);
    // shoulders: three spiked lames on the sword arm, a lighter pair on the other
    const cap_ = (q, k) => (p, t) => { const a = s['arm' + q]; return k - (p[1] - a[1] + 0.085 + 0.6 * Math.max(0, t) * 0.27); };
    lames(A, { q: 'R', a: 'clav', b: 'fore', from: -0.2, to: 0.66, n: 4, off: 0.034, lip: 1.2, mask: cap_('R', 0.02), tris: 3600, col: steel(0x4a4742, 0x3b2416, 0.42) });
    lames(A, { q: 'L', a: 'clav', b: 'fore', from: -0.1, to: 0.45, n: 3, off: 0.03, lip: 0.8, mask: cap_('L', 0.03), tris: 2000, col: worn(0x3b2718, 0x120c08, 16), mat: hide });
    for (const [t, l] of [[0.02, 0.05], [0.24, 0.042], [0.46, 0.034]]) { const a = s.armR, b = s.foreR, c = v3.add(v3.mul(a, 1 - t), v3.mul(b, t)); let q = 0.03; const dir = v3.nrm([-0.35, 1, 0]); while (A.d(v3.add(c, v3.mul(dir, q))) < 0.04) q += 0.002; const o = v3.add(c, v3.mul(dir, q)); spike(A, 'spike', t < 0.1 ? 'clavR' : 'armR', o, v3.add(o, v3.mul(v3.nrm([-0.75, 1, -0.1]), l)), 0.0115, steel(0x77736a), iron, 90); }
    for (const q of ['L', 'R']) lames(A, { q, a: 'fore', b: 'hand', from: 1.24, to: 1.86, n: 4, off: 0.021, lip: 0.75, tris: 2200, col: steel(0x3f3c38, 0x3b2416, 0.45) });
    for (const q of ['L', 'R']) for (const b of [1.36, 1.72]) { const f = (p) => (Math.sign(p[0]) === (q === 'L' ? 1 : -1) ? smax(smax(A.d(p) - 0.036, Math.abs(A.arm(p)[0] - b) * 0.27 - 0.008, 0.002), 0.024 - A.d(p), 0.002) : 1), h = A.armBox(q === 'L' ? 1 : -1); A.add({ n: 'strap', f, ...h, h: 0.0042, tris: 300, w: 'body', col: worn(0x24170e, 0x0d0805, 20), mat: () => hide }); }
    pouch(A, [0.205, w - 0.11, 0.03], [0.055, 0.075, 0.032], 0x544a2c, 'hips', 1.3); pouch(A, [-0.14, w - 0.08, 0.135], [0.034, 0.042, 0.022], 0x3a281a, 'hips', -0.6);
    // blessed water and red phosphor at the hip
    for (const [x, c] of [[0.1, 0x7fa6b0], [0.135, 0x8c1a12]]) { const y = w - 0.075, z = face(A, x, y, 0.05); A.solid('vial', 'hips', (p) => smin(cap(p, [x, y - 0.024, z], [x, y + 0.016, z], 0.0125, 0.0115), cap(p, [x, y + 0.02, z], [x, y + 0.036, z], 0.006, 0.006), 0.006), [x, y, z], [0.02, 0.05, 0.02], 220, c, [L.metal, 0.1, 0.2, 0], 0.003); A.solid('cork', 'hips', (p) => box(p, [x, y + 0.04, z], [0.0065, 0.006, 0.0065], 0.002), [x, y + 0.04, z], [0.012, 0.012, 0.012], 40, 0x6b5030, hide, 0.003); }
    return { A, skinKeep: (p) => p[1] > s.neck[1] - 0.05 && Math.abs(p[0]) < 0.16, skin: 'hero', face: 1, bodyTris: 6000, lods: [0.7, 0.26, 0.1, 0.03],
      cards: [{ file: asset('hair/short02/short02'), uv: HAIR, keep: (p) => A._in(p) < 0.004, w: () => ({ head: 1 }) }, lashes('eyelashes01')] };
  },

  mara(B) {
    const A = new Actor(B, 'mara', [...M('female', { body: { 'averagemuscle-averageweight': 0.5, 'maxmuscle-averageweight': 0.5 }, race: { african: 0.45, caucasian: 0.55 } }), ['macrodetails/proportions/female-young-averagemuscle-averageweight-idealproportions', 0.6], ['macrodetails/height/female-young-averagemuscle-averageweight-maxheight', 0.2], ...both('cheek/*-cheek-bones-incr', 0.4)]), s = A.s, w = A.waist, v = [0, s.neck[1] - 0.2, s.chest[2]];
    const red = worn(0x66201a, 0x1c0a08, 8), dark = worn(0x241c1a, 0x0c0908, 12);
    A.pants({ c: 0x2c2f28, off: 0.01, loose: 0.011, fold: 1.7, tris: 3400, h: 0.0046 }); boots(A, { c: 0x211a15, top: 1.3, straps: [1.42, 1.58] });
    // jacket with channel quilting on shoulders and elbows, a center zip and piped seams
    const pad = (a, y) => Math.max(smooth(0.62, 0.5, a) * smooth(-0.3, 0.05, a), smooth(0.8, 0.88, a) * smooth(1.28, 1.2, a));
    A.top_({ off: 0.017, loose: 0.008, fold: 1.2, smoothT: [0.128, 0.19, 0.112], y0: w - 0.015, neck: s.neck[1] + 0.03, sleeve: 1.92, h: 0.0042, tris: 9000,
      disp: (p, a) => { const x = Math.abs(p[0]), t = smooth(0.1, 0.03, a), k = pad(a, p[1]); return k * 0.0065 * Math.sqrt(Math.abs(Math.sin(a * 30))) - t * 0.003 * (cut(x - 0.07 - 0.2 * Math.max(0, p[1] - v[1]), 0.004) + cut(p[2], 0.0045)) + t * 0.004 * cut(p[0], 0.009) * smooth(0.02, 0.05, p[2]); },
      col: (p) => { const [a] = A.arm(p); return pad(a, p[1]) > 0.5 ? dark(p) : Math.abs(p[0]) < 0.006 && p[2] > 0.02 ? hex(0x9a8f7c) : red(p); } });
    A.skirt({ y0: w + 0.015, y1: w - 0.17, rx: 0.158, rz: 0.12, flare: 0.07, jag: 0.006, n: 5, pleat: 0.02, th: 0.006, layer: L.leather, rough: 0.5, slit: (d) => 0.014 + d * 0.14, tris: 1800, col: (p) => (p[1] < w - 0.145 ? dark(p) : red(p)) });
    collar(A, { c: 0x5c1d17, trim: 0x241c1a, h: 0.072, off: 0.02, gap: 0.62, flare: 0.026, max: 0.098 });
    scarf(A, { c: 0x6a5f49, dirt: 0x2a2419, h: 0.034, tail: 0.055, over: 0.05 });
    // plate carrier: three rows of webbing, side straps, shell loops
    A.solid('vest', 'chest', (p) => { const y = p[1] - v[1], x = Math.abs(p[0]); const m = Math.max(Math.abs(y + 0.03) - 0.165 + 0.05 * smooth(0.06, 0, x) * smooth(0.03, 0.13, y), x - 0.128 + 0.05 * smooth(0.05, 0.14, y)); let g = A.torso(p, 0.045) - 0.004 * smooth(-0.014, -0.007, m); const r = saw((y + 0.04) / 0.034); g -= 0.0045 * smooth(0.2, 0.3, r) * smooth(0.12, 0.105, Math.abs(y + 0.06)) * smooth(0.1, 0.09, x); return Math.max(smax(g, m, 0.006), 0.024 - A.d(p)); }, [0, v[1] - 0.03, v[2]], [0.18, 0.21, 0.22], 4800, worn(0x35382c, 0x14150f, 14), weave, 0.0042);
    for (let i = 0; i < 6; i++) { const x = -0.075 + i * 0.03, y = v[1] - 0.085, z = face(A, x, y, 0.054); A.solid('shell', 'chest', (p) => cap(p, [x, y - 0.024, z], [x, y + 0.022, z], 0.0102, 0.0102), [x, y, z], [0.018, 0.04, 0.018], 90, 0x8a1d14, [L.leather, 0.35, 0, 0], 0.0034); A.solid('brass', 'chest', (p) => cap(p, [x, y + 0.022, z], [x, y + 0.03, z], 0.011, 0.011), [x, y + 0.027, z], [0.018, 0.02, 0.018], 70, 0xb08a3e, iron, 0.0034); }
    // shoulder guard, elbow and knee pads
    lames(A, { q: 'L', a: 'clav', b: 'fore', from: -0.12, to: 0.55, n: 3, off: 0.032, lip: 1, mask: (p, t) => 0.03 - (p[1] - s.armL[1] + 0.08 + 0.6 * Math.max(0, t) * 0.27), tris: 2600, col: steel(0x55524b, 0x5a1c12, 0.5) });
    for (const q of ['L', 'R']) lames(A, { q, a: 'fore', b: 'hand', from: 1.34, to: 1.84, n: 3, off: 0.019, lip: 0.6, tris: 1500, col: worn(0x33231a, 0x100b08, 16), mat: hide });
    for (const q of ['L', 'R']) { const k = s['shin' + q]; A.solid('knee', 'shin' + q, (p) => { const e = ell(p, [k[0], k[1], k[2] + 0.05], [0.055, 0.075, 0.066]); return Math.max(smax(A.d(p) - 0.03 - 0.004 * smooth(0.2, 0.35, saw((p[1] - k[1]) / 0.036)) - 0.004 * smooth(-0.012, -0.005, e), e, 0.004), 0.016 - A.d(p)); }, [k[0], k[1], k[2] + 0.05], [0.08, 0.1, 0.09], 800, worn(0x2a2a27, 0x0e0e0c, 14), [L.leather, 0.6, 0, 0], 0.0038); A.add({ n: 'kstrap', f: (p) => (Math.sign(p[0]) === (q === 'L' ? 1 : -1) ? smax(smax(A.d(p) - 0.024, Math.abs(p[1] - k[1] - 0.045) - 0.01, 0.002), 0.012 - A.d(p), 0.002) : 1), lo: [k[0] - 0.12, k[1], k[2] - 0.12], hi: [k[0] + 0.12, k[1] + 0.09, k[2] + 0.12], h: 0.0045, tris: 260, w: 'body', col: dark, mat: () => hide }); }
    A.band({ at: [0, w - 0.005, 0], n_: [0, 1, 0], w: 0.024, off: 0.03, y0: w - 0.07, y1: w + 0.07, c: 0x1f1610, tris: 1300 }); buckle(A, 'hips', [0, w - 0.005, face(A, 0, w - 0.005, 0.032)], 0.026, 0.026);
    A.band({ at: [0, v[1] + 0.06, 0], n_: v3.nrm([-0.7, 0.72, 0]), w: 0.017, off: 0.056, y0: w, y1: s.neck[1] + 0.02, c: 0x4a3a24, cut: 0, tris: 1200 });
    // sidearm on the thigh
    { const t = s.thighR, y = lerp(t[1], s.shinR[1], 0.42), x = t[0] - 0.105, z = t[2] + 0.02; A.solid('holster', 'thighR', (p) => { let g = box(p, [x, y, z], [0.018, 0.075, 0.034], 0.012); g = smin(g, box(p, [x, y - 0.075, z + 0.004], [0.015, 0.03, 0.022], 0.01), 0.02); g -= 0.003 * cut(saw((p[1] - y) / 0.07) - 0.5, 0.1); return g; }, [x, y - 0.02, z], [0.04, 0.12, 0.06], 700, worn(0x2e2118, 0x0e0906, 18), hide, 0.004); A.solid('grip', 'thighR', (p) => smin(cap(p, [x, y + 0.075, z + 0.004], [x, y + 0.115, z - 0.026], 0.0125, 0.0145), box(p, [x, y + 0.08, z + 0.018], [0.01, 0.014, 0.028], 0.004), 0.006), [x, y + 0.095, z], [0.03, 0.05, 0.06], 420, 0x26241f, [L.metal, 0.4, 0.7, 0], 0.0035); for (const k of [0.045, -0.035]) A.add({ n: 'hstrap', f: (p) => (p[0] < -0.01 ? smax(smax(A.d(p) - 0.026, Math.abs(p[1] - y - k) - 0.012, 0.002), 0.012 - A.d(p), 0.002) : 1), lo: [t[0] - 0.14, y + k - 0.03, t[2] - 0.15], hi: [0, y + k + 0.03, t[2] + 0.15], h: 0.0048, tris: 320, w: 'body', col: dark, mat: () => hide }); }
    A.gloves({ c: 0x17130f, from: 1.95, tris: 2000 }); pouch(A, [0.175, w - 0.08, 0.03], [0.038, 0.052, 0.028], 0x3b3626, 'hips', 1.3); pouch(A, [0.1, w - 0.065, 0.12], [0.032, 0.036, 0.02], 0x3a2a1c, 'hips', 0.5);
    pack(A, 0x44442f, 0.96); hairCap(A, 0x1a120d, { off: 0.012 }); A.parts.at(-1).from = 2;
    // goggles pushed up on the hair
    { const h = s.head, y = A.eyeY + 0.079; for (const k of [-1, 1]) { const x = k * 0.034, z = face(A, x, y, 0.028) - 0.002, n = v3.nrm([k * 0.22, 0.62, 1]); const c = [x, y, z], e = v3.add(c, v3.mul(n, 0.016)); A.solid('goggle', 'head', (p) => Math.max(cap(p, c, e, 0.027, 0.0265), v3.dot(v3.sub(p, e), n) - 0.003, -Math.max(cap(p, c, v3.add(e, v3.mul(n, 0.02)), 0.021, 0.021), 0.012 - v3.dot(v3.sub(p, c), n))), v3.add(c, v3.mul(n, 0.008)), [0.045, 0.045, 0.045], 520, 0x6e5a34, [L.metal, 0.35, 0.8, 0], 0.003); A.solid('lens', 'head', (p) => Math.max(v3.len(v3.sub(p, c)) - 0.021, 0.008 - v3.dot(v3.sub(p, c), n), v3.dot(v3.sub(p, c), n) - 0.0135), c, [0.03, 0.03, 0.03], 120, 0x1c3a3c, [L.metal, 0.06, 0.5, 0], 0.003); } A.solid('gstrap', 'head', (p) => { const q = p[1] - y - 0.02 + 0.32 * (p[2] - A.eyeZ) * -1 + 0.0; return Math.max(smax(A.d(p) - 0.027, Math.abs(p[1] - y - 0.004 - 0.12 * (A.eyeZ - p[2])) - 0.0115, 0.002), 0.016 - A.d(p), -q - 1); }, [0, y, h[2] + 0.02], [0.13, 0.06, 0.17], 500, 0x2a1f16, hide, 0.004); }
    return { A, skinKeep: (p) => p[1] > s.neck[1] - 0.03 && Math.abs(p[0]) < 0.14, skin: 'mara', face: 1, bodyTris: 6000, lods: [0.7, 0.26, 0.1, 0.03],
      cards: [{ file: asset('hair/braid01/braid01'), uv: HAIR, move: (p) => { let d = A.d(p); if (p[1] < s.neck[1] + 0.02 && d < 0.05) p[2] -= 0.05 - d; if (p[1] < s.neck[1] - 0.05) p[2] = Math.min(p[2], -0.14 - 0.03); return p; }, w: (p) => { const t = smooth(s.neck[1] + 0.05, s.neck[1] - 0.1, p[1]); return { head: 1 - t, chest: t }; }, flex: (p) => 0.75 * smooth(s.neck[1] + 0.02, s.neck[1] - 0.3, p[1]) }, lashes('eyelashes02')] };
  },

  cole(B) {
    const A = new Actor(B, 'cole', [...M('male', { body: { 'maxmuscle-averageweight': 0.6, 'maxmuscle-maxweight': 0.4 }, age: 'old' }).map(([n, a]) => [n, a * 0.45]), ...M('male', { body: { 'maxmuscle-averageweight': 0.5, 'maxmuscle-maxweight': 0.5 } }).map(([n, a]) => [n, a * 0.55]), ['macrodetails/height/male-young-averagemuscle-averageweight-maxheight', 0.3], ['head/head-square', 0.5], ['nose/nose-scale-horiz-incr', 0.4]]), s = A.s, w = A.waist, v = [0, s.neck[1] - 0.2, s.chest[2]];
    const duck = worn(0x55503c, 0x1f1c14, 7), oil = worn(0x2b2218, 0x0f0b08, 10);
    A.pants({ c: 0x3a3426, off: 0.014, loose: 0.018, fold: 1.8, tris: 3600, h: 0.0048 }); boots(A, { c: 0x33261b, top: 1.32, straps: [1.5, 1.66] }); greaves(A, { c: 0x4c4943, off: 0.034 });
    // heavy waxed coat: storm flap, yoke seam, elbow patches
    A.top_({ layer: L.cloth, rough: 0.8, off: 0.021, y0: w - 0.03, sleeve: 1.9, neck: s.neck[1] - 0.012, loose: 0.008, fold: 1.5, h: 0.0045, tris: 9000,
      disp: (p, a) => { const x = Math.abs(p[0]), t = smooth(0.1, 0.03, a), y = p[1]; return t * (0.006 * smooth(0.034, 0.028, Math.abs(p[0] + 0.012)) * smooth(0.02, 0.05, p[2]) + 0.005 * smooth(-0.003, 0.003, y - v[1] - 0.055 - 0.15 * x) - 0.003 * cut(x - 0.13, 0.0045)) + 0.0045 * smooth(0.82, 0.86, a) * smooth(1.26, 1.22, a); },
      col: (p) => { const [a] = A.arm(p); return a > 0.84 && a < 1.24 ? oil(p) : duck(p); } });
    A.skirt({ y0: w, y1: w - 0.29, rx: 0.19, rz: 0.15, flare: 0.09, jag: 0.01, n: 5, pleat: 0.025, th: 0.008, rough: 0.8, slit: (d) => 0.02 + d * 0.2, tris: 2200, col: (p) => (p[1] < w - 0.255 ? oil(p) : duck(p)) });
    // fur collar
    { const c = [0, s.neck[1] + 0.012, s.neck[2] + 0.006]; A.add({ n: 'fur', f: (p) => { const a = Math.atan2(p[0], p[2] - c[2]), op = smooth(0.42, 0.62, Math.abs(a)); const g = A.d(p) - 0.07; const y = p[1] - c[1] + 0.02 * smooth(1.2, 0.3, Math.abs(a)) + 0.6 * Math.max(0, Math.hypot(p[0], p[2] - c[2]) - 0.085); let q = smax(g, Math.abs(y - 0.004) - 0.046, 0.034); q -= 0.0095 * ridge(p[0] * 52 + y * 30, p[1] * 24, p[2] * 52, 2); return Math.max(q + 0.05 * (1 - op), 0.012 - A.d(p), A.noArm(p, 0.06)); }, lo: [-0.25, c[1] - 0.17, c[2] - 0.23], hi: [0.25, c[1] + 0.09, c[2] + 0.24], h: 0.0036, tris: 5200, w: (p) => { const q = A.weights(p), r = {}; let t = 0; for (const k in q) if (/head|jaw/.test(k)) t += q[k]; else r[k] = q[k]; r.chest = (r.chest || 0) + t; return r; }, col: (p) => mixc(hex(0x6a5236), hex(0x1c130c), clamp(0.15 + ridge(p[0] * 52 + (p[1] - c[1]) * 30, p[1] * 24, p[2] * 52, 2) < 0.5 ? 0.75 : 0.1)), mat: () => [L.fur, 0.7, 0, 0.15] }); }
    // slab of plate over the ribs, hung from two straps
    cuirass(A, { off: 0.046, c: 0x4f4c45, lines: [v[1] - 0.02], tris: 3400 });
    for (const k of [1, -1]) { A.band({ at: [k * 0.105, v[1], 0], n_: v3.nrm([1, 0.1 * k, 0]), w: 0.019, off: 0.052, y0: w + 0.02, y1: s.neck[1] - 0.012, c: 0x3b2a1a, cut: 0.05, tris: 1100, keep: (p) => 0.03 - p[0] * k }); buckle(A, 'chest', [k * 0.105, v[1] + 0.075, face(A, k * 0.105, v[1] + 0.075, 0.054)], 0.022, 0.02); }
    A.band({ at: [0, w - 0.02, 0], n_: [0, 1, 0], w: 0.03, off: 0.042, y0: w - 0.09, y1: w + 0.06, c: 0x241910, tris: 1500 }); buckle(A, 'hips', [0, w - 0.02, face(A, 0, w - 0.02, 0.044)], 0.036, 0.031);
    // iron shoulder and forearm on the left, his shield side
    const sh = (q, k) => (p, t) => k - (p[1] - s['arm' + q][1] + 0.09 + 0.55 * Math.max(0, t) * 0.27);
    lames(A, { q: 'L', a: 'clav', b: 'fore', from: -0.2, to: 0.78, n: 4, off: 0.04, lip: 1.5, mask: sh('L', 0.015), tris: 4200, col: steel(0x55514a, 0x5a2c14, 0.6) });
    lames(A, { q: 'R', a: 'clav', b: 'fore', from: -0.06, to: 0.4, n: 2, off: 0.036, lip: 0.9, mask: sh('R', 0.04), tris: 1700, col: oil, mat: hide });
    lames(A, { q: 'L', a: 'fore', b: 'hand', from: 1.22, to: 1.9, n: 4, off: 0.027, lip: 1.1, tris: 3000, col: steel(0x55514a, 0x5a2c14, 0.6) });
    lames(A, { q: 'R', a: 'fore', b: 'hand', from: 1.36, to: 1.86, n: 3, off: 0.024, lip: 0.7, tris: 1500, col: oil, mat: hide });
    for (const t of [0.1, 0.32, 0.54]) for (const z of [-0.045, 0.045]) { const c = v3.add(v3.mul(s.armL, 1 - t), v3.mul(s.foreL, t)), dir = v3.nrm([0.25, 1, z * 14]); let q = 0.03; while (A.d(v3.add(c, v3.mul(dir, q))) < 0.047) q += 0.002; stud(A, 'armL', v3.add(c, v3.mul(dir, q)), 0.0085, 0x8f887a, 40); }
    // knit cap: ribs and a turned band
    A.solid('beanie', 'head', (p) => { const a = Math.atan2(p[0], p[2] - s.head[2]), rib = Math.abs(Math.sin(a * 34)), y = p[1] - A.eyeY - 0.036 - 0.3 * (p[2] - A.eyeZ), g = A.d(p) - 0.015 - 0.0032 * rib - 0.002 * noise(a * 3, p[1] * 20, 1); return Math.min(smax(g, -y, 0.004), smax(g - 0.0085, Math.abs(y - 0.02) - 0.021, 0.006)); }, [0, A.top - 0.05, s.head[2]], [0.14, 0.12, 0.17], 4200, worn(0x3a2f26, 0x15100c, 14), [L.cloth, 0.92, 0, 0], 0.0036);
    whiskers(A); A.gloves({ c: 0x3a2a1b, from: 1.92, tris: 2000 }); pack(A, 0x57452d, 1.12);
    pouch(A, [-0.21, w - 0.1, 0.02], [0.044, 0.055, 0.03], 0x3a2a1c, 'hips', -1.3); pouch(A, [0.2, w - 0.1, 0.03], [0.04, 0.05, 0.028], 0x3f321f, 'hips', 1.3);
    // three sticks of powder on the belt
    for (let i = 0; i < 3; i++) { const x = 0.085 + i * 0.024, y = w - 0.06, z = face(A, x, y, 0.056); A.solid('stick', 'hips', (p) => box([p[0], p[1], p[2]], [x, y, z], [0.0102, 0.046, 0.0102], 0.0098), [x, y, z], [0.02, 0.06, 0.02], 150, 0x8a2a1c, [L.leather, 0.7, 0, 0], 0.0034); A.solid('fuse', 'hips', (p) => cap(p, [x, y + 0.045, z], [x + 0.008, y + 0.074, z + 0.006], 0.0024, 0.0018), [x, y + 0.06, z], [0.02, 0.024, 0.02], 36, 0xb0a582, weave, 0.0024); }
    return { A, skinKeep: (p) => p[1] > s.neck[1] - 0.04 && Math.abs(p[0]) < 0.16, skin: 'cole', face: 1, bodyTris: 6000, lods: [0.7, 0.26, 0.1, 0.03],
      cards: [{ file: asset('hair/short01/short01'), uv: HAIR, keep: (p) => p[1] < A.eyeY + 0.045 + 0.3 * (p[2] - A.eyeZ) && p[2] < A.eyeZ - 0.02, w: () => ({ head: 1 }) }, lashes('eyelashes01')] };
  }
};

// a full beard built from many tapered locks that follow the jaw
function whiskers(A) {
  const m = A.mouth, h = A.s.head, j = A.s.jaw, c = (p) => mixc(hex(0x7d7060), hex(0x2c231b), clamp(0.25 + 0.9 * ridge(p[0] * 90, p[1] * 14, p[2] * 60, 2)));
  const root = (p) => { const x = Math.abs(p[0]), line = m[1] + 0.02 + 0.9 * Math.max(0, x - 0.03); return { line, lip: ell(p, [0, m[1] - 0.003, m[2] + 0.02], [0.031, 0.0125, 0.055]) }; };
  A.solid('beard', 'jaw', (p) => { const { line, lip } = root(p), y = p[1], x = p[0]; const lock = ridge(x * 46 + 6 * noise(x * 9, y * 9, 2), y * 7, p[2] * 34, 2), fine = ridge(x * 120, y * 16, p[2] * 80, 1); let g = A.d(p) - 0.006 - 0.011 * lock - 0.003 * fine - 0.022 * smooth(m[1] - 0.012, m[1] - 0.055, y) * smooth(m[2] - 0.06, m[2] - 0.01, p[2]); g = smin(g, ell(p, [0, m[1] - 0.075, m[2] - 0.012], [0.04, 0.055, 0.03]) - 0.008 * lock, 0.03); g = smax(g, y - line, 0.012); g = smax(g, -lip, 0.006); g = smax(g, h[2] - 0.004 - p[2], 0.012); return Math.max(g, m[1] - 0.15 + 0.02 * lock - y); }, [0, m[1] - 0.05, (m[2] + j[2]) / 2 + 0.02], [0.115, 0.125, 0.13], 5200, c, [L.fur, 0.94, 0, 0.12], 0.003);
}
// a framed pack: lid, pockets, bedroll and straps with buckles
function pack(A, c, k = 1) {
  const s = A.s, y = s.chest[1] + 0.01; let z = -0.3; while (A.d([0, y, z]) > 0.032) z += 0.002; const at = [0, y, z - 0.07 * k], cl = worn(c, 0x17150e, 9);
  A.solid('pack', 'chest', (p) => { const q = [p[0] / k, (p[1] - at[1]) / k, (p[2] - at[2]) / k]; let g = box(q, [0, 0, 0], [0.12, 0.16, 0.06], 0.03) - 0.006 * ridge(q[0] * 8, q[1] * 11, q[2] * 8, 2); g = smin(g, box(q, [0, 0.125, -0.006], [0.127, 0.05, 0.073], 0.025), 0.004); g = smin(g, box(q, [0, -0.06, -0.066], [0.08, 0.062, 0.024], 0.016), 0.003); for (const x of [0.135, -0.135]) g = smin(g, box(q, [x, -0.04, 0], [0.022, 0.075, 0.042], 0.014), 0.003); g += 0.0025 * cut(q[1] - 0.075, 0.003) + 0.0022 * cut(q[1] + 0.012, 0.0028) * smooth(-0.055, -0.06, q[2]); return g * k; }, at, [0.2 * k, 0.25 * k, 0.13 * k], 4600, cl, weave, 0.005);
  const ry = at[1] + 0.21 * k, rz = at[2] + 0.015;
  A.solid('roll', 'chest', (p) => { const e = Math.hypot(p[1] - ry, p[2] - rz), a = Math.atan2(p[1] - ry, p[2] - rz); let g = e - 0.045 * k - 0.0035 * noise(p[0] * 20, a * 2, 3) + 0.006 * (cut(p[0] - 0.08, 0.012) + cut(p[0] + 0.08, 0.012)); g = smax(g, Math.abs(p[0]) - 0.158 * k, 0.012); const sp = saw((e - a * 0.0016 * k) / (0.0105 * k)); return g + (Math.abs(p[0]) > 0.15 * k ? 0.004 * smooth(0.25, 0.1, sp) : 0); }, [0, ry, rz], [0.19 * k, 0.07 * k, 0.07 * k], 2200, worn(0x57503d, 0x221f17, 10), weave, 0.0048);
  for (const x of [0.066 * k, -0.066 * k]) { A.solid('pstrap', 'chest', (p) => smax(Math.abs(p[0] - x) - 0.011, Math.abs(box([p[0] - x, p[1], p[2]], [0, at[1] + 0.03 * k, at[2] - 0.003], [0.13, 0.208 * k, 0.081 * k], 0.045)) - 0.0032, 0.002), at, [0.1 * k, 0.29 * k, 0.12 * k], 760, 0x2a1c12, hide, 0.0042); buckle(A, 'chest', [x, at[1] + 0.055 * k, at[2] - 0.087 * k], 0.016, 0.016); }
}
