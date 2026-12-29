import assert from 'node:assert/strict';
import test from 'node:test';
import { choose, pace, ThreatDirector } from '../src/director.js';
import { makeWorld } from '../src/state.js';

test('danger waits out a fight, follows noise and eases off the worn down', () => {
  assert.ok(pace({ calm: 5 }).hold && !pace({ calm: 30 }).hold && !pace({ calm: 0, night: true }).hold);
  const fit = pace({ noise: 0.9 }),
    worn = pace({ hp: 0.2, supplies: 0 });
  assert.ok(fit.wait < pace({}).wait && worn.wait > pace({}).wait);
  assert.ok(worn.weights.cache > fit.weights.cache * 3 && worn.weights.nest < fit.weights.nest);
  assert.equal(worn.weights.blood_moon, 0);
  assert.equal(pace({ last: 'cache' }).weights.cache, 0);
  assert.equal(choose({ a: 0, b: 1, c: 1 }, 0), 'b');
  assert.equal(choose({ a: 0, b: 1, c: 1 }, 0.999), 'c');
});
test('the same seed gives the same events, never the same one twice running', () => {
  const play = (seed) => {
    const out = [],
      G = {
        S: { home: true, nights: 1, inv: { shells: 8, medkit: 1 }, stash: {}, world: makeWorld(seed) },
        P: { hp: 80, max: 100, p: { clone: () => ({ x: 0 }) } },
        foes: [], nests: { emerge: () => true }, drop() {}, a: { play() {} }, ui: { news: (t) => out.push(t), say() {} }
      },
      D = new ThreatDirector(G);
    for (let i = 0; i < 9000; i++) D.update(0.1);
    return out;
  };
  const a = play(5);
  assert.deepEqual(a, play(5));
  assert.ok(a.length > 6 && a.length < 26, `${a.length} events in 15 minutes`);
  assert.ok(a.every((k, i) => k !== a[i - 1]));
  assert.notDeepEqual(a, play(6));
});
