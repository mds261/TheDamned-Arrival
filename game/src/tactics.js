// How vampires fight once they have found someone. Each trick has a sign before it and an answer to it:
//   stalkers   leap, then run for cover and click before they come again      shoot the open back, or stagger one
//   screamers  call from behind stronger bodies                              go round, or shoot between them
//   packs      three or more spread out and close from the sides             back to a wall, or break one side first
//   thralls    some drop early and lie still                                 no ash rises: strike the body, or burn it
//   knights    break lamps and guns inside the fence                         their target is called out: stagger them
//   the Tracker follows from street to street and waits for you to weaken    face it with a gun and it gives ground
// The host runs all of this. Guests see ordinary poses, sounds and positions.
import { V, clamp, dist2, rand, angDiff } from './util.js';
import { clearTo } from './roam.js';

const _a = V(),
  _b = V();
const seenFrom = (G, p, T) => G.W.ray(_a.copy(p).setY(p.y + 1.2), _b.copy(T.p).setY(T.p.y + 1.4)) >= 1;

// somewhere near that the target cannot see and that can be reached in a straight line, or failing that
// the far end of the open ground
export function cover(G, e, T, near = 6, far = 16) {
  let b = null,
    bs = 1e9;
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * 6.283 + (e.t % 1),
      r = near + ((i * 5) % 7) * ((far - near) / 6),
      q = V(e.p.x + Math.sin(a) * r, 0, e.p.z + Math.cos(a) * r),
      d = dist2(q, T.p);
    if (d < 9 || d > 26 || !clearTo(G, e.p, q)) continue;
    const s = seenFrom(G, q, T) ? 60 - d : Math.abs(d - 13) + r * 0.3;
    if (s < bs) ((bs = s), (b = q));
  }
  return b;
}
const head = (dir, from, to) => dir.subVectors(to, from).setY(0).normalize();
// everyone in the party reads it
const warn = (G, text) => {
  G.ui.toast(text);
  G.co?.send({ t: 'toast', m: text });
};
const once = (G, k, text) => {
  if (G.S.seen[k]) return;
  G.S.seen[k] = 1;
  G.ui.hint(text, 9);
};

// a walking speed with the heading in `dir`, or null to fight in the ordinary way
export function tactics(e, T, d, dt, dir) {
  const G = e.G;
  if (e.side || e.wild || e.st === 'siege') return null;
  if (e.k === 'stalker' && !e.tracker) return ambush(G, e, T, d, dt, dir);
  if (e.k === 'screamer') return shelter(G, e, T, d, dir);
  if (e.k === 'thrall' || e.k === 'ripper' || e.k === 'chorister') return flank(G, e, T, d, dir);
  return null;
}

function ambush(G, e, T, d, dt, dir) {
  if (!(e.fade > 0)) return null;
  e.fade -= dt;
  if (!e.hole) {
    e.hole = cover(G, e, T);
    // nothing to hide behind: fight on
    if (!e.hole) return ((e.fade = 0), null);
    once(G, 'stalk', 'Stalkers strike and run for the dark. Listen for the clicking: the next leap follows it.');
  }
  if (e.fade <= 0.8 && !e.clicked) {
    e.clicked = 1;
    G.a.play('click', e.p);
  }
  if (e.fade <= 0) {
    e.hole = null;
    e.clicked = 0;
    e.cd = -0.5;
    return null;
  }
  e.gone0 = 0; // it knows where you are, it is only waiting
  if (dist2(e.p, e.hole) < 0.7 || (e.hitCol && e.fade < 2.5)) {
    e.face(T.p, dt);
    dir.set(0, 0, 0);
    return 0.001;
  }
  head(dir, e.p, e.hole);
  return e.D.sp * 1.2;
}

function shelter(G, e, T, d, dir) {
  let b = null,
    bs = 16;
  for (const f of G.foes) {
    if (f === e || f.dead || !f.hunting || f.air || f.k === 'screamer' || f.st === 'feign') continue;
    const s = dist2(f.p, e.p) - (f.D.armor || f.D.heavy ? 6 : 0);
    if (s < bs && dist2(f.p, T.p) > 3) ((bs = s), (b = f));
  }
  if (!b) {
    if (d > 8 || e.cd <= 0) return null;
    e.strafe = T.p;
    dir.multiplyScalar(-1);
    return e.D.sp * 0.8;
  }
  head(_a, T.p, b.p);
  const x = b.p.x + _a.x * 3.2 - e.p.x,
    z = b.p.z + _a.z * 3.2 - e.p.z,
    l = Math.hypot(x, z);
  // from behind a body it may call; out in the open it first gets behind one
  if (l < 1.4) return e.cd <= 0 && e.clear ? null : ((e.strafe = T.p), dir.set(x, 0, z), 0.3);
  if (e.hitCol) return null;
  dir.set(x / l, 0, z / l);
  return e.D.sp * 0.95;
}

