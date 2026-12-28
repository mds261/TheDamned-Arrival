import test from 'node:test';
import assert from 'node:assert/strict';
import { FOES, GUNS, POWERS } from '../src/data.js';
import { harborWave, omen, salvage, worth, reach } from '../src/blackwater.js';
import { GATES } from '../src/harbor.js';

test('every fifth night on the harbour brings one Ferryman, and only known foes come', () => {
  for (let n = 0; n < 60; n++) {
    const w = harborWave(n);
    assert.equal(w.ferryman || 0, n % 5 === 4 ? 1 : 0);
    for (const [k, c] of Object.entries(w)) {
      assert.ok(FOES[k], k);
      assert.ok(Number.isInteger(c) && c >= 0 && c <= 44, `${k} ${c} on ${n}`);
    }
  }
  assert.equal(omen(4), 'ferry');
});

test('later nights are never smaller than the first', () => {
  const size = (n) => Object.values(harborWave(n)).reduce((a, b) => a + b, 0);
  for (let n = 1; n < 30; n++) assert.ok(size(n) >= size(0));
});

test('the winch only gives known things, and each of them can come up', () => {
  const seen = new Set();
  for (let r = 0; r < 1; r += 0.001) seen.add(salvage(r));
  assert.deepEqual([...seen].sort(), ['ammo', 'flamer', 'lance', 'medicine', 'minigun', 'nothing', 'purse', 'silver']);
  for (const k of ['lance', 'minigun', 'flamer']) assert.ok(GUNS[k] && POWERS[k]);
});

test('harder foes and cleaner kills pay more', () => {
  assert.ok(worth(FOES.brute) > worth(FOES.thrall));
  assert.ok(worth(FOES.thrall, { head: true }) > worth(FOES.thrall));
  assert.ok(worth(FOES.ferryman) < 400);
});

test('areas open only through gates that touch what is already open', () => {
  assert.deepEqual([...reach(GATES.map(() => 0))], ['']);
  assert.equal(reach(GATES.map(() => 1)).size, 6);
  const far = GATES.map((g) => (g.to.includes('') ? 0 : 1));
  assert.deepEqual([...reach(far)], ['']);
});
