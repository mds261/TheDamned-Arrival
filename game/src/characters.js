import * as THREE from 'three';
import { V, clamp, lerp, damp, rng, noise2, fbm, smooth } from './util.js';
import { BN, BI, makeBones, sculpt, rigid, cloth, merge } from './sdf.js';
import { characterDetails } from './character-details.js';

export const charUni = { uT: { value: 0 }, uN: { value: null }, uWet: { value: 1 } };
function detailTex() {
  const n = 256, d = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x / n, v = y / n, w = fbm(u * 8, v * 8, 4, 8); const vein = 1 - Math.abs(fbm(u * 6 + 3, v * 6, 4, 6) * 2 - 1) * 2.2; const o = (x + y * n) * 4; d[o] = 255 * w; d[o + 1] = 255 * clamp(vein); d[o + 2] = 255 * noise2(u * 64, v * 64, 64); d[o + 3] = 255; }
  const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
const clothWind = 'transformed+=vec3(sin(uT*3.+position.y*9.+position.x*5.),0.,cos(uT*2.3+position.y*8.+position.z*4.))*aMat.w;';
const characterDepth = new THREE.MeshDepthMaterial();
characterDepth.onBeforeCompile = shader => {
  shader.uniforms.uT = charUni.uT;
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nattribute vec4 aMat; uniform float uT;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + clothWind);
};

export function charMaterial(glow = 0) {
  if (!charUni.uN.value) charUni.uN.value = detailTex();
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 1, metalness: 1, envMapIntensity: 1 });
  const u = m.userData.u = { uDis: { value: 0 }, uFlash: { value: new THREE.Color(0, 0, 0) }, uGlow: { value: glow } };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, charUni, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aMat; varying vec4 vMat; varying vec3 vB; uniform float uT;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvMat=aMat; vB=position; ' + clothWind);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec4 vMat; varying vec3 vB; uniform sampler2D uN; uniform float uDis,uGlow,uT,uWet; uniform vec3 uFlash;
      vec4 triN(vec3 p,vec3 n){ vec3 w=pow(abs(n),vec3(4.)); w/=(w.x+w.y+w.z); return texture2D(uN,p.zy)*w.x+texture2D(uN,p.xz)*w.y+texture2D(uN,p.xy)*w.z; }`)
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      vec3 bn=normalize(cross(dFdx(vB),dFdy(vB))); vec4 dt=triN(vB*2.6,bn); vec4 dt2=triN(vB*9.,bn); float ds=dt.r*.65+dt2.b*.35; if(uDis>0.&&ds<uDis*1.05) discard;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      float fabric=smoothstep(.67,.88,vMat.x)*(1.-vMat.y);
      float skin=(1.-smoothstep(.48,.65,vMat.x))*(1.-vMat.y)*(1.-step(.1,vMat.z));
      float wear=smoothstep(.68,.88,dt2.r)*vMat.y;
      float closeup=1.-smoothstep(4.,12.,length(vViewPosition));
      vec2 threads=vec2(vB.y*1260.,(vB.x+vB.z)*1140.);
      vec2 threadRate=fwidth(threads);
      float weave=sin(threads.x)*sin(threads.y)*closeup*(1.-smoothstep(1.,3.14,max(threadRate.x,threadRate.y)));
      diffuseColor.rgb*=.76+.47*dt.r;
      diffuseColor.rgb*=mix(1.,.85,uWet);
      diffuseColor.rgb+=vec3(.024,.026,.024)*wear;
      diffuseColor.rgb*=1.+fabric*(weave*.11-.22*dt2.g);
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.65,.76,.87),skin*dt.g*.48);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(vMat.x+(dt2.r-.5)*.29-uWet*mix(.18,.075,fabric),.1,1.);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vMat.y;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { float hh=(dt.r*.0025+dt.g*.002+dt2.r*.0012)+fabric*weave*.00013+wear*.0008; vec3 sp=-vViewPosition; vec3 sx=dFdx(sp),sy=dFdy(sp); vec3 r1=cross(sy,normal),r2=cross(normal,sx); float dd=dot(sx,r1); float hx=dFdx(hh),hy=dFdy(hh); vec3 gr=sign(dd)*(hx*r1+hy*r2); normal=normalize(abs(dd)*normal-gr*clamp(1.6-length(sp)*.06,0.,1.)); }`)
      .replace('#include <emissivemap_fragment>', `totalEmissiveRadiance+=vColor.rgb*vMat.z*2.8+uFlash;
      if(uGlow>0.) totalEmissiveRadiance+=vec3(1.,.28,.05)*smoothstep(.62,.95,dt.g)*uGlow*vMat.y*(.7+.3*sin(uT*2.+vB.y*4.));
      if(uDis>0.) totalEmissiveRadiance+=vec3(3.,.7,.12)*smoothstep(.12,0.,ds-uDis*1.05);`);
  };
  m.customProgramCacheKey = () => 'char'; return m;
}

const side = f => [f('L', 1), f('R', -1)].flat();
const cone = (r, h, n = 6) => new THREE.ConeGeometry(r, h, n).translate(0, h / 2, 0);
const LEATH = 0x5c4330, LEATHD = 0x3a2a1e, HOOD = 0x5a5240, STEEL = 0x7a7a74, PANT = 0x242220;

