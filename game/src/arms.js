// Hand weapons and guns.
import * as THREE from 'three';
import { flat } from './gfx.js';
const std = (c, r, m) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
const M = { wood: std(0x3b2415, .55, 0), steel: std(0x8d8f90, .32, .95), dark: std(0x1e1f21, .4, .8), red: std(0x4a0c08, .3, .4), tape: std(0x2a2521, .9, 0) };
const cyl = (r, r2, l, mat, x, y, z, ax = 'z') => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r2, l, 10), mat); if (ax === 'z') m.rotation.x = Math.PI / 2; m.position.set(x, y, z); return m; };
const box = (w, h, d, mat, x, y, z, rx = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.rotation.x = rx; return m; };
// Forged steel: dark scale, hammer dents and long scratches, with a bright ground edge.
let forged, honed;
function steels() {
  if (forged) return;
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#6d7072'; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 240; i++) { const r = 5 + Math.random() * 22, a = Math.random() * 256, b = Math.random() * 256, g = x.createRadialGradient(a, b, 0, a, b, r), k = Math.random() < .5 ? '30,31,33' : '150,152,154'; g.addColorStop(0, `rgba(${k},.22)`); g.addColorStop(1, `rgba(${k},0)`); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }
  for (let i = 0; i < 130; i++) { x.strokeStyle = `rgba(${Math.random() < .6 ? '20,20,22' : '215,218,220'},${.1 + Math.random() * .3})`; x.lineWidth = .5 + Math.random(); x.beginPath(); const a = Math.random() * 256, b = Math.random() * 256, d = Math.random() * .7 - .35 + (i % 3 ? 0 : 1.4), l = 12 + Math.random() * 70; x.moveTo(a, b); x.lineTo(a + Math.cos(d) * l, b + Math.sin(d) * l); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = 1000; t.repeat.set(3.4, 3.4); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const rough = t.clone(); rough.colorSpace = THREE.NoColorSpace;
  forged = new THREE.MeshStandardMaterial({ map: t, roughnessMap: rough, bumpMap: rough, bumpScale: 1.2, color: 0x85898c, roughness: .95, metalness: .82 });
  honed = std(0xb9c0c4, .24, .95);
}
const plate = (s, depth, mat, bevel = 0) => new THREE.Mesh(new THREE.ExtrudeGeometry(s, bevel ? { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1 } : { depth, bevelEnabled: false }), mat);
export function makeAxe() {
  steels();
  const g = new THREE.Group(); g.add(cyl(.014, .017, .62, M.wood, 0, 0, .16), cyl(.018, .018, .12, M.tape, 0, 0, -.02));
  const s = new THREE.Shape(); s.moveTo(-.03, .035); s.lineTo(.045, .03); s.quadraticCurveTo(.05, -.04, .1, -.15); s.quadraticCurveTo(.02, -.2, -.12, -.17); s.quadraticCurveTo(-.045, -.09, -.03, -.03);
  const b = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .012, bevelEnabled: true, bevelThickness: .008, bevelSize: .008, bevelSegments: 1 }), forged); b.rotation.y = -Math.PI / 2; b.position.set(.006, 0, .41);
  const e = new THREE.Shape(); e.moveTo(.1, -.143); e.quadraticCurveTo(.02, -.19, -.12, -.162); e.lineTo(-.137, -.181); e.quadraticCurveTo(.02, -.222, .115, -.161); const ed = plate(e, .005, honed); ed.rotation.y = -Math.PI / 2; ed.position.set(.0025, 0, .41);
  // back spike, langets, rivets and a wrapped grip
  const sp = new THREE.Mesh(new THREE.ConeGeometry(.017, .085, 4), forged); sp.position.set(0, .068, .42); for (const x of [-.021, .021]) g.add(box(.004, .02, .15, M.dark, x, 0, .33), cyl(.005, .005, .003, honed, x * 1.12, 0, .3, 'x')); for (let i = 0; i < 6; i++) g.add(cyl(.0195, .0195, .012, M.tape, 0, 0, -.07 + i * .021)); g.add(cyl(.021, .017, .02, M.dark, 0, 0, -.155));
  g.add(b, ed, sp, box(.045, .05, .085, M.steel, 0, 0, .42)); g.traverse(o => o.castShadow = true); return flat(g);
}
// The Hangman's blade: a gallows trapdoor hinge and a yard of butcher's steel.
export function makeCleaver() {
  steels();
  const g = new THREE.Group(); g.add(cyl(.018, .02, .5, M.wood, 0, 0, .05)); for (let i = 0; i < 7; i++) g.add(cyl(.0225, .0225, .026, M.tape, 0, 0, -.14 + i * .055)); g.add(cyl(.03, .026, .05, M.dark, 0, 0, -.2), box(.05, .16, .05, M.dark, 0, -.02, .3));
  const s = new THREE.Shape(); s.moveTo(-.045, 0); s.lineTo(-.055, .93); s.lineTo(.07, 1.02); s.lineTo(.17, .84); s.lineTo(.152, .7); s.lineTo(.172, .62); s.lineTo(.15, .3); s.lineTo(.135, .22); s.lineTo(.14, .14); s.lineTo(.05, .04); const h = new THREE.Path(); h.absarc(.02, .86, .032, 0, 6.3); s.holes.push(h);
  const b = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .007, bevelEnabled: true, bevelThickness: .009, bevelSize: .016, bevelSegments: 1, bevelOffset: -.012 }), forged); b.rotation.set(Math.PI / 2, 0, 0); b.rotation.order = 'ZXY'; b.rotation.set(Math.PI / 2, -Math.PI / 2, 0); b.position.set(.004, 0, .3); g.add(b); const e = new THREE.Shape([[.172, .84], [.078, 1.012], [.062, .995], [.155, .82], [.137, .7], [.157, .62], [.135, .3], [.12, .22], [.14, .2], [.156, .3], [.178, .62], [.158, .7]].map(a => new THREE.Vector2(...a))), ed = plate(e, .004, honed); ed.rotation.copy(b.rotation); ed.position.copy(b.position); ed.position.x += .0015; g.add(ed); g.userData.hilt = -.12; g.traverse(o => o.castShadow = true); return flat(g);
}
export function makeGun(k) {
  const g = new THREE.Group();
  if (k === 'shotgun') g.add(cyl(.0135, .0135, .58, M.dark, 0, .035, .44), cyl(.0135, .0135, .5, M.dark, 0, .003, .4), cyl(.024, .024, .17, M.wood, 0, .003, .42), box(.042, .075, .22, M.dark, 0, .02, .07), box(.036, .06, .13, M.wood, 0, -.012, -.09, .35), box(.04, .1, .2, M.wood, 0, -.045, -.23, .2));
  else if (k === 'carbine') g.add(cyl(.011, .011, .4, M.dark, 0, .035, .52), box(.045, .055, .3, M.dark, 0, .03, .22), box(.045, .08, .24, M.dark, 0, .02, 0), box(.028, .16, .05, M.dark, 0, -.09, .09, -.2), box(.03, .1, .04, M.dark, 0, -.05, -.06, .3), box(.036, .09, .2, M.dark, 0, 0, -.22), cyl(.018, .018, .16, M.dark, 0, .085, .06), box(.02, .02, .06, M.red, 0, .0, .4));
  else if (k === 'crossbow') {
    g.add(box(.042, .05, .5, M.wood, 0, .0, .2), box(.04, .075, .24, M.wood, 0, -.03, -.16, .16), box(.05, .02, .44, M.dark, 0, .032, .23), box(.03, .09, .035, M.wood, 0, -.06, -.02, .3), box(.06, .045, .05, M.dark, 0, .01, .46), cyl(.016, .016, .15, M.dark, 0, .095, .06), box(.012, .04, .02, M.dark, 0, .065, .02), box(.012, .04, .02, M.dark, 0, .065, .1));
    for (const q of [1, -1]) { const c = new THREE.CatmullRomCurve3([new THREE.Vector3(q * .02, .02, .47), new THREE.Vector3(q * .16, .02, .455), new THREE.Vector3(q * .28, .02, .39), new THREE.Vector3(q * .335, .02, .3)]); const m = new THREE.Mesh(new THREE.TubeGeometry(c, 10, .0115, 6), M.steel); m.scale.y = 1; g.add(m, cyl(.014, .014, .02, M.dark, q * .335, .02, .3, 'y')); const t = new THREE.Vector3(q * .335, .025, .3), n = new THREE.Vector3(0, .045, .1), st = new THREE.Mesh(new THREE.CylinderGeometry(.0028, .0028, t.distanceTo(n), 4), M.tape); st.position.copy(t).add(n).multiplyScalar(.5); st.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), t.clone().sub(n).normalize()); g.add(st); }
    const bolt = new THREE.Group(); bolt.add(cyl(.006, .006, .38, M.wood, 0, .052, .29), cyl(.001, .012, .05, M.steel, 0, .052, .505)); for (let i = 0; i < 3; i++) { const f = box(.002, .03, .06, M.red, 0, .052, .13); f.rotation.z = i * 2.09; bolt.add(f); } g.add(bolt); g.userData.bolt = bolt;
  }
  else if (k === 'minigun') {
    const spin = new THREE.Group(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; spin.add(cyl(.0115, .0115, .52, M.steel, Math.cos(a) * .036, Math.sin(a) * .036, 0)); } spin.add(cyl(.054, .054, .022, M.dark, 0, 0, .2), cyl(.054, .054, .022, M.dark, 0, 0, 0), cyl(.056, .056, .05, M.dark, 0, 0, -.22)); spin.position.set(0, .03, .52);
    g.add(spin, cyl(.066, .072, .15, M.dark, 0, .03, .2), box(.12, .13, .22, M.dark, 0, .03, .03), box(.05, .05, .07, M.red, .07, .06, .06), cyl(.085, .085, .11, M.dark, -.02, -.1, .03, 'z'), box(.03, .12, .04, M.tape, 0, -.05, -.1, .3), box(.024, .024, .2, M.tape, 0, .15, .16), box(.022, .1, .022, M.dark, 0, .1, .08), box(.022, .1, .022, M.dark, 0, .1, .24));
    for (let i = 0; i < 6; i++) g.add(cyl(.006, .006, .05, M.wood, -.07 - i * .004, -.06 + i * .018, .03, 'y')); g.userData.spin = spin;
  } else if (k === 'flamer') {
    const pilot = new THREE.Mesh(new THREE.SphereGeometry(.013, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.1, .2) })); pilot.position.set(0, -.012, .66);
    g.add(cyl(.02, .02, .5, M.steel, 0, .02, .38), cyl(.034, .024, .08, M.dark, 0, .02, .63), cyl(.05, .05, .27, M.red, 0, -.06, .18), cyl(.03, .05, .03, M.dark, 0, -.06, .33), cyl(.05, .03, .03, M.dark, 0, -.06, .03), box(.045, .06, .24, M.dark, 0, .02, .02), box(.03, .11, .04, M.tape, 0, -.05, -.06, .3), box(.036, .07, .18, M.dark, 0, -.01, -.18), cyl(.007, .007, .5, M.dark, .024, -.012, .4), pilot);
    for (let i = 0; i < 5; i++) g.add(cyl(.026, .026, .01, M.dark, 0, .02, .42 + i * .035));
  }
  else if (k === 'lance') {
    const hot = new THREE.MeshBasicMaterial({ color: new THREE.Color(.7, 1.9, 3.4) }), ring = (z, r) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, .007, 6, 18), M.steel); m.position.set(0, .02, z); return m; };
    g.add(cyl(.011, .011, .6, hot, 0, .02, .42), cyl(.05, .055, .2, M.dark, 0, .02, .06), box(.05, .09, .12, M.wood, 0, -.03, -.06, .25), cyl(.03, .03, .16, M.red, .05, -.03, .08), cyl(.03, .03, .16, M.red, -.05, -.03, .08), box(.02, .02, .3, M.steel, 0, .075, .28));
    for (let i = 0; i < 7; i++) g.add(ring(.2 + i * .07, .05 - i * .003));
    for (const s of [-1, 1]) { const p = cyl(.006, .001, .16, M.steel, s * .028, .02, .77); p.rotation.y = s * .12; g.add(p); }
  }
  else g.add(box(.028, .036, .19, M.dark, 0, .03, .06), box(.026, .1, .04, M.wood, 0, -.03, -.02, .25));
  if (k === 'shotgun') {
    g.add(box(.045,.1,.017,M.tape,0,-.06,-.33,.2),box(.009,.016,.019,M.red,0,.055,.71));
    for (let i=0;i<5;i++) g.add(cyl(.026,.026,.009,M.tape,0,.003,.356+.032*i));
  }
  g.userData.muzzle = { shotgun: .74, carbine: .73, crossbow: .5, minigun: .8, flamer: .69, lance: .84 }[k] || .17; g.userData.fore = { shotgun: .4, carbine: .3, crossbow: .27, minigun: .2, flamer: .3, lance: .28 }[k] || 0; g.userData.hip = { minigun: .1, flamer: .06 }[k] || 0; g.traverse(o => o.castShadow = true); return flat(g);
}

