import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Game } from '../src/game.js';
import { Foe } from '../src/entities.js';
import { BLADES } from '../src/arsenal.js';
import { World } from '../src/world.js';
import { V } from '../src/util.js';
import { RECIPES, FOES } from '../src/data.js';
import { readFileSync, statSync } from 'node:fs';
import { cleanCode, cleanName, makeCode, packet, packets } from '../src/link.js';
import { Coop, Stream, pose, unpose } from '../src/coop.js';
import { dodgeKind, dodgeSpeed, heading, ROLL_TIME, steer, travel } from '../src/motion.js';
import { pad, stick, glyphs, label } from '../src/gamepad.js';
import { CUES, Music } from '../src/music.js';
import { checkpoint, storeCheckpoint, write } from '../src/checkpoints.js';

// Exercise the actual game methods without starting the WebGL renderer.
function session() {
  return Object.assign(Object.create(Game.prototype), {
    P: { p: V(), st: 100 },
    S: { up: {}, inv: {}, stash: {} },
    allies: [],
    a: { play() {} },
    ui: { toast() {} }
  });
}

test('legacy saves survive opening the other mode and keep independent snapshots', () => {
  const storage = new Map();
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
      removeItem: (key) => storage.delete(key)
    }
  });
  const story = { S: { mode: 'story', inv: { shells: 6 } }, pos: [-162, 0, 1.5], yaw: 1.57 };
  const hold = { S: { mode: 'hold', inv: { shells: 12 } }, pos: [0, 0, 74], yaw: 3.14 };
  write('damnedSave', story);
  assert.equal(checkpoint('hold'), null);
  storeCheckpoint('hold', hold);
  assert.deepEqual(checkpoint('story'), story);
  storeCheckpoint('story', story);
  story.S.inv.shells--;
  assert.equal(checkpoint('story').S.inv.shells, 6);
  assert.equal(storage.has('damnedSave'), false);
  storeCheckpoint('story', null);
  assert.equal(checkpoint('story'), null);
  assert.deepEqual(checkpoint('hold'), hold);
  localStorage.setItem = () => {
    throw new Error('Storage denied');
  };
  assert.equal(storeCheckpoint('story', story), false);
  assert.deepEqual(checkpoint('story'), story);
  write('damnedStory', { ...story, pos: [1, 2, NaN] });
  assert.equal(checkpoint('story'), null);
});

test('crafting checks available slots after paying the recipe', () => {
  const g = session();
  g.S.inv = { wood: 80, scrap: 2, powder: 2 };
  assert.equal(g.used(), g.cap());
  const recipe = RECIPES.find(([k]) => k === 'shells');
  assert.equal(g.canCraft(...recipe), false);
  g.craft(...recipe);
  assert.deepEqual(g.S.inv, { wood: 80, scrap: 2, powder: 2 });
  assert.deepEqual(g.S.stash, {});
  g.S.inv.scrap = 1;
  g.craft(...recipe);
  assert.equal(g.count('shells'), 4);
  assert.equal(g.used(), g.cap());
});

test('safehouse overflow goes to the stash and stays there on leaving', () => {
  const g = session();
  g.P.p.set(0, 0, 74);
  g.S.inv = { wood: 96 };
  g.S.stash = { scrap: 1, powder: 1 };
  g.craft(...RECIPES[0]);
  assert.equal(g.have('shells'), 4);
  g.P.p.set(0, 0, 0);
  assert.equal(g.have('shells'), 0);
  assert.equal(g.S.stash.shells, 4);
});

test('a thin, closed fence blocks an enemy strike until opened', () => {
  const g = session();
  g.W = new World({ scene: {} });
  const fence = g.W.col(0, 0.8, 4, 0.1, 2, { thin: true });
  let hits = 0;
  g.P.hurt = () => hits++;
  const e = Object.assign(Object.create(Foe.prototype), {
    G: g,
    D: FOES.thrall,
    p: V(0, 0, 1.6),
    yaw: Math.PI
  });
  e.strike('clawR', g.P);
  assert.equal(hits, 0);
  fence.on = false;
  e.strike('clawR', g.P);
  assert.equal(hits, 1);
});

