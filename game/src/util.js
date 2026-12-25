import * as THREE from 'three';
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const damp = (a, b, r, dt) => a + (b - a) * (1 - Math.exp(-r * dt));
export const angDiff = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
export const dampAng = (a, b, r, dt) => a + angDiff(a, b) * (1 - Math.exp(-r * dt));
export const turnTo = (a, b, max) => a + clamp(angDiff(a, b), -max, max);
export function rng(seed) { let s = seed >>> 0; const f = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; f.range = (a, b) => a + (b - a) * f(); f.pick = a => a[f() * a.length | 0]; f.int = (a, b) => a + (f() * (b - a + 1) | 0); return f; }
export const rand = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
export const pick = a => a[Math.random() * a.length | 0];
const H = new Float32Array(65536); { const r = rng(77); for (let i = 0; i < 65536; i++) H[i] = r(); }
const h2 = (x, y) => H[((x & 255) + (y & 255) * 256)];
export function noise2(x, y, w = 256) { const xi = Math.floor(x), yi = Math.floor(y); let u = x - xi, v = y - yi; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const m = n => ((n % w) + w) % w; const a = m(xi), b = m(xi + 1), c = m(yi), d = m(yi + 1); return lerp(lerp(h2(a, c), h2(b, c), u), lerp(h2(a, d), h2(b, d), u), v); }
export function fbm(x, y, o = 4, w = 256) { let s = 0, a = .5, t = 0; for (let i = 0; i < o; i++) { s += a * noise2(x, y, w); t += a; x *= 2; y *= 2; w = Math.min(256, w * 2); a *= .5; } return s / t; }
export const dist2 = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
