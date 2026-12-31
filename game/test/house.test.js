import { test } from 'node:test';
import assert from 'node:assert/strict';
import { V } from '../src/util.js';
import { House, ROOMS, UP } from '../src/house.js';
import { finds } from '../src/housefill.js';
import { mapOf } from '../src/maps.js';
import { leaveHouse, arrival } from '../src/arrival.js';
import { Game } from '../src/game.js';

// the floors and the stairs, without anything to look at
const bare = (f = () => {}) => {
  const W = Object.assign(Object.create(House.prototype), { cols: [], hash: new Map() });
  f(W);
  W.nav();
  return W;
};

test('the stairs join both floors until something grows across them', () => {
  const W = bare(),
    way = V();
  W.flow(28, 0, 75, W.fld, UP);
  assert.ok(W.dirTo(2, 0.5, way, W.fld, 0), 'from the hall to the room under the roof');
  assert.ok(way.x > 0);
  assert.ok(W.dirTo(8, 0, way, W.fld, 2) && way.x > 0, 'and on up from the middle of the flight');
  W.growC = { on: true };
  W.flow(28, 0, 75, W.fld, UP);
  assert.ok(!W.dirTo(2, 0.5, way, W.fld, 0));
});

test('a door that opens gives back its own cells only', () => {
  let door, desk;
  const W = bare((w) => {
      door = w.col(5, 8.5, 3, 0.3, 3);
      desk = w.col(6.5, 8.5, 0.8, 0.8, 1);
    }),
    shut = (x) => W.blk[W.cell(x, 8.5, 0)];
  assert.ok(shut(4.5) && shut(6.5));
  W.restamp(door, false);
  assert.ok(!shut(4.5), 'the way is free');
  assert.ok(shut(6.5) && desk.on, 'the desk still stands in it');
});

test('what was counted in the house does not follow the player into the city', () => {
  const S = { house: true, hs: 6, short: 1, hunt: 90, inv: { shells: 4 }, opened: [0], dead: [1, 2], notes: [2], partialLoot: { 1: {} }, hp: 100, lvl: 2 };
  assert.equal(mapOf(S), 'house');
  leaveHouse(S, 12);
  assert.equal(mapOf(S), 'city');
  assert.deepEqual([S.opened, S.dead, S.notes, S.partialLoot], [[], [], [], {}]);
  assert.deepEqual([S.inv.shells, S.lvl, S.hp, S.hs], [4, 2, 80, undefined]);
});

test('his doors stay shut until the letters of the nursery and the bedroom are read', () => {
  const W = { notes: [], addLoot: () => ({ g: { children: [], add() {} } }), group: () => ({}) },
    p = V(19, UP, 0),
    G = Object.assign(Object.create(arrival), { S: { hs: 4, seen: {}, notes: [] }, P: { p }, W }),
    asked = (notes) => {
      const pr = [];
      G.S.notes = notes;
      G.use = null;
      G.housePrompts(pr, (o, r) => Math.hypot(o.x - p.x, o.z - p.z) < r, 0);
      return [pr.map((q) => q.t).join(), Boolean(G.use)];
    };
  finds(W);
  for (const [i, name] of G.unread()) {
    const { x, y, z } = W.notes[i];
    assert.equal(ROOMS.find((o) => y >= o.y && y < o.y + o.h && x > o.r[0] && z > o.r[1] && x < o.r[2] && z < o.r[3])?.id, name.toLowerCase());
  }
  for (const notes of [[], [0, 1], [2], [3], [0, 1, 3]]) assert.deepEqual(asked(notes), ['Locked', false], String(notes));
  assert.deepEqual(asked([3, 0, 2]), ['Open the doors', true]);
});

test('whoever sits on the bed is gone again, and leaves the letter and the light', () => {
  const guest = [0, 1].map(() => ({ visible: false, rotation: {} })),
    G = Object.assign(Object.create(arrival), {
      S: { seen: {} }, W: { guest, notes: [, , , { nights: 1 }] }, P: { p: V(7, UP, 7) }, a: { play: () => ({ stop() {} }) }, opt: { motion: true }, yaw: 0, bedT: 0.001
    });
  let light;
  const saw = [0, 0];
  for (let t = 0; t < 4 && G.bedT; t += 1 / 30) {
    light = G.visit(1 / 30);
    guest.forEach((o, i) => (saw[i] += o.visible && light === 1));
  }
  assert.ok(saw[0] > 10 && saw[1] > 10, 'both are seen, by the light of the torch');
  assert.deepEqual([G.bedT, guest.map((o) => o.visible), G.S.seen.bed, G.W.notes[3].nights, light > 0], [0, [false, false], 1, 0, true]);
});

test('there is no gun in the house, and there is one again after it', () => {
  const G = { S: { house: true, hs: 1, inv: {}, shotgun: true, carbine: true, crossbow: true }, P: {} },
    guns = () => ['shotgun', 'carbine', 'crossbow'].map((k) => Game.prototype.owns.call(G, k));
  assert.deepEqual(guns(), [false, false, false]);
  leaveHouse(G.S, 12);
  assert.deepEqual(guns(), [true, true, true]);
});

test('the names the house adds to the game are not taken already', () => {
  const src = Game.toString();
  for (const k in arrival) assert.ok(Game.prototype[k] === arrival[k] && !new RegExp(`\\n  ${k}\\(`).test(src), k);
});
