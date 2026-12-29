// How the hunter starts, turns, stops and dodges. Plain numbers only, so the tests can check them.
import { clamp, lerp, damp, angDiff, smooth } from './util.js';

export const ROLL_TIME = 0.56;

// How hard the legs can push along a new direction while the body still faces another: a sharp turn brakes first
// and drives off as the hips come round. Never zero, so a short tap always moves, most of all from a standstill.
export const drive = (e, now = 9) => lerp(1, lerp(0.45, 0.2, smooth(0.8, 3, now)), smooth(0.95, 2.2, Math.abs(e)));

// Turns P.yaw toward `face`. Sharp turns are quicker, and one that has begun keeps its side when the way round is a toss-up.
export function steer(P, face, dt) {
  let e = angDiff(P.yaw, face);
  const v = P.yv || 0;
  if (Math.abs(e) > 2.7 && Math.abs(v) > 2 && e * v < 0) e -= Math.sign(e) * Math.PI * 2;
  const top = lerp(13, 17, smooth(1.2, 2.4, Math.abs(e)));
  P.yv = damp(v, clamp(e * 13, -top, top), 24, dt);
  P.yaw += Math.abs(P.yv * dt) > Math.abs(e) ? e : P.yv * dt;
  return e;
}

// One step of walking or running. `d` is the wished direction or null, `sp` its speed. Changes P.v and returns nothing else.
export function travel(P, d, sp, e, dt) {
  const now = Math.hypot(P.v.x, P.v.z),
    g = d ? drive(e, now) : 0,
    want = sp * g,
    k = d ? (g < 0.95 ? 13 : now > sp + 0.3 ? 6 : 10) : now > 4.4 ? 8.5 : 12;
  P.v.x = damp(P.v.x, d ? d.x * want : 0, k, dt);
  P.v.z = damp(P.v.z, d ? d.z * want : 0, k, dt);
}

// Which way the body moves against the way it faces. It fades out at a standstill, where a direction means nothing.
export const heading = (yaw, v) => {
  const sp = Math.hypot(v.x, v.z);
  return sp < 0.05 ? 0 : angDiff(yaw, Math.atan2(v.x, v.z)) * smooth(0.25, 1.1, sp);
};

// `off` is the dodge direction against the view. Facing danger, sideways and backward dodges are quick steps that keep
// the eyes on it. Everything else, and any sprint, is a roll.
export const dodgeKind = (off, danger, sprint) => (danger && !sprint && Math.abs(off) > 1.05 ? 'step' : 'roll');

// Speed through a dodge, r from 0 to 1. `exit` is the speed the hunter wants afterwards.
export function dodgeSpeed(r, kind, exit, sprint) {
  if (kind === 'step') return lerp(8.2 * smooth(-0.12, 0.1, r) * (1 - smooth(0.3, 0.74, r)), exit, smooth(0.6, 0.95, r));
  const q = 5.2 + (sprint ? 3.5 : 3) * Math.sin(Math.min(1, r * 1.25 + 0.18) * Math.PI);
  return lerp(q, exit, smooth(0.62, 0.98, r));
}
export const rollAngle = (r) => (r + 0.055 * Math.sin(r * Math.PI * 2 - Math.PI)) * Math.PI * 2;

// How a body gives to a blow travelling along `dir`: x to its side, z back (1) or forward (-1).
export function give(yaw, dir) {
  if (!dir) return [0, 1];
  const l = Math.hypot(dir.x, dir.z) || 1,
    s = Math.sin(yaw),
    c = Math.cos(yaw);
  return [(dir.x * c - dir.z * s) / l, -(dir.x * s + dir.z * c) / l];
}

// The finishing move for the moment: who, from where, with what, and how much room there is. `last` keeps it from repeating.
export function finisher({ silent, heavy, cleaver, tight }, last) {
  if (silent) return 'execB';
  if (cleaver && !tight) return 'execC';
  const fit = heavy ? ['execH', 'execT'] : tight ? ['execT'] : ['exec', 'execT', 'execH'];
  return fit.find((k) => k !== last) || fit[0];
}

// The finer cues travel in the unused high bits of the pose flags, so older versions still read the rest.
const CUES = [['brake', 7, 8], ['pivot', 15, 11], ['guard', 3, 15], ['tired', 3, 17], ['hurt', 3, 19]];
export function packCues(s) {
  let b = s.hop > 0 ? 1 << 21 : 0;
  for (const [k, n, at] of CUES) b |= (k === 'pivot' ? Math.round(clamp(s[k] || 0, -1, 1) * 7) + 8 : Math.round(clamp(s[k] || 0) * n)) << at;
  return b;
}
export function readCues(b, s) {
  for (const [k, n, at] of CUES) {
    const v = (b >> at) & n;
    if (k === 'pivot') s[k] = v ? (v - 8) / 7 : 0;
    else s[k] = v / n;
  }
  return Boolean(b & (1 << 21));
}
