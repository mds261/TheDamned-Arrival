import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { Character } from '../src/characters.js';
import { holster } from '../src/rig.js';
import { HUNTERS } from '../src/hunters.js';

// A stand-in body: loosen() only needs a yaw, the current act and somewhere to add its angles.
const body = () => ({ root: { rotation: { y: 0 } }, act: null, aimW: 0, sum: {}, add(n, x = 0, y = 0, z = 0) { this.sum[n] = [x, y, z]; } });
const run = (c, n, dt, lf = 0, side = 0, amp = 0) => {
  let top = 0;
  for (let i = 0; i < n; i++) {
    Character.prototype.loosen.call(c, dt, {}, lf, side, amp, 1);
    for (const v of Object.values(c.sum)) for (const a of v) top = Math.max(top, Math.abs(a));
  }
  return top;
};

test('the loose upper body swings past a stop, stays in range at low frame rates and settles again', () => {
  for (const dt of [1 / 120, 1 / 60, 1 / 20]) {
    const c = body();
    const hard = run(c, 60, dt, -0.2, 0.2, 1);
    assert.ok(hard > 0.02 && hard < 0.6, `${dt}: ${hard}`);
    run(c, 240, dt);
    assert.ok(run(c, 1, dt) < 0.002, `still moving at ${dt}`);
  }
});

test('each blow kicks the body once, and turning across the back of the circle does not', () => {
  const c = body();
  c.act = { id: 1, t: 0.3, tr: { hit: [0.24], dur: 0.5 } };
  assert.ok(run(c, 6, 1 / 60) > 0.01);
  assert.equal(c.struck, 1);
  run(c, 300, 1 / 60);
  assert.ok(run(c, 1, 1 / 60) < 0.002);
  const d = body();
  d.root.rotation.y = 3.14;
  run(d, 1, 1 / 60);
  d.root.rotation.y = -3.14;
  assert.ok(run(d, 1, 1 / 60) < 0.01);
});

test('holstered axes hang from the coat, at the same place on the hip as the outfit asks for', () => {
  const b = { skL0: new THREE.Object3D(), skR0: new THREE.Object3D() };
  b.skL0.position.set(0.16, -0.05, 0.02);
  b.skR0.position.set(-0.16, -0.05, 0.02);
  for (const { fit } of Object.values(HUNTERS)) {
    [b.skL0, b.skR0].forEach((side, right) => {
      const axe = new THREE.Object3D();
      holster(b, axe, right, fit);
      assert.equal(axe.parent, side);
      const p = axe.position.clone().add(side.position);
      assert.ok(Math.abs(p.x - (right ? -1 : 1) * fit.hip[0]) < 1e-9 && Math.abs(p.y + 0.02) < 1e-9 && Math.abs(p.z + 0.1) < 1e-9);
    });
  }
});
