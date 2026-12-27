import { test } from 'node:test';
import assert from 'node:assert/strict';
import { actor } from '../src/actor-assets.js';
import { kind } from '../src/characters.js';
import { readFileSync } from 'node:fs';

test('vampire additions share the rig, preserve original triangles and fit every draw range', async () => {
  for (const key of [
    'thrall',
    'thrallb',
    'thrallc',
    'brute',
    'ripper',
    'stalker',
    'spitter',
    'screamer',
    'knight',
    'matron',
    'warlord'
  ]) {
    await import('../assets/actors/' + key + '.js');
    const A = actor(key),
      first = A.g.attributes.position.count,
      lod = A.lod,
      indices = A.g.index.array;
    const variant = ['thrall', 'thrallb', 'thrallc'].indexOf(key);
    const k = variant < 0 ? key : 'thrall';
    const K = kind(k, variant);
    const { attributes: a, index } = K.g;
    const count = a.position.count;
    assert.ok(count > first && count < 65536, key);
    assert.equal(kind(k, variant).g, K.g);
    for (const v of Object.values(a)) assert.equal(v.count, count);
    for (let i = first; i < count; i++) {
      assert.ok(a.skinIndex.getX(i) < A.bind.length);
      assert.equal(a.skinWeight.getX(i), 1);
      for (let j = 0; j < 3; j++) assert.ok(Number.isFinite(a.position.getComponent(i, j)));
    }
    let total = 0;
    for (const [level, [start, n]] of A.lod.entries()) {
      const [old, original] = lod[level];
      assert.equal(start, total);
      assert.equal(n % 3, 0);
      assert.deepEqual(index.array.subarray(start, start + original), indices.subarray(old, old + original));
      if (k === 'thrall' && level === 3) assert.equal(n, original);
      else assert.ok(n > original);
      for (let i = start + original; i < start + n; i++)
        assert.ok(index.array[i] >= first && index.array[i] < count);
      total += n;
    }
    assert.equal(index.count, total);
  }
});
test('survivors keep their original geometry', async () => {
  for (const name of ['hero', 'mara', 'cole', 'ines']) {
    await import('../assets/actors/' + name + '.js');
    const before = actor(name).g.index;
    assert.equal(kind(name).g.index, before);
  }
});
test('the three local Meshy renders are WebP files', () => {
  for (const key of ['vampire', 'wraith', 'count']) {
    const file = readFileSync(new URL('../assets/meshy/' + key + '.webp', import.meta.url));
    assert.equal(file.toString('ascii', 8, 12), 'WEBP');
    assert.equal(file.readUInt32LE(4) + 8, file.length);
  }
});
