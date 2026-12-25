import * as THREE from 'three';
import { rigid } from './sdf.js';

const FABRIC = [.88, 0, 0, 0];
const LEATHER = [.57, 0, 0, 0];
const SKIN = [.43, 0, 0, 0];
const STEEL = [.42, .76, 0, 0];
const BRASS = [.48, .69, 0, 0];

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
    const curve = new THREE.CatmullRomCurve3(points.map(point => new THREE.Vector3(...point)));
    add(new THREE.TubeGeometry(curve, points.length * 3, radius, 5), bone, [0, 0, 0], color, material);
  };

  if (kind === 'hero') {
    // The back of the coat stays visible through most of the third-person camera.
    sphere('chest', [-.035, .03, -.165], [.124, .145, .08], 0x675139, LEATHER);
    cord('chest', [[-.13, .15, -.162], [-.056, .08, -.232], [.055, -.055, -.213]], .016, 0x947758, FABRIC);
    block('chest', [-.03, .055, -.249], [.043, .03, .012], 0x9d8a6d, BRASS, [0, 0, -.55]);
    cord('head', [[-.06, .014, .132], [-.076, .108, .116], [0, .197, .122], [.076, .108, .116], [.06, .014, .132]], .005, 0x8b7455, FABRIC);
    for (const side of ['L', 'R']) {
      for (let i = 0; i < 4; i++) {
        cord('shin' + side, [[-.031, -.11 - i * .024, .05], [0, -.12 - i * .024, .067], [.031, -.132 - i * .024, .05]], .003, 0x9a8265, FABRIC);
      }
    }
  } else if (kind === 'mara') {
    block('armL', [.067, -.076, .014], [.015, .065, .073], 0xbbab8b, FABRIC, [0, 0, .1]);
    block('armL', [.076, -.076, .014], [.008, .018, .048], 0x892b24, FABRIC);
    block('armL', [.076, -.076, .014], [.008, .05, .018], 0x892b24, FABRIC);
    cord('head', [[-.045, .12, -.079], [0, .022, -.123], [.036, -.063, -.097], [.048, -.14, -.075]], .021, 0x291a17, FABRIC);
    sphere('neck', [0, -.068, .054], [.105, .044, .069], 0x632c24, FABRIC);
  } else if (kind === 'cole') {
    sphere('head', [0, .154, -.026], [.085, .062, .096], 0x53604b, FABRIC);
    block('head', [0, .137, .075], [.132, .015, .07], 0x485141, FABRIC, [.2, 0, 0]);
    block('chest', [-.12, .091, .144], [.047, .095, .038], 0x353a32, LEATHER, [0, -.21, .1]);
    cord('chest', [[-.13, .105, .156], [-.13, .178, .131], [-.09, .195, .105]], .004, 0x323633, LEATHER);
    for (const x of [-.13, .13]) {
      cord('chest', [[x, .17, -.15], [x, .07, -.257], [x, -.064, -.257]], .014, 0x88866a, FABRIC);
    }
  } else if (kind === 'thrall') {
    // A collapsed respirator and cuff identify the former quarantine worker.
    sphere('neck', [.051, -.056, .102], [.067, .043, .025], 0x6e7875, LEATHER);
    sphere('neck', [.075, -.065, .123], [.028, .024, .015], 0x363e3b, STEEL);
    cord('neck', [[-.042, .04, .026], [-.052, -.043, .073], [.011, -.059, .114]], .006, 0x383633, LEATHER);
    sphere('foreL', [0, -.149, 0], [.044, .055, .045], 0x877e53, FABRIC);
    cord('chest', [[-.11, .135, .081], [-.13, .05, .107], [-.086, -.035, .096]], .006, 0x686b67, FABRIC);
  } else if (kind === 'ripper') {
    for (let i = 0; i < 4; i++) {
      const y = .16 - i * .036;
      cord('chest', [[-.14, y + .024, .108], [-.076, y, .151], [-.025, y - .023, .152]], .007, 0x6d3b36, SKIN);
    }
    sphere('armR', [-.036, .033, -.016], [.092, .095, .098], 0x574341, SKIN);
    cord('armR', [[-.105, .056, .037], [-.115, -.022, .015], [-.064, -.14, .023]], .008, 0x80534d, SKIN);
    sphere('foreR', [-.013, -.148, 0], [.071, .045, .065], 0x4c453d, STEEL);
  } else if (kind === 'stalker') {
    for (const side of [-1, 1]) {
      const bone = side === 1 ? 'armL' : 'armR';
      for (let i = 0; i < 3; i++) {
        const y = .023 - i * .044;
        cord(bone, [[side * .026, y - .07, -.056], [side * .059, y, -.067], [side * .071, y + .045, -.122 - i * .014]], .008, 0x84695d, SKIN);
      }
      cord('head', [[side * .057, .13, .036], [side * .072, .096, -.021], [side * .094, .044, -.061]], .01, 0x675750, SKIN);
    }
  } else if (kind === 'knight' || kind === 'warlord') {
    const boss = kind === 'warlord';
    const trim = boss ? 0xb68c55 : 0x878c86;
    for (let i = 0; i < 3; i++) {
      const y = .135 - i * .046;
      for (const x of [-1, 1]) {
        cord('chest', [[x * .167, y + .022, .103], [x * .112, y, .158], [x * .031, y - .024, .187]], boss ? .011 : .007, trim, boss ? BRASS : STEEL);
        sphere('chest', [x * .116, y + .01, .162], [.013, .013, .009], trim, STEEL);
      }
    }
    if (boss) {
      sphere('chest', [0, .085, .191], [.042, .055, .024], 0x34221d, STEEL);
      sphere('chest', [0, .085, .21], [.021, .029, .009], 0x803728, [.29, .18, .32, 0]);
    } else {
      cord('head', [[-.073, .074, .048], [-.048, .086, .101], [0, .09, .111], [.048, .086, .101], [.073, .074, .048]], .008, trim, STEEL);
      for (const x of [-.044, -.022, 0, .022, .044]) {
        block('head', [x, .017, .113 - Math.abs(x) * .35], [.011, .071, .014], 0x4e5353, STEEL);
      }
    }
  }
  return parts;
}