test('nightfall waits for generator repairs and stops in the cathedral', () => {
  const g = session();
  g.S.home = true;
  assert.equal(g.canNight(), false);
  g.S.gen = true;
  assert.equal(g.canNight(), true);
  g.S.church = true;
  assert.equal(g.canNight(), false);
});

test('failed stamina checks never drive the meter below zero', () => {
  const g = session();
  g.P.st = 9;
  assert.equal(g.spendStamina(24), false);
  assert.equal(g.P.st, 9);
  assert.equal(g.spendStamina(9), true);
  assert.equal(g.P.st, 0);
});

test('retrying after the last sac restores the boss even in a legacy checkpoint', () => {
  const g = session();
  const saved = { mode: 'story', church: true, boss: false, sacs: [0, 1, 2, 3, 4] };
  storeCheckpoint('story', { S: saved, pos: [0, 0, -112], yaw: Math.PI });
  let resumed = false;
  g.reset = (state) => {
    g.S = state;
    g.W = { sacs: state.sacs.map(() => ({ dead: true })) };
  };
  g.play = () => {};
  g.bossIn = (retry) => {
    resumed = retry;
  };
  g.load('story');
  assert.equal(resumed, true);
});

test('partial loot is saved independently of the live container', () => {
  const g = session();
  const loot = { open: false, left: { wood: 4 } };
  g.S.mode = 'story';
  g.P.hp = 65;
  g.P.mag = { shotgun: 3 };
  g.yaw = 1;
  g.nests = { serialize: () => [] };
  g.W = { loot: [loot], slots: [], segs: [] };
  g.save(g.P.p);
  loot.left.wood = 1;
  assert.equal(checkpoint('story').S.partialLoot[0].wood, 4);
});

test('fuel always fits, so a full satchel cannot block the generator', () => {
  const g = session();
  g.S.inv = { wood: 96 };
  assert.equal(g.used(), g.cap());
  assert.equal(g.give('fuel', 2, true), 0);
  assert.equal(g.count('fuel'), 2);
  assert.equal(g.give('scrap', 1, true), 1);
});

test('guns and blades are only available once found', () => {
  const g = session();
  assert.equal(Boolean(g.owns('shotgun')), true);
  assert.equal(Boolean(g.owns('crossbow')), false);
  g.S.crossbow = true;
  assert.equal(Boolean(g.owns('crossbow')), true);
  g.S.blade = 'cleaver';
  assert.equal(g.blade(), BLADES.axes);
  g.S.cleaver = true;
  assert.equal(g.blade(), BLADES.cleaver);
});

test('the throw key falls back to whatever is left', () => {
  const g = session();
  g.S.thr = 'purge';
  g.S.inv = { bottle: 1 };
  assert.equal(g.thrown(), 'bottle');
  g.S.inv = { purge: 1, bottle: 1 };
  assert.equal(g.thrown(), 'purge');
});

