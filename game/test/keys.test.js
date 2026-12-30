import { test } from 'node:test';
import assert from 'node:assert/strict';
import { useKeys, assign, resetKeys, translate, nameOf, keyFor, refused, actions } from '../src/keys.js';
import { glyphs, label, pad } from '../src/gamepad.js';

test('standard keys, with the arrows walking only while the mouse looks', () => {
  const opt = {};
  useKeys(opt);
  assert.deepEqual(['KeyR', 'ShiftRight', 'KeyJ', 'ArrowUp', 'KeyV', 'Enter', 'Escape'].map(translate), ['KeyR', 'ShiftLeft', 'KeyM', 'KeyW', 'KeyV', 'Chat', 'Escape']);
  opt.noMouse = true;
  assert.deepEqual(['ArrowUp', 'KeyV', 'Slash', 'Enter'].map(translate), ['ArrowUp', 'Aim', 'Aim', 'Attack']);
  assert.equal(glyphs('<kbd>Right click</kbd> <kbd>Q</kbd> <kbd>Mouse</kbd>'), '<kbd>V</kbd> <kbd>Q</kbd> <kbd>Arrow keys</kbd>');
});

test('a taken key swaps, hints follow, and a reset restores everything', () => {
  const opt = {};
  useKeys(opt);
  assert.equal(assign('KeyR', 'KeyQ'), 'KeyQ');
  assert.deepEqual([translate('KeyQ'), translate('KeyR')], ['KeyR', 'KeyQ']);
  assert.equal(glyphs('<kbd>R</kbd><kbd>Q</kbd>'), '<kbd>Q</kbd><kbd>R</kbd>');
  assert.equal(assign('KeyC', 'KeyL'), null);
  assert.equal(translate('KeyC'), '');
  assert.equal(nameOf('KeyC'), 'L');
  // survives saving
  useKeys(JSON.parse(JSON.stringify(opt)));
  assert.equal(translate('KeyL'), 'KeyC');
  resetKeys();
  for (const [id] of actions()) assert.equal(keyFor(id), id === 'Chat' ? 'Enter' : id);
});

test('one key never does two things, in either mouse setting', () => {
  const opt = { noMouse: true };
  useKeys(opt);
  for (const [id, code] of [['KeyW', 'ArrowUp'], ['Aim', 'KeyQ'], ['Attack', 'Space'], ['KeyV', 'KeyK']]) assign(id, code);
  assign('Attack', 'KeyR');
  opt.noMouse = false;
  assign('KeyE', 'KeyV');
  assign('KeyT', 'KeyQ');
  for (const no of [false, true]) {
    opt.noMouse = no;
    const used = actions().map((a) => keyFor(a[0])).filter(Boolean);
    assert.equal(new Set(used).size, used.length);
    for (const [id] of actions()) if (keyFor(id)) assert.equal(translate(keyFor(id)), id);
  }
});

test('damaged choices and browser keys are ignored', () => {
  useKeys({ keys: 'broken' });
  assert.equal(translate('KeyR'), 'KeyR');
  useKeys({ keys: { KeyR: 5, nothing: 'KeyW' } });
  assert.deepEqual([translate('KeyR'), translate('KeyW')], ['KeyR', 'KeyW']);
  for (const k of ['Escape', 'F5', 'ControlLeft', 'MetaLeft', '']) assert.ok(refused(k));
});

test('blood gift hints follow the keyboard binding and the held stick button', () => {
  useKeys({});
  const was = pad.on;
  try {
    pad.on = false;
    assert.equal(label('N'), 'N');
    assign('KeyN', 'KeyL');
    assert.equal(label('N'), 'L');
    assert.equal(glyphs('<kbd>N</kbd>'), '<kbd>L</kbd>');
    pad.on = true;
    assert.equal(label('N'), 'Hold R3');
    assert.match(glyphs('<kbd>N</kbd>'), />Hold R3</);
    assert.equal(label('X'), 'R3');
  } finally {
    pad.on = was;
    resetKeys();
  }
});