function limbs(p, w, col, m, hand = col, foot = col) {
  const { ua, fa, ul, ll } = p;
  return side((s, x) => [
    { b: 'arm' + s, at: [0, .0, 0], r: [.062 * w, .075 * w, .066 * w], c: col, m, k: .06 }, { b: 'arm' + s, at: [0, -.03, 0], to: [0, -ua, 0], r: .047 * w, r2: .037 * w, c: col, m, k: .04 },
    { b: 'arm' + s, at: [0, -ua * .5, .02 * w], r: [.036 * w, .085, .036 * w], c: col, m, k: .03 }, { b: 'arm' + s, at: [0, -ua * .5, -.022 * w], r: [.034 * w, .09, .03 * w], c: col, m, k: .03 },
    { b: 'fore' + s, at: [0, 0, 0], to: [0, -fa, 0], r: .04 * w, r2: .024 * w, c: hand, m, k: .03 }, { b: 'fore' + s, at: [x * .008, -.075, .004], r: [.044 * w, .09, .04 * w], c: col, m, k: .03 },
    { b: 'hand' + s, at: [0, -.045, 0], r: [.02 * Math.max(1, w * .9), .05, .04 * Math.max(1, w * .9)], c: hand, m, k: .02 },
    { b: 'thigh' + s, at: [0, 0, 0], to: [0, -ul, 0], r: .086 * w, r2: .052 * w, c: col, m, k: .05 }, { b: 'thigh' + s, at: [0, -ul * .4, .025], r: [.058 * w, .15, .05 * w], c: col, m, k: .04 },
    { b: 'shin' + s, at: [0, 0, 0], to: [0, -ll, 0], r: .05 * w, r2: .031 * w, c: col, m, k: .03 }, { b: 'shin' + s, at: [0, -.12, -.026], r: [.044 * w, .11, .04 * w], c: col, m, k: .03 },
    { b: 'foot' + s, at: [0, -.045, -.04], to: [0, -.065, .13], r: .043, r2: .032, c: foot, m, k: .03 }]);
}
function torso(w, d, col, m, waist = 1) {
  return [{ b: 'hips', at: [0, .0, 0], r: [.145 * w, .1, .11 * d], c: col, m, k: .06 }, { b: 'spine', at: [0, -.03, 0], to: [0, .16, 0], r: .098 * d * waist, r2: .108 * d * waist, c: col, m, k: .07 }, { b: 'spine', at: [0, .05, 0], r: [.125 * w * waist, .12, .085 * d], c: col, m, k: .07 },
    { b: 'chest', at: [0, .07, -.01], r: [.172 * w, .17, .118 * d], c: col, m, k: .07 }, { b: 'chest', at: [.08 * w, .09, .075 * d], r: [.082 * w, .058, .042 * d], c: col, m, k: .025 }, { b: 'chest', at: [-.08 * w, .09, .075 * d], r: [.082 * w, .058, .042 * d], c: col, m, k: .025 },
    { b: 'chest', at: [0, .2, -.025], to: [.15 * w, .165, -.02], r: .048, r2: .05, c: col, m, k: .05 }, { b: 'chest', at: [0, .2, -.025], to: [-.15 * w, .165, -.02], r: .048, r2: .05, c: col, m, k: .05 }, { b: 'neck', at: [0, -.08, -.005], to: [0, .09, .012], r: .058, r2: .047, c: col, m, k: .04 }];
}
function fingers(B, c, len, m = [.6, 0, 0, 0], claw = 0) {
  const o = []; for (const s of ['L', 'R']) for (let f = 0; f < 5; f++) { const th = f === 4, z = th ? .03 : -.03 + f * .02, a = th ? -.8 : -.12 + f * .08, x = s === 'L' ? -1 : 1; const g = new THREE.CapsuleGeometry(.0095, len * .5, 2, 5);
    const y0 = th ? -.035 : -.085; o.push(rigid(B, g, 'hand' + s, { at: [x * .006, y0 - len * .25, z - Math.sin(a) * len * .28], rot: [a, 0, x * .25], c, m })); o.push(rigid(B, g, 'hand' + s, { at: [x * .03, y0 - len * .66, z - Math.sin(a) * len * .7], rot: [a, 0, x * .6], c, m, sc: [.85, .85, .85] }));
    if (claw) o.push(rigid(B, cone(.0095, claw, 5), 'hand' + s, { at: [x * .048, y0 - len * .9, z - Math.sin(a) * len * .95], rot: [Math.PI + a, 0, x * .9], c: 0x15110f, m: [.35, .2, 0, 0] })); } return o;
}
function vampHead(B, c, { big = 1, eye = 0xff0a04, jaw = 1, ear = 1, m = [.55, 0, 0, 0] } = {}) {
  const k = .02, P = [{ b: 'head', at: [0, .095, -.012], r: [.076, .092, .094], c, m, k }, { b: 'head', at: [0, .045, .03], r: [.056, .075, .056], c, m, k }, { b: 'head', at: [-.045, .088, .072], to: [.045, .088, .072], r: .016, c, m, k: .025 },
    { b: 'head', at: [.046, .04, .052], r: [.017, .014, .024], c, m, k }, { b: 'head', at: [-.046, .04, .052], r: [.017, .014, .024], c, m, k }, { b: 'head', at: [0, .062, .082], to: [0, .036, .097], r: .009, r2: .013, c, m, k: .012 }, { b: 'neck', at: [0, .0, 0], to: [0, .1, .01], r: .05, r2: .046, c, m, k: .03 },
    { b: 'jaw', at: [.03, -.045 * jaw, .015], to: [.008, -.075 * jaw, .06], r: .015, r2: .013, c, m, k: .02 }, { b: 'jaw', at: [-.03, -.045 * jaw, .015], to: [-.008, -.075 * jaw, .06], r: .015, r2: .013, c, m, k: .02 },
    { b: 'head', at: [.031, .066, .092], r: [.02, .015, .018], sub: 1, k: .012 }, { b: 'head', at: [-.031, .066, .092], r: [.02, .015, .018], sub: 1, k: .012 }, { b: 'head', at: [0, -.022 * jaw, .09], r: [.028, .032 * jaw, .045], sub: 1, k: .01 }, { b: 'head', at: [.056, .01, .062], r: [.014, .03, .022], sub: 1, k: .02 }, { b: 'head', at: [-.056, .01, .062], r: [.014, .03, .022], sub: 1, k: .02 }];
  const o = [sculpt(B, P, .0085 * big)];
  for (const x of [1, -1]) { o.push(rigid(B, new THREE.SphereGeometry(.0095, 8, 6), 'head', { at: [x * .031, .066, .083], c: eye, m: [.3, 0, 1, 0] })); o.push(rigid(B, cone(.022, .1 * ear, 5), 'head', { at: [x * .068, .055, -.01], rot: [-.35, 0, -x * .75], sc: [.45, 1, 1], c, m })); }
  for (let i = 0; i < 9; i++) { const a = (i - 4) / 4, f = Math.abs(i - 4) === 2; o.push(rigid(B, cone(.0042, f ? .032 : .016, 4), 'head', { at: [a * .026, .009, .088 - a * a * .02], rot: [Math.PI, 0, 0], c: 0xb8ad90, m: [.35, 0, 0, 0] })); o.push(rigid(B, cone(.004, f ? .022 : .013, 4), 'jaw', { at: [a * .022, -.068 * jaw, .07 - a * a * .02], c: 0xb8ad90, m: [.35, 0, 0, 0] })); }
  return o;
}
const ribs = (y0, y1, a = .006) => (x, y, z) => y > y0 && y < y1 ? a * Math.sin((y - Math.abs(x) * .55) * 125) * smooth(y0, y0 + .05, y) * smooth(y1, y1 - .06, y) * smooth(.24, .16, Math.abs(x)) : 0;

