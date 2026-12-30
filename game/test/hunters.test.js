import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Game } from '../src/game.js';
import { Foe } from '../src/entities.js';
import { HUNTERS, TEAM, WHO, WARD } from '../src/hunters.js';
import { V } from '../src/util.js';

const session = (who) =>
  Object.assign(Object.create(Game.prototype), {
    P: { p: V(), v: V(), st: 100, rage: 0, aim: 0, roll: 0 },
    S: { who, up: {}, inv: {}, stash: {}, sk: {}, seen: {}, fury: 0, lvl: 1 },
    opt: {}, keys: {}, wards: [], foes: [], allies: [], t: 0, shake: 0, mode: 'play',
    a: { play() {} }, ui: { toast() {}, hint() {}, say() {} }
  });

test('every lead rescues the other two hunters', () => {
  for (const k of WHO) assert.deepEqual([k, ...TEAM[k]].sort(), [...WHO].sort());
});

test('a save from before the choice is the Hunter, with the shotgun and axes', () => {
  const G = session(undefined);
  assert.equal(G.who(), HUNTERS.hunter);
  assert.ok(G.owns('shotgun'));
  assert.equal(G.blade().name, 'Twin axes');
  G.recalc();
  assert.equal(G.P.max, 100);
});

test('one attack earns only its best award, and Red Mist applies afterward', () => {
  const G = session('mara'),
    A = G.strike();
  G.award(5, A);
  G.award(15, A);
  G.award(10, A);
  assert.equal(G.S.fury, 15);
  G.S.sk.mist = 1;
  G.award(10);
  assert.equal(G.S.fury, 30);
  G.P.rage = 3;
  G.award(12);
  assert.equal(G.S.fury, 30);
});

test('going down spends a power that was in use', () => {
  const G = session('mara');
  Object.assign(G.P, { rage: 4, train: 3 });
  G.S.fury = 40;
  G.endFury();
  assert.deepEqual([G.P.rage, G.P.train, G.S.fury], [0, 0, 0]);
});

test('only the Hunter gains strength, speed and armor from fury', () => {
  for (const k of WHO) {
    const G = session(k),
      calm = G.axeDmg();
    G.P.rage = 5;
    assert.equal(G.axeDmg() / calm, k === 'hunter' ? 1.5 : 1);
  }
});

test('overlapping markers cut a hit once, and stop at their limit', () => {
  const G = session('cole'),
    old = { x: 0, y: 0, z: 0, t: 5, used: 0, by: 0 },
    late = { x: 1, y: 0, z: 0, t: 9, used: 0, by: 1 };
  G.wards = [old, late];
  assert.equal(G.shelter(V(), 100), 60);
  assert.deepEqual([old.used, late.used], [40, 0]);
  old.used = WARD.cap - 10;
  assert.equal(G.shelter(V(), 100), 90);
  assert.equal(G.shelter(V(40, 0, 0), 100), 100);
});

test('without a mouse, a tap on the aim key keeps the gun up', () => {
  const G = session('mara');
  assert.equal(G.keyDown('Aim'), false);
  G.opt.noMouse = true;
  assert.ok(G.keyDown('Aim'));
  G.t = 0.1;
  G.keyUp('Aim');
  assert.ok(G.rd);
  G.keyDown('Aim');
  assert.ok(!G.rd);
  G.keyDown('Aim');
  G.t = 1;
  G.keyUp('Aim');
  assert.ok(!G.rd);
});

test('a refit only works for the hunter it was made for, and a chain grows, caps and shows in the axes', () => {
  const G = session('hunter');
  G.S.kit = 'quiet';
  assert.equal(G.kit('quiet'), false);
  G.S.kit = 'chain';
  const plain = G.axeDmg();
  for (let i = 0; i < 5; i++) G.link();
  assert.equal(G.links(), 3);
  assert.ok(Math.abs(G.axeDmg() / plain - 1.6) < 1e-9);
  G.P.linkT = 0;
  assert.equal(G.axeDmg(), plain);
  const s = { hp: 100, max: 260, n: 'wire' };
  assert.deepEqual(G.segCost(s)[0], { wood: 1 });
  G.S.who = 'cole';
  G.S.kit = 'wire';
  assert.deepEqual(G.segCost(s)[0], { wood: 1, scrap: 1 });
});

test('Live wire requires a repair or rebuild and survives a later brace', () => {
  const G = session('cole'), s = { hp: 260, max: 260, lvl: 0 };
  G.boards = () => {};
  G.W = { restamp() {} };
  G.mend(s, true);
  assert.ok(!s.wire);
  s.hp -= 50;
  G.mend(s, true);
  assert.equal(s.wire, 1);
  G.mend(s, false);
  assert.equal(s.wire, 1);
  Object.assign(s, { wire: 0, broken: true, hp: 0 });
  G.mend(s, true);
  assert.equal(s.wire, 1);
  assert.equal(s.broken, false);
});

test('a charging brute takes Live wire damage and a lethal shock cannot turn into a stagger', () => {
  const G = session('cole'), seg = { col: { y1: 2 }, hp: 260, wire: 1 };
  G.W = { segs: [seg] };
  G.party = () => [];
  G.g = { puff() {}, sparks() {} };
  G.shelterFence = (_, damage) => damage;
  const brute = {
    G, chg: { t: 1, d: V(1, 0, 0) }, p: V(), v: V(), hp: 14,
    c: { world: () => V() },
    step() { this.hitCol = seg.col; },
    hurt(d) { this.dead = (this.hp -= d) <= 0; }
  };
  Foe.prototype.charge.call(brute, 1 / 30, {});
  assert.equal(brute.hp, 0);
  assert.equal(brute.slow, 1.2);
  assert.ok(seg.hp < 260);
  assert.notEqual(brute.st, 'stag');
});