test('every music cue has a file, loops inside it, and follows the action', () => {
  const made = [];
  globalThis.window = globalThis.window || globalThis;
  globalThis.addEventListener ??= () => {};
  globalThis.document ??= { addEventListener() {}, hidden: false };
  window.Audio = class {
    constructor(src = '') {
      Object.assign(this, { src, currentTime: 0, volume: 1, paused: true, ended: false });
      made.push(this);
    }
    play() {
      this.paused = false;
      return Promise.resolve();
    }
    pause() {
      this.paused = true;
    }
    removeAttribute() {}
  };
  for (const [name, c] of Object.entries(CUES)) {
    // silence packs down to almost nothing
    assert.ok(statSync(new URL(`../audio/${c.f}.m4a`, import.meta.url)).size > 2e5, name);
    if (c.loop) assert.ok(c.loop[0] < c.loop[1] && c.loop[1] < 217, name);
  }
  const m = new Music({ vol: 0.8, musv: 1 });
  clearInterval(m.timer);
  m.last -= 400;
  m.set('fight');
  m.tick();
  assert.equal(m.live.length, 1);
  assert.ok(m.live[0].e.volume > 0);
  m.live[0].e.currentTime = 60;
  m.set('boss');
  assert.equal(m.at.fight, 60, 'the fight track resumes where it stopped');
  // reaching the loop point hands over to a second player at the loop start
  const boss = m.live.find((v) => v.name === 'boss');
  boss.e.currentTime = CUES.boss.loop[1] - 1;
  m.tick();
  boss.e.currentTime = CUES.boss.loop[1];
  m.tick();
  const next = m.live.find((v) => v.name === 'boss' && !v.out);
  assert.equal(next.e.currentTime, CUES.boss.loop[0]);
});

test('controller sticks ignore drift and hints follow the device in use', () => {
  assert.equal(stick(0.1, 0.1).m, 0);
  assert.equal(stick(0, 1).m, 1);
  assert.ok(Math.abs(stick(0.7, 0.7).x - stick(0.7, 0.7).y) < 1e-9);
  const half = stick(0, 0.55).m;
  assert.ok(half > 0.3 && half < 0.7);
  assert.equal(glyphs('<kbd>E</kbd>'), '<kbd>E</kbd>');
  Object.assign(pad, { on: true, kind: 'ps' });
  assert.match(glyphs('<kbd>E</kbd> Search'), /□<\/kbd> Search/);
  assert.equal(label('Space'), '✕');
  // every key named in a hint has a button
  for (const f of ['game', 'arsenal', 'ui', 'story'])
    for (const [, k] of readFileSync(new URL(`../src/${f}.js`, import.meta.url), 'utf8').matchAll(/<kbd>([^<$]+)<\/kbd>/g))
      assert.notEqual(glyphs(`<kbd>${k}</kbd>`), `<kbd>${k}</kbd>`, k);
  pad.on = false;
});

test('the analog stick moves relative to the camera, and keys take over from it', () => {
  const G = session();
  Object.assign(G, { keys: {}, yaw: 0, stick: { x: 0, y: -1, m: 1 } });
  const v = V();
  assert.ok(G.wish(v));
  assert.ok(v.z > 0.99);
  G.keys.KeyS = 1;
  G.wish(v);
  assert.ok(v.z < -0.99);
});

test('an attack pressed during a dodge lands as soon as the dodge ends', () => {
  const G = session();
  G.P.roll = 0.5;
  G.swing('light');
  const done = [];
  G.swing = (k) => done.push(k);
  G.retry(0.05);
  assert.deepEqual(done, []);
  G.P.roll = 0;
  G.retry(0.05);
  assert.deepEqual(done, ['light']);
  G.retry(0.05);
  assert.equal(done.length, 1);
});

