import { test } from 'node:test';
import assert from 'node:assert/strict';
import { V } from '../src/util.js';
import { Game } from '../src/game.js';
import { Coop } from '../src/coop.js';
import {
  applyDistrict,
  construction,
  dawnDistrict,
  districtKill,
  districtTick,
  districtUse,
  bloodLine,
  dressing,
  epilogue,
  foretell,
  infect,
  nextSite,
  packDistrict,
  resetDistrict,
  stage,
  takeSite,
  trust,
  wounded
} from '../src/district.js';

function session() {
  const noop = () => {};
  const G = {
    S: { who: 'hunter', home: true, gen: true, stash: {}, inv: {}, nights: 0, sk: {}, lvl: 1, up: {} },
    W: {
      gen: { on: true },
      slots: [],
      facilities: { clinic: { group: {}, lamp: {} } },
      flood: { material: { uniforms: { foot: { value: V() } } } }
    },
    director: { noiseLevel: 0 },
    P: { p: V(0, 0, 74), v: V(), hp: 60, max: 100 },
    foes: [],
    prompts: [],
    a: { play: noop },
    ui: { news: noop, say: noop, toast: noop },
    g: { puff: noop, shockwave: noop },
    applyLight: noop,
    hurtP(d) {
      this.P.hp -= d;
    },
    addFoe(k, x, z) {
      const foe = { k, p: V(x, 0, z), home: V(x, 0, z), hp: 100, maxHp: 100 };
      this.foes.push(foe);
      return foe;
    }
  };
  Object.setPrototypeOf(G, Game.prototype);
  resetDistrict(G);
  return G;
}
test('legacy saves start human and keep separate hunter builds across shared snapshots', () => {
  const host = session(),
    guest = session();
  assert.equal(stage(host.S), 0);
  assert.equal(host.S.samples, 0);
  guest.S.path = 'sniper';
  guest.S.corruption = 82;
  host.S.district.relay = true;
  host.S.district.works = true;
  const row = packDistrict(host.S);
  applyDistrict(guest.S, row);
  applyDistrict(guest.S, [1, 1, 1, 1, 1, 'invalid']);
  assert.deepEqual(packDistrict(guest.S), row);
  assert.equal(guest.S.path, 'sniper');
  assert.equal(guest.S.corruption, 82);
  assert.equal(nextSite(guest.S), 'rescue');
});
test('blood stages, weapon benefits, cooldown, UV and suppression', () => {
  const G = session(),
    S = G.S;
  const ending = epilogue(S),
    base = G.axeDmg();
  for (const [value, expected] of [
    [24, 0],
    [25, 1],
    [49, 1],
    [50, 2],
    [74, 2],
    [75, 3],
    [100, 3]
  ]) {
    S.corruption = value;
    assert.equal(stage(S), expected);
  }
  assert.ok(G.axeDmg() > base);
  assert.notEqual(epilogue(S), ending);
  wounded(G, 22, { D: {} });
  assert.equal(S.corruption, 100);
  districtTick(G, 6);
  assert.equal(G.P.hp, 60);
  districtTick(G, 2);
  assert.ok(G.P.hp > 60);
  G.W.slots.push({ k: 'uv', x: 0, z: 76, lvl: 1, L: { on: true } });
  const hp = G.P.hp;
  districtTick(G, 0.02);
  assert.equal(G.P.hp, hp - 8);
  infect(G, -120);
  assert.equal(S.corruption, 0);
  S.path = 'slayer';
  wounded(G, 25, { D: {} });
  assert.equal(S.corruption, 4);
});
test('facilities are paid for once, pay out only on the host and survive resets', () => {
  const G = session(),
    S = G.S;
  S.stash = { cloth: 6, wood: 6, alcohol: 2, parts: 2, scrap: 7 };
  G.co = { guest: true };
  assert.ok(!construction(G, 'clinic'));
  G.co = null;
  for (const k of ['clinic', 'garden', 'works']) assert.ok(construction(G, k));
  assert.ok(!construction(G, 'clinic'));
  assert.equal(S.stash.scrap, 0);
  resetDistrict(G);
  assert.equal(G.W.facilities.clinic.group.visible, true);
  dawnDistrict(G);
  G.co = { guest: true };
  dawnDistrict(G);
  assert.equal(S.stash.medkit, 1);
  assert.equal(S.stash.shells, 8);
  assert.equal(S.stash.rounds, 16);
});
test('the host checks location, mission order, day, repeat attempts and the shared radio timer', () => {
  const G = session(),
    mate = { p: V(41, 0, 26) };
  G.co = { mates: [mate] };
  assert.ok(!takeSite(G, 'rescue', mate));
  assert.ok(!takeSite(G, 'relay', mate));
  mate.p.y = 4.8;
  assert.ok(takeSite(G, 'relay', mate));
  assert.ok(!takeSite(G, 'relay', mate));
  assert.equal(G.S.stash.parts, 2);
  mate.p.set(85, 0, -4);
  G.S.night = true;
  assert.ok(!takeSite(G, 'rescue', mate));
  G.S.night = false;
  assert.ok(takeSite(G, 'rescue', mate));
  assert.ok(!takeSite(G, 'rescue', mate));
  districtTick(G, 7);
  mate.p.set(60, 0, 0);
  districtTick(G, 10);
  assert.equal(G.districtRun.signal, 5);
  G.P.p.set(86, 0, -3);
  districtTick(G, 5);
  assert.equal(nextSite(G.S), 'vault');
  assert.equal(G.S.stash.medkit, 2);
  assert.ok(!takeSite(G, 'rescue'));
});
test('a guest receives site progress through the existing world delta handler', () => {
  const G = session();
  G.co = { guest: true };
  Coop.prototype.apply.call({ G }, { district: [0, 1, 0, 1, 0, 0], signal: 8 }, true);
  assert.equal(G.districtRun.signal, 8);
  assert.equal(G.S.district.works, true);
  assert.equal(nextSite(G.S), 'rescue');
  G.P.p.set(86, 0, -4);
  districtTick(G, 10);
  assert.equal(G.districtRun.signal, 8);
  assert.equal(G.foes.length, 0);
});
test('Ossuary has one boss, a single reinforcement wave, a persistent reward and a night exit', () => {
  const G = session();
  Object.assign(G.S.district, { relay: true, rescue: true });
  G.P.p.set(28, 0, -89);
  districtUse(G);
  G.use();
  districtTick(G, 0.1);
  const b = G.foes[0];
  assert.equal(b.k, 'precentor');
  b.hp = 49;
  districtTick(G, 0.1);
  districtTick(G, 0.1);
  assert.equal(G.foes.length, 3);
  const damage = G.gunDmg();
  b.dead = true;
  districtKill(G, b, { type: 'gun' }, true);
  assert.equal(G.S.samples, 1);
  assert.equal(G.gunDmg(), damage * 1.15);
  districtTick(G, 0.1);
  assert.equal(G.foes.length, 3);
  G.S.night = true;
  G.P.p.set(24, 0, -103);
  G.use = null;
  districtUse(G);
  G.use();
  assert.ok(G.P.p.z > -90);
});
test('the pack responds to loud streets with a cooldown and stays out of the safehouse', () => {
  const G = session();
  G.director.noiseLevel = 1;
  districtTick(G, 1);
  assert.equal(G.foes.length, 0);
  G.P.p.set(0, 0, 1);
  districtTick(G, 1);
  districtTick(G, 2);
  assert.equal(G.foes.length, 2);
});