function flank(G, e, T, d, dir) {
  if (d < 4.5 || d > 17 || !e.clear || e.hitCol) return null;
  let n = 0,
    rank = 0;
  for (const f of G.foes) {
    if (f.dead || !f.hunting || f.air || f.st === 'feign' || f.D.boss || dist2(f.p, T.p) > 18) continue;
    if (f === e) rank = n;
    n++;
  }
  if (n < 3) return null;
  const side = [0, 1, -1][rank % 3];
  if (!side) return null;
  if (!G.packT || G.t - G.packT > 25) {
    G.packT = G.t;
    G.a.play('growl', e.p);
    once(G, 'pack', 'A pack spreads out before it closes. Put your back to a wall, or break one side first.');
  }
  // out wide at first, straight in at the end; never into a wall
  const a = side * 0.85 * clamp((d - 4.5) / 5),
    x = dir.x * Math.cos(a) + dir.z * Math.sin(a),
    z = dir.z * Math.cos(a) - dir.x * Math.sin(a);
  _a.copy(e.p).y += 0.7;
  _b.set(e.p.x + x * 2.5, e.p.y + 0.7, e.p.z + z * 2.5);
  if (G.W.ray(_a, _b, true) < 1) return null;
  dir.set(x, 0, z);
  return e.D.sp * 1.12;
}

/* ---------- playing dead ---------- */
export function feigns(e, o) {
  const G = e.G;
  if (e.k !== 'thrall' || e.sham !== undefined || e.side || e.wild || e.st === 'siege' || e.st1 === 'siege' || e.nest !== undefined) return false;
  e.sham = (G.S.nights || 0) > 0 && !o.head && !o.big && !o.silent && ['gun', 'axe', 'bolt'].includes(o.type) && Math.random() < 0.18;
  if (!e.sham) return false;
  Object.assign(e, { hp: 1, st: 'feign', stT: 0, atk: null, healthT: 0, burn: 0, fireT: 0, bleedT: 0, hunting: true });
  e.c.act = null;
  e.v.multiplyScalar(0.3);
  G.a.play('die', e.p);
  return true;
}
export function lieStill(e, dt) {
  const G = e.G,
    P = G.nearest(e.p);
  e.stT += dt;
  e.healthT = 0;
  e.stop(dt);
  e.sync();
  e.c.update(dt, { dead: 1 });
  if (e.rise === undefined && e.stT > 1.6 && (dist2(e.p, P.p) < 2.4 || e.stT > 9)) {
    e.rise = 0.75;
    G.a.play('gurgle', e.p);
    G.g.puff(e.c.world('chest'), 8, { c: [0.5, 0.05, 0.03], a: 0.5, sp: 0.8, up: 1, s: 0.05, life: 0.6, g: 0 });
    once(G, 'sham', 'That one was not dead. The truly dead turn to ash. Strike or burn a body that does not.');
  }
  if (e.rise !== undefined && (e.rise -= dt) <= 0) {
    e.hp = e.maxHp * 0.4;
    e.poise = e.D.poise;
    e.st = 'hunt';
    e.cd = 0.15;
    e.c.u.uDis.value = 0;
  }
}

/* ---------- breaking the defences ---------- */
export function sabotage(e, dt, dir) {
  const G = e.G;
  if (e.k !== 'knight' || !G.inside(e.p)) return null;
  if (e.tool && !e.tool.lvl) e.tool = null;
  if (!e.tool && !e.broke1) {
    e.tool = G.W.slots.filter((s) => s.lvl && s.k !== 'spikes' && dist2(s, e.p) < 15).sort((a, b) => dist2(a, e.p) - dist2(b, e.p))[0];
    if (e.tool) {
      e.broke1 = 1;
      warn(G, `Dread Knight at the ${e.tool.k === 'uv' ? 'violet lamp' : 'sentry gun'} · stagger it`);
      G.a.play('knight', e.p);
    }
  }
  const s = e.tool;
  if (!s) return null;
  if (dist2(e.p, s) > 1.9 + e.r) {
    head(dir, e.p, s);
    return e.hitCol ? null : e.D.sp;
  }
  e.face(V(s.x, 0, s.z), dt);
  if (e.cd <= 0)
    e.attack(e.D.atk[0], {
      p: V(s.x, 0, s.z),
      structure: () => {
        s.hp -= 40;
        G.a.play('clang', V(s.x, 1, s.z));
        G.g.sparks(V(s.x, 1.2, s.z), 16);
        if (s.hp > 0) return;
        s.lvl = 0;
        s.g.visible = false;
        if (s.L) s.L.on = false;
        G.a.play('break', V(s.x, 1, s.z));
      }
    });
  return 0;
}