// a host and a guest joined by a pretend line that carries everything as text, like the real one.
// There are no models without a browser, so a plain stand-in takes the other player's place.
Coop.prototype.add = function (id, name, peer) {
  const m = { id, name, peer, p: V(), v: V(), hp: 100, down: false, line: new Stream(), read() {}, dispose() {}, update() {} };
  this.mates.push(m);
  return m;
};
function pair() {
  const link = {};
  const end = (role) => {
    const r = (link[role] = { role, name: role, code: 'ABCDEF', close() {} }),
      far = () => link[role === 'host' ? 'guest' : 'host'],
      go = (m) => far()?.fn?.(far().peers[0], JSON.parse(JSON.stringify(m)));
    Object.assign(r, { listen: (fn) => (r.fn = fn), send: go, fast: go, peers: [{ playing: 0, send: go, fast: go, close() {} }] });
    const g = session(),
      quiet = () => {};
    Object.assign(g, { foes: [], mode: 'play', t: 0, xp: quiet });
    Object.assign(g.ui, { news: quiet, hint: quiet, say: quiet });
    Object.assign(g.P, { hp: 100, max: 100, c: {}, down: false, dead: false });
    Object.assign(g.S, { stash: { wood: 20 }, night: false, lvl: 1 });
    g.W = { segs: [{ n: 'gate', x: 0, z: 0, hp: 100, max: 100, lvl: 0, col: { on: true } }], slots: [], gen: { hp: 100, max: 100 }, restamp: quiet };
    g.boards = quiet;
    g.co = new Coop(g, r);
    return g;
  };
  const H = end('host'),
    G = end('guest');
  for (const g of [H, G]) g.co.started = true;
  G.co.id = 1;
  G.co.add(0, 'host');
  G.co.known = { ...G.S.stash };
  return { H, G };
}

test('online: a guest shares the stash with the host and can brace the fence', () => {
  const { H, G } = pair();
  assert.equal(H.co.mates.length, 1);
  H.S.stash.wood = 30; // the host gathered ten more that the guest has not heard about yet
  G.S.stash.wood -= 5;
  G.co.stash();
  assert.equal(H.S.stash.wood, 25);
  G.co.stash();
  assert.equal(H.S.stash.wood, 25, 'the same change must not be sent twice');
  G.co.send({ t: 'seg', i: 0 });
  assert.equal(H.W.segs[0].lvl, 1);
});

test('online: a fallen hunter is down, not dead, until a friend helps', () => {
  const { G } = pair();
  G.die('test');
  assert.equal(G.P.down, true);
  assert.equal(G.P.dead, false);
  assert.equal(G.busy(), true);
  G.co.up();
  assert.equal(G.P.down, false);
  assert.ok(G.P.hp > 0 && G.P.inv > 0);
});

test('online: bad messages from another player change nothing', () => {
  const { H } = pair(),
    before = JSON.stringify([H.S, H.W.segs]);
  for (const m of [{ t: 'stash', d: { constructor: 5, gold: 9, wood: 'x' } }, { t: 'seg', i: 99 }, { t: 'hit', id: 1, d: null }, { t: 's', T: 1, v: [1, 2] }, { t: 'nope' }]) H.co.room.fn(H.co.room.peers[0], m);
  assert.equal(JSON.stringify([H.S, H.W.segs]), before);
});

/* ---------- movement, at 30, 60 and 120 steps a second ---------- */
const RATES = [30, 60, 120];
function runner(yaw = 0, speed = 6.1) {
  return { p: V(), v: V(Math.sin(yaw) * speed, 0, Math.cos(yaw) * speed), yaw, yv: 0 };
}
function moveOn(P, face, seconds, fps, sp = 6.1, each) {
  const d = face === null ? null : V(Math.sin(face), 0, Math.cos(face));
  for (let i = 0; i < Math.round(seconds * fps); i++) {
    const e = d ? steer(P, face, 1 / fps) : 0;
    travel(P, d, sp, e, 1 / fps);
    P.p.addScaledVector(P.v, 1 / fps);
    each?.(P);
  }
}

test('a sprint reversal never drives the body backward, and is quick', () => {
  for (const fps of RATES) {
    const P = runner();
    moveOn(P, Math.PI, 0.6, fps, 6.1, (q) => {
      const away = Math.abs(heading(q.yaw, q.v)) > Math.PI / 2;
      assert.ok(!(away && q.v.z < -0.8), `${fps}: ${q.v.z} m/s while facing away`);
    });
    assert.ok(P.v.z < -5.5, `${fps}: back at a sprint within 0.6 s`);
    assert.ok(Math.abs(Math.cos(P.yaw) + 1) < 0.01);
  }
});

