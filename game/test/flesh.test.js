import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { curve, carve } from '../src/flesh.js';
import { cast } from '../src/shade.js';

const body = (g, skin = 1) => {
  const n = g.attributes.position.count;
  g.setAttribute('aCol', new THREE.BufferAttribute(new Float32Array(n * 4).fill(skin), 4));
  g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(n * 4), 4));
  return g;
};

test('a ball curves outward everywhere, a dent curves inward', () => {
  const out = new THREE.SphereGeometry(0.05, 16, 12),
    dent = new THREE.SphereGeometry(0.05, 16, 12);
  for (let i = 0; i < dent.attributes.normal.array.length; i++) dent.attributes.normal.array[i] *= -1;
  curve(out);
  curve(dent);
  for (let i = 0; i < out.attributes.aCrv.count; i++) {
    assert.ok(out.attributes.aCrv.getX(i) > 0);
    assert.ok(dent.attributes.aCrv.getX(i) < 0);
  }
});

test('a flat sheet has no worn edges', () => {
  const g = new THREE.PlaneGeometry(1, 1, 6, 6);
  curve(g);
  for (let i = 0; i < g.attributes.aCrv.count; i++) assert.ok(Math.abs(g.attributes.aCrv.getX(i)) < 0.01);
});

test('carving moves skin a little, never cloth, and leaves no cracks', () => {
  const make = () => {
    const g = new THREE.SphereGeometry(0.2, 24, 16),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * (1 + 0.15 * Math.sin(p.getY(i) * 60)));
    return g;
  };
  const skin = body(make()),
    cloth = body(make(), 0),
    was = make().attributes.position,
    lod = [[0, skin.index.count]];
  carve(skin, lod, 1.5, {});
  carve(cloth, lod, 1.5, {});
  let moved = 0;
  for (let i = 0; i < was.count; i++) {
    const a = new THREE.Vector3().fromBufferAttribute(was, i),
      d = a.distanceTo(new THREE.Vector3().fromBufferAttribute(skin.attributes.position, i));
    assert.ok(Number.isFinite(d) && d < 0.021);
    moved = Math.max(moved, d);
    assert.equal(a.distanceTo(new THREE.Vector3().fromBufferAttribute(cloth.attributes.position, i)), 0);
  }
  assert.ok(moved > 0.001);
});

test('lamp shadows grow with distance, fade out of range, and stay a sane length', () => {
  const near = cast(1.5, 5, 1.8, 14, 30),
    far = cast(8, 5, 1.8, 14, 30);
  assert.ok(far[0] > near[0]);
  assert.ok(far[1] < near[1]);
  assert.deepEqual(cast(20, 5, 1.8, 14, 30), [0, 0]);
  assert.ok(cast(10, 1, 1.8, 14, 30)[0] <= 1.8 * 2.4);
});
