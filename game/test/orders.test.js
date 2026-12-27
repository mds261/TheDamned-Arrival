import test from 'node:test';
import assert from 'node:assert/strict';
import { orders, orderText, SPOTS, KINDS } from '../src/orders.js';

const game = (z) => ({ ...orders, S: { home: true }, P: { p: { x: 0, y: 0, z } }, inside: (p) => p.z > 62 });

test('named places can be ordered at home, and every order is a known kind', () => {
  const home = game(80).orderList(),
    away = game(-80).orderList();
  assert.equal(home.length, 3 + SPOTS.length);
  assert.equal(away.length, 3);
  for (const o of home) assert.ok(KINDS.includes(o.k));
  assert.ok(home.length <= 7, 'one number key each');
});

test('the order shows beside the name', () => {
  assert.equal(orderText({}), '');
  assert.equal(orderText({ order: { k: 'guard', n: 0 } }), 'guarding the generator');
  assert.equal(orderText({ order: { k: 'guard', n: -1 } }), 'guarding a spot');
  assert.equal(orderText({ order: { k: 'patrol' } }), 'on patrol');
});