test('steering answers on the first step, even for a tap from rest', () => {
  for (const fps of RATES) {
    const P = runner(0, 0);
    moveOn(P, Math.PI, 1 / fps, fps, 3.7);
    assert.ok(P.v.z < -0.05 && Math.abs(P.yv) > 1);
  }
});

test('alternating reversals leave no spin behind', () => {
  for (const fps of RATES) {
    const P = runner();
    for (let i = 0; i < 12; i++) moveOn(P, i % 2 ? 0 : Math.PI, 0.1, fps);
    moveOn(P, 0, 0.8, fps);
    const yaw = P.yaw;
    moveOn(P, 0, 0.3, fps);
    assert.ok(Math.abs(P.yaw - yaw) < 0.01 && Math.abs(P.yv) < 0.1);
    assert.ok(Math.abs(yaw) < Math.PI * 4);
  }
});

test('stops cover the same ground at every frame rate', () => {
  const d = RATES.map((fps) => {
    const P = runner();
    moveOn(P, null, 1, fps);
    return P.p.z;
  });
  assert.ok(Math.max(...d) < 0.65 && Math.max(...d) - Math.min(...d) < 0.1, d.join());
});

test('dodges land slowly, and quick steps are shorter than rolls', () => {
  const run = (kind, exit, sprint) => {
    let d = 0;
    for (let i = 0; i < 200; i++) d += (dodgeSpeed((i + 0.5) / 200, kind, exit, sprint) * ROLL_TIME) / 200;
    return d;
  };
  assert.ok(Math.abs(dodgeSpeed(1, 'roll', 1.2, 0) - 1.2) < 1e-9);
  assert.equal(dodgeSpeed(1, 'step', 0, 0), 0);
  const roll = run('roll', 1.2, 0),
    step = run('step', 0, 0);
  assert.ok(roll > 3 && roll < 3.5 && step > 2 && step < 2.6, `${roll} ${step}`);
  assert.ok(run('roll', 1.2, 1) > roll);
  assert.equal(dodgeKind(Math.PI, true, 0), 'step');
  assert.equal(dodgeKind(Math.PI, false, 0), 'roll');
  assert.equal(dodgeKind(Math.PI, true, 1), 'roll');
  assert.equal(dodgeKind(0, true, 0), 'roll');
});

test('a wall takes the speed that was going into it and leaves the rest', () => {
  const g = session();
  Object.assign(g.P, { v: V(5, 0, 2), vy: 0 });
  g.foes = [];
  g.W = { floor: () => 0, resolve: (p) => (p.x = Math.min(p.x, 0)) };
  g.move(1 / 60);
  assert.ok(Math.abs(g.P.v.x) < 1e-9 && g.P.v.z === 2);
});

test('dodges, turns and posture reach the other players, and older versions still read the pose', () => {
  const send = (s) => {
    const row = JSON.parse(JSON.stringify(pose({ s, act: null })));
    assert.equal(row.length, 12);
    return [row, unpose({ act: null }, row, row, 1, 0)[0]];
  };
  const [row, hop] = send({ speed: 5, rel: -1.57, hop: 0.4, guard: 1, crouch: 0, pitch: 0, look: 0 });
  assert.ok(hop.hop === 0.4 && !hop.roll && hop.guard === 1 && Math.abs(hop.rel + 1.57) < 0.01);
  assert.equal(row[0] & 255, 0, 'the first eight flags keep their old meaning');
  const [, roll] = send({ roll: 0.5, rollA: 1 });
  assert.ok(roll.roll === 0.5 && !roll.hop && roll.rollA > 3);
  const [, turn] = send({ pivot: -0.6, brake: 0.5, tired: 1, hurt: 0.7 });
  assert.ok(Math.abs(turn.pivot + 0.6) < 0.08 && Math.abs(turn.brake - 0.5) < 0.08 && turn.tired === 1 && Math.abs(turn.hurt - 0.7) < 0.2);
  assert.equal(send({})[1].pivot, 0);
});
