import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { MAT } from '../src/gfx.js';
import { rng } from '../src/util.js';
import * as props from '../src/props.js';

function stage() {
  let draws = 0;
  const base = rng(5), R = () => (draws++, base());
  R.range = (a, b) => a + (b - a) * R();
  const parts = [], cols = [];
  for (const m of ['concrete', 'stone']) MAT[m] ||= { userData: { m: 3 } };
  return { R, parts, cols, draws: () => draws, B: { add: (m, g, c) => parts.push([m, g, c]) }, col: (...a) => cols.push(a) };
}
const sound = (W) => {
  for (const [m, g] of W.parts) {
    for (const k of ['position', 'normal', 'uv']) assert.ok(g.attributes[k], `${m} needs ${k}`);
    assert.ok(g.attributes.position.array.every(Number.isFinite), `${m} has a broken corner`);
    assert.ok(g.attributes.normal.array.every(Number.isFinite), `${m} has a broken normal`);
  }
};

// Loot and spawns come from the same generator, and saves refer to them by position.
test('sandbags and rubble draw exactly as many random numbers as before', () => {
  const a = stage(); props.sandbags(a, 1, 2, 0.4, 5, 3);
  assert.equal(a.draws(), 2 * (5 + 4 + 5)); assert.equal(a.cols.length, 1); sound(a);
  const b = stage(); props.rubble(b, 1, 2, 3, 20);
  assert.equal(b.draws(), 20 * 9); sound(b);
});
test('trucks, barricades, crates and luggage build sound geometry without the world generator', () => {
  const W = stage(); props.truck(W, 0, 0, 1); props.barricade(W, 5, 5, 0.3); props.crate(W, 1, 0, 1, 0.9, 0.9, 0.9); props.suitcase(W, 2, 2, 1);
  assert.equal(W.draws(), 0); assert.equal(W.cols.length, 1); sound(W);
  const box = new THREE.Box3(); const T = stage(); props.truck(T, 0, 0, 0);
  for (const [, g] of T.parts) { g.computeBoundingBox(); box.union(g.boundingBox); }
  assert.ok(box.min.y > -0.05 && box.max.x < 1.6 && box.max.z < 3.4, 'the truck stays inside its footprint');
});
