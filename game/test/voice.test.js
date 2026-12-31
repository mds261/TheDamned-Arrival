import test from 'node:test';
import assert from 'node:assert/strict';
import { BANTER, CUES, lineId, Speech, voice } from '../src/voice.js';
import { readdirSync } from 'node:fs';
import { TAKES } from '../src/audio.js';
import { RECORDED } from '../src/recordings.js';
import { UI } from '../src/ui.js';

const game = () => {
  const said = [];
  return Object.assign(Object.create(voice), { said, t: 100, mode: 'play', S: { seen: {}, who: 'mara' }, a: { play() {} }, ui: { subs: [], cs: null, say: (who, text) => said.push([who, text]) } });
};
test('each line has its own file name, and rewriting it asks for a new recording', () => {
  const all = [...Object.values(CUES).flatMap((c) => c.say.map((s) => lineId(c.who, s))), ...Object.values(BANTER).flat(2).map(([w, s]) => lineId(w, s))];
  assert.equal(new Set(all).size, all.length);
  assert.ok(all.every((id) => /^[a-z0-9-]+$/.test(id)));
  assert.notEqual(lineId('MARA', 'Mind the gap.'), lineId('MARA', 'Mind the gap!'));
});
test('cues keep to their repeat rules and quiet ones never interrupt', () => {
  const G = game();
  assert.ok(G.cue('fury_mara'));
  assert.equal(G.cue('fury_mara'), false);
  G.t += 61;
  assert.ok(G.cue('fury_mara'));
  assert.notEqual(G.said[0][1], G.said[1][1]);
  assert.ok(G.cue('boss_hangman'));
  G.t += 9999;
  assert.equal(G.cue('boss_hangman'), false);
  G.ui.cs = {};
  assert.equal(G.cue('whisper'), false);
  assert.ok(G.cue('fury_mara'));
});
test('a missing recording is only a missing sound, and one that is not listed is never fetched', async () => {
  const S = new Speech({ x: { currentTime: 0 } }),
    old = [globalThis.fetch, console.warn];
  let asked = 0;
  globalThis.fetch = async () => (asked++, { ok: false, status: 404 });
  console.warn = () => {};
  await S.fetch('INES', 'Not on the list');
  assert.equal(asked, 0);
  RECORDED.push(lineId('INES', 'On the list'));
  await S.fetch('INES', 'On the list');
  await S.fetch('INES', 'On the list');
  assert.equal(asked, 1);
  assert.equal(S.start('INES', 'On the list'), 0);
  assert.equal(S.talking, false);
  RECORDED.pop();
  [globalThis.fetch, console.warn] = old;
});

test('cold voice clips play only for the active subtitle and follow the live volume', async () => {
  const old = globalThis.fetch, gain = {};
  let started = 0, requests = 0;
  const speech = new Speech({ x: {
    currentTime: 0,
    decodeAudioData: async () => ({ duration: 4 }),
    createBufferSource: () => ({ connect() {}, start() { started++; }, stop() {} }),
    createGain: () => ({ gain, connect() {} })
  } });
  const ui = Object.assign(Object.create(UI.prototype), { G: { a: { speech }, allies: [] }, subs: [] });
  const line = ['MARA', 'Mind the gap.'];
  RECORDED.push(lineId(...line));
  globalThis.fetch = async () => {
    requests++;
    return { ok: true, arrayBuffer: async () => new ArrayBuffer(0) };
  };
  try {
    ui.say(...line, 1);
    const first = ui.speak(ui.cs = ui.subs.shift());
    ui.clearSubs();
    ui.say(...line, 1);
    const active = ui.cs = ui.subs.shift();
    await Promise.all([first, ui.speak(active)]);
    assert.equal(requests, 1);
    assert.equal(started, 1);
    assert.equal(active.t, 4.4);
    assert.equal(speech.talking, true);
    speech.vol = 0;
    assert.equal(gain.value, 0);
    assert.equal(speech.talking, false);
    speech.vol = 0.5;
    assert.equal(gain.value, 0.5);
    assert.equal(speech.talking, true);
    ui.clearSubs();
    assert.equal(speech.talking, false);
  } finally {
    RECORDED.pop();
    globalThis.fetch = old;
  }
});

test('every recording that is listed is on disk, and nothing else is', () => {
  const files = (d) => readdirSync(new URL(`../audio/${d}/`, import.meta.url)).map((f) => f.replace('.m4a', '')).sort();
  assert.deepEqual(files('voice'), [...RECORDED].sort());
  assert.deepEqual(files('house'), Object.entries(TAKES).flatMap(([k, [n]]) => Array.from({ length: n }, (_, i) => `${k}-${i + 1}`)).sort());
});
