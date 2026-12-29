// MH_ASSETS=<makehuman system assets dir> node build.mjs <makehuman data dir> <out dir> [kinds...]
import fs from 'node:fs'; import path from 'node:path';
import { loadBase, occlusion } from './lib.mjs'; import { assemble, pack } from './kit.mjs'; import { CAST as MOB } from './cast.mjs'; import { HUNTERS } from './hunters.mjs';
const CAST = { ...HUNTERS, ...MOB };
const [data, out, ...only] = process.argv.slice(2), B = loadBase(data); B.readTarget = (n) => fs.readFileSync(path.join(data, 'targets', n + '.target'), 'utf8').split('\n').filter((l) => l && l[0] !== '#').map((l) => { const q = l.trim().split(/\s+/).map(Number); return [q[0], q.slice(1)]; });
fs.mkdirSync(out, { recursive: true });
for (const k of only.length ? only : Object.keys(CAST)) { const t = Date.now(), r = CAST[k](B); const M = assemble(r.A, { ...r, skin: true, occl: occlusion }); const { head, buf } = pack(M); head.skin = r.skin; fs.writeFileSync(path.join(out, k + '.json'), JSON.stringify(head)); fs.writeFileSync(path.join(out, k + '.bin'), buf); console.log(k, head.h.toFixed(2) + 'm', 'verts', head.n, 'tris', head.idx.map((x) => x / 3).join('/'), (buf.length / 1024 | 0) + 'KB', ((Date.now() - t) / 1000).toFixed(0) + 's'); }
