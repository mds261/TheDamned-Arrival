import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { rigid } from './sdf.js';

const FABRIC = [0.88, 0, 0, 0];
const LEATHER = [0.57, 0, 0, 0];
const SKIN = [0.43, 0, 0, 0];
const STEEL = [0.42, 0.76, 0, 0];
const BRASS = [0.48, 0.69, 0, 0];

export function characterDetails(bones, kind) {
  const parts = [];
  const add = (geometry, bone, at, color, material, rot, sc) => {
    parts.push(rigid(bones, geometry, bone, { at, c: color, m: material, rot, sc }));
    geometry.dispose();
  };
  const sphere = (bone, at, scale, color, material) =>
    add(new THREE.SphereGeometry(1, 10, 7), bone, at, color, material, undefined, scale);
  const block = (bone, at, size, color, material, rot) =>
    add(new THREE.BoxGeometry(...size), bone, at, color, material, rot);
  const cord = (bone, points, radius, color, material) => {
    const curve = new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point)));
    add(new THREE.TubeGeometry(curve, points.length * 3, radius, 5), bone, [0, 0, 0], color, material);
  };

  if (kind === 'mara' || kind === 'cole') {
    const medic = kind === 'mara';
    const canvas = medic ? 0x684233 : 0x434939;
    add(
      new RoundedBoxGeometry(medic ? 0.236 : 0.29, 0.321, 0.15, 2, 0.032),
      'chest',
      [0, 0.02, -0.19],
      canvas,
      FABRIC
    );
    add(new RoundedBoxGeometry(0.208, 0.134, 0.07, 2, 0.02), 'chest', [0, -0.024, -0.257], 0x342e27, LEATHER);
    add(new RoundedBoxGeometry(0.228, 0.082, 0.06, 2, 0.016), 'chest', [0, 0.112, -0.252], canvas, FABRIC);
    for (const x of [-1, 1]) {
      cord(
        'chest',
        [
          [x * 0.117, -0.055, 0.132],
          [x * 0.14, 0.175, 0.06],
          [x * 0.13, 0.19, -0.08],
          [x * 0.092, 0.124, -0.25]
        ],
        0.018,
        0x332924,
        LEATHER
      );
      block('chest', [x * 0.073, 0.022, -0.293], [0.022, 0.21, 0.012], 0x776853, FABRIC);
      block('chest', [x * 0.073, 0.024, -0.304], [0.033, 0.022, 0.009], 0x988e76, STEEL);
    }
    if (medic) {
      block('chest', [0, -0.016, -0.295], [0.064, 0.019, 0.004], 0xe8d6b6, FABRIC);
      block('chest', [0, -0.016, -0.295], [0.019, 0.064, 0.004], 0xe8d6b6, FABRIC);
    } else {
      cord(
        'chest',
        [
          [0.104, 0.036, -0.204],
          [0.152, 0.145, -0.206],
          [0.16, 0.31, -0.227]
        ],
        0.005,
        0x302b28,
        STEEL
      );
      for (let i = 0; i < 3; i++)
        block('chest', [0, 0.095 + i * 0.015, -0.286], [0.08, 0.006, 0.008], 0xc1aa78, FABRIC);
    }
  }
  if (kind === 'hero') {
    // The back of the coat stays visible through most of the third-person camera.
    const pack = (at, size, r, color, mat) =>
      add(new RoundedBoxGeometry(...size, 2, r), 'chest', at, color, mat);
    pack([0, 0.015, -0.171], [0.276, 0.286, 0.164], 0.036, 0x736446, FABRIC);
    pack([0, -0.008, -0.254], [0.205, 0.153, 0.061], 0.017, 0x503926, LEATHER);
    pack([0, 0.094, -0.22], [0.278, 0.102, 0.152], 0.022, 0x907047, FABRIC);
    pack([0, -0.129, -0.205], [0.35, 0.088, 0.102], 0.035, 0x474c42, FABRIC);
    for (const x of [-1, 1]) {
      cord(
        'chest',
        [
          [x * 0.147, -0.08, 0.11],
          [x * 0.165, 0.163, 0.055],
          [x * 0.148, 0.19, -0.061],
          [x * 0.105, 0.13, -0.2]
        ],
        0.021,
        0x463326,
        LEATHER
      );
      block('chest', [x * 0.079, 0.035, -0.297], [0.025, 0.193, 0.011], 0x392718, LEATHER);
      block('chest', [x * 0.079, 0.034, -0.307], [0.036, 0.033, 0.008], 0xd4af79, BRASS);
      block('chest', [x * 0.079, 0.034, -0.312], [0.022, 0.018, 0.005], 0x493121, LEATHER);
      pack([x * 0.106, -0.13, -0.205], [0.024, 0.098, 0.109], 0.011, 0x32241c, LEATHER);
      pack([x * 0.144, -0.03, -0.173], [0.052, 0.121, 0.09], 0.015, 0x5f492f, LEATHER);
      for (let j = 0; j < 4; j++)
        block('chest', [x * (0.015 + j * 0.016), 0.066, -0.298], [0.009, 0.002, 0.002], 0xe0c191, FABRIC);
    }
    block('chest', [0, -0.024, -0.288], [0.075, 0.047, 0.008], 0xb8341d, FABRIC);
    for (const side of [1, -1])
      block('chest', [0, -0.024, -0.294], [0.048, 0.006, 0.005], 0xf9cf98, FABRIC, [0, 0, side * 0.64]);
    cord(
      'head',
      [
        [0, 0.187, 0.122],
        [0, 0.217, -0.013],
        [0, 0.145, -0.137],
        [0, 0.011, -0.14]
      ],
      0.004,
      0x736252,
      FABRIC
    );
    sphere('armR', [0, -0.149, 0], [0.071, 0.039, 0.072], 0x973424, FABRIC);
    cord(
      'head',
      [
        [-0.06, 0.014, 0.132],
        [-0.076, 0.108, 0.116],
        [0, 0.197, 0.122],
        [0.076, 0.108, 0.116],
        [0.06, 0.014, 0.132]
      ],
      0.005,
      0x8b7455,
      FABRIC
    );
    for (const side of ['L', 'R']) {
      for (let i = 0; i < 4; i++) {
        cord(
          'shin' + side,
          [
            [-0.031, -0.11 - i * 0.024, 0.05],
            [0, -0.12 - i * 0.024, 0.067],
            [0.031, -0.132 - i * 0.024, 0.05]
          ],
          0.003,
          0x9a8265,
          FABRIC
        );
      }
    }
  } else if (kind === 'mara') {
    block('armL', [0.067, -0.076, 0.014], [0.015, 0.065, 0.073], 0xbbab8b, FABRIC, [0, 0, 0.1]);
    block('armL', [0.076, -0.076, 0.014], [0.008, 0.018, 0.048], 0x892b24, FABRIC);
    block('armL', [0.076, -0.076, 0.014], [0.008, 0.05, 0.018], 0x892b24, FABRIC);
    cord(
      'head',
      [
        [-0.045, 0.12, -0.079],
        [0, 0.022, -0.123],
        [0.036, -0.063, -0.097],
        [0.048, -0.14, -0.075]
      ],
      0.021,
      0x291a17,
      FABRIC
    );
    sphere('neck', [0, -0.068, 0.054], [0.105, 0.044, 0.069], 0x632c24, FABRIC);
  } else if (kind === 'cole') {
    sphere('head', [0, 0.154, -0.026], [0.085, 0.062, 0.096], 0x53604b, FABRIC);
    block('head', [0, 0.137, 0.075], [0.132, 0.015, 0.07], 0x485141, FABRIC, [0.2, 0, 0]);
    block('chest', [-0.12, 0.091, 0.144], [0.047, 0.095, 0.038], 0x353a32, LEATHER, [0, -0.21, 0.1]);
    cord(
      'chest',
      [
        [-0.13, 0.105, 0.156],
        [-0.13, 0.178, 0.131],
        [-0.09, 0.195, 0.105]
      ],
      0.004,
      0x323633,
      LEATHER
    );
  } else if (kind === 'screamer') {
    sphere('hips', [0, 0.081, 0.008], [0.148, 0.097, 0.118], 0x522624, LEATHER);
    for (const side of ['L', 'R']) {
      sphere('fore' + side, [0, -0.128, 0.005], [0.049, 0.077, 0.052], 0x76352a, SKIN);
      for (let i = 0; i < 3; i++)
        sphere('shin' + side, [0, -0.28 + i * 0.046, 0], [0.043, 0.022, 0.043], 0x574234, LEATHER);
    }
    // The exposed larynx is visible between bony arches even in darkness.
    sphere('neck', [0, -0.048, 0.106], [0.084, 0.116, 0.077], 0x932519, SKIN);
    for (let i = 0; i < 5; i++) {
      const y = -0.124 + i * 0.035;
      const width = 0.072 - 0.006 * Math.abs(2 - i);
      cord(
        'neck',
        [
          [-width, y, 0.125],
          [0, y - 0.02, 0.181],
          [width, y, 0.125]
        ],
        0.008,
        0xff7031,
        [0.32, 0, 0.58, 0]
      );
    }
    for (const x of [-1, 1]) {
      cord(
        'head',
        [
          [x * 0.066, -0.054, 0.101],
          [x * 0.101, 0.038, 0.058],
          [x * 0.084, 0.157, -0.054],
          [x * 0.115, 0.24, -0.128]
        ],
        0.015,
        0xd0ad84,
        SKIN
      );
      for (let i = 0; i < 4; i++) {
        const a = x * (0.067 + i * 0.043);
        cord(
          'chest',
          [
            [a, 0.047, -0.076],
            [a, 0.174, -0.12],
            [a * 1.36, 0.286 - i * 0.027, -0.195]
          ],
          0.016,
          0xae8d69,
          SKIN
        );
        sphere('chest', [a, 0.162, -0.126], [0.018, 0.046, 0.027], 0xde4516, [0.45, 0, 0.53, 0]);
      }
    }
  } else if (kind === 'thrall') {
    // A collapsed respirator and cuff identify the former quarantine worker.
    sphere('neck', [0.051, -0.056, 0.102], [0.067, 0.043, 0.025], 0x6e7875, LEATHER);
    sphere('neck', [0.075, -0.065, 0.123], [0.028, 0.024, 0.015], 0x363e3b, STEEL);
    cord(
      'neck',
      [
        [-0.042, 0.04, 0.026],
        [-0.052, -0.043, 0.073],
        [0.011, -0.059, 0.114]
      ],
      0.006,
      0x383633,
      LEATHER
    );
    sphere('foreL', [0, -0.149, 0], [0.044, 0.055, 0.045], 0x877e53, FABRIC);
    cord(
      'chest',
      [
        [-0.11, 0.135, 0.081],
        [-0.13, 0.05, 0.107],
        [-0.086, -0.035, 0.096]
      ],
      0.006,
      0x686b67,
      FABRIC
    );
  } else if (kind === 'ripper') {
    for (let i = 0; i < 4; i++) {
      const y = 0.16 - i * 0.036;
      cord(
        'chest',
        [
          [-0.14, y + 0.024, 0.108],
          [-0.076, y, 0.151],
          [-0.025, y - 0.023, 0.152]
        ],
        0.007,
        0x6d3b36,
        SKIN
      );
    }
    sphere('armR', [-0.036, 0.033, -0.016], [0.092, 0.095, 0.098], 0x574341, SKIN);
    cord(
      'armR',
      [
        [-0.105, 0.056, 0.037],
        [-0.115, -0.022, 0.015],
        [-0.064, -0.14, 0.023]
      ],
      0.008,
      0x80534d,
      SKIN
    );
    sphere('foreR', [-0.013, -0.148, 0], [0.071, 0.045, 0.065], 0x4c453d, STEEL);
  } else if (kind === 'stalker') {
    for (const side of [-1, 1]) {
      const bone = side === 1 ? 'armL' : 'armR';
      for (let i = 0; i < 3; i++) {
        const y = 0.023 - i * 0.044;
        cord(
          bone,
          [
            [side * 0.026, y - 0.07, -0.056],
            [side * 0.059, y, -0.067],
            [side * 0.071, y + 0.045, -0.122 - i * 0.014]
          ],
          0.008,
          0x84695d,
          SKIN
        );
      }
      cord(
        'head',
        [
          [side * 0.057, 0.13, 0.036],
          [side * 0.072, 0.096, -0.021],
          [side * 0.094, 0.044, -0.061]
        ],
        0.01,
        0x675750,
        SKIN
      );
    }
  } else if (kind === 'knight' || kind === 'warlord') {
    const boss = kind === 'warlord';
    const trim = boss ? 0xb68c55 : 0x878c86;
    for (let i = 0; i < 3; i++) {
      const y = 0.135 - i * 0.046;
      for (const x of [-1, 1]) {
        cord(
          'chest',
          [
            [x * 0.167, y + 0.022, 0.103],
            [x * 0.112, y, 0.158],
            [x * 0.031, y - 0.024, 0.187]
          ],
          boss ? 0.011 : 0.007,
          trim,
          boss ? BRASS : STEEL
        );
        sphere('chest', [x * 0.116, y + 0.01, 0.162], [0.013, 0.013, 0.009], trim, STEEL);
      }
    }
    if (boss) {
      sphere('chest', [0, 0.085, 0.191], [0.042, 0.055, 0.024], 0x34221d, STEEL);
      sphere('chest', [0, 0.085, 0.21], [0.021, 0.029, 0.009], 0x803728, [0.29, 0.18, 0.32, 0]);
    } else {
      cord(
        'head',
        [
          [-0.073, 0.074, 0.048],
          [-0.048, 0.086, 0.101],
          [0, 0.09, 0.111],
          [0.048, 0.086, 0.101],
          [0.073, 0.074, 0.048]
        ],
        0.008,
        trim,
        STEEL
      );
      for (const x of [-0.044, -0.022, 0, 0.022, 0.044]) {
        block('head', [x, 0.017, 0.113 - Math.abs(x) * 0.35], [0.011, 0.071, 0.014], 0x4e5353, STEEL);
      }
    }
  }
  return parts;
}
