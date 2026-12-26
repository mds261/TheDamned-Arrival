// Hand weapons and guns.
import * as THREE from 'three';
const std = (c, r, m) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
const M = { wood: std(0x3b2415, .55, 0), steel: std(0x8d8f90, .32, .95), dark: std(0x1e1f21, .4, .8), red: std(0x4a0c08, .3, .4), tape: std(0x2a2521, .9, 0) };
const cyl = (r, r2, l, mat, x, y, z, ax = 'z') => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r2, l, 10), mat); if (ax === 'z') m.rotation.x = Math.PI / 2; m.position.set(x, y, z); return m; };
const box = (w, h, d, mat, x, y, z, rx = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.rotation.x = rx; return m; };
export function makeAxe() {
  const g = new THREE.Group(); g.add(cyl(.014, .017, .62, M.wood, 0, 0, .16), cyl(.018, .018, .12, M.tape, 0, 0, -.02));
  const s = new THREE.Shape(); s.moveTo(-.03, .035); s.lineTo(.045, .03); s.quadraticCurveTo(.05, -.04, .1, -.15); s.quadraticCurveTo(.02, -.2, -.12, -.17); s.quadraticCurveTo(-.045, -.09, -.03, -.03);
  const b = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .012, bevelEnabled: true, bevelThickness: .008, bevelSize: .008, bevelSegments: 1 }), M.steel); b.rotation.y = -Math.PI / 2; b.position.set(.006, 0, .41); g.add(b, box(.045, .05, .085, M.steel, 0, 0, .42)); g.traverse(o => o.castShadow = true); return g;
}
// The Hangman's blade: a gallows trapdoor hinge and a yard of butcher's steel.
export function makeCleaver() {
  const g = new THREE.Group(); g.add(cyl(.018, .02, .5, M.wood, 0, 0, .05)); for (let i = 0; i < 7; i++) g.add(cyl(.0225, .0225, .026, M.tape, 0, 0, -.14 + i * .055)); g.add(cyl(.03, .026, .05, M.dark, 0, 0, -.2), box(.05, .16, .05, M.dark, 0, -.02, .3));
  const s = new THREE.Shape(); s.moveTo(-.045, 0); s.lineTo(-.055, .93); s.lineTo(.07, 1.02); s.lineTo(.17, .84); s.lineTo(.152, .7); s.lineTo(.172, .62); s.lineTo(.15, .3); s.lineTo(.135, .22); s.lineTo(.14, .14); s.lineTo(.05, .04); const h = new THREE.Path(); h.absarc(.02, .86, .032, 0, 6.3); s.holes.push(h);
  const b = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .007, bevelEnabled: true, bevelThickness: .009, bevelSize: .016, bevelSegments: 1, bevelOffset: -.012 }), M.steel); b.rotation.set(Math.PI / 2, 0, 0); b.rotation.order = 'ZXY'; b.rotation.set(Math.PI / 2, -Math.PI / 2, 0); b.position.set(.004, 0, .3); g.add(b); g.userData.hilt = -.12; g.traverse(o => o.castShadow = true); return g;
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
  else g.add(box(.028, .036, .19, M.dark, 0, .03, .06), box(.026, .1, .04, M.wood, 0, -.03, -.02, .25));
  if (k === 'shotgun') {
    g.add(box(.045,.1,.017,M.tape,0,-.06,-.33,.2),box(.009,.016,.019,M.red,0,.055,.71));
    for (let i=0;i<5;i++) g.add(cyl(.026,.026,.009,M.tape,0,.003,.356+.032*i));
  }
  g.userData.muzzle = { shotgun: .74, carbine: .73, crossbow: .5 }[k] || .17; g.userData.fore = { shotgun: .4, carbine: .3, crossbow: .27 }[k] || 0; g.traverse(o => o.castShadow = true); return g;
}