/* ---------- the Tracker ---------- */
const WAIT = 95;
// one a day at most, from the second day, only outside and only between fights
export function trackerTick(G, dt) {
  const S = G.S,
    P = G.P,
    r = (G.trackRun ||= { t: 0 });
  if (G.co?.guest || S.map || S.night || S.church || S.done || G.boss || !S.gen || S.mode !== 'story' || S.nights < 1 || S.tracked === S.nights || r.e) {
    if (r.e && (r.e.dead || r.e.gone || S.night)) r.e = null;
    return;
  }
  const calm = !G.foes.some((e) => e.hunting && !e.dead && e.dist < 40);
  if (G.inz < 0 && !G.atHome() && P.p.y < 1 && Math.abs(P.p.x) < 60 && calm && !P.down) r.t += dt;
  if (r.t < WAIT) return;
  for (let i = 0; i < 12; i++) {
    const a = rand(6.283),
      q = V(P.p.x + Math.sin(a) * rand(24, 32), 0, P.p.z + Math.cos(a) * rand(24, 32));
    if (!spawnable(G, q) || seenFrom(G, q, P)) continue;
    const e = G.addFoe('stalker', q.x, q.z, { hunt: 1, free: 1, scale: 1.14, hpx: 1.5 + S.nights * 0.2 });
    Object.assign(e, { tracker: { t: 0, near: 0 }, fade: 0 });
    e.c.u.uIris.value.set(0xb040ff);
    r.e = e;
    r.t = 0;
    S.tracked = S.nights;
    G.a.play('whisper', e.p);
    G.co?.send({ t: 'toast', m: 'Something is keeping pace with you' });
    G.ui.say('INES', 'Something is keeping pace with you. It is not hunting yet. Do not let it see you bleed.', 5);
    return;
  }
}
export function spawnable(G, q) {
  const W = G.W,
    i = Math.floor(q.x - W.nx0),
    j = Math.floor(q.z - W.nz0);
  return i > 0 && j > 0 && i < W.nw && j < W.nh && !W.blk[i + j * W.nw] && W.fld[i + j * W.nw] < 60000 && !(Math.abs(q.x) < 26 && q.z > 54 && q.z < 104) && W.floor(q.x, q.z, 0.5) < 0.3;
}
export function track(e, T, d, dt, dir) {
  const G = e.G,
    M = e.tracker;
  M.t += dt;
  const hurt = T.hp !== undefined && T.max && T.hp / T.max < 0.5,
    facing = T === G.P && T.aim > 0.5 && Math.abs(angDiff(G.yaw, Math.atan2(e.p.x - T.p.x, e.p.z - T.p.z))) < 0.5,
    beaten = e.hp < e.maxHp * 0.45;
  e.gone0 = 0;
  if (beaten || (G.siege && G.S.night)) {
    // enough for today: it leaves, and is gone once nobody can see it
    M.run = (M.run || 0) + dt;
    if (M.run > 2 && (d > 34 || !seenFrom(G, e.p, T))) {
      e.gone = true;
      G.drop(e.p, 'silver', 1);
      warn(G, 'The Tracker has let go · it left silver behind');
      return 0;
    }
    dir.multiplyScalar(-1);
    return e.D.sp * 1.25;
  }
  if (!M.go && (hurt || M.t > 70)) {
    M.go = 1;
    G.a.play('shriek', e.p);
    warn(G, 'The Tracker has stopped waiting');
  }
  if (M.go && !facing) return null;
  if (facing && d < 20) {
    e.strafe = T.p;
    dir.multiplyScalar(-1);
    return e.D.sp * 0.9;
  }
  M.click = (M.click ?? 3) - dt;
  if (M.click < 0) {
    M.click = 7;
    G.a.play('click', e.p);
  }
  if (d > 24) return e.D.sp * 1.05;
  if (d < 17) {
    dir.multiplyScalar(-1);
    return e.D.sp * 0.8;
  }
  e.face(T.p, dt);
  return 0;
}
