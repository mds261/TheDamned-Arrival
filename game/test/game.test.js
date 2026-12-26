import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Game } from '../src/game.js';
import { Foe } from '../src/entities.js';
import { BLADES } from '../src/arsenal.js';
import { World } from '../src/world.js';
import { V } from '../src/util.js';
import { RECIPES, FOES } from '../src/data.js';
import { existsSync, readFileSync } from 'node:fs';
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
    assert.ok(existsSync(new URL(`../audio/${c.f}.m4a`, import.meta.url)), name);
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
