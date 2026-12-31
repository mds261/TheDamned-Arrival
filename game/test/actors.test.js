import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const dir = new URL('../assets/actors/', import.meta.url);
const read = (n) => {
  let got;
  new Function('ACTOR', fs.readFileSync(new URL(n + '.js', dir), 'utf8'))((name, head, data) => (got = { name, head, data }));
  return got;
};

// vampires come in crowds, so they are held to far fewer triangles than hunters
for (const k of ['hero', 'mara', 'cole', 'thrall', 'stalker', 'ripper', 'brute']) {
  const foe = !['hero', 'mara', 'cole'].includes(k);
  test(k + ' has a body the graphics card can index, four levels of detail and a face sheet', () => {
    const { head } = read(k);
    assert.ok(head.n > (foe ? 8000 : 20000) && head.n < 65536, 'vertices ' + head.n);
    if (foe) assert.ok(head.idx[0] <= 20000 * 3 && head.idx[3] <= 1500 * 3, 'triangles ' + head.idx);
    assert.equal(head.idx.length, 4);
    for (let i = 1; i < 4; i++) assert.ok(head.idx[i] < head.idx[i - 1] * 0.75, 'level ' + i + ' is lighter');
    assert.equal(head.skin, k);
    for (const s of ['_c', '_h', '_n']) {
      for (const at of ['', '1k/']) {
        const t = read(at + 'tex_' + k + s), b = Buffer.from(t.data, 'base64');
        assert.equal(t.name, 'tex_' + k + s);
        assert.ok(b.readUInt16BE(0) === 0xffd8 || b.toString('latin1', 8, 12) === 'WEBP', 'a JPEG or WebP picture');
      }
    }
  });
}

test('every skin a character asks for is loaded', () => {
  const src = fs.readFileSync(new URL('../src/actor-assets.js', import.meta.url), 'utf8'), list = src.match(/SHEETS = \[([^\]]+)\]/)[1];
  // the Vampire Lord is sent for only when the house is on stage
  const late = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.js') || f.startsWith('tex_')) continue;
    const { head } = read(f.slice(0, -3));
    if (head?.skin) assert.ok(list.includes(`'${head.skin}_c'`) || late.includes(`summon('${head.skin}'`), f + ' wears ' + head.skin);
  }
});
