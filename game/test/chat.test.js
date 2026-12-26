import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanText, Pace, QUICK, LONGEST } from '../src/chat.js';
import { KIND, PLACES } from '../src/breakables.js';

test('chat text is one plain, short line', () => {
  assert.equal(cleanText('  hello\n\n  there\u0000\u202e '), 'hello there');
  assert.equal(cleanText('x'.repeat(5000)).length, LONGEST);
  for (const bad of [null, undefined, 7, {}, ['a']]) assert.equal(cleanText(bad), '');
  for (const q of QUICK) assert.equal(cleanText(q), q);
});

test('a player cannot flood the chat', () => {
  const p = new Pace(5, 5000);
  assert.deepEqual([1, 2, 3, 4, 5, 6].map((t) => p.ok(t)), [true, true, true, true, true, false]);
  assert.equal(p.ok(6000), true);
});

test('every breakable has a known kind, and the siege gates stay clear', () => {
  for (const [kind, x, z] of PLACES) {
    assert.ok(KIND[kind], kind);
    if (KIND[kind].col) assert.ok(!(Math.abs(x) < 4 && z > 40 && z < 62), `${kind} at ${x}, ${z} blocks the gate`);
  }
});
