import test from 'node:test';
import assert from 'node:assert/strict';
import { POWERS, GUNS, pickPower, fieldCrowd } from '../src/data.js';

test('a power-up never repeats and repairs only drop when something is broken', () => {
  for (const last of Object.keys(POWERS))
    for (let r = 0; r < 1; r += 0.01) {
      const k = pickPower(r, last, false);
      assert.ok(POWERS[k] && k !== last && k !== 'mend');
    }
  const seen = new Set();
  for (let r = 0; r < 1; r += 0.01) seen.add(pickPower(r, undefined, true));
  assert.equal(seen.size, Object.values(POWERS).filter((p) => p.w).length);
  assert.ok(!seen.has('lance')); // only the harbour's winch gives that
});

test('power-up weapons exist, need no ammunition and run out', () => {
  for (const [k, p] of Object.entries(POWERS)) if (p.gun) assert.ok(GUNS[k].power && !GUNS[k].ammo && p.t > 0);
});

test('the field grows every night and with every hunter, up to a limit', () => {
  assert.equal(fieldCrowd(0), 30);
  for (let n = 1; n < 20; n++) assert.ok(fieldCrowd(n) >= fieldCrowd(n - 1));
  assert.ok(fieldCrowd(0, 1) > fieldCrowd(0));
  assert.equal(fieldCrowd(99, 3), 240);
});
