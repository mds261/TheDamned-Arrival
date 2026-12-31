// Splits g/lord.glb into plain files: points, normals, texture places, triangles and its two pictures.
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url),
  decoder = fs.readFileSync(require.resolve('three/examples/jsm/libs/draco/draco_decoder.js'), 'utf8'),
  // an old-style script inside a package of modules, so it is run by hand
  M = await new Function('require', '__dirname', decoder + ';return DracoDecoderModule')(require, '.')();
const f = fs.readFileSync('g/lord.glb'),
  n = f.readUInt32LE(12),
  J = JSON.parse(f.subarray(20, 20 + n)),
  view = (i) => f.subarray(28 + n + (J.bufferViews[i].byteOffset || 0)).subarray(0, J.bufferViews[i].byteLength);
fs.mkdirSync('out', { recursive: true });
const { bufferView, attributes } = J.meshes[0].primitives[0].extensions.KHR_draco_mesh_compression,
  d = new M.Decoder(),
  B = new M.DecoderBuffer(),
  mesh = new M.Mesh(),
  raw = view(bufferView);
B.Init(new Int8Array(raw), raw.length);
if (!d.DecodeBufferToMesh(B, mesh).ok()) throw new Error('This model could not be unpacked');
for (const [name, key] of [['pos', 'POSITION'], ['nor', 'NORMAL'], ['uv', 'TEXCOORD_0']]) {
  const a = new M.DracoFloat32Array();
  d.GetAttributeFloatForAllPoints(mesh, d.GetAttributeByUniqueId(mesh, attributes[key]), a);
  fs.writeFileSync(`out/${name}.bin`, new Float32Array(Array.from({ length: a.size() }, (_, i) => a.GetValue(i))));
}
const size = mesh.num_faces() * 12,
  p = M._malloc(size);
d.GetTrianglesUInt32Array(mesh, size, p);
fs.writeFileSync('out/idx.bin', new Uint8Array(M.HEAPF32.buffer, p, size));
['albedo', 'mr'].forEach((name, i) => fs.writeFileSync(`out/${name}.png`, view(J.images[i].bufferView)));
