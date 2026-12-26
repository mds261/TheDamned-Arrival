// Sculpted, skinned characters: material, rig, procedural gait, secondary motion and layered attack poses.
import * as THREE from 'three';
import { V, clamp, lerp, damp, smooth } from './util.js';
import { actor, tex } from './actor-assets.js';
import { TRACKS } from './tracks.js';
export { TRACKS };
export { makeAxe, makeGun, makeCleaver } from './arms.js';

/* ---------- rig (must match tools/actors/lib.mjs) ---------- */
const S2 = (f) => ['L', 'R'].flatMap(f);
const RIG = [['hips', null], ['spine', 'hips'], ['chest', 'spine'], ['neck', 'chest'], ['head', 'neck'], ['jaw', 'head'],
  ...S2((s) => [['clav' + s, 'chest'], ['arm' + s, 'clav' + s], ['fore' + s, 'arm' + s], ['hand' + s, 'fore' + s]]),
  ...S2((s) => [['thigh' + s, 'hips'], ['shin' + s, 'thigh' + s], ['foot' + s, 'shin' + s], ['toe' + s, 'foot' + s]]),
  ...S2((s) => [1, 2, 3, 4, 5].flatMap((f) => [[`f${f}a${s}`, 'hand' + s], [`f${f}b${s}`, `f${f}a${s}`]])),
  ...['F', 'B', 'L', 'R'].flatMap((q) => [['sk' + q + '0', 'hips'], ['sk' + q + '1', 'sk' + q + '0']]), ['cp0', 'chest'], ['cp1', 'cp0'], ['cp2', 'cp1']];
const BI = Object.fromEntries(RIG.map(([n], i) => [n, i])), NB = RIG.length, NF = NB * 3;

