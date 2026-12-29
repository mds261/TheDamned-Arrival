import test from 'node:test';
import assert from 'node:assert/strict';
import { finisher, give } from '../src/motion.js';
import { TRACKS } from '../src/tracks.js';

test('a body gives away from the blow, whichever way it faces', () => {
  const near = (a, b) => a.forEach((v, i) => assert.ok(Math.abs(v - b[i]) < 1e-9, `${a} is not ${b}`));
  near(give(0, { x: 0, z: -1 }), [0, 1]); // struck in the face
  near(give(0, { x: 0, z: 3 }), [0, -1]); // struck from behind
  near(give(0, { x: 2, z: 0 }), [1, 0]);
  near(give(Math.PI / 2, { x: 1, z: 0 }), [0, -1]);
  assert.deepEqual(give(1, null), [0, 1]);
});

test('finishers follow the moment and do not repeat in the open', () => {
  assert.equal(finisher({ silent: true, cleaver: true }), 'execB');
  assert.equal(finisher({ cleaver: true }), 'execC');
  assert.equal(finisher({ cleaver: true, tight: true }), 'execT');
  assert.equal(finisher({ tight: true }, 'execT'), 'execT');
  let last;
  for (let i = 0; i < 6; i++) {
    const next = finisher({}, last);
    assert.notEqual(next, last);
    last = next;
  }
  for (const k of ['exec', 'execB', 'execC', 'execH', 'execT']) {
    const T = TRACKS[k];
    assert.equal(T.hit.length, 2, k);
    assert.ok(T.hit[0] < T.hit[1] && T.hit[1] < T.dur && T.dur < 1.9 * 1.1, k);
  }
});
