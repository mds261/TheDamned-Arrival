import { test } from 'node:test';
import assert from 'node:assert/strict';
import { V } from '../src/util.js';
import { House, UP } from '../src/house.js';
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

test('the names the house adds to the game are not taken already', () => {
  const src = Game.toString();
  for (const k in arrival) assert.ok(Game.prototype[k] === arrival[k] && !new RegExp(`\\n  ${k}\\(`).test(src), k);
});