/* ---------- material ---------- */
export const charUni = { uT: { value: 0 }, uWet: { value: 1 } };
const windVS = 'transformed+=vec3(sin(uT*3.1+position.y*9.+position.x*5.),0.,cos(uT*2.4+position.y*8.+position.x*7.))*mod(floor(aMat.x*255.+.5),24.)/15.*.022;';
const depthMat = new THREE.MeshDepthMaterial();
depthMat.onBeforeCompile = (s) => { s.uniforms.uT = charUni.uT; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aMat; uniform float uT;').replace('#include <begin_vertex>', '#include <begin_vertex>\n' + windVS); };
export function charMaterial(glow = 0, skin = 'vamp') {
  const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 }), u = { uDis: { value: 0 }, uGlow: { value: glow }, uFlash: { value: new THREE.Color(0, 0, 0) }, uEye: { value: skin === 'vamp' ? 1 : 0 }, uIris: { value: new THREE.Color(skin === 'vamp' ? 0xff2408 : 0x4a6a78) }, uGore: { value: 0 }, uStone: { value: 0 } };
  m.userData.u = u;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, charUni, u, { uDet: { value: tex.detail }, uSkC: { value: tex[skin + '_c'] }, uSkH: { value: tex[skin + '_h'] } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aMat,aCol; varying vec4 vMat,vCol; varying vec3 vB,vBN; varying vec2 vSk; varying float vLay; uniform float uT;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvMat=aMat; vCol=aCol; vB=position; vBN=normal; vSk=uv; vLay=floor(floor(aMat.x*255.+.5)/24.); ' + windVS);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec4 vMat,vCol; varying vec3 vB,vBN; varying vec2 vSk; varying float vLay; uniform mediump sampler2DArray uDet; uniform sampler2D uSkC,uSkH; uniform float uDis,uGlow,uT,uWet,uEye,uGore,uStone; uniform vec3 uFlash,uIris;
      vec3 slope; vec2 det3(vec3 p,vec3 w,float l){ vec4 a=texture(uDet,vec3(p.zy,l)),b=texture(uDet,vec3(p.xz,l)),c=texture(uDet,vec3(p.xy,l)); slope=vec3(0.,a.a-.502,a.b-.502)*w.x+vec3(b.b-.502,0.,b.a-.502)*w.y+vec3(c.b-.502,c.a-.502,0.)*w.z; return a.rg*w.x+b.rg*w.y+c.rg*w.z; }`)
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      float lay=floor(vLay+.5); vec3 tw=pow(abs(normalize(vBN)),vec3(5.)); tw/=tw.x+tw.y+tw.z; float isSkin=vCol.a; float isEye=step(4.5,lay)*step(lay,5.5);
      float dl=lay<4.5?lay:5.; float ds=0.; vec2 dt=det3(vB*(lay==1.?4.2:lay==4.?3.4:2.7),tw,dl); vec3 slp=slope;
      if(uDis>0.){ ds=det3(vB*1.3,tw,0.).r*.6+det3(vB*3.1,tw,2.).g*.55; if(ds<uDis*1.05) discard; }
      vec3 skc=vec3(0.),skh=vec3(.5); vec2 gsx=dFdx(vSk),gsy=dFdy(vSk); if(isSkin>.5){ skc=texture2D(uSkC,vSk).rgb; skh=texture2D(uSkH,vSk).rgb; }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      vec3 vc=vCol.rgb*vCol.rgb; float ao=vMat.w; float glowE=0.; vec3 eyeE=vec3(0.);
      if(isSkin>.5) diffuseColor.rgb=skc*vc; else if(isEye>.5){ vec2 e=vSk*2.-1.; float r=length(e), a=atan(e.y,e.x); float iris=smoothstep(.56,.5,r), pup=uEye>.5?smoothstep(.1,.06,abs(e.x))*smoothstep(.5,.4,abs(e.y)):smoothstep(.22,.18,r); float fib=.55+.45*sin(a*23.+sin(a*7.)*3.+r*9.); vec3 white=mix(vec3(.36,.31,.285)*(1.-.45*smoothstep(.1,.9,e.y)),vec3(.42,.06,.04),uEye*.75+smoothstep(.6,1.,r)*.35); diffuseColor.rgb=mix(white,uIris*(.25+.75*fib)*smoothstep(.62,.3,r)*1.4,iris)*(1.-pup*.97); eyeE=uEye*uIris*iris*(1.-pup)*(.35+.65*fib)*2.6; }
      else { diffuseColor.rgb=vc*(.35+1.35*dt.r); }
      float worn=lay==2.?smoothstep(.62,.8,dt.r):0.; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.4,.37),worn*.5);
      if(uGore>0.){ float gg=smoothstep(1.-uGore*.8,1.1-uGore*.8,det3(vB*1.7+3.,tw,0.).r*1.1); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.003,.003),gg*(1.-isEye)); }
      if(uStone>0.){ float up=smoothstep(.2,.9,vBN.y); float lum=dot(vc,vec3(.4)); diffuseColor.rgb=vec3(.27,.262,.24)*(.55+.7*dt.r)*(.8+lum*.5)*mix(1.,.42,smoothstep(.35,.75,det3(vB*vec3(3.,.35,3.),tw,1.).r)*(1.-up)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.035,.045,.018),up*.35); eyeE=vec3(0.); }
      float wetK=uWet*(lay==1.||lay==4.?.34:.16); diffuseColor.rgb*=(1.-wetK)*mix(.32,1.,ao);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=isSkin>.5?clamp(skh.g+.06-uWet*.2,.16,1.):isEye>.5?.08:clamp(vMat.y+(dt.g-.5)*.55-uWet*(lay==1.||lay==4.?.12:.2),.12,1.); if(uStone>0.) roughnessFactor=.72;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=(1.-uStone)*vMat.z*(1.-smoothstep(.5,.72,dt.g)*.6);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { float near=clamp(1.7-length(vViewPosition)*.1,0.,1.); if(near>0.&&isEye<.5){ vec3 sp=-vViewPosition,sx=dFdx(sp),sy=dFdy(sp),r1=cross(sy,normal),r2=cross(normal,sx); float dd=dot(sx,r1); vec2 dh; if(isSkin>.5) dh=vec2(texture2D(uSkH,vSk+gsx).r-skh.r,texture2D(uSkH,vSk+gsy).r-skh.r)*.0062; else dh=-vec2(dot(slp,dFdx(vB)),dot(slp,dFdy(vB)))*(lay==1.?1.1:1.5); vec3 gr=sign(dd)*(dh.x*r1+dh.y*r2); normal=normalize(abs(dd)*normal-gr*near); } }`)
      .replace('#include <emissivemap_fragment>', `totalEmissiveRadiance+=uFlash*(.1+1.5*pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),2.2))+eyeE;
      if(uGlow>0.&&lay==2.) totalEmissiveRadiance+=vec3(1.,.2,.03)*smoothstep(.4,.24,dt.r)*uGlow*(.75+.35*sin(uT*2.+vB.y*4.));
      if(uDis>0.) totalEmissiveRadiance+=vec3(3.,.7,.12)*smoothstep(.12,0.,ds-uDis*1.05);`)
      .replace('#include <opaque_fragment>', `{ vec3 vd=normalize(vViewPosition); float fr=pow(1.-saturate(dot(normal,vd)),3.); outgoingLight+=reflectedLight.indirectDiffuse*fr*(isSkin>.5?.6:.3); if(isSkin>.5) outgoingLight+=vec3(.2,.05,.03)*reflectedLight.directDiffuse*.5*(1.-fr); }
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'actor6' + skin + (glow > 0); return m;
}

/* ---------- cast ---------- */
const U = (o) => ({ und: true, hunch: 0.1, bend: 0.08, armW: 0.22, sway: 1, reach: 0.55, curl: 0.5, stride: 1, ...o });
const CAST = {
  hero: { arms: 1 }, mara: { arms: 1 }, cole: { arms: 1 }, ines: {},
  thrall: U({ v: ['thrall', 'thrallb', 'thrallc'], hunch: 0.26, bend: 0.15, limp: 0.55, reach: 1.1, sway: 2.4, curl: 0.35 }),
  screamer: U({ hunch: 0.16, bend: 0.1, armW: 0.34, sway: 1.8, curl: 0.45, twitch: 1 }),
  ripper: U({ hunch: 0.42, bend: 0.35, armW: 0.42, curl: 0.5 }), stalker: U({ hunch: 0.66, bend: 0.62, armW: 0.3, curl: 0.55, twitch: 0.6 }),
  spitter: U({ hunch: 0.08, bend: 0.14, armW: 0.5, sway: 2.6, curl: 0.4 }), brute: U({ hunch: 0.34, bend: 0.22, armW: 0.46, sway: 1.7, curl: 0.75, stride: 0.95 }),
  knight: U({ hunch: 0.04, bend: 0.08, armW: 0.36, curl: 0.6 }), warlord: U({ hunch: 0.04, bend: 0.08, armW: 0.38, curl: 0.55, glow: 1.2 }), matron: U({ hunch: 0.1, bend: 0.06, armW: 0.42, curl: 0.35, sway: 1.5 }),
  husk: U({ v: ['thrall', 'thrallb', 'thrallc'], hunch: 0.2 }),
};
export const KIND_NAMES = Object.keys(CAST);
export const ACTOR_FILES = [...new Set(KIND_NAMES.flatMap((k) => CAST[k].v || [k]))];
const made = {};
export function kind(k, i = 0) {
  const C = CAST[k], f = C.v ? C.v[i % C.v.length] : k; if (made[k + f]) return made[k + f];
  const A = actor(f), len = (n) => Math.hypot(...A.off[BI[n]]); const p = { ul: len('shinL'), ll: len('footL'), ua: len('foreL'), fa: len('handL'), ankle: A.bind[BI.footL][10] };
  return (made[k + f] = { ...C, A, p, h: A.h, g: A.g });
}

/* ---------- gait: joint angles over one stride, measured in degrees from heel strike ---------- */
const curve = (pts) => { const n = 64, o = new Float32Array(n + 1); const P = [...pts.map(([t, v]) => [t - 100, v]), ...pts, ...pts.map(([t, v]) => [t + 100, v])]; for (let i = 0; i <= n; i++) { const t = (i / n) * 100; let k = 0; while (P[k + 1][0] <= t) k++; const [a, b, c, d] = [P[k - 1], P[k], P[k + 1], P[k + 2]], u = (t - b[0]) / (c[0] - b[0]), m1 = ((c[1] - a[1]) / (c[0] - a[0])) * (c[0] - b[0]), m2 = ((d[1] - b[1]) / (d[0] - b[0])) * (c[0] - b[0]), u2 = u * u, u3 = u2 * u; o[i] = ((2 * u3 - 3 * u2 + 1) * b[1] + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * c[1] + (u3 - u2) * m2) * (Math.PI / 180); } return (t) => { t = (t - Math.floor(t)) * n; const i = t | 0; return o[i] + (o[i + 1] - o[i]) * (t - i); }; };
const G = {
  walk: { hip: curve([[0, 27], [12, 24], [30, 6], [50, -13], [62, -4], [75, 20], [87, 31], [95, 29]]), knee: curve([[0, 4], [14, 18], [38, 5], [50, 12], [62, 40], [72, 62], [86, 28], [96, 3]]), ank: curve([[0, 2], [7, -7], [30, 6], [46, 11], [60, -18], [72, -4], [84, 2]]), toe: curve([[0, 0], [40, 0], [57, 26], [66, 6], [80, -6]]) },
  run: { hip: curve([[0, 34], [15, 22], [36, -12], [46, -16], [62, 14], [78, 48], [90, 46]]), knee: curve([[0, 22], [14, 42], [32, 20], [44, 34], [62, 98], [74, 104], [90, 40]]), ank: curve([[0, 6], [15, 22], [34, -20], [42, -26], [60, -8], [85, 8]]), toe: curve([[0, 0], [22, 4], [35, 30], [45, 10], [70, 0]]) },
};

const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _m = new THREE.Matrix4(), _a = V(), _b = V(), _c = V(), _d = V(), _e = V(), _f = V(), _g = V();
let contact;
function contactShadow() {
  if (!contact) {
    const canvas = document.createElement('canvas'); canvas.width = canvas.height = 64; const ctx = canvas.getContext('2d'), gr = ctx.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(0,0,0,.82)'); gr.addColorStop(0.46, 'rgba(0,0,0,.44)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, 64, 64);
    contact = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 1.1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(canvas), transparent: true, depthWrite: false })); contact.position.y = 0.016;
  }
  return contact.clone();
}
// Level of detail is picked per draw, so every instance shares one geometry.
export const detail = { bias: 1, shadow: 1 };
function pickLod(mesh, d) { const L = mesh.userData.lod, i = d < 9 * detail.bias ? 0 : d < 24 * detail.bias ? 1 : 2, r = L[Math.min(i, L.length - 1)]; mesh.geometry.setDrawRange(r[0], r[1]); }

let serial = 0;
export class Character {
  constructor(k, scale = 1, variant) {
    const K = (this.K = kind(k, variant ?? serial++)); this.kind = this.style = k; this.scale = scale; this.h = K.h * scale;
    this.root = new THREE.Group(); this.body = new THREE.Group(); this.contact = contactShadow(); this.root.add(this.body, this.contact); this.root.scale.setScalar(scale);
    this.bones = RIG.map(([n], i) => { const b = new THREE.Bone(); b.name = n; b.position.fromArray(K.A.off[i]); return b; }); RIG.forEach(([, p], i) => { if (p) this.bones[BI[p]].add(this.bones[i]); }); this.b = Object.fromEntries(RIG.map(([n], i) => [n, this.bones[i]]));
    this.mat = charMaterial(K.glow || 0, K.A.skin); this.u = this.mat.userData.u; const mesh = (this.mesh = new THREE.SkinnedMesh(K.g, this.mat)); mesh.userData.lod = K.A.lod; mesh.castShadow = mesh.receiveShadow = true; mesh.customDepthMaterial = depthMat; mesh.frustumCulled = false;
    mesh.onBeforeRender = (r, s, cam) => pickLod(mesh, _g.setFromMatrixPosition(cam.matrixWorld).distanceTo(this.root.position)); mesh.onBeforeShadow = () => { const r = K.A.lod[Math.min(detail.shadow, K.A.lod.length - 1)]; mesh.geometry.setDrawRange(r[0], r[1]); };
    this.body.add(this.bones[0], mesh); mesh.bind(new THREE.Skeleton(this.bones, K.A.inv), new THREE.Matrix4());
    this.cur = new Float32Array(NF); this.tgt = new Float32Array(NF); this.ph = Math.random(); this.act = null; this.fall = 0; this.fallDir = 1; this.t = Math.random() * 10; this.aimW = 0; this.gripL = this.gripR = 0; this.sw = new Float32Array(16); this.py = 0; this.pv = V(); this.lp = V(); this.lag = V(); this.hx = 0; this.flinch = 0; this.fx = 0; this.run = 0; this.go = 0;
  }
  play(n, o = {}) { this.act = { tr: TRACKS[n], n, t: 0, sp: o.speed || 1, hits: 0 }; return this.act; }
  jolt(a = 1, x = 0) { this.flinch = Math.min(1.4, this.flinch + a); this.fx = x; }
  set(n, x, y = 0, z = 0) { const i = BI[n] * 3; this.tgt[i] = x; this.tgt[i + 1] = y; this.tgt[i + 2] = z; }
  add(n, x, y = 0, z = 0) { const i = BI[n] * 3; this.tgt[i] += x; this.tgt[i + 1] += y; this.tgt[i + 2] += z; }
  update(dt, s) { // s: speed, rel (move dir relative to facing), crouch, aim, pitch, cling, down
    const c = this, K = c.K, p = K.p, und = K.und; c.t += dt; const sp = (s.speed || 0) / c.scale, run = (c.run = damp(c.run, clamp((sp - 2.1) / 2.4), 9, dt)), go = (c.go = damp(c.go, clamp(sp / 0.9), 11, dt)), cr = (c.cr = damp(c.cr || 0, s.crouch || 0, 9, dt)), aim = s.aim ? 1 : 0; c.aimW = damp(c.aimW, aim, 14, dt);
    const stride = lerp(1.32 + 0.12 * Math.min(1, sp / 2), 2.9, run) * (1 - cr * 0.25) * (K.stride || 1) * (p.ul + p.ll) / 0.86, back = Math.cos(s.rel || 0) < -0.3 ? -1 : 1, pp = c.ph; c.ph += (sp * dt / stride) * back; c.step = Math.floor(c.ph * 2) !== Math.floor(pp * 2) && go > 0.3;
    c.contact.visible = !s.air && c.root.position.y < 0.12 && !s.dead; c.tgt.fill(0);
    const f = Math.abs(Math.cos(s.rel || 0)), sd = Math.sin(s.rel || 0) * back, lean = K.hunch || 0.02, bend = (K.bend || 0.03) + cr * 1.02 + (und ? run * 0.1 : 0), amp = go * lerp(0.82, 1, run) * (1 - cr * 0.2), br = Math.sin(c.t * 1.7) * 0.022, sway = K.sway || 1, limp = (K.limp || 0) * (1 - run);
    const W = G.walk, R = G.run, idle = (1 - go) * (1 - cr), shift = Math.sin(c.t * 0.45) * idle;
    for (const [q, z, o] of [['L', 1, 0], ['R', -1, 0.5]]) {
      const t = c.ph + o, drag = q === 'R' ? 1 - limp * 0.55 : 1, hip = lerp(W.hip(t), R.hip(t), run) * amp * drag, kn = lerp(W.knee(t), R.knee(t), run) * amp * (q === 'R' ? 1 - limp * 0.8 : 1), an = lerp(W.ank(t), R.ank(t), run) * amp, st = cr > 0.5 && go < 0.1 ? (q === 'L' ? 0.32 : -0.18) : 0, wide = 0.05 + (und ? 0.05 : 0.02) + cr * 0.12 + (s.aim ? 0.06 : 0) + idle * (0.02 - z * shift * 0.03), stag = idle * (und ? 0.1 : 0.06) * z;
      const th = -hip * f - bend * (q === 'L' ? 1.06 : 0.94) - st - stag, sh = kn * lerp(0.55, 1, f) + bend * 1.78 + (cr > 0.5 && go < 0.1 && q === 'R' ? 0.35 : 0) + Math.max(0, stag) * 1.5; c.set('thigh' + q, th, z * (0.1 + (s.aim ? 0.1 : 0)), Math.sin(t * 6.283) * 0.42 * amp * sd + z * wide); c.set('shin' + q, sh); c.set('foot' + q, clamp(-(th + sh) * lerp(0.92, 0.5, go) - an + (q === 'R' ? limp * go * 0.35 : 0), -0.8, 0.75), z * 0.05, -z * wide * 0.8); c.set('toe' + q, -lerp(W.toe(t), R.toe(t), run) * amp);
    }
    const a1 = c.ph * 6.283, SI = Math.cos(a1), CO = Math.cos(a1 * 2), tw = SI * amp * f, lat = Math.sin(a1 + 0.35) * amp;
    c.set('hips', run * 0.1, -tw * lerp(0.09, 0.16, run) - sd * 0.25 * go, lat * 0.045 * sway + shift * 0.03); c.set('spine', lean * 0.55 + run * 0.12 * f + cr * 0.3 + br, tw * lerp(0.08, 0.2, run) + sd * 0.12 * go, -lat * 0.04 * sway - shift * 0.02); c.set('chest', lean * 0.55 + run * 0.09 + cr * 0.2 + br * 1.3 - CO * 0.012 * go, tw * lerp(0.1, 0.24, run) + sd * 0.12 * go, -lat * 0.03 * sway); c.set('neck', -lean * 0.45 - cr * 0.22 - run * 0.08, -tw * 0.12, lat * 0.02); c.set('head', -lean * 0.5 - run * 0.1 - cr * 0.22 + CO * 0.012 * go, clamp(s.look || 0, -0.95, 0.95) - tw * 0.08 + idle * Math.sin(c.t * 0.31) * 0.1, (K.limp ? Math.sin(c.t * 0.9) * 0.16 : 0) + lat * 0.02);
    if (K.twitch) { const w = Math.sin(c.t * 1.7) * Math.sin(c.t * 0.61 + 1); if (w > 0.72) { c.add('head', Math.sin(c.t * 41) * 0.09, Math.sin(c.t * 37) * 0.12, Math.sin(c.t * 29) * 0.14); c.add('handL', Math.sin(c.t * 43) * 0.2); } }
    const swing = lerp(0.42, 0.72, run) * amp, hunt = s.alert ? 1 : 0;
    if (und) {
      const aw = K.armW, w1 = Math.sin(c.t * 1.3) * 0.06, w2 = Math.cos(c.t * 1.1) * 0.06; c.set('jaw', 0.1 + hunt * 0.22 + Math.sin(c.t * 5) * 0.035); c.set('armL', SI * swing - hunt * K.reach + w1 + 0.06, 0, aw + run * 0.1); c.set('armR', -SI * swing - hunt * K.reach * 0.84 + w2 + 0.06, 0, -aw - run * 0.1); c.set('foreL', -0.38 - hunt * 0.45 - run * 0.4 - Math.max(0, -SI) * swing * 0.5); c.set('foreR', -0.38 - hunt * 0.36 - run * 0.4 - Math.max(0, SI) * swing * 0.5); c.set('handL', -0.1 - hunt * 0.3, 0, -0.1); c.set('handR', -0.1 - hunt * 0.3, 0, 0.1);
      if (s.alert && (K.hunch > 0.35)) { c.add('clavL', 0, 0, 0.16); c.add('clavR', 0, 0, -0.16); }
    } else { const cc = K.arms ? 1 : 0; for (const [q, z, k] of [['L', 1, SI], ['R', -1, -SI]]) { c.set('arm' + q, k * swing * 1.05 + 0.05 - cr * 0.3 - idle * 0.02, 0, z * (0.17 + run * 0.12 + idle * 0.03)); c.set('fore' + q, -0.28 - run * 1.05 - cr * 0.5 - Math.max(0, -k) * swing * 0.75 - idle * 0.12); c.set('hand' + q, cc * (0.55 - run * 0.3) * (c['grip' + q] > 0.5 ? 1 : 0), 0, -z * 0.06); } }
    for (const [q, z, k] of [['L', 1, SI], ['R', -1, -SI]]) c.add('clav' + q, 0, k * 0.1 * amp * z, z * (run * 0.05 + Math.abs(br)));
    if (aim) { const pt = s.pitch || 0; c.set('spine', 0.06 - pt * 0.35 + cr * 0.15, -0.18, 0); c.set('chest', 0.05 - pt * 0.45 + cr * 0.1, -0.32, 0); c.set('neck', 0, 0.2, 0); c.set('head', 0.08 - pt * 0.15 - cr * 0.2, 0.28, -0.12); }
    if (s.torch && !aim) { c.set('armL', -0.75, 0, 0.1); c.set('foreL', -0.75); c.set('handL', 0); }
    if (s.cling) { c.set('armL', -2.6, 0, 0.9); c.set('armR', -1.7, 0, -1.1); c.set('foreL', -0.8); c.set('foreR', -1.1); c.set('thighL', -1.4, 0, 0.9); c.set('thighR', -0.8, 0, -0.9); c.set('shinL', 1.7); c.set('shinR', 1.4); c.set('neck', -0.6); c.set('head', -0.7, Math.sin(c.t) * 0.5, 0); }
    if (s.air) { c.set('armL', -1.5, 0, 0.7); c.set('armR', -1.9, 0, -0.7); c.set('thighL', -1.2, 0, 0.2); c.set('thighR', -0.3, 0, -0.2); c.set('shinL', 1.5); c.set('shinR', 1); c.set('jaw', 0.7); }
    if (s.ram) { c.set('spine', 0.45); c.set('chest', 0.5, 0.35, 0); c.set('head', -0.75, -0.2, 0); c.set('armR', -0.9, 0, 0.3); c.set('foreR', -1.9); c.set('armL', 0.5, 0, 0.4); c.set('foreL', -0.9); }
    if (s.down) { c.set('thighL', -1.5, 0, 0.2); c.set('shinL', 1.6); c.set('thighR', -0.1, 0, -0.2); c.set('shinR', 1.7); c.set('footR', 0.7); c.set('spine', 0.5); c.set('chest', 0.4); c.set('head', 0.5); c.set('armL', -0.7, 0, 0.1); c.set('armR', -0.2, 0, -0.2); }
    if (s.roll > 0) { c.set('spine', 0.8); c.set('chest', 0.7); c.set('head', 0.7); for (const [q, z] of [['L', 1], ['R', -1]]) { c.set('thigh' + q, -2, 0, z * 0.1); c.set('shin' + q, 2.1); c.set('arm' + q, -1.2); c.set('fore' + q, -1.6); } }
    if (s.stag) { const w = Math.sin(c.t * 6) * 0.1; c.set('spine', 0.45, w, w); c.set('chest', 0.35, w, 0); c.set('head', 0.5, 0, w * 2); c.set('armL', 0.15, 0, 0.25); c.set('armR', 0.15, 0, -0.25); }
    if (s.dead) { c.set('armL', -0.5, 0, 0.9); c.set('armR', 0.25, 0, -0.7); c.set('foreL', -0.7); c.set('foreR', -0.35); c.set('thighL', -0.45, 0, 0.22); c.set('thighR', 0.05, 0, -0.14); c.set('shinL', 0.8); c.set('shinR', 0.2); c.set('footL', 0.5); c.set('footR', 0.55); c.set('head', 0.12, 0.7 * c.fallDir, 0.1); c.set('jaw', 0.35); c.set('spine', 0.02); c.set('chest', 0.05, 0.12, 0); }
    let open = 0; if (c.act) {
      const a = c.act; a.t += dt * a.sp; const tr = a.tr; tr.map ||= mapT(tr); for (const n in tr.map) { const ks = tr.map[n]; let k0 = ks[0], k1 = ks[0]; for (const k of ks) { if (k[0] <= a.t) k0 = k; else { k1 = k; break; } k1 = k; } const u = k1[0] > k0[0] ? smooth(k0[0], k1[0], a.t) : 1; c.set(n, lerp(k0[1][0], k1[1][0], u), lerp(k0[1][1] || 0, k1[1][1] || 0, u), lerp(k0[1][2] || 0, k1[1][2] || 0, u)); }
      // shoulders travel with a raised arm, claws spread before a strike
      for (const [q, z] of [['L', 1], ['R', -1]]) if (tr.map['arm' + q]) { const x = c.tgt[BI['arm' + q] * 3]; c.add('clav' + q, 0, z * clamp(-x * 0.1, -0.2, 0.2), z * clamp(-x * 0.16, 0, 0.42)); } open = und ? 1 : 0; if (a.t >= tr.dur) c.act = null;
    }
    // fingers: weapons are gripped, claws stay hooked and open as they swing
    const tw2 = Math.sin(c.t * 2.3); for (const [q, z] of [['L', -1], ['R', 1]]) { const g = c['grip' + q], base = und ? K.curl * (1 - open * 0.6) : 0.32, a = lerp(base * (0.75 + 0.1 * tw2), 1.35, g), b = lerp(base * 1.35, 1.5, g); for (let i = 2; i < 6; i++) { const sp2 = (i - 3.4) * (0.05 + open * 0.13) * (1 - g); c.set(`f${i}a${q}`, sp2 + (und ? 0 : 0), 0, z * (a + i * 0.045 * (1 - g))); c.set(`f${i}b${q}`, 0, 0, z * b); } c.set(`f1a${q}`, lerp(0.1, 0.35, g), 0, z * lerp(0.15, 0.55, g)); c.set(`f1b${q}`, 0, 0, z * lerp(0.2, 0.75, g)); }
    if (c.flinch > 0.01) { const k = c.flinch; c.add('chest', -0.32 * k, c.fx * 0.4 * k, 0); c.add('head', -0.4 * k, -c.fx * 0.3 * k, c.fx * 0.3 * k); c.add('spine', -0.14 * k, c.fx * 0.2 * k, 0); c.flinch = damp(c.flinch, 0, 9, dt); }
    const rate = c.act ? 28 : s.roll ? 22 : s.dead ? 7 : 16, r = 1 - Math.exp(-rate * dt), cu = c.cur; for (let i = 0; i < NF; i++) cu[i] += (c.tgt[i] - cu[i]) * r;
    // planted feet: the hips ride on whichever leg reaches lower, toes included
    const reach = (q) => { const a = cu[BI['thigh' + q] * 3], b = a + cu[BI['shin' + q] * 3], ft = b + cu[BI['foot' + q] * 3]; return (p.ul * Math.cos(a) + p.ll * Math.cos(b)) * Math.cos(cu[BI['thigh' + q] * 3 + 2]) + p.ankle * Math.cos(ft) + Math.max(0, Math.sin(ft)) * 0.15 + Math.max(0, -Math.sin(ft)) * 0.05; };
    const rl = reach('L'), rr = reach('R'), top = Math.max(rl, rr) + 0.028 * Math.log(1 + Math.exp(-Math.abs(rl - rr) / 0.028)) * go; c.hx = damp(c.hx, (lat * 0.022 * sway + shift * 0.018) * (1 - (s.dead ? 1 : 0)), 12, dt); c.bones[0].position.set(c.hx, top + (s.cling || s.air ? 0.2 : 0) + run * 0.02 * CO * -1 * amp, 0);
    c.secondary(dt, s); for (let i = 0; i < NB; i++) c.bones[i].rotation.set(cu[i * 3], cu[i * 3 + 1], cu[i * 3 + 2]);
    c.fall = damp(c.fall, s.dead ? 1 : 0, s.dead ? 5 : 8, dt); c.body.rotation.x = -c.fall * 1.5 * c.fallDir + (s.rollA || 0) + (s.air ? 0.5 : 0) + (s.cling ? -0.2 : 0); c.body.position.y = c.fall * 0.13 + (s.rollA ? 0.1 + 0.28 * Math.sin((s.roll || 0) * Math.PI) : 0); if (s.rollA) { const a = s.rollA, h = 0.5; c.body.position.y += h - h * Math.cos(a); c.body.position.z = -h * Math.sin(a); } else c.body.position.z = damp(c.body.position.z, 0, 12, dt);
  }
  // coat tails, rags and capes: damped springs pulled by the legs, the wind and the body's own movement
  secondary(dt, s) {
    const c = this, cu = c.cur, P = c.root.position, yaw = c.root.rotation.y, h = Math.min(dt, 0.033); _e.copy(P).sub(c.lp); c.lp.copy(P); if (_e.lengthSq() > 4) _e.set(0, 0, 0); _e.multiplyScalar(1 / Math.max(dt, 1e-3)); const ca = Math.cos(yaw), sa = Math.sin(yaw), vz = (_e.x * sa + _e.z * ca) / c.scale, vx = (_e.x * ca - _e.z * sa) / c.scale; let dy = yaw - c.py; c.py = yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)) / Math.max(dt, 1e-3);
    const lx = cu[BI.thighL * 3], rx = cu[BI.thighR * 3], ls = cu[BI.shinL * 3], rs = cu[BI.shinR * 3], hip = cu[BI.hips * 3], wind = Math.sin(c.t * 2.1) * 0.03 + Math.sin(c.t * 5.3) * 0.015, drag = clamp(vz * 0.085, -0.4, 0.55), side = clamp(vx * 0.07, -0.3, 0.3), spin = clamp(dy * 0.035, -0.35, 0.35);
    const bk = Math.max(lx, rx), fw = Math.min(lx, rx), kb = Math.max(lx + ls, rx + rs); const T = [Math.min(fw * 0.92 + 0.04, 0.12 + drag * 0.4), 0, -hip * 0.6 + Math.max(0, fw + ls * 0) * 0, Math.max(0, Math.min(1.2, (fw < -0.7 ? -fw * 0.55 : 0))), Math.max(bk * 0.95 - 0.02, 0.06 + drag), 0, Math.max(0, kb - Math.max(bk, 0.1)) * 0.55 + drag * 0.5, 0, (lx * 0.7 + drag * 0.5), 0.07 - side + spin, ls * 0.3 + drag * 0.3, 0, (rx * 0.7 + drag * 0.5), -0.07 - side + spin, rs * 0.3 + drag * 0.3, 0];
    if (!c.spv) { c.spv = new Float32Array(24); c.sps = new Float32Array(24); } const V2 = c.spv, X = c.sps, cp = [0.03 + drag * 0.8 + (cu[BI.chest * 3] + cu[BI.spine * 3]) * -0.75, -side * 0.8 + spin, drag * 0.55 + 0.02, -side * 0.5 + spin * 0.8, drag * 0.4, -side * 0.4 + spin * 0.6];
    for (let i = 0; i < 22; i++) { const t = (i < 16 ? T[i] : cp[i - 16]) + wind * (i < 16 ? 1 : 1.7), k = i < 16 ? 150 : 62, d = i < 16 ? 15 : 9; V2[i] += ((t - X[i]) * k - V2[i] * d) * h; X[i] = clamp(X[i] + V2[i] * h, -1.9, 1.9); }
    if (s.dead) for (let i = 0; i < 22; i++) { X[i] *= 1 - 0.1 * Math.min(1, dt * 30); }
    const put = (n, x, z) => { const i = BI[n] * 3; cu[i] = x; cu[i + 1] = 0; cu[i + 2] = z; c.tgt[i] = x; c.tgt[i + 2] = z; }; put('skF0', X[0], 0); put('skF1', X[2] + X[3], 0); put('skB0', X[4], 0); put('skB1', X[6], 0); put('skL0', X[8], X[9]); put('skL1', X[10], 0); put('skR0', X[12], X[13]); put('skR1', X[14], 0); put('cp0', X[16], X[17]); put('cp1', X[18], X[19]); put('cp2', X[20], X[21]);
  }
  // Two-bone arm IK toward a world point
  ik(s, target, pole, w = 1) {
    const U = this.b['arm' + s], F = this.b['fore' + s], H = this.b['hand' + s], P = this.K.p, sc = this.scale, l1 = P.ua * sc, l2 = (P.fa + 0.07) * sc; const S = _a.setFromMatrixPosition(U.matrixWorld), D = _b.copy(target).sub(S); let d = clamp(D.length(), 0.12, l1 + l2 - 0.005); D.normalize(); const ca = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), sa = Math.sqrt(1 - ca * ca);
    const po = _c.copy(pole).addScaledVector(D, -pole.dot(D)).normalize(), E = _d.copy(S).addScaledVector(D, ca * l1).addScaledVector(po, sa * l1);
    const orient = (bone, from, to) => { const y = _e.copy(from).sub(to).normalize(), z = _f.copy(po).negate(); z.addScaledVector(y, -z.dot(y)).normalize(); const x = V().crossVectors(y, z); _m.makeBasis(x, y, z); _q.setFromRotationMatrix(_m); bone.parent.getWorldQuaternion(_q2); bone.quaternion.slerp(_q2.invert().multiply(_q), w); bone.updateMatrixWorld(true); };
    const T2 = V().copy(S).addScaledVector(D, d); orient(U, S, E); orient(F, E, T2); H.quaternion.slerp(_q.identity(), w); H.updateMatrixWorld(true);
  }
  world(n, v = V()) { return v.setFromMatrixPosition(this.b[n].matrixWorld); }
  dispose() { this.mat.dispose(); this.mesh.skeleton.dispose(); }
}
function mapT(tr) { const m = {}; for (const [t, p] of tr.keys) for (const n in p) (m[n] ||= []).push([t, p[n]]); return m; }
// Freeze a posed character into plain geometry (corpses, distant hordes)
export function bake(k, pose, scale = 1, lod = 1) {
  const c = new Character(k, scale); pose(c); c.root.updateMatrixWorld(true); const g = c.K.g, L = c.K.A.lod, [at, n] = L[Math.min(lod, L.length - 1)], src = g.index.array, map = new Map(), idx = new Uint16Array(n); for (let i = 0; i < n; i++) { const v = src[at + i]; let o = map.get(v); if (o === undefined) { o = map.size; map.set(v, o); } idx[i] = o; }
  const N = map.size, pos = new Float32Array(N * 3), copy = {}; for (const a of ['uv', 'aCol', 'aMat']) { const A = g.attributes[a]; copy[a] = new THREE.BufferAttribute(new A.array.constructor(N * A.itemSize), A.itemSize, true); } const v = V();
  for (const [i, o] of map) { v.fromBufferAttribute(g.attributes.position, i); c.mesh.applyBoneTransform(i, v); v.applyMatrix4(c.mesh.matrixWorld); pos.set([v.x, v.y, v.z], o * 3); for (const a in copy) { const z = copy[a].itemSize; for (let q = 0; q < z; q++) copy[a].array[o * z + q] = g.attributes[a].array[i * z + q]; } copy.aMat.array[o * 4] = Math.floor(copy.aMat.array[o * 4] / 24) * 24; }
  const G2 = new THREE.BufferGeometry(); G2.setAttribute('position', new THREE.BufferAttribute(pos, 3)); for (const a in copy) G2.setAttribute(a, copy[a]); G2.setIndex(new THREE.BufferAttribute(idx, 1)); G2.computeVertexNormals(); c.dispose(); return G2;
}
// Bake a walking and a standing clip into a texture, so a crowd can play them in the vertex shader.
export function bakeClips(k, variant, lod, F) {
  const c = new Character(k, 1, variant), g = c.K.g, L = c.K.A.lod, [at, n] = L[Math.min(lod, L.length - 1)], src = g.index.array, map = new Map(), idx = new Uint16Array(n);
  for (let i = 0; i < n; i++) { const v = src[at + i]; let o = map.get(v); if (o === undefined) map.set(v, (o = map.size)); idx[i] = o; }
  const N = map.size, geo = new THREE.BufferGeometry(), base = new Float32Array(N * 3), texels = N * F * 2 * 2, w = 2048, h = Math.ceil(texels / w), data = new Float32Array(w * h * 4), v = V(), P = new Float32Array(N * 3), tmp = new THREE.BufferGeometry();
  for (const a of ['uv', 'aCol', 'aMat']) { const A = g.attributes[a], z = A.itemSize, o2 = new THREE.BufferAttribute(new A.array.constructor(N * z), z, true); for (const [i, o] of map) for (let q = 0; q < z; q++) o2.array[o * z + q] = A.array[i * z + q]; geo.setAttribute(a, o2); }
  geo.attributes.aMat.array.forEach((x, i, A) => { if (i % 4 === 0) A[i] = Math.floor(x / 24) * 24; });
  geo.setIndex(new THREE.BufferAttribute(idx, 1)); tmp.setIndex(new THREE.BufferAttribute(idx, 1));
  for (let clip = 0; clip < 2; clip++) {
    const s = { speed: clip ? 0 : 1.25, alert: 1 }; for (let i = 0; i < 60; i++) c.update(0.033, s);
    const p0 = c.ph; c.update(0.033, s); const sub = clip ? 0.31 / 4 : (0.033 / Math.max(1e-4, c.ph - p0)) / F / 4;
    for (let f = 0; f < F; f++) {
      c.root.updateMatrixWorld(true);
      for (const [i, o] of map) { v.fromBufferAttribute(g.attributes.position, i); c.mesh.applyBoneTransform(i, v); v.applyMatrix4(c.mesh.matrixWorld); P[o * 3] = v.x; P[o * 3 + 1] = v.y; P[o * 3 + 2] = v.z; }
      if (!clip && !f) base.set(P);
      tmp.setAttribute('position', new THREE.BufferAttribute(P, 3)); tmp.computeVertexNormals(); const nr = tmp.attributes.normal.array, row = (clip * F + f) * N;
      for (let o = 0; o < N; o++) { const q = (row + o) * 8; for (let j = 0; j < 3; j++) { data[q + j] = P[o * 3 + j]; data[q + 4 + j] = nr[o * 3 + j]; } }
      for (let i = 0; i < 4; i++) c.update(sub, s);
    }
  }
  geo.setAttribute('position', new THREE.BufferAttribute(base, 3)); geo.computeVertexNormals(); c.dispose();
  const anim = new THREE.DataTexture(data, w, h, THREE.RGBAFormat, THREE.FloatType); anim.needsUpdate = true; return { geo, anim, w };
}
