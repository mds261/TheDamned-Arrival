import test from 'node:test';
import assert from 'node:assert/strict';
import { outlook } from '../src/link.js';
import { Scene } from 'three';
import { Coop } from '../src/coop.js';
import { V } from '../src/util.js';

const c = (type, port, ip = '203.0.113.7') => `candidate:1 1 udp 1677729535 ${ip} ${port} typ ${type} raddr 0.0.0.0 rport 0`;

test('the kind of network is read from its candidates', () => {
  assert.equal(outlook([]), 'shut');
  assert.equal(outlook([c('host', 5000, 'abc.local')]), 'shut');
  assert.equal(outlook([c('host', 5000, 'abc.local'), c('srflx', 5000)]), 'fine');
  assert.equal(outlook([c('srflx', 5000), c('srflx', 6000)]), 'strict');
  assert.equal(outlook(['a=' + c('srflx', 5000), c('srflx', 5000)]), 'fine');
  assert.equal(outlook([c('srflx', 5000, '2001:db8::1'), c('srflx', 6000, '2001:db8::1')]), 'fine');
  assert.equal(outlook([c('srflx', 5000), c('srflx', 6000), c('relay', 7000)]), 'fine');
});

test('a remote hunter and held gun disappear in Mist and return together', async () => {
  await import('../assets/actors/hero.js');
  // The contact shadow and steel textures need a 2D canvas, but no WebGL renderer.
  const ctx = { createRadialGradient: () => ({ addColorStop() {} }), fillRect() {}, beginPath() {}, moveTo() {}, lineTo() {}, stroke() {} };
  const old = globalThis.document;
  globalThis.document = { createElement: () => ({ getContext: () => ctx }) };
  try {
    let puffs = 0;
    const scene = new Scene(), P = { p: V(), hp: 100, max: 100, rage: 0, c: { s: { aim: 1 } } };
    const G = { P, S: { who: 'hunter' }, g: { scene, puff() { puffs++; } }, a: { play() {} }, bigBlade: () => false, holdGun() {} };
    const co = Object.assign(Object.create(Coop.prototype), { G, mates: [] });
    const m = co.add(1, 'Guest', {});
    for (const mist of [0, 1, 0]) {
      P.mist = mist;
      const row = co.me();
      assert.ok(m.read(row));
      m.line.now = () => [row, row, 1];
      m.update(1 / 30);
      assert.equal(m.c.root.visible, !mist);
      assert.equal(m.guns[m.gunK].parent === scene, !mist);
    }
    assert.equal(puffs, 1);
  } finally {
    if (old === undefined) delete globalThis.document;
    else globalThis.document = old;
  }
});
