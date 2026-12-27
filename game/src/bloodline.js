// Add the new silhouettes once per actor asset, in bind space. The same indexed
// draw handles skinning, wind, shadows, ash, stone, wounds and distant poses.
import * as THREE from 'three';
import { V } from './util.js';

const bone = [204, 184, 151],
  iron = [108, 90, 80],
  ebony = [58, 35, 38];
const blood = [163, 33, 46],
  pearl = [201, 173, 158],
  venom = [160, 190, 62];

export function adorn(A, name, joints) {
  const lord = name === 'warlord',
    pale = name === 'matron',
    knight = name === 'knight';
  const winged = lord || pale || name === 'screamer';
  const vertices = [],
    colors = [],
    materials = [],
    bones = [],
    weights = [],
    indices = [];
  let anchor, joint, side;
  function at(b, sign) {
    joint = joints[b];
    anchor = V(...A.bind[joint].slice(9));
    side = sign;
  }
  function point(x, y, z) {
    return V(side * x, y, z).add(anchor);
  }
  function vertex(p, color, layer, flex = 0) {
    vertices.push(p.x, p.y, p.z);
    colors.push(...color, 0);
    materials.push(24 * layer + Math.round(flex * 15), layer === 2 ? 92 : 155, layer === 2 ? 184 : 0, 245);
    bones.push(joint, 0, 0, 0);
    weights.push(255, 0, 0, 0);
    return vertices.length / 3 - 1;
  }
  // Tapered rings along a curved horn, with a darker root and a polished point.
  function spur(path, r, tip, metal = false) {
    const n = 6,
      axis = path.at(-1).clone().sub(path[0]).normalize();
    const ref = Math.abs(axis.z) < 0.9 ? V(0, 0, 1) : V(0, 1, 0);
    const u = V().crossVectors(axis, ref).normalize(),
      v = V().crossVectors(axis, u);
    path.forEach((p, i) => {
      const t = i / (path.length - 1),
        radius = r * (1 - 0.985 * t);
      const color = tip.map((a, k) => Math.round(ebony[k] * (1 - t) + a * t));
      const base = vertices.length / 3;
      for (let j = 0; j < n; j++) {
        const a = (j * 2 * Math.PI) / n;
        vertex(
          p
            .clone()
            .addScaledVector(u, Math.cos(a) * radius)
            .addScaledVector(v, Math.sin(a) * radius),
          color,
          metal ? 2 : 3
        );
        if (i) {
          const l = base + j,
            h = base + ((j + 1) % n);
          indices.push(l - n, h - n, l, l, h - n, h);
        }
      }
    });
  }
  function wing() {
    const scale = lord ? 1 : pale ? 0.83 : 0.38;
    const root = point(0.074, -0.09, -0.05);
    // Wraith ribs sweep upward. The Warlord carries much broader, lower wings.
    const pt = (x, y, z) =>
      root.clone().add(V(side * x * (pale ? 0.78 : 1), y + (pale ? 0.29 * x : 0), z).multiplyScalar(scale));
    const wrist = pt(0.64, 0.43, -0.32);
    const edge = [
      pt(0.06, -0.62, -0.26),
      pt(0.52, -0.95, -0.42),
      pt(0.94, -0.66, -0.52),
      pt(1.36, -0.41, -0.68),
      pt(1.66, 0.01, -0.76),
      pt(1.49, 0.86, -0.63)
    ];
    const tint = pale ? pearl : blood;
    spur([root, pt(0.33, 0.08, -0.22), wrist, pt(0.59, 0.61, -0.24)], 0.077 * scale, bone);
    // Each scallop is bowed in depth and ripped at the trailing edge.
    for (let i = 0; i < edge.length; i++) {
      const a = edge[i],
        b = edge[i + 1];
      spur(
        [wrist, wrist.clone().lerp(a, 0.53), a, a.clone().add(V(side * 0.03, 0.075, 0.02))],
        0.031 * scale,
        pale ? bone : iron
      );
      if (!b) break;
      for (const face of [1, -1]) {
        const base = vertices.length / 3,
          cols = 9;
        for (let y = 0; y <= 4; y++)
          for (let x = 0; x < cols; x++) {
            const t = x / (cols - 1),
              f = y / 4,
              bow = Math.sin(Math.PI * t);
            const tear = y === 4 && (x === 3 || x === 6) ? 0.105 : 0;
            const p = wrist.clone().lerp(a.clone().lerp(b, t), (0.012 + 0.988 * f) * (1 - bow * 0.19 * f - tear));
            p.z -= scale * 0.105 * bow * Math.sin(f * Math.PI);
            const light = (0.42 + 0.56 * bow) * (0.7 + 0.3 * f);
            vertex(
              p,
              tint.map((q) => Math.round(light * q)),
              6,
              bow * f
            );
            if (x && y) {
              const d = base + y * cols + x,
                c = d - 1,
                u = d - cols,
                l = u - 1;
              if (face * side > 0) indices.push(l, c, d, l, d, u);
              else indices.push(l, d, c, l, u, d);
            }
          }
      }
    }
  }
  for (const s of [-1, 1]) {
    // Lay out the shoulders from the collar, then bind to the rib cage.
    at('neck', s);
    joint = joints.chest;
    if (winged) wing();
    if (lord || knight || name === 'brute' || name === 'ripper' || name === 'stalker') {
      const width = name === 'brute' ? 0.31 : 0.216;
      for (let i = 0; i < 4; i++) {
        const x = width - 0.045 * i,
          y = -0.13 - 0.087 * i,
          reach = (name === 'brute' ? 0.385 : 0.26) - i * 0.03;
        spur(
          [
            point(x, y, -0.035),
            point(x + 0.09, y + 0.075, -0.19),
            point(x + reach, y + reach, -0.24 - i * 0.044)
          ],
          name === 'brute' ? 0.105 : 0.066,
          knight || lord ? iron : bone,
          knight || lord
        );
      }
    }
    at('head', s);
    if (lord || pale || knight) {
      const h = lord ? 0.46 : pale ? 0.37 : 0.27;
      spur(
        [point(0.07, 0.05, 0), point(0.15, 0.16, -0.06), point(0.21, h * 0.78, -0.15), point(0.17, h, -0.08)],
        0.063,
        bone,
        !pale
      );
      spur([point(0.05, 0.1, 0.04), point(0.076, 0.19, 0), point(0.09, h * 0.81, 0.06)], 0.044, iron, true);
    } else if (name === 'spitter') {
      for (let i = 0; i < 4; i++)
        spur(
          [point(0.06, 0.03 * i, -0.02), point(0.14, 0.06 * i, -0.105), point(0.17, 0.085 * i, -0.24)],
          0.043,
          venom
        );
    } else {
      spur([point(0.071, 0.035, 0.004), point(0.115, 0.065, -0.025), point(0.168, 0.135, -0.091)], 0.038, bone);
    }
  }
  const g = A.g,
    start = g.attributes.position.count;
  const addition = new THREE.BufferGeometry();
  addition.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  addition.setIndex(indices);
  addition.computeVertexNormals();
  const normals = [];
  for (let i = 0; i < vertices.length / 3; i++) {
    const n = V().fromBufferAttribute(addition.attributes.normal, i);
    normals.push(Math.round(n.x * 127), Math.round(n.y * 127), Math.round(n.z * 127), 0);
  }
  const data = {
    position: vertices,
    normal: normals,
    uv: new Uint16Array((vertices.length / 3) * 2),
    skinIndex: bones,
    skinWeight: weights,
    aCol: colors,
    aMat: materials
  };
  for (const [key, values] of Object.entries(data)) {
    const a = g.attributes[key],
      next = new a.array.constructor(a.array.length + values.length);
    next.set(a.array);
    next.set(values, a.array.length);
    g.setAttribute(key, new THREE.BufferAttribute(next, a.itemSize, a.normalized));
  }
  const Index = start + vertices.length / 3 > 65535 ? Uint32Array : Uint16Array;
  // The last range is reserved for massed husks. Keep their animation
  // texture and triangle count unchanged even though they share thrall assets.
  const skipCrowd = name === 'thrall' && A.lod.length === 4;
  const next = new Index(g.index.count + indices.length * (A.lod.length - Number(skipCrowd)));
  let offset = 0;
  A.lod = A.lod.map(([from, count], level) => {
    const extra = skipCrowd && level === 3 ? 0 : indices.length;
    next.set(g.index.array.subarray(from, from + count), offset);
    for (let i = 0; i < extra; i++) next[offset + count + i] = start + indices[i];
    const range = [offset, count + extra];
    offset += range[1];
    return range;
  });
  g.setIndex(new THREE.BufferAttribute(next, 1));
  addition.dispose();
}
