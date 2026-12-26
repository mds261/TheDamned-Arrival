// Hand weapons and guns.
import * as THREE from 'three';
const std = (c, r, m) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
const M = { wood: std(0x5e3a1e, .6, 0), steel: std(0x8d8f90, .32, .95), dark: std(0x1e1f21, .4, .8), red: std(0x4a0c08, .3, .4), tape: std(0x2a2521, .9, 0) };
const cyl = (r, r2, l, mat, x, y, z, ax = 'z') => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r2, l, 10), mat); if (ax === 'z') m.rotation.x = Math.PI / 2; m.position.set(x, y, z); return m; };
const box = (w, h, d, mat, x, y, z, rx = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.rotation.x = rx; return m; };
export function makeAxe() {
  const g = new THREE.Group(); g.add(cyl(.014, .017, .62, M.wood, 0, 0, .16), cyl(.018, .018, .12, M.tape, 0, 0, -.02));
  const s = new THREE.Shape(); s.moveTo(-.03, .035); s.lineTo(.045, .03); s.quadraticCurveTo(.05, -.04, .1, -.15); s.quadraticCurveTo(.02, -.2, -.12, -.17); s.quadraticCurveTo(-.045, -.09, -.03, -.03);
  const b = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .012, bevelEnabled: true, bevelThickness: .008, bevelSize: .008, bevelSegments: 1 }), M.steel); b.rotation.y = -Math.PI / 2; b.position.set(.006, 0, .41); g.add(b, box(.045, .05, .085, M.steel, 0, 0, .42)); g.traverse(o => o.castShadow = true); return g;
}
export function makeGun(k) {
  const g = new THREE.Group();
  if (k === 'shotgun') g.add(cyl(.0135, .0135, .58, M.dark, 0, .035, .44), cyl(.0135, .0135, .5, M.dark, 0, .003, .4), cyl(.024, .024, .17, M.wood, 0, .003, .42), box(.042, .075, .22, M.dark, 0, .02, .07), box(.036, .06, .13, M.wood, 0, -.012, -.09, .35), box(.04, .1, .2, M.wood, 0, -.045, -.23, .2));
  else if (k === 'carbine') g.add(cyl(.011, .011, .4, M.dark, 0, .035, .52), box(.045, .055, .3, M.dark, 0, .03, .22), box(.045, .08, .24, M.dark, 0, .02, 0), box(.028, .16, .05, M.dark, 0, -.09, .09, -.2), box(.03, .1, .04, M.dark, 0, -.05, -.06, .3), box(.036, .09, .2, M.dark, 0, 0, -.22), cyl(.018, .018, .16, M.dark, 0, .085, .06), box(.02, .02, .06, M.red, 0, .0, .4));
  else g.add(box(.028, .036, .19, M.dark, 0, .03, .06), box(.026, .1, .04, M.wood, 0, -.03, -.02, .25));
  if (k === 'shotgun') {
    g.add(box(.045,.1,.017,M.tape,0,-.06,-.33,.2),box(.009,.016,.019,M.red,0,.055,.71));
    for (let i=0;i<5;i++) g.add(cyl(.026,.026,.009,M.tape,0,.003,.356+.032*i));
  }
  g.userData.muzzle = k === 'shotgun' ? .74 : k === 'carbine' ? .73 : .17; g.userData.fore = k === 'shotgun' ? .4 : k === 'carbine' ? .3 : .0; g.traverse(o => o.castShadow = true); return g;
}