test('ascending is a choice: old saves at 100% stay Turned, and every boundary works both ways', () => {
  const G = session(),
    S = G.S;
  S.corruption = 100;
  resetDistrict(G);
  assert.equal(stage(S), 3);
  S.ascended = 'yes';
  resetDistrict(G);
  assert.equal(stage(S), 3);
  S.ascended = true;
  resetDistrict(G);
  for (const [value, expected] of [[24, 0], [25, 1], [49, 1], [50, 2], [74, 2], [75, 3], [99, 3], [100, 4], [99, 3], [75, 3], [74, 2], [50, 2], [49, 1], [25, 1], [24, 0]]) {
    infect(G, value - S.corruption);
    assert.equal(stage(S), expected, `at ${value}`);
  }
  assert.match(foretell({ corruption: 60 }, 25), /Becomes Turned at 85%/);
  assert.match(foretell({ corruption: 60 }, -5), /Stays Half-blood/);
});
test('hunger grows only in the Turned, feeding lowers it, and starving never kills', () => {
  const G = session(),
    S = G.S;
  G.atHome = () => false;
  S.corruption = 60;
  districtTick(G, 60);
  assert.equal(S.hunger, 0);
  S.corruption = 80;
  for (let i = 0; i < 8000; i++) districtTick(G, 0.05);
  assert.equal(S.hunger, 100);
  assert.ok(G.P.hp >= G.P.max * 0.34 - 1e-6);
  districtKill(G, { k: 'thrall' }, { type: 'exec' }, true);
  assert.equal(S.hunger, 55);
  assert.match(bloodLine(S), /Turned · 80% · Hunger 55%/);
  infect(G, -30);
  assert.equal(S.hunger, 0);
});
test('staying human pays: better dressings and a crew that trusts you', () => {
  const at = (corruption, clinic) => ({ corruption, district: { clinic } });
  assert.deepEqual([at(0), at(30), at(80), at(0, true), at(80, true)].map(dressing), [70, 55, 28, 90, 28]);
  assert.ok(trust(at(0)) > trust(at(30)) && trust(at(30)) > trust(at(80)));
});

test('fence snapshots carry Live wire and older rows default to unwired', () => {
  const G = session(), guest = session();
  G.W.segs = [{ hp: 200, max: 260, lvl: 1, wire: 1 }];
  G.nests = { list: [] };
  G.props = { state: () => [] };
  G.allies = [];
  G.director.eventKind = () => null;
  const segment = { lvl: 1, col: { on: true } };
  guest.W.segs = [segment];
  const { segs } = Coop.prototype.parts.call({ G });
  Coop.prototype.apply.call({ G: guest }, { segs }, true);
  assert.equal(segment.wire, 1);
  Coop.prototype.apply.call({ G: guest }, { segs: [segs[0].slice(0, 5)] }, true);
  assert.equal(segment.wire, 0);
});