const BP = { sh: .19, ua: .285, fa: .265, hw: .095, ul: .42, ll: .41 };
const KINDS = {
  hero() {
    const p = { ...BP, sh: .212 }, B = makeBones(p), L = [.55, 0, 0, 0], D = [.8, 0, 0, 0], S = [.6, .8, 0, 0], o = [];
    const body = [...torso(1.18, 1.24, LEATH, L), ...limbs(p, 1.3, LEATH, L, LEATHD)]; body.forEach(q => { if (/thigh/.test(q.b)) { q.c = PANT; q.m = D; } if (/shin|foot/.test(q.b)) { q.c = LEATHD; q.m = [.45, 0, 0, 0]; if (q.r > 0 && /shin/.test(q.b)) { q.r *= 1.15; q.r2 *= 1.35; } } });
    for (const s of ['L', 'R']) body.push({ b: 'shin' + s, at: [0, -.04, 0], to: [0, -.1, 0], r: .066, c: 0x4b3522, m: L, k: .01 }, { b: 'fore' + s, at: [0, -.06, 0], to: [0, -.21, 0], r: .053, r2: .043, c: 0x4a3220, m: L, k: .01 }, { b: 'shin' + s, at: [0, .02, .045], r: [.045, .065, .025], c: 0x3a3632, m: [.45, .6, 0, 0], k: .01 });
    body.push({ b: 'hips', at: [0, .06, 0], r: [.168, .035, .14], c: 0x231810, m: L, k: .008 }, { b: 'spine', at: [0, .09, .0], r: [.152, .025, .132], c: 0x231810, m: L, k: .008 }, { b: 'chest', at: [0, .16, 0], r: [.13, .06, .11], c: 0x191715, m: D, k: .03 });
    o.push(sculpt(B, body, .0145));
    o.push(sculpt(B, [{ b: 'head', at: [0, .085, .0], r: [.068, .1, .085], c: 0xa5826a, k: .02 }, { b: 'head', at: [0, .02, .035], r: [.05, .06, .05], c: 0x7e604d, k: .03 }, { b: 'head', at: [0, .06, .085], to: [0, .035, .1], r: .009, r2: .013, c: 0xa5826a, k: .01 }, { b: 'head', at: [-.04, .085, .075], to: [.04, .085, .075], r: .012, c: 0x6d5140, k: .02 }, { b: 'neck', at: [0, 0, 0], to: [0, .09, .01], r: .062, c: 0x191715, m: D }, { b: 'head', at: [.03, .066, .09], r: [.014, .009, .014], sub: 1, k: .01 }, { b: 'head', at: [-.03, .066, .09], r: [.014, .009, .014], sub: 1, k: .01 }], .009));
    o.push(sculpt(B, [{ b: 'head', at: [0, .088, .004], r: [.112, .142, .142], c: HOOD, m: D, k: .05 }, { b: 'head', at: [0, .2, .02], to: [0, .235, -.1], r: .055, r2: .028, c: HOOD, m: D, k: .08 }, { b: 'head', at: [0, .06, -.09], to: [0, -.08, -.1], r: .075, r2: .1, c: HOOD, m: D, k: .08 }, { b: 'neck', at: [.05, -.03, -.02], to: [.165, -.085, -.01], r: .085, r2: .05, c: HOOD, m: D, k: .07 }, { b: 'neck', at: [-.05, -.03, -.02], to: [-.165, -.085, -.01], r: .085, r2: .05, c: HOOD, m: D, k: .07 }, { b: 'neck', at: [0, -.06, -.07], r: [.17, .1, .085], c: HOOD, m: D, k: .07 }, { b: 'head', at: [0, .058, .15], r: [.064, .098, .1], sub: 1, k: .012 }, { b: 'head', at: [0, .075, .012], r: [.084, .114, .112], sub: 1, k: .01 }], .0115, (x, y, z) => .0025 * Math.sin(y * 52 + Math.abs(x) * 34)));
    const plate = [0, 1, 2].map(i => ({ b: 'armR', at: [-.018 - i * .012, .055 - i * .045, 0], r: [.092 - i * .004, .05, .1 - i * .004], c: 0x4c4b48, m: S, k: .012 })); o.push(sculpt(B, [...plate, { b: 'armR', at: [.03, -.06, 0], r: [.075, .09, .08], sub: 1, k: .01 }], .011));
    o.push(sculpt(B, [{ b: 'armL', at: [.012, .03, 0], r: [.074, .055, .082], c: 0x3b2a1c, m: L, k: .01 }], .013));
    o.push(cloth(B, { y: .06, rx: .178, rz: .155, len: .66, n: 7, from: .4, to: Math.PI * 2 - .4, c: 0x33241a, flare: .62, seed: 3, flutter: .6, jag: .16 }), cloth(B, { bone: 'chest', y: .19, rx: .2, rz: .145, len: .36, n: 7, from: 1.3, to: 5, c: 0x4a4230, flare: .28, seed: 8, legs: 0, flutter: .7, jag: .4 }));
    const strap = new THREE.TorusGeometry(.185, .014, 5, 28).scale(1, 1.25, .8); o.push(rigid(B, strap, 'chest', { at: [0, .0, 0], rot: [0, Math.PI / 2 * 0 + .0, .75], sc: [1, 1, 1], c: 0x6b5a38, m: L }));
    o.push(rigid(B, new THREE.BoxGeometry(.2, .2, .1, 2, 2, 2), 'hips', { at: [.2, .0, -.02], rot: [0, 1.35, .08], c: 0x5b5234, m: D })); o.push(rigid(B, new THREE.BoxGeometry(.21, .1, .11), 'hips', { at: [.205, .06, -.02], rot: [0, 1.35, .08], c: 0x4c442b, m: D }));
    for (const [x, y] of [[-.09, .12], [-.05, .13], [.1, .1], [-.12, .02]]) o.push(rigid(B, new THREE.BoxGeometry(.045, .07, .035), 'chest', { at: [x, y - .05, .118], rot: [-.15, 0, .15], c: 0x33261a, m: L })); for (const x of [-.05, 0, .05]) o.push(rigid(B, new THREE.CylinderGeometry(.011, .011, .055, 8), 'hips', { at: [x, .065, .142], c: x ? 0x8a1a12 : 0x9c7a3a, m: [.4, .3, 0, 0] }));
    o.push(...fingers(B, 0x1d1712, .07)); return { p, B, g: merge(o), h: 1.85 };
  },
  mara: () => ally(0x5a1f1b, 0x2a2624, 0x15100d, true), cole: () => ally(0x5d5f58, 0x2c2a26, 0x2a1d14, false),
  screamer() { return KINDS.thrall(true); },
  thrall(calling = false) {
    const p = { ...BP, sh: .17, neckZ: .02 }, B = makeBones(p), sk = calling ? 0xcfbbaa : 0x9d978d, m = [.55, 0, 0, 0], o = []; const T = [...torso(.9, .8, sk, m, .97).filter(q => !(q.b === 'chest' && q.at[2] > .04)), ...limbs(p, .9, sk, m, 0x6e3b34, 0x493328)];
    T.forEach(q => { if (/thigh|shin|foot/.test(q.b)) { q.c = 0x26262a; q.m = [.9, 0, 0, 0]; } }); T.push({ b: 'chest', at: [0, .05, -.02], r: [.172, .21, .122], c: calling ? 0x6f241f : 0x23262b, m: [.92, 0, 0, 0], k: .02 }, { b: 'chest', at: [0, .12, .13], r: [.035, .15, .035], sub: 1, k: .02 }); for (const s of ['L', 'R']) T.push({ b: 'arm' + s, at: [0, .01, 0], to: [0, -.24, 0], r: .064, r2: .056, c: calling ? 0x6f241f : 0x23262b, m: [.92, 0, 0, 0], k: .02 });
    o.push(sculpt(B, T, .021, ribs(1.1, 1.36, .004)), ...vampHead(B, calling ? 0xd9c5ae : 0xa8a298, { jaw: calling ? 1.65 : 1, ear: .55, big: 1.12, eye: calling ? 0xffdc5f : 0xea6336 }), ...fingers(B, 0x7c5a50, .085, m, .03)); o.push(cloth(B, { bone: 'hips', y: .09, rx: .142, rz: .115, len: .3, n: 10, c: calling ? 0x6f241f : 0x23262b, seed: 5, legs: .5, flare: .12, jag: .7 })); return { p, B, g: merge(o), h: 1.78 };
  },
  ripper() {
    const p = { ...BP, sh: .225, ua: .32, fa: .32, neckZ: .05, neck: .23 }, B = makeBones(p), sk = 0x77736c, m = [.5, 0, 0, 0], o = []; const T = [...torso(1.28, 1.25, sk, m, .82), ...limbs(p, 1.38, sk, m, 0x4a2622)]; T.push({ b: 'chest', at: [.1, .15, -.07], r: [.1, .09, .07], c: sk, m, k: .06 }, { b: 'chest', at: [-.1, .15, -.07], r: [.1, .09, .07], c: sk, m, k: .06 }); for (let i = 0; i < 3; i++) for (const x of [1, -1]) T.push({ b: 'spine', at: [x * .036, .13 - i * .055, .092], r: [.032, .024, .02], c: sk, m, k: .015 });
    o.push(sculpt(B, T, .0205, ribs(1.12, 1.33, .007)), ...vampHead(B, 0x858078, { jaw: 1.4, big: 1.04, eye: 0xf6a64a }), ...fingers(B, 0x4a2a26, .12, m, .06)); o.push(cloth(B, { y: .05, rx: .19, rz: .16, len: .55, n: 8, c: 0x1b1917, seed: 9 })); return { p, B, g: merge(o), h: 1.9 };
  },
  stalker() {
    const p = { ...BP, sh: .19, ua: .34, fa: .36, ul: .44, ll: .43, neckZ: .07, neck: .22 }, B = makeBones(p), sk = 0x57463f, m = [.42, 0, 0, 0], o = []; const T = [...torso(1.02, .95, sk, m, .72), ...limbs(p, .98, sk, m, 0x2e1b18)]; for (let i = 0; i < 7; i++) T.push({ b: i < 3 ? 'spine' : 'chest', at: [0, i < 3 ? .02 + i * .06 : -.02 + (i - 3) * .06, -.1 - (i > 2 ? .015 : 0)], r: [.014, .02, .03], c: 0x33201c, m, k: .015 });
    o.push(sculpt(B, T, .019, ribs(1.14, 1.4, .009)), ...vampHead(B, 0x6a554c, { jaw: 1.25, ear: 1.55, big: 1.06, eye: 0xa4d9e6 }), ...fingers(B, 0x2e1b18, .14, m, .075)); o.push(cloth(B, { y: .04, rx: .14, rz: .12, len: .38, n: 6, c: 0x17120f, seed: 14, jag: .6 })); return { p, B, g: merge(o), h: 1.85 };
  },
  knight: () => armored(false), warlord: () => armored(true),
  husk() { const p = BP, B = makeBones(p), c = 0x0c0d10; return { p, B, g: merge([sculpt(B, [...torso(1, 1, c, [1, 0, 0, 0]), ...limbs(p, 1.1, c, [1, 0, 0, 0]), { b: 'head', at: [0, .08, 0], r: [.08, .11, .09], c, m: [1, 0, 0, 0] }], .06), ...[1, -1].map(x => rigid(B, new THREE.OctahedronGeometry(.02), 'head', { at: [x * .035, .075, .09], c: 0xff1408, m: [.3, 0, 1.4, 0] }))]), h: 1.8 }; }
};
function ally(jacket, pants, hair, fem) {
  const p = fem ? { ...BP, sh: .165, hw: .09 } : { ...BP, sh: .205 }, B = makeBones(p), w = fem ? .9 : 1.15, L = [.6, 0, 0, 0], D = [.9, 0, 0, 0], sk = fem ? 0xb08b72 : 0x9a745c, o = []; const T = [...torso(w, fem ? .95 : 1.12, jacket, L, fem ? .88 : 1), ...limbs(p, fem ? .93 : 1.15, jacket, L, sk)]; T.forEach(q => { if (/thigh/.test(q.b)) { q.c = pants; q.m = D; } if (/shin|foot/.test(q.b)) { q.c = 0x1f1813; q.m = L; if (q.r > 0) q.r2 *= 1.4; } if (/fore/.test(q.b)) q.c = jacket; });
  T.push({ b: 'chest', at: [0, .0, .0], r: [.165 * w, .13, .14], c: 0x242824, m: D, k: .012 }, { b: 'hips', at: [0, .055, 0], r: [.155 * w, .03, .13], c: 0x17120d, m: L, k: .008 }); o.push(sculpt(B, T, .015));
  const h = [{ b: 'head', at: [0, .088, 0], r: [.068, .1, .086], c: sk, k: .02 }, { b: 'head', at: [0, .015, .035], r: [.044, .052, .048], c: fem ? sk : 0x3a291e, k: .03 }, { b: 'head', at: [0, .06, .085], to: [0, .035, .097], r: .008, r2: .012, c: sk, k: .01 }, { b: 'neck', at: [0, -.03, 0], to: [0, .09, .01], r: .05, c: sk }, { b: 'head', at: [.03, .066, .09], r: [.014, .009, .014], sub: 1, k: .01 }, { b: 'head', at: [-.03, .066, .09], r: [.014, .009, .014], sub: 1, k: .01 }]; o.push(sculpt(B, h, .0095));
  o.push(sculpt(B, [{ b: 'head', at: [0, .115, -.022], r: [.079, .098, .095], c: hair, m: [.65, 0, 0, 0], k: .03 }, ...(fem ? [{ b: 'head', at: [0, .06, -.075], to: [0, -.07, -.075], r: .066, r2: .035, c: hair, m: [.65, 0, 0, 0], k: .04 }] : []), { b: 'head', at: [0, .045, .1], r: [.068, .085, .085], sub: 1, k: .02 }], .011, (x, y, z) => .004 * Math.sin(x * 160 + z * 60)));
  for (const x of [1, -1]) o.push(rigid(B, new THREE.SphereGeometry(.009, 6, 5), 'head', { at: [x * .03, .066, .078], c: 0x1a1210, m: [.1, 0, 0, 0] })); o.push(...fingers(B, 0x1c1815, .07)); return { p, B, g: merge(o), h: 1.75 };
}
function armored(boss) {
  const p = { ...BP, sh: .235, ua: .3, fa: .29, neck: .24 }, B = makeBones(p), S = [.42, .92, 0, 0], c = boss ? 0x3a322c : 0x3b3c3f, sk = boss ? 0xc4bcae : 0x7b766f, o = []; const lame = (x, y) => -.007 * (((y * 17 + Math.abs(x) * 5) % 1 + 1) % 1);
  o.push(sculpt(B, [...torso(1.36, 1.42, c, S, .95), ...limbs(p, 1.42, c, S)], boss ? .015 : .0175, lame));
  for (const s of ['L', 'R']) { const x = s === 'L' ? 1 : -1; o.push(sculpt(B, [0, 1, 2, 3].map(i => ({ b: 'arm' + s, at: [x * (.0 + i * .014), .085 - i * .055, 0], r: [.125 - i * .008, .05, .125 - i * .006], c, m: S, k: .004 })), .014)); for (let i = 0; i < 8; i++) { const a = i / 7 * Math.PI - Math.PI / 2; o.push(rigid(B, cone(.017, boss ? .2 : .11, 5), 'arm' + s, { at: [x * (.04 + .05 * Math.cos(a)), .1 - (i % 2) * .05, Math.sin(a) * .09], rot: [Math.sin(a) * .9, 0, -x * (.35 + .5 * Math.cos(a))], c, m: S })); } for (let i = 0; i < 4; i++) o.push(rigid(B, cone(.012, .08, 4), 'fore' + s, { at: [x * .04, -.05 - i * .055, -.02], rot: [-.3, 0, -x * 1.1], c, m: S })); o.push(rigid(B, cone(.03, .13, 5), 'shin' + s, { at: [0, -.02, .05], rot: [.7, 0, 0], c, m: S })); }
  if (boss) { o.push(...vampHead(B, sk, { jaw: 1.5, ear: 1.1, eye: 0xff5a14 })); for (const [x, r, l] of [[.06, -.3, .26], [-.06, .3, .26], [.1, -.7, .2], [-.1, .7, .2], [0, 0, .2]]) o.push(rigid(B, cone(.028, l, 5), 'head', { at: [x, .15, -.05], rot: [-.25, 0, r], c, m: S })); o.push(cloth(B, { bone: 'head', y: .14, rx: .085, rz: .1, len: .5, n: 6, from: 1.4, to: 4.9, c: 0xb9b2a6, legs: 0, seed: 4, flutter: .7 })); for (const x of [1, -1]) o.push(rigid(B, cone(.05, .42, 5), 'chest', { at: [x * .13, .2, -.12], rot: [-.5, 0, -x * .35], c, m: S })); }
  else { o.push(...vampHead(B, sk, { jaw: 1.2 })); o.push(sculpt(B, [{ b: 'head', at: [0, .1, -.018], r: [.09, .112, .108], c, m: S, k: .02 }, { b: 'head', at: [0, .02, .1], r: [.075, .1, .08], sub: 1, k: .01 }, { b: 'head', at: [0, .09, -.01], r: [.074, .092, .092], sub: 1, k: .005 }], .011), rigid(B, cone(.018, .13, 4), 'head', { at: [0, .2, -.01], sc: [.6, 1, 2.2], c, m: S })); }
  o.push(sculpt(B, [{ b: 'neck', at: [0, -.05, -.05], r: [.13, .08, .09], c: 0x171210, m: [1, 0, 0, 0] }], .02, (x, y, z) => .012 * noise2(x * 60 + 9, y * 60 + z * 40 + 9)));
  o.push(cloth(B, { y: .05, rx: .2, rz: .17, len: .82, n: 10, c: 0x2a0d0b, seed: 21, flare: .35 }), cloth(B, { bone: 'chest', y: .14, rx: .22, rz: .17, len: 1.15, n: 7, from: 1.9, to: 4.4, c: 0x1a0f0e, seed: 31, legs: 0, flare: .7, flutter: 1.6 })); o.push(...fingers(B, c, .11, S, .07)); return { p, B, g: merge(o), h: 1.95 };
}
const cache = {};
export const KIND_NAMES = Object.keys(KINDS);
export function kind(k) {
  if (!cache[k]) {
    const model = KINDS[k]();
    const detail = characterDetails(model.B, k);
    if (detail.length) {
      const body = model.g;
      model.g = merge([body, ...detail]);
      body.dispose();
      detail.forEach(part => part.dispose());
    }
    cache[k] = model;
  }
  return cache[k];
}

