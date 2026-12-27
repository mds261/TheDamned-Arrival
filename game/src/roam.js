// How vampires behave when they have no one to chase: strolling in small groups, stopping to
// look around, searching where they last saw someone, and losing the trail.
import { V, rand, dist2 } from './util.js';
const _a = V(),
  _b = V();
const RANGE = 11; // how far a stroll may take one from the place it haunts

// somewhere a vampire can walk to in a straight line
export function clearTo(G, p, q) {
  const W = G.W,
    i = Math.floor(q.x - W.nx0),
    j = Math.floor(q.z - W.nz0);
  if (i < 0 || j < 0 || i >= W.nw || j >= W.nh || W.blk[i + j * W.nw]) return false;
  if (Math.abs(q.x) < 24 && q.z > 56 && q.z < 102) return false; // they stay clear of the safehouse
  if (Math.abs(W.floor(q.x, q.z, p.y) - p.y) > 0.6) return false;
  _a.copy(p).y += 0.7;
  _b.set(q.x, p.y + 0.7, q.z);
  return W.ray(_a, _b, true) >= 1;
}
function spot(G, from, anchor, near, far, range) {
  for (let i = 0; i < 6; i++) {
    const a = rand(Math.PI * 2),
      r = rand(near, far),
      q = V(from.x + Math.sin(a) * r, 0, from.z + Math.cos(a) * r);
    if (dist2(q, anchor) <= range && clearTo(G, from, q)) return q;
  }
  return null;
}
const free = (e) => !e.dead && !e.hunting && !e.feed && e.id !== 0 && e.st === 'idle';
function stroll(e, q, wait = 0) {
  e.wp = q;
  e.wait = wait;
  e.look0 = null;
  e.stuck = 0;
  e.stT = dist2(e.p, q) / 0.7 + 2 + wait;
}
function rest(e) {
  e.wp = null;
  e.stT = rand(1.5, 5);
  e.look0 = Math.random() < 0.4 ? e.yaw + rand(-2.2, 2.2) : null;
}

// returns the walking speed and writes the heading into `dir`
export function wander(e, dt, s, dir) {
  const G = e.G;
  // the first one the player meets keeps its back turned, so it can be crept up on
  if (e.id === 0) return 0;
  e.gait ??= rand(0.85, 1.2);
  e.phase0 ??= rand(Math.PI * 2);
  e.stT -= dt;
  if (e.stT <= 0) {
    if (e.wp) rest(e);
    else if (dist2(e.p, e.home) > RANGE + 3) {
      // back after a chase: walk home if the way is open, otherwise settle here
      if (clearTo(G, e.p, e.home)) stroll(e, e.home.clone());
      else ((e.home = V(e.p.x, 0, e.p.z)), rest(e));
    } else {
      const q = spot(G, e.p, e.home, 3, 9, RANGE);
      if (!q) rest(e);
      else {
        stroll(e, q);
        // the ones standing close drift along with it
        let n = 0;
        for (const f of G.foes)
          if (f !== e && n < 2 && free(f) && !f.wp && dist2(f.p, e.p) < 6 && Math.random() < 0.6) {
            const g = V(q.x + f.p.x - e.p.x, 0, q.z + f.p.z - e.p.z);
            if (dist2(g, f.home) <= RANGE && clearTo(G, f.p, g)) (stroll(f, g, rand(0.4, 1.4)), n++);
          }
      }
    }
  }
  const swing = Math.sin(e.t * 0.55 + e.phase0);
  if (e.wp && e.wait > 0) e.wait -= dt;
  else if (e.wp) {
    const d = dist2(e.p, e.wp);
    e.stuck = e.hitCol && e.sp < 0.25 ? e.stuck + dt : 0;
    if (d < 0.5 || e.stuck > 0.5) rest(e);
    else {
      dir.subVectors(e.wp, e.p).setY(0).normalize();
      s.look = swing * 0.3;
      return (e.D.armor ? 1.1 : 0.85) * e.gait * Math.min(1, 0.45 + d / 2);
    }
  }
  s.look = swing * 0.8;
  if (e.look0 != null) e.turn(e.look0, 1.3, dt);
  return 0;
}

// something was heard or seen: go there, then cast about
export function search(e, dt, s, dir) {
  const d = e.wp ? dist2(e.p, e.wp) : 0;
  e.stuck = e.wp && e.hitCol && e.sp < 0.25 ? (e.stuck || 0) + dt : 0;
  if (e.wp && d > 1 && e.stuck < 0.6) {
    if (e.stT <= 0.7) return 0;
    dir.subVectors(e.wp, e.p).setY(0).normalize();
    s.look = Math.sin(e.t * 2) * 0.25;
    return e.D.sp * 0.5;
  }
  e.spot0 ??= V(e.p.x, 0, e.p.z);
  s.look = Math.sin(e.t * 2.3 + e.home.x) * 0.85;
  e.cast = (e.cast ?? rand(0.6, 1.4)) - dt;
  if (e.cast <= 0) {
    e.cast = rand(1.6, 2.8);
    e.wp = spot(e.G, e.p, e.spot0, 2, 4.5, 6);
    e.stuck = 0;
  }
  return 0;
}

// A chaser that has not had sight of anyone for a while stops knowing where they are.
// Attackers sent after the player, sieges and bosses never give up.
export function loseTrail(e, T, d, dt, dir) {
  if (e.relentless || e.side || e.wild || e.nest !== undefined || e.D.boss || e.st === 'siege') return false;
  e.eye = (e.eye || 0) - dt;
  if (e.eye <= 0) {
    e.eye = 0.3;
    _a.copy(e.p).y += 1.5;
    _b.copy(T.p).y += T.crouch > 0.5 ? 0.8 : 1.4;
    // very close they are heard or smelt, wall or no wall
    e.sight = d < (T.hid || T.crouch > 0.5 ? 3 : 5) || (!T.hid && d < 40 && e.G.W.ray(_a, _b) >= 1);
    if (e.sight || !e.seen) e.seen = V(T.p.x, 0, T.p.z);
  }
  e.gone0 = e.sight ? 0 : (e.gone0 || 0) + dt;
  // out of sight: make for where they were last seen, not where they are now
  if (e.gone0 > 1) {
    const there = dist2(e.p, e.seen) < 1.5;
    if (!there && clearTo(e.G, e.p, e.seen)) dir.subVectors(e.seen, e.p).setY(0).normalize();
    if (there) e.gone0 = Math.max(e.gone0, 6);
  }
  if (e.gone0 < 6) return false;
  e.hunting = false;
  e.st = 'sus';
  e.stT = 0;
  e.aw = 1;
  e.wp = e.seen.clone();
  e.spot0 = e.cast = undefined;
  e.gone0 = 0;
  return true;
}