/* ---------- weapons ---------- */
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

/* ---------- animation ---------- */
const mir = o => { const r = {}; for (const k in o) { const s = k.at(-1), b = k.slice(0, -1), n = s === 'L' ? b + 'R' : s === 'R' ? b + 'L' : k; r[n === k ? k : n] = [o[k][0], -(o[k][1] || 0), -(o[k][2] || 0)]; } return r; };
const T = (dur, hit, keys, x = {}) => ({ dur, hit, keys, ...x }), mirT = t => ({ ...t, keys: t.keys.map(([a, p]) => [a, mir(p)]) });
const s1 = T(.52, [.24], [[0, { spine: [0, 0, 0], chest: [0, 0, 0], armR: [-.5, 0, -.3], foreR: [-.8, 0, 0], handR: [0, 0, 0], armL: [-.2, 0, .4], foreL: [-.9, 0, 0] }], [.15, { spine: [-.1, -.45, 0], chest: [-.1, -.6, 0], armR: [-2.2, 0, -.8], foreR: [-1.4, 0, 0], handR: [-.5, 0, 0] }], [.27, { spine: [.2, .4, 0], chest: [.25, .6, 0], armR: [-.9, 0, .55], foreR: [-.15, 0, 0], handR: [.5, 0, 0], armL: [.4, 0, .6], foreL: [-1.1, 0, 0] }], [.4, { spine: [.2, .45, 0], chest: [.25, .65, 0], armR: [-.5, 0, .5], foreR: [-.3, 0, 0], handR: [.6, 0, 0] }], [.52, { spine: [0, 0, 0], chest: [0, 0, 0], armR: [-.4, 0, -.2], foreR: [-.8, 0, 0], handR: [.3, 0, 0], armL: [-.2, 0, .3], foreL: [-.8, 0, 0] }]], { push: 3.4 });
export const TRACKS = {
  slash1: s1, slash2: mirT(s1),
  slash3: T(.68, [.3], [[0, { spine: [0, 0, 0], chest: [0, 0, 0], armR: [-.6, 0, -.3], foreR: [-1, 0, 0], armL: [-.6, 0, .3], foreL: [-1, 0, 0] }], [.18, { spine: [-.15, 0, 0], chest: [-.25, 0, 0], armR: [-1.6, 0, -1.3], foreR: [-1.2, 0, 0], armL: [-1.6, 0, 1.3], foreL: [-1.2, 0, 0], handR: [-.3, 0, 0], handL: [-.3, 0, 0] }], [.33, { spine: [.35, 0, 0], chest: [.35, 0, 0], armR: [-1.1, 0, .75], foreR: [-.1, 0, 0], armL: [-1.1, 0, -.75], foreL: [-.1, 0, 0], handR: [.5, 0, 0], handL: [.5, 0, 0] }], [.68, { spine: [0, 0, 0], chest: [0, 0, 0], armR: [-.4, 0, -.2], foreR: [-.8, 0, 0], armL: [-.4, 0, .2], foreL: [-.8, 0, 0] }]], { push: 4.6 }),
  heavy: T(.95, [.52], [[0, { spine: [0, 0, 0], chest: [0, 0, 0], armR: [-.6, 0, 0], foreR: [-1, 0, 0], armL: [-.6, 0, 0], foreL: [-1, 0, 0] }], [.34, { spine: [-.3, 0, 0], chest: [-.4, 0, 0], armR: [-3, 0, -.2], foreR: [-1.1, 0, 0], armL: [-3, 0, .2], foreL: [-1.1, 0, 0], handR: [-.6, 0, 0], handL: [-.6, 0, 0] }], [.55, { spine: [.55, 0, 0], chest: [.6, 0, 0], armR: [-.85, 0, .1], foreR: [-.1, 0, 0], armL: [-.85, 0, -.1], foreL: [-.1, 0, 0], handR: [.4, 0, 0], handL: [.4, 0, 0] }], [.72, { spine: [.55, 0, 0], chest: [.6, 0, 0], armR: [-.7, 0, .1], armL: [-.7, 0, -.1] }], [.95, { spine: [0, 0, 0], chest: [0, 0, 0], armR: [-.4, 0, -.2], foreR: [-.8, 0, 0], armL: [-.4, 0, .2], foreL: [-.8, 0, 0] }]], { push: 4 }),
  exec: T(1.15, [.28, .72], [[0, { chest: [0, 0, 0], armR: [-.6, 0, 0], foreR: [-1, 0, 0], armL: [-.6, 0, 0], foreL: [-1, 0, 0] }], [.16, { chest: [-.2, -.6, 0], armR: [-1.4, 0, -1.1], foreR: [-1.3, 0, 0] }], [.3, { chest: [.3, .6, 0], armR: [-1.2, 0, .6], foreR: [-.2, 0, 0], armL: [-1.2, 0, .8], foreL: [-1.2, 0, 0] }], [.55, { chest: [-.4, .2, 0], armL: [-2.9, 0, .2], foreL: [-1, 0, 0], armR: [-.4, 0, .2] }], [.75, { chest: [.7, -.3, 0], armL: [-.8, 0, -.4], foreL: [-.1, 0, 0] }], [1.15, { chest: [0, 0, 0], armR: [-.4, 0, -.2], foreR: [-.8, 0, 0], armL: [-.4, 0, .2], foreL: [-.8, 0, 0] }]]),
  parry: T(.42, [.05], [[0, { chest: [0, 0, 0], armR: [-1, 0, .2], foreR: [-1.4, 0, 0], armL: [-1, 0, -.2], foreL: [-1.4, 0, 0] }], [.1, { chest: [-.1, 0, 0], armR: [-1.5, 0, .5], foreR: [-1.1, 0, .3], armL: [-1.5, 0, -.5], foreL: [-1.1, 0, -.3] }], [.42, { chest: [0, 0, 0], armR: [-.4, 0, -.2], foreR: [-.8, 0, 0], armL: [-.4, 0, .2], foreL: [-.8, 0, 0] }]]),
  throwIt: T(.6, [.3], [[0, { chest: [0, 0, 0], armR: [-.5, 0, -.3], foreR: [-1, 0, 0] }], [.2, { chest: [-.1, -.6, 0], armR: [-2.4, 0, -.7], foreR: [-1.7, 0, 0] }], [.34, { chest: [.2, .5, 0], armR: [-1.5, 0, .2], foreR: [-.1, 0, 0] }], [.6, { chest: [0, 0, 0], armR: [-.4, 0, -.2], foreR: [-.8, 0, 0] }]]),
  use: T(1.1, [.9], [[0, { chest: [.1, 0, 0], armR: [-.8, 0, .3], foreR: [-1.5, 0, 0], armL: [-.8, 0, -.3], foreL: [-1.5, 0, 0] }], [.5, { chest: [.35, .1, 0], head: [.4, 0, 0], armR: [-.9, 0, .5], foreR: [-1.3, 0, 0], armL: [-.7, 0, -.2], foreL: [-1.6, 0, 0] }], [1.1, { chest: [.1, 0, 0], armR: [-.5, 0, .1], foreR: [-1, 0, 0], armL: [-.5, 0, -.1], foreL: [-1, 0, 0] }]]),
  hit: T(.4, [], [[0, { spine: [-.35, .25, 0], chest: [-.4, .3, 0], head: [.3, 0, .2] }], [.4, { spine: [0, 0, 0], chest: [0, 0, 0], head: [0, 0, 0] }]]),
  clawR: T(1, [.52], [[0, { chest: [.2, 0, 0], armR: [-.6, 0, -.3], foreR: [-.9, 0, 0] }], [.36, { spine: [-.1, -.4, 0], chest: [-.2, -.6, 0], armR: [-2.3, 0, -1], foreR: [-1.2, 0, 0], jaw: [.5, 0, 0], head: [-.3, .3, 0] }], [.54, { spine: [.3, .4, 0], chest: [.4, .6, 0], armR: [-.9, 0, .6], foreR: [-.1, 0, 0], jaw: [.2, 0, 0], head: [-.2, -.3, 0] }], [1, { spine: [.1, 0, 0], chest: [.2, 0, 0], armR: [-.6, 0, -.2], foreR: [-.8, 0, 0], head: [0, 0, 0] }]], { push: 3 }),
  lunge: T(1.1, [.55], [[0, { chest: [.3, 0, 0], armR: [-.6, 0, -.3], armL: [-.6, 0, .3], foreR: [-1, 0, 0], foreL: [-1, 0, 0] }], [.38, { spine: [.3, 0, 0], chest: [-.4, 0, 0], armR: [.7, 0, -.9], armL: [.7, 0, .9], foreR: [-1.3, 0, 0], foreL: [-1.3, 0, 0], jaw: [.6, 0, 0], head: [-.4, 0, 0] }], [.58, { spine: [.5, 0, 0], chest: [.4, 0, 0], armR: [-1.6, 0, .25], armL: [-1.6, 0, -.25], foreR: [-.3, 0, 0], foreL: [-.3, 0, 0], head: [-.7, 0, 0] }], [1.1, { spine: [.2, 0, 0], chest: [.2, 0, 0], armR: [-.6, 0, -.3], armL: [-.6, 0, .3], foreR: [-.9, 0, 0], foreL: [-.9, 0, 0], head: [0, 0, 0], jaw: [.1, 0, 0] }]], { push: 8.5 }),
  sweep: T(1.7, [.95], [[0, { chest: [.05, 0, 0], armR: [-.3, 0, -.3], foreR: [-.5, 0, 0] }], [.7, { spine: [0, -.5, 0], chest: [-.1, -.8, 0], armR: [-1.5, 0, -1.4], foreR: [-.9, 0, 0], head: [0, .9, 0], jaw: [.4, 0, 0] }], [.98, { spine: [.2, .5, 0], chest: [.2, .8, 0], armR: [-1.3, 0, .6], foreR: [-.1, 0, 0], head: [0, -.8, 0] }], [1.2, { spine: [.2, .5, 0], chest: [.2, .8, 0], armR: [-.9, 0, .6] }], [1.7, { spine: [0, 0, 0], chest: [.05, 0, 0], armR: [-.3, 0, -.3], foreR: [-.5, 0, 0], head: [0, 0, 0] }]], { push: 3.6 }),
  slam: T(2.1, [1.15], [[0, { chest: [.05, 0, 0], armR: [-.3, 0, -.3], armL: [-.3, 0, .3], foreR: [-.5, 0, 0], foreL: [-.5, 0, 0] }], [.85, { spine: [-.3, 0, 0], chest: [-.4, 0, 0], armR: [-2.9, 0, -.3], armL: [-2.9, 0, .3], foreR: [-.8, 0, 0], foreL: [-.8, 0, 0], head: [-.3, 0, 0], jaw: [.7, 0, 0] }], [1.17, { spine: [.7, 0, 0], chest: [.6, 0, 0], armR: [-.9, 0, .1], armL: [-.9, 0, -.1], foreR: [-.1, 0, 0], foreL: [-.1, 0, 0], head: [-.6, 0, 0] }], [1.55, { spine: [.7, 0, 0], chest: [.6, 0, 0], armR: [-.9, 0, .1], armL: [-.9, 0, -.1] }], [2.1, { spine: [0, 0, 0], chest: [.05, 0, 0], armR: [-.3, 0, -.3], armL: [-.3, 0, .3], foreR: [-.5, 0, 0], foreL: [-.5, 0, 0], head: [0, 0, 0], jaw: [0, 0, 0] }]]),
  roar: T(2, [.5], [[0, { chest: [.1, 0, 0], armR: [-.3, 0, -.3], armL: [-.3, 0, .3] }], [.5, { spine: [-.2, 0, 0], chest: [-.45, 0, 0], armR: [.3, 0, -1.1], armL: [.3, 0, 1.1], foreR: [-.9, 0, 0], foreL: [-.9, 0, 0], head: [-.4, 0, 0], jaw: [.8, 0, 0] }], [1.5, { spine: [-.2, 0, 0], chest: [-.4, .1, 0], armR: [.3, 0, -1.1], armL: [.3, 0, 1.1], head: [-.35, .1, 0], jaw: [.7, 0, 0] }], [2, { spine: [0, 0, 0], chest: [.1, 0, 0], armR: [-.3, 0, -.3], armL: [-.3, 0, .3], foreR: [-.6, 0, 0], foreL: [-.6, 0, 0], head: [0, 0, 0], jaw: [0, 0, 0] }]])
};
TRACKS.clawL = mirT(TRACKS.clawR); TRACKS.sweepL = mirT(TRACKS.sweep);
const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _m = new THREE.Matrix4(), _a = V(), _b = V(), _c = V(), _d = V(), _e = V(), _f = V();
const N = 18 * 3;
// One soft contact footprint per actor, shared across rigs and shadow presets.
let contact;
function contactShadow() {
  if (!contact) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 64;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createRadialGradient(32,32,0,32,32,32);
    gradient.addColorStop(0,'rgba(0,0,0,.82)');
    gradient.addColorStop(.46,'rgba(0,0,0,.44)');
    gradient.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0,0,64,64);
    contact = new THREE.Mesh(new THREE.PlaneGeometry(1.45,1.1).rotateX(-Math.PI/2),
      new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(canvas),transparent:true,depthWrite:false}));
    contact.position.y = .016;
  }
  return contact.clone();
}
export class Character {
  constructor(k, scale = 1) {
    const K = kind(k); this.kind = k; this.scale = scale; this.K = K; this.h = K.h * scale;
    this.bones = makeBones(K.p); const inv = K.B.map(b => b.matrixWorld.clone().invert()); this.root = new THREE.Group(); this.body = new THREE.Group(); this.contact = contactShadow(); this.root.add(this.body,this.contact); this.root.scale.setScalar(scale);
    this.mat = charMaterial(k === 'warlord' ? 1.2 : 0); this.u = this.mat.userData.u; this.mesh = new THREE.SkinnedMesh(K.g, this.mat); this.mesh.castShadow = true; this.mesh.customDepthMaterial = characterDepth; this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; this.body.add(this.bones[0]); this.body.add(this.mesh);
    this.mesh.bind(new THREE.Skeleton(this.bones, inv), new THREE.Matrix4()); this.b = Object.fromEntries(BN.map((n, i) => [n, this.bones[i]]));
    this.cur = new Float32Array(N); this.tgt = new Float32Array(N); this.ph = Math.random() * 6; this.hy = 0; this.act = null; this.lean = 0; this.fall = 0; this.fallDir = 1; this.t = Math.random() * 10; this.aimW = 0; this.style = k; this.drop = 0;
  }
  play(n, o = {}) { this.act = { tr: TRACKS[n], n, t: 0, sp: o.speed || 1, hits: 0 }; return this.act; }
  set(n, x, y = 0, z = 0) { const i = BI[n] * 3; this.tgt[i] = x; this.tgt[i + 1] = y; this.tgt[i + 2] = z; }
  update(dt, s) { // s: speed, rel (move dir relative to facing), crouch, aim, pitch, cling, down
    const c = this, p = c.K.p; c.t += dt; const sp = s.speed || 0, run = clamp((sp / c.scale - 1.4) / 3.6), go = clamp(sp / (.9 * c.scale)), cr = c.cr = damp(c.cr || 0, s.crouch || 0, 9, dt), aim = s.aim ? 1 : 0; c.aimW = damp(c.aimW, aim, 14, dt);
    const stride = lerp(1.25, 2.7, run) * c.scale; const pp = c.ph; c.ph += sp * dt / stride * Math.PI * 2; c.step = Math.floor(c.ph / Math.PI) !== Math.floor(pp / Math.PI) && go > .3;
    const A = go * lerp(.42, .85, run) * (1 - cr * .25), f = Math.cos(s.rel || 0), sd = Math.sin(s.rel || 0), S = Math.sin(c.ph), C = Math.cos(c.ph), kn = go * lerp(.75, 1.5, run), br = Math.sin(c.t * 1.7) * .025;
    this.contact.visible = !s.air && this.root.position.y < .12 && !s.dead;
    c.tgt.fill(0); const und = !['hero', 'mara', 'cole'].includes(c.style), st = c.style;
    const hunch = st === 'screamer' ? .18 : st === 'thrall' ? .28 : st === 'ripper' ? .42 : st === 'stalker' ? .62 : .04, bend = (st === 'ripper' ? .35 : st === 'stalker' ? .6 : st === 'thrall' ? .15 : .06) + run * .12 + cr * 1.05;
    for (const [q, z, SS, CC] of [['L', 1, S, C], ['R', -1, -S, -C]]) { const th = -SS * A * f - bend * (q === 'L' ? 1.08 : .92) - (cr > .5 && go < .1 ? (q === 'L' ? .35 : -.15) : 0); const sh = kn * Math.max(0, CC * (f < -.3 ? -1 : 1)) + bend * 1.75 + (cr > .5 && go < .1 && q === 'R' ? .35 : 0); c.set('thigh' + q, th, 0, SS * A * sd * .8 + z * (.07 + (und ? .06 : .03) + cr * .12)); c.set('shin' + q, sh, 0, 0); c.set('foot' + q, clamp(-(th + sh), -.7, .5) + Math.max(0, -SS) * go * .3, 0, 0); }
    const tw = S * go * lerp(.1, .24, run) * f; c.set('hips', run * .12, -tw * .6, 0); c.set('spine', hunch * .5 + run * .12 * f + cr * .3 + br, tw * .8, 0); c.set('chest', hunch * .5 + run * .08 + cr * .2 + br, tw * .8, 0); c.set('neck', -hunch * .4 - cr * .22, 0, 0); c.set('head', -hunch * .45 - run * .15 - cr * .22, clamp(s.look || 0, -.9, .9), st === 'thrall' ? Math.sin(c.t * .9) * .18 : 0);
    if (und) { const re = s.alert ? 1 : 0; c.set('jaw', .12 + re * .22 + Math.sin(c.t * 5) * .04); const w = st === 'knight' || st === 'warlord' ? .4 : .22; c.set('armL', S * A * .6 - re * (st === 'thrall' ? 1.1 : .55) + Math.sin(c.t * 1.3) * .06, 0, w + (st === 'ripper' ? .3 : 0)); c.set('armR', -S * A * .6 - re * (st === 'thrall' ? .9 : .55) + Math.cos(c.t * 1.1) * .06, 0, -w - (st === 'ripper' ? .3 : 0)); c.set('foreL', -.35 - re * .5 - run * .3, 0, 0); c.set('foreR', -.35 - re * .4 - run * .3, 0, 0); c.set('handL', -.35, 0, 0); c.set('handR', -.35, 0, 0); }
    else { const ar = lerp(.55, .95, run); c.set('armL', S * A * ar + .08 - cr * .3, 0, .2 + run * .1); c.set('armR', -S * A * ar + .08 - cr * .3, 0, -.2 - run * .1); c.set('foreL', -.3 - run * 1.05 - cr * .5, 0, 0); c.set('foreR', -.3 - run * 1.05 - cr * .5, 0, 0); c.set('handL', .75 - run * .3, 0, 0); c.set('handR', .75 - run * .3, 0, 0); }
    if (aim) { const pt = s.pitch || 0; c.set('spine', .06 - pt * .35 + cr * .15, -.18, 0); c.set('chest', .05 - pt * .45 + cr * .1, -.32, 0); c.set('neck', 0, .2, 0); c.set('head', .08 - pt * .15 - cr * .2, .28, -.12); }
    if (s.torch && !aim) { c.set('armL', -.75, 0, .1); c.set('foreL', -.75, 0, 0); c.set('handL', 0, 0, 0); }
    if (s.cling) { c.set('armL', -2.6, 0, .9); c.set('armR', -1.7, 0, -1.1); c.set('foreL', -.8, 0, 0); c.set('foreR', -1.1, 0, 0); c.set('thighL', -1.4, 0, .9); c.set('thighR', -.8, 0, -.9); c.set('shinL', 1.7, 0, 0); c.set('shinR', 1.4, 0, 0); c.set('neck', -.6, 0, 0); c.set('head', -.7, Math.sin(c.t) * .5, 0); }
    if (s.air) { c.set('armL', -1.5, 0, .7); c.set('armR', -1.9, 0, -.7); c.set('thighL', -1.2, 0, .2); c.set('thighR', -.3, 0, -.2); c.set('shinL', 1.5, 0, 0); c.set('shinR', 1, 0, 0); c.set('jaw', .7, 0, 0); }
    if (s.down) { c.set('thighL', -1.5, 0, .2); c.set('shinL', 1.6, 0, 0); c.set('thighR', -.1, 0, -.2); c.set('shinR', 1.7, 0, 0); c.set('spine', .5, 0, 0); c.set('chest', .4, 0, 0); c.set('head', .5, 0, 0); }
    if (s.roll > 0) { c.set('spine', .8); c.set('chest', .7); c.set('head', .7); for (const [q, z] of [['L', 1], ['R', -1]]) { c.set('thigh' + q, -2, 0, z * .1); c.set('shin' + q, 2.1); c.set('arm' + q, -1.2, 0, 0); c.set('fore' + q, -1.6); } }
    if (s.stag) { const w = Math.sin(c.t * 6) * .1; c.set('spine', .45, w, w); c.set('chest', .35, w, 0); c.set('head', .5, 0, w * 2); c.set('armL', .15, 0, .25); c.set('armR', .15, 0, -.25); }
    if (c.act) { const a = c.act; a.t += dt * a.sp; const tr = a.tr; for (const n in tr.map || (tr.map = mapT(tr))) { const ks = tr.map[n]; let k0 = ks[0], k1 = ks[0]; for (const k of ks) { if (k[0] <= a.t) k0 = k; else { k1 = k; break; } k1 = k; } const u = k1[0] > k0[0] ? smooth(k0[0], k1[0], a.t) : 1; c.set(n, lerp(k0[1][0], k1[1][0], u), lerp(k0[1][1] || 0, k1[1][1] || 0, u), lerp(k0[1][2] || 0, k1[1][2] || 0, u)); } if (a.t >= tr.dur) c.act = null; }
    const r = 1 - Math.exp(-(c.act ? 28 : s.roll ? 22 : 13) * dt); for (let i = 0; i < N; i++) c.cur[i] += (c.tgt[i] - c.cur[i]) * r;
    for (let i = 0; i < 18; i++) c.bones[i].rotation.set(c.cur[i * 3], c.cur[i * 3 + 1], c.cur[i * 3 + 2]);
    // plant the feet: lower the hips until the longer leg reaches the ground
    const L = q => { const a = c.cur[BI['thigh' + q] * 3], b = c.cur[BI['shin' + q] * 3]; return p.ul * Math.cos(a) + p.ll * Math.cos(a + b); }; const len = Math.max(L('L'), L('R')); c.bones[0].position.y = len + .1 + (s.cling || s.air ? .2 : 0);
    c.fall = damp(c.fall, s.dead ? 1 : 0, s.dead ? 5 : 8, dt); c.body.rotation.x = -c.fall * 1.5 * c.fallDir + (s.rollA || 0) + (s.air ? .5 : 0) + (s.cling ? -.2 : 0); c.body.position.y = c.fall * .12 + (s.rollA ? .1 + .28 * Math.sin((s.roll || 0) * Math.PI) : 0); if (s.rollA) { const a = s.rollA, h = .5; c.body.position.y += h - h * Math.cos(a); c.body.position.z = -h * Math.sin(a); } else c.body.position.z = damp(c.body.position.z, 0, 12, dt);
  }
  // Two-bone arm IK toward a world point
  ik(s, target, pole, w = 1) {
    const U = this.b['arm' + s], F = this.b['fore' + s], H = this.b['hand' + s], P = this.K.p, sc = this.scale, l1 = P.ua * sc, l2 = (P.fa + .06) * sc; const S = _a.setFromMatrixPosition(U.matrixWorld), D = _b.copy(target).sub(S); let d = clamp(D.length(), .12, l1 + l2 - .005); D.normalize(); const ca = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), sa = Math.sqrt(1 - ca * ca);
    const po = _c.copy(pole).addScaledVector(D, -pole.dot(D)).normalize(), E = _d.copy(S).addScaledVector(D, ca * l1).addScaledVector(po, sa * l1);
    const orient = (bone, from, to) => { const y = _e.copy(from).sub(to).normalize(), z = _f.copy(po).negate(); z.addScaledVector(y, -z.dot(y)).normalize(); const x = V().crossVectors(y, z); _m.makeBasis(x, y, z); _q.setFromRotationMatrix(_m); bone.parent.getWorldQuaternion(_q2); bone.quaternion.slerp(_q2.invert().multiply(_q), w); bone.updateMatrixWorld(true); };
    const T2 = V().copy(S).addScaledVector(D, d); orient(U, S, E); orient(F, E, T2); H.quaternion.slerp(_q.identity(), w); H.updateMatrixWorld(true);
  }
  world(n, v = V()) { return v.setFromMatrixPosition(this.b[n].matrixWorld); }
  dispose() { this.mat.dispose(); this.mesh.skeleton.dispose(); }
}
function mapT(tr) { const m = {}; for (const [t, p] of tr.keys) for (const n in p) (m[n] ||= []).push([t, p[n]]); return m; }
// Freeze a posed character into plain geometry (corpses, distant hordes)
export function bake(k, pose, scale = 1) {
  const c = new Character(k, scale); pose(c); c.root.updateMatrixWorld(true); const g = c.K.g, p = g.attributes.position, o = new Float32Array(p.count * 3), v = V(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); c.mesh.applyBoneTransform(i, v); v.applyMatrix4(c.mesh.matrixWorld); o.set([v.x, v.y, v.z], i * 3); }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(o, 3)); G.setAttribute('color', g.attributes.color); const am = g.attributes.aMat.clone(); for (let i = 0; i < am.count; i++) am.setW(i, 0); G.setAttribute('aMat', am); G.setIndex(g.index); G.computeVertexNormals(); c.dispose(); return G;
}
