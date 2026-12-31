// Sculpted, skinned characters: material, rig, procedural gait, secondary motion and layered attack poses.
import * as THREE from 'three';
import { V, clamp, lerp, damp, smooth } from './util.js';
import { adorn } from './bloodline.js';
import { actor, tex } from './actor-assets.js';
import { TRACKS } from './tracks.js';
import * as F from './flesh.js';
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
export const charUni = { uT: { value: 0 }, uWet: { value: 1 }, ...F.fleshUni };
const windVS = 'transformed+=vec3(sin(uT*3.1+position.y*9.+position.x*5.),0.,cos(uT*2.4+position.y*8.+position.x*7.))*mod(floor(aMat.x*255.+.5),24.)/15.*.022;';
const depthMat = new THREE.MeshDepthMaterial();
depthMat.onBeforeCompile = (s) => { s.uniforms.uT = charUni.uT; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aMat; uniform float uT;').replace('#include <begin_vertex>', '#include <begin_vertex>\n' + windVS); };
// matt's characters: whole-body photo textures (color, skin/roughness/metal, relief) instead of layered materials
const FOES = new Set(['thrall', 'ripper', 'stalker', 'brute', 'lord']), SCANNED = new Set(['hero', 'mara', 'cole', ...FOES]);
const IRIS = { vamp: 0xff2408, thrall: 0xff2408, ripper: 0xff2408, stalker: 0xff2408, brute: 0xff2408, lord: 0xff1a06, human: 0x4a6a78, hero: 0x50646b, mara: 0x5e3a1c, cole: 0x4c5a49 };
// eyelids close by sliding the skin (and lashes) above each eye down over the ball
const lidVS = `{ float fx=mod(floor(aMat.x*255.+.5),24.)/15.; transformed+=uTrail*fx*fx; }
  if(uLid>0.&&aCol.a>.5&&uEyeP.w>0.){ vec3 e=vec3(position.x>0.?uEyeP.x:-uEyeP.x,uEyeP.yz),d=position-e; float R=uEyeP.w,k=smoothstep(R*1.9,R*.8,abs(d.x))*smoothstep(R*1.7,R*.3,d.y)*smoothstep(-R*.2,R*.02,d.y)*step(0.,d.z)*uLid; if(k>.01){ transformed.y-=k*R*.66; vec2 q=vec2(d.x,transformed.y-e.y); transformed.z=max(transformed.z,mix(transformed.z,e.z+sqrt(max(0.,R*R*1.1-dot(q,q))),min(1.,k*3.))); } }`;
// Capes and coat tails give way to the arms and shins: cloth that a limb would pass through is laid over it like a tent.
const clothVS = `
  #ifdef CLOTH
  { float on=min(1.,dot(step(skinIndex,vec4(2.5))+step(vec4(${BI.skF0}.-.5),skinIndex)+step(abs(skinIndex-${BI.clavL}.),vec4(.5))+step(abs(skinIndex-${BI.clavR}.),vec4(.5)),skinWeight)*1.6)*(1.-smoothstep(-.06,.08,position.z)), need=-9.;
    vec3 flat3=transformed-uBack*dot(transformed,uBack);
    for(int i=0;i<6;i++){ int a=i<4?i+i/2:i*2-2; vec3 A=uArm[a],B=uArm[a+1]; float da=dot(A,uBack),db=dot(B,uBack); vec3 a2=A-uBack*da,ab=B-uBack*db-a2; float t=clamp(dot(flat3-a2,ab)/max(dot(ab,ab),1e-4),0.,1.); need=max(need,mix(da,db,t)+.13-max(0.,length(flat3-a2-ab*t)-.06)*1.2); }
    transformed+=uBack*clamp(need-dot(transformed,uBack),0.,.45)*on; }
  #endif`;
export function charMaterial(glow = 0, skin = 'vamp') {
  const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 }), u = { uTaint: { value: 0 }, uDis: { value: 0 }, uGlow: { value: glow }, uGlowC: { value: new THREE.Color(1, .2, .03) }, uFlash: { value: new THREE.Color(0, 0, 0) }, uEye: { value: skin === 'vamp' || FOES.has(skin) ? 1 : 0 }, uIris: { value: new THREE.Color(IRIS[skin] ?? IRIS.human) }, uLid: { value: 0 }, uEyeP: { value: new THREE.Vector4() }, uGaze: { value: new THREE.Vector2() }, uTrail: { value: new THREE.Vector3() }, uGore: { value: 0 }, uStone: { value: 0 }, uFlesh: { value: 0 }, uFleshC: { value: new THREE.Color(1, 1, 1) } };
  if (detail.fine) m.defines = { ...m.defines, FINE: 1 };
  if (SCANNED.has(skin)) { m.defines = { ...m.defines, SCAN: 1 }; m.shadowSide = THREE.BackSide; if (FOES.has(skin)) m.defines.FOE = 1; if (skin === 'lord') m.defines.WING = 1; if (!FOES.has(skin)) { m.defines.CLOTH = 1; u.uArm = { value: Array.from({ length: 10 }, () => V()) }; u.uBack = { value: V(0, 0, -1) }; } }
  m.userData.u = u;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, charUni, u, { uDet: { value: tex.detail }, uSkC: { value: tex[skin + '_c'] }, uSkH: { value: tex[skin + '_h'] }, uSkN: { value: tex[skin + '_n'] || null } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aMat,aCol; varying vec4 vMat,vCol; varying vec3 vB,vBN; varying vec2 vSk; varying float vLay; uniform float uT,uLid; uniform vec4 uEyeP; uniform vec3 uTrail;\n#ifdef CLOTH\nuniform vec3 uArm[10],uBack;\n#endif\n' + F.VS.head)
      .replace('#include <skinning_vertex>', '#include <skinning_vertex>\n' + clothVS)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvMat=aMat; vCol=aCol; vB=position; vBN=normal; vSk=uv; vLay=floor(floor(aMat.x*255.+.5)/24.); ' + F.VS.body + windVS + lidVS);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec4 vMat,vCol; varying vec3 vB,vBN; varying vec2 vSk; varying float vLay; uniform mediump sampler2DArray uDet; uniform sampler2D uSkC,uSkH;
      #ifdef SCAN
      uniform sampler2D uSkN;
      #endif
      #ifdef FOE
      uniform float uLid;
      #endif
      uniform vec3 uGlowC; uniform float uTaint,uDis,uGlow,uT,uWet,uEye,uGore,uStone; uniform vec3 uFlash,uIris; uniform vec2 uGaze;${F.HEAD}
      vec2 det3(vec3 p,vec3 w,float l){ vec4 a=texture(uDet,vec3(p.zy,l)),b=texture(uDet,vec3(p.xz,l)),c=texture(uDet,vec3(p.xy,l)); slope=vec3(0.,a.a-.502,a.b-.502)*w.x+vec3(b.b-.502,0.,b.a-.502)*w.y+vec3(c.b-.502,c.a-.502,0.)*w.z; return a.rg*w.x+b.rg*w.y+c.rg*w.z; }`)
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      float lay=floor(vLay+.5); vec3 tw=pow(abs(normalize(vBN)),vec3(5.)); tw/=tw.x+tw.y+tw.z; float isSkin=vCol.a; float isEye=step(4.5,lay)*step(lay,5.5);
      #ifdef SCAN
      isSkin=1.;
      #endif
     
      float dl=lay==6.?4.:lay<4.5?lay:5.; float ds=0.; vec2 dt=det3(vB*(lay==1.?4.2:lay==4.?3.4:2.7),tw,dl); vec3 slp=slope;
      if(uDis>0.){ ds=det3(vB*1.3,tw,0.).r*.6+det3(vB*3.1,tw,2.).g*.55; if(ds<uDis*1.05) discard; }
      vec3 skc=vec3(0.),skh=vec3(.5); vec2 gsx=dFdx(vSk),gsy=dFdy(vSk); if(isSkin>.5){ skc=texture2D(uSkC,vSk).rgb; skh=texture2D(uSkH,vSk).rgb; }
      #ifdef SCAN
      #ifdef FOE
      isSkin=0.; // on the enemies this channel marks the glowing eyes
      #else
      isSkin=step(.5,skh.r);
      #endif
      #endif
      // hair and lashes: strands cut out of strips
      float isHair=(lay==4.&&isSkin>.5)?1.:0.; if(isHair>.5){ float ign=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); if(skh.b<.24+.4*ign) discard; isSkin=0.; gHr=1.; vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition); vec3 tv=py*gsx.x-px*gsy.x; gHT=dot(tv,tv)>1e-20?normalize(tv):vec3(0.,1.,0.); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      vec3 vc=vCol.rgb*vCol.rgb; float ao=vMat.w; float glowE=0.; vec3 eyeE=vec3(0.);
      if(isSkin>.5) diffuseColor.rgb=skc*vc; else if(isHair>.5) diffuseColor.rgb=skc*vc*(1.7+1.7*skh.r); else if(isEye>.5){ vec2 e=vSk*2.-1.-uGaze; float r=length(e), a=atan(e.y,e.x); float iris=smoothstep(.56,.5,r), pup=uEye>.5?smoothstep(.1,.06,abs(e.x))*smoothstep(.5,.4,abs(e.y)):smoothstep(.22,.18,r); float fib=.55+.45*sin(a*23.+sin(a*7.)*3.+r*9.); vec3 white=mix(vec3(.34,.31,.29)*(1.-.6*smoothstep(.02,.6,vSk.y*2.-1.))*(1.-.4*smoothstep(.45,.95,abs(vSk.x*2.-1.))),vec3(.42,.06,.04),uEye*.75+smoothstep(.6,1.,r)*.22); diffuseColor.rgb=mix(white,uIris*(.25+.75*fib)*smoothstep(.62,.3,r)*mix(1.-.7*smoothstep(.42,.54,r)+.5*smoothstep(.1,-.4,e.y),1.4,uEye),iris)*(1.-pup*.97); eyeE=uEye*uIris*iris*(1.-pup)*(.35+.65*fib)*2.6; }
      else { diffuseColor.rgb=vc*(.35+1.35*dt.r); }
      #ifdef SCAN
      diffuseColor.rgb=skc*vc;
      #ifdef FOE
      float raw=smoothstep(.08,.4,skc.r-max(skc.g,skc.b))*(1.-skh.r); // flat red skin: darker, blotched like raw meat
      diffuseColor.rgb*=diffuse*mix(1.,.72+.56*dt.r,.7)*mix(vec3(1.),vec3(.62,.8,.7)*(.6+.8*dt.r),raw);
      eyeE=uIris*skh.r*(1.-uLid)*(.4+2.6*skc.r*skc.r);
      #ifdef WING
      eyeE*=.55;
      #endif
      #endif
      #endif
      float worn=lay==2.?smoothstep(.62,.8,dt.r):0.; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.4,.37),worn*.5);
      if(uTaint>0. && isSkin>.5){
        vec3 pallor=vec3(.83,.87,.96)*dot(diffuseColor.rgb,vec3(.3,.56,.14));
        float vein=1.-smoothstep(.001,.026,abs(det3(vB*vec3(2.3,1.5,2.3),tw,0.).r-.46));
        diffuseColor.rgb=mix(diffuseColor.rgb,pallor,uTaint*.85);
        diffuseColor.rgb*=1.-vein*.77*uTaint;
        eyeE+=vec3(.38,.007,.003)*vein*smoothstep(.6,1.,uTaint)*(.72+.28*sin(uT*5.));
      }
      if(uGore>0.){ float gg=smoothstep(1.-uGore*.8,1.1-uGore*.8,det3(vB*1.7+3.,tw,0.).r*1.1); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.003,.003),gg*(1.-isEye)); }
      if(uStone>0.){ float up=smoothstep(.2,.9,vBN.y); float lum=dot(vc,vec3(.4)); diffuseColor.rgb=vec3(.27,.262,.24)*(.55+.7*dt.r)*(.8+lum*.5)*mix(1.,.42,smoothstep(.35,.75,det3(vB*vec3(3.,.35,3.),tw,1.).r)*(1.-up)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.035,.045,.018),up*.35); eyeE=vec3(0.); }
      float wetK=uWet*(lay==1.||lay==4.?.34:.16); 
      #ifdef SCAN
      wetK*=.55; ao=mix(.45,1.,ao);
      #endif
      diffuseColor.rgb*=(1.-wetK)*mix(.32,1.,ao);${F.COLOR}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=isSkin>.5?clamp(skh.g+.06-uWet*.2,.16,1.):isEye>.5?.08:isHair>.5?.5:clamp(vMat.y+(dt.g-.5)*(lay==0.?.3:.55)-uWet*(lay==1.||lay==4.?.12:lay==0.?.07:.2),.12,1.); \n#ifdef SCAN\nroughnessFactor=clamp(skh.g-uWet*.14,isSkin>.5?.42:.2,1.);\n#endif\nif(uStone>0.) roughnessFactor=.72;' + F.ROUGH)
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=(1.-uStone)*vMat.z*(1.-smoothstep(.5,.72,dt.g)*.6);\n#ifdef SCAN\nmetalnessFactor=(1.-uStone)*skh.b;\n#endif')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      #ifdef SCAN
      { vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition),a=cross(q1,normal),b=cross(normal,q0),T=a*gsx.x+b*gsy.x,B=a*gsx.y+b*gsy.y; float d=max(dot(T,T),dot(B,B)); vec3 t=texture2D(uSkN,vSk).xyz*2.-1.; if(d>0.) normal=normalize((T*t.x+B*t.y)*inversesqrt(d)+normal*t.z); }
      #else
      { float near=clamp(1.7-length(vViewPosition)*.1,0.,1.); if(near>0.&&isEye<.5){ vec3 sp=-vViewPosition,sx=dFdx(sp),sy=dFdy(sp),r1=cross(sy,normal),r2=cross(normal,sx); float dd=dot(sx,r1); vec2 dh; if(isSkin>.5) dh=vec2(texture2D(uSkH,vSk+gsx).r-skh.r,texture2D(uSkH,vSk+gsy).r-skh.r)*mix(.0026,.0062,uEye); else if(isHair>.5) dh=vec2(texture2D(uSkH,vSk+gsx).r-skh.r,texture2D(uSkH,vSk+gsy).r-skh.r)*.004; else dh=-vec2(dot(slp,dFdx(vB)),dot(slp,dFdy(vB)))*(lay==1.?1.1:lay==0.?.6:1.5); dh-=vec2(dot(grain,dFdx(vB)),dot(grain,dFdy(vB))); vec3 gr=sign(dd)*(dh.x*r1+dh.y*r2); normal=normalize(abs(dd)*normal-gr*near); } }
      #endif
      // fine relief smaller than a pixel turns into roughness instead of sparkle
      { vec3 nx=dFdx(normal),ny=dFdy(normal); float va=min(.35,.6*(dot(nx,nx)+dot(ny,ny))); roughnessFactor=sqrt(min(1.,roughnessFactor*roughnessFactor+va*(1.-isEye))); }`)
      .replace('#include <lights_physical_pars_fragment>', '#include <lights_physical_pars_fragment>\n' + F.LIGHT)
      .replace('#include <emissivemap_fragment>', `totalEmissiveRadiance+=uFlash*(.1+1.5*pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),2.2))+eyeE;
      if(uTaint>.9) totalEmissiveRadiance+=vec3(.3,.007,.001)*pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),3.);
      if(lay==6. && uStone<.5){
        float grain = abs(dt.r-.47);
        float veins = 1.-smoothstep(.0,.045,grain);
        float pulse = .22+.12*dt.r+.06*sin(2.4*uT+vB.y*6.);
        totalEmissiveRadiance+=vc*pulse*(1.-.58*veins);
      }
      if(uGlow>0.&&lay==2.) totalEmissiveRadiance+=uGlowC*(smoothstep(.34,.2,dt.r)*.45+smoothstep(.12,.6,-vCrv.x)*1.3)*uGlow*(.75+.35*sin(uT*2.+vB.y*4.));
      if(uDis>0.) totalEmissiveRadiance+=vec3(3.,.7,.12)*smoothstep(.12,0.,ds-uDis*1.05);`)
      .replace('#include <opaque_fragment>', `{ vec3 vd=normalize(vViewPosition); float fr=pow(1.-saturate(dot(normal,vd)),3.); outgoingLight+=reflectedLight.indirectDiffuse*fr*(isSkin>.5?.6:.3); if(isSkin>.5) outgoingLight+=vec3(.2,.05,.03)*reflectedLight.directDiffuse*.5*(1.-fr); }${F.FINISH}
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'actor9' + (detail.fine ? 'f' : '') + (skin === 'lord' ? 'w' : FOES.has(skin) ? 'e' : SCANNED.has(skin) ? 's' : ''); return m;
}

/* ---------- cast ---------- */
const U = (o) => ({ und: true, hunch: 0.1, bend: 0.08, armW: 0.22, sway: 1, reach: 0.55, curl: 0.5, stride: 1, ...o });
// one body, three looks: colour of skin and rags, and girth
// ladders: how far apart the rungs are, and how far in front of the body they stand
export const RUNG = 0.32, LADDER = 0.4;
export const TONES = [[0xffffff, 1, 1.75], [0xe6ccab, 0.94, 1.9], [0xb4c4d0, 1.06, 2]];
const CAST = {
  // how each hunter carries themselves: hip sway, stance width, arm swing, elbows held out, shoulder roll, spring in the step
  hero: { arms: 1, sway: 1.35, hunch: 0.05, step: { wide: 0.01, swing: 1.1, out: 0.05, roll: 1.7, bounce: 1.4 } }, mara: { arms: 1, sway: 1.35, step: { wide: -0.022, swing: 0.9, out: -0.05, roll: 0.75, bounce: 1.35 } }, cole: { arms: 1, sway: 1.4, hunch: 0.06, step: { wide: 0.035, swing: 1.08, out: 0.09, roll: 1.7, bounce: 0.7 } }, ines: {},
  thrall: U({ tones: TONES, hunch: 0.14, bend: 0.15, limp: 0.55, reach: 1.1, sway: 2.4, curl: 0.35 }),
  screamer: U({ hunch: 0.16, bend: 0.1, armW: 0.34, sway: 1.8, curl: 0.45, twitch: 1 }),
  ripper: U({ hunch: 0.12, bend: 0.35, armW: 0.42, curl: 0.5 }), stalker: U({ hunch: 0.12, bend: 0.62, armW: 0.3, curl: 0.55, twitch: 0.6 }),
  spitter: U({ hunch: 0.08, bend: 0.14, armW: 0.5, sway: 2.6, curl: 0.4 }), brute: U({ hunch: 0.2, bend: 0.22, armW: 0.46, sway: 1.7, curl: 0.75, stride: 0.95 }),
  knight: U({ hunch: 0.04, bend: 0.08, armW: 0.36, curl: 0.6 }), warlord: U({ hunch: 0.04, bend: 0.08, armW: 0.38, curl: 0.55, glow: 1.2 }), matron: U({ hunch: 0.1, bend: 0.06, armW: 0.42, curl: 0.35, sway: 1.5 }),
  husk: U({ v: ['thrall'], tones: TONES, hunch: 0.12 }),
};
export const KIND_NAMES = Object.keys(CAST);
export const ACTOR_FILES = [...new Set(KIND_NAMES.flatMap((k) => CAST[k].v || [k]))];
const made = {};
// middle and radius of the left eyeball, for blinking
function eyeOf(g) { const p = g.attributes.position, m = g.attributes.aMat, lo = [9, 9, 9], hi = [-9, -9, -9]; for (let i = 0; i < p.count; i++) { if (Math.floor(Math.floor(m.getX(i) * 255 + 0.5) / 24) !== 5 || p.getX(i) < 0) continue; const q = [p.getX(i), p.getY(i), p.getZ(i)]; for (let a = 0; a < 3; a++) { lo[a] = Math.min(lo[a], q[a]); hi[a] = Math.max(hi[a], q[a]); } } return lo[0] > 8 ? [0, 0, 0, 0] : [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2, (hi[1] - lo[1]) / 2]; }
export function kind(k, i = 0) {
  const C = CAST[k], f = C.v ? C.v[i % C.v.length] : k; if (made[k + f]) return made[k + f];
  const A = actor(f), len = (n) => Math.hypot(...A.off[BI[n]]); const p = { ul: len('shinL'), ll: len('footL'), ua: len('foreL'), fa: len('handL'), ankle: A.bind[BI.footL][10] }; { let y = 0, z = 0; for (const n of ['spine', 'chest', 'clavL', 'armL']) { y += A.off[BI[n]][1]; z += A.off[BI[n]][2]; } p.hip = p.ul + p.ll + p.ankle - 0.04; p.sh = [p.hip + y, z]; p.th = A.off[BI.thighL][1]; }
  if (C.carve && !A.carved) { F.carve(A.g, A.lod, C.carve, { [BI.head]: 0.18, [BI.handL]: 0.3, [BI.handR]: 0.3 }); A.carved = true; }
  if (C.und && !FOES.has(A.skin) && !A.adorned) { adorn(A, k, BI); A.adorned = true; }
  F.curve(A.g); if (!A.eye) A.eye = eyeOf(A.g);
  return (made[k + f] = { ...C, A, p, h: A.h, g: A.g });
}

/* ---------- gait: joint angles over one stride, measured in degrees from heel strike ---------- */
const curve = (pts) => { const n = 64, o = new Float32Array(n + 1); const P = [...pts.map(([t, v]) => [t - 100, v]), ...pts, ...pts.map(([t, v]) => [t + 100, v])]; for (let i = 0; i <= n; i++) { const t = (i / n) * 100; let k = 0; while (P[k + 1][0] <= t) k++; const [a, b, c, d] = [P[k - 1], P[k], P[k + 1], P[k + 2]], u = (t - b[0]) / (c[0] - b[0]), m1 = ((c[1] - a[1]) / (c[0] - a[0])) * (c[0] - b[0]), m2 = ((d[1] - b[1]) / (d[0] - b[0])) * (c[0] - b[0]), u2 = u * u, u3 = u2 * u; o[i] = ((2 * u3 - 3 * u2 + 1) * b[1] + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * c[1] + (u3 - u2) * m2) * (Math.PI / 180); } return (t) => { t = (t - Math.floor(t)) * n; const i = t | 0; return o[i] + (o[i + 1] - o[i]) * (t - i); }; };
const G = {
  walk: { hip: curve([[0, 27], [12, 24], [30, 6], [50, -13], [62, -4], [75, 20], [87, 31], [95, 29]]), knee: curve([[0, 4], [14, 18], [38, 5], [50, 12], [62, 40], [72, 62], [86, 28], [96, 3]]), ank: curve([[0, 2], [7, -7], [30, 6], [46, 11], [60, -18], [72, -4], [84, 2]]), toe: curve([[0, 0], [40, 0], [57, 26], [66, 6], [80, -6]]) },
  jog: { duty: 0.37, hip: curve([[0, 32], [12, 24], [30, -8], [38, -15], [50, -2], [66, 32], [80, 46], [92, 39]]), knee: curve([[0, 16], [13, 40], [27, 26], [37, 22], [50, 62], [64, 92], [76, 78], [89, 28]]), pitch: curve([[0, -12], [8, 0], [21, 3], [32, 28], [41, 50], [55, 68], [70, 44], [86, -8]]), toe: curve([[0, -8], [8, 0], [21, 3], [32, 26], [40, 24], [52, 4], [80, -6]]), lift: 0.04 },
  sprint: { duty: 0.29, hip: curve([[0, 38], [9, 30], [24, -12], [31, -20], [43, -8], [60, 40], [75, 64], [87, 54]]), knee: curve([[0, 20], [9, 40], [21, 26], [30, 18], [43, 70], [58, 114], [71, 100], [84, 48], [94, 20]]), pitch: curve([[0, -5], [6, 1], [16, 4], [25, 34], [34, 58], [47, 82], [61, 84], [76, 38], [89, -6]]), toe: curve([[0, -4], [8, 1], [16, 4], [25, 30], [32, 28], [46, 6], [80, -6]]), lift: 0.062 },
  run: { hip: curve([[0, 34], [15, 22], [36, -12], [46, -16], [62, 14], [78, 48], [90, 46]]), knee: curve([[0, 22], [14, 42], [32, 20], [44, 34], [62, 98], [74, 104], [90, 40]]), ank: curve([[0, 6], [15, 22], [34, -20], [42, -26], [60, -8], [85, 8]]), toe: curve([[0, 0], [22, 4], [35, 30], [45, 10], [70, 0]]) },
};

// How far one stride carries the body, in leg lengths, measured from the sweep of the planted foot
const sweep = (g, a, b) => { const x = (t) => { const h = g.hip(t), k = g.knee(t); return (Math.sin(h) + Math.sin(h - k)) / 2; }; return (x(a) - x(b)) / (b - a); };
G.walk.duty = 0.62; G.walk.len = sweep(G.walk, 0.04, 0.5); G.jog.len = sweep(G.jog, 0.03, 0.33); G.sprint.len = sweep(G.sprint, 0.02, 0.26);
export const GAIT = G;
// smooth flow through every key of a track: no stopping at each pose on the way
function keyed(ks, t, i) {
  const n = ks.length - 1; if (t <= ks[0][0]) return ks[0][1][i] || 0; if (t >= ks[n][0]) return ks[n][1][i] || 0;
  let k = 0; while (ks[k + 1][0] <= t) k++; const val = (j) => ks[j][1][i] || 0, gap = (j) => ks[j + 1][0] - ks[j][0], slope = (j) => (val(j + 1) - val(j)) / gap(j);
  const m = slope(k), at = (j) => { if (j === 0 || j === n) return 0; const a = slope(j - 1), b = slope(j); if (a * b <= 0) return 0; const w1 = 2 * gap(j) + gap(j - 1), w2 = gap(j) + 2 * gap(j - 1); return (w1 + w2) / (w1 / a + w2 / b); };
  const h = gap(k), u = (t - ks[k][0]) / h, u2 = u * u, u3 = u2 * u; return m === 0 && val(k) === val(k + 1) ? val(k) : (2 * u3 - 3 * u2 + 1) * val(k) + (u3 - 2 * u2 + u) * h * at(k) + (-2 * u3 + 3 * u2) * val(k + 1) + (u3 - u2) * h * at(k + 1);
}
// a blow starts in the hips and runs out to the hand
const LEAD = { hips: 0.05, spine: 0.035, chest: 0.018, neck: 0, head: 0.03, clavL: 0.01, clavR: 0.01, armL: 0, armR: 0, foreL: -0.018, foreR: -0.018, handL: -0.034, handR: -0.034 };
const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _m = new THREE.Matrix4(), _m2 = new THREE.Matrix4(), _a = V(), _b = V(), _c = V(), _d = V(), _e = V(), _f = V(), _g = V();
let contact;
function contactShadow() {
  if (!contact) {
    const canvas = document.createElement('canvas'); canvas.width = canvas.height = 64; const ctx = canvas.getContext('2d'), gr = ctx.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(0,0,0,.82)'); gr.addColorStop(0.46, 'rgba(0,0,0,.44)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, 64, 64);
    contact = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 1.1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(canvas), transparent: true, depthWrite: false })); contact.position.y = 0.016;
  }
  return contact.clone();
}
// Level of detail is picked per draw, so every instance shares one geometry.
export const detail = { bias: 1, shadow: 1, fine: 1 };
function pickLod(mesh, d, mirror) { const L = mesh.userData.lod, i = mirror ? 2 : d < (L[0][1] > 120000 ? 5.5 : 9) * detail.bias ? 0 : d < 24 * detail.bias ? 1 : 2, r = L[Math.min(i, L.length - 1)]; mesh.geometry.setDrawRange(r[0], r[1]); }

let serial = 0, acts = 0;
const ARMS = ['armL', 'foreL', 'handL', 'armR', 'foreR', 'handR'];
// weight in an attack: -1 loaded on the back foot, 1 driven onto the front foot
function stance(a) { const T = a.tr; if (!T.front) return 0; const h = T.hit[0], t = a.t + 0.05; return t < h * 0.62 ? -0.55 * smooth(0, h * 0.55, t) : t < h + 0.05 ? lerp(-0.55, 1, smooth(h * 0.62, h + 0.03, t)) : 1 - smooth(h + (T.dur - h) * 0.3, T.dur, t); }
const STEP = { wide: 0, swing: 1, out: 0, roll: 1, bounce: 1 };
export class Character {
  constructor(k, scale = 1, variant) {
    const K = (this.K = kind(k, (this.v = variant ?? serial++))); this.kind = this.style = k; this.scale = scale; this.h = K.h * scale;
    this.root = new THREE.Group(); this.body = new THREE.Group(); this.contact = contactShadow(); this.root.add(this.body, this.contact); this.root.scale.setScalar(scale);
    this.bones = RIG.map(([n], i) => { const b = new THREE.Bone(); b.name = n; b.position.fromArray(K.A.off[i]); return b; }); RIG.forEach(([, p], i) => { if (p) this.bones[BI[p]].add(this.bones[i]); }); this.b = Object.fromEntries(RIG.map(([n], i) => [n, this.bones[i]]));
    this.mat = charMaterial(K.glow || 0, K.A.skin); this.u = this.mat.userData.u; this.u.uEyeP.value.fromArray(K.A.eye); if (K.flesh) { this.u.uFlesh.value = K.flesh[0]; this.u.uFleshC.value.set(K.flesh[1]); } this.look(this.mat); const girth = K.tones?.[this.v % K.tones.length][1] || 1; this.b.hips.scale.set(girth, 1, girth); const mesh = (this.mesh = new THREE.SkinnedMesh(K.g, this.mat)); mesh.userData.lod = K.A.lod; mesh.castShadow = mesh.receiveShadow = true; mesh.customDepthMaterial = depthMat; mesh.frustumCulled = false;
    mesh.onBeforeRender = (r, s, cam) => { pickLod(mesh, _g.setFromMatrixPosition(cam.matrixWorld).distanceTo(this.root.position), cam.mirror); if (this.u.uArm) this.drape(); }; mesh.onBeforeShadow = () => { const r = K.A.lod[Math.min(detail.shadow, K.A.lod.length - 1)]; mesh.geometry.setDrawRange(r[0], r[1]); };
    this.body.add(this.bones[0], mesh); mesh.bind(new THREE.Skeleton(this.bones, K.A.inv), new THREE.Matrix4());
    this.cur = new Float32Array(NF); this.tgt = new Float32Array(NF); this.ph = Math.random(); this.act = null; this.fall = 0; this.fallDir = 1; this.t = Math.random() * 10; this.aimW = 0; this.gripL = this.gripR = 0; this.sw = new Float32Array(16); this.py = 0; this.pv = V(); this.lp = V(); this.lag = V(); this.hx = 0; this.flinch = 0; this.fx = 0; this.fz = 1; this.run = 0; this.go = 0; this.ox = new Float32Array(NF); this.ov = new Float32Array(NF); this.last = new Float32Array(NF); this.key = ''; this.vel = V(); this.acc = V(); this.lr = 0; this.lp2 = V(NaN, 0, 0); this.feet = [0, 1].map(() => ({ on: 0, x: 0, z: 0, ox: 0, oz: 0 })); this.live = false; this.jog = 0; this.top = 0;
  }
  // where the arms are now, in the space of the mesh, for the cloth in the vertex shader
  drape() {
    const { b, u } = this, I = _m.copy(this.mesh.matrixWorld).invert(), at = (v, n) => v.setFromMatrixPosition(b[n].matrixWorld).applyMatrix4(I);
    ['L', 'R'].forEach((s, i) => { const [S, E, H] = u.uArm.value.slice(i * 3); at(S, 'arm' + s); at(E, 'fore' + s); at(H, 'hand' + s); S.lerp(E, 0.22); H.add(_g.copy(H).sub(E).multiplyScalar(0.4)); at(u.uArm.value[6 + i * 2], 'shin' + s); at(u.uArm.value[7 + i * 2], 'foot' + s); });
    u.uBack.value.set(0, 0, -1).transformDirection(b.chest.matrixWorld).transformDirection(I);
  }
  look(m) { const L = this.K.tones; if (L) m.color.set(L[this.v % L.length][0]).multiplyScalar(L[this.v % L.length][2]); return m; }
  play(n, o = {}) { this.act = { id: ++acts, tr: TRACKS[n], n, t: 0, sp: o.speed || 1, hits: 0 }; return this.act; }
  // x: pushed to the side, z: 1 back from a blow to the front, -1 forward from one behind
  jolt(a = 1, x = 0, z = 1) { this.kick = Math.min(1.4, (this.kick || 0) + a); this.fx = x; this.fz = z; }
  // on a ladder: each hand and foot holds a rung while the body rises past it, then reaches two rungs up. The opposite hand and foot go together.
  rungs() {
    const c = this, p = c.K.p, k = c.scale, h = c.root.position.y / (RUNG * 2);
    const bend = (up, low, f, y) => { const d = clamp(Math.hypot(f, y), Math.abs(up - low) + 0.02, up + low - 0.01), at = Math.atan2(f, -y), b = Math.acos(clamp((d * d - up * up - low * low) / (2 * up * low), -1, 1)); return [at, b, Math.atan2(low * Math.sin(b), up + low * Math.cos(b))]; };
    for (const [q, o, z] of [['L', 0, 1], ['R', 0.5, -1]]) {
      const hold = (o) => { const u = (h + o) - Math.floor(h + o), w = smooth(0.6, 1, u); return [RUNG * 2 * (w - u), Math.sin(w * Math.PI)]; };
      const [ay, al] = hold(o), [fy, fl] = hold(o + 0.5);
      const a = bend(p.ua, p.fa + 0.1, (LADDER - 0.07) / k - p.sh[1] - al * 0.1, (0.3 + RUNG * 5 + ay) / k - p.sh[0]);
      c.set('arm' + q, a[2] - a[0], 0, z * 0.1); c.set('fore' + q, -a[1]); c.set('hand' + q, 0.1);
      const l = bend(p.ul, p.ll, LADDER / k - 0.12 - fl * 0.1, (0.3 + fy) / k + p.ankle - p.hip - p.th);
      c.set('thigh' + q, -l[0] - l[2], 0, z * 0.07); c.set('shin' + q, l[1]); c.set('foot' + q, l[0] + l[2] - l[1] + 0.12);
    }
    c.set('head', -0.25);
  }
  set(n, x, y = 0, z = 0) { const i = BI[n] * 3; this.tgt[i] = x; this.tgt[i + 1] = y; this.tgt[i + 2] = z; }
  add(n, x, y = 0, z = 0) { const i = BI[n] * 3; this.tgt[i] += x; this.tgt[i + 1] += y; this.tgt[i + 2] += z; }
  update(dt, s) { this.s = s; // s: speed, rel (move dir relative to facing), crouch, aim, pitch, cling, down
    const c = this, K = c.K, p = K.p, und = K.und, st = K.step || STEP; c.t += dt; const sp = (s.speed || 0) / c.scale, jog = (c.jog = damp(c.jog, smooth(2.2, 3.3, sp), 10, dt)), fast = (c.fast = damp(c.fast || 0, smooth(3.9, 5.7, sp), 8, dt)), run = (c.run = jog * lerp(0.62, 1, fast)), go = (c.go = damp(c.go, s.hop > 0 ? 0 : clamp(sp / 0.9), s.hop > 0 ? 26 : 12, dt)), cr = (c.cr = damp(c.cr || 0, s.crouch || 0, 11, dt)), aim = s.aim ? 1 : 0; c.aimW = damp(c.aimW, aim, 14, dt); c.lk = damp(c.lk || 0, s.look || 0, 12, dt);
    const W = G.walk, J = G.jog, R = G.sprint, leg = p.ul + p.ll, act = c.act, env = act ? stance(act) : 0;
    // cues for braking, turning, danger, tiredness and wounds: each fades in and out, and none changes speed or aim
    const ease = (k, up, down) => { const v = s[k] || 0, o = c[k] || 0; return (c[k] = damp(o, v, Math.abs(v) > Math.abs(o) ? up : down, dt)); }, brake = ease('brake', 26, 7), pivot = ease('pivot', 26, 11), guard = ease('guard', 9, 6) * (1 - aim) * (1 - fast * 0.8), tired = ease('tired', 3, 2) * (1 - aim), hurt = ease('hurt', 3, 3) * (1 - aim), limp = Math.max((K.limp || 0) * (1 - run), hurt * 0.5 * (1 - run * 0.75)), low = Math.abs(pivot);
    const amp = go * lerp(lerp(0.82, 1, Math.min(1, sp / 2)), lerp(lerp(0.78, 1, smooth(2.2, 4.4, sp)), 1, fast), jog) * (1 - cr * 0.2) * (1 - Math.abs(env) * 0.6);
    const stride = Math.max(0.5, lerp(lerp(W.len, J.len, jog), R.len, fast) * leg * Math.max(0.55, amp) * (K.stride || 1) * lerp(0.55, 1, Math.abs(Math.cos(s.rel || 0)))), back = (c.back = Math.cos(s.rel || 0) < (c.back < 0 ? 0 : -0.3) ? -1 : 1), pp = c.ph; c.ph += (sp * dt / stride) * back; c.step = Math.floor(c.ph * 2) !== Math.floor(pp * 2) && go > 0.3;
    c.contact.visible = !s.air && c.root.position.y < 0.12 && !s.dead; c.tgt.fill(0);
    // how the body is being pushed around: it leans into turns and into every start and stop
    const yaw = c.root.rotation.y, sy = Math.sin(yaw), cy = Math.cos(yaw), P = c.root.position; let lf = 0, ls2 = 0;
    if (c.live && dt > 1e-4) { const vx = (P.x - c.lp2.x) / dt, vz = (P.z - c.lp2.z) / dt, v2 = vx * vx + vz * vz; if (v2 < 200) { const ox = c.vel.x, oz = c.vel.z, q = 1 - Math.exp(-14 * dt); c.vel.x += (vx - ox) * q; c.vel.z += (vz - oz) * q; const e = 1 - Math.exp(-9 * dt); c.acc.x += ((c.vel.x - ox) / dt - c.acc.x) * e; c.acc.z += ((c.vel.z - oz) / dt - c.acc.z) * e; } else { c.vel.set(0, 0, 0); c.acc.set(0, 0, 0); } c.lp2.copy(P); lf = clamp((c.acc.x * sy + c.acc.z * cy) * 0.013, -0.2, 0.22); ls2 = clamp((c.acc.x * cy - c.acc.z * sy) * 0.015, -0.2, 0.2); }
    const free = s.dead || s.air || s.cling || s.climb || s.roll || s.down || (s.hop > 0 && s.hop < 0.62) ? 0 : 1; lf *= free; ls2 *= free;
    const f = Math.abs(Math.cos(s.rel || 0)), sd = Math.sin(s.rel || 0) * back, lean = K.hunch || 0.02, bend = (K.bend || 0.03) + cr * 1.02 + (und ? run * 0.1 : 0) + Math.abs(ls2) * 0.4 + brake * 0.46 + low * 0.36 + guard * 0.15, br = Math.sin((c.bt = (c.bt || 0) + dt * (1.7 + 2.6 * tired))) * (0.022 + 0.04 * tired), sway = K.sway || 1;
    const idle = (1 - go) * (1 - cr), shift = Math.sin(c.t * 0.45) * idle;
    const mix = (a, b, d) => lerp(lerp(a, b, jog), d, fast);
    // one leg at phase t: thigh, shin and foot angles
    const pose = (t, q, z) => {
      const drag = q === 'R' ? 1 - limp * 0.55 : 1, H = mix(W.hip(t), J.hip(t), R.hip(t)) * amp * drag, kn = mix(W.knee(t), J.knee(t), R.knee(t)) * amp * (q === 'R' ? 1 - limp * 0.8 : 1), st = cr > 0.5 ? (q === 'L' ? 0.32 : -0.18) * (1 - go) * (cr - 0.5) * 2 : 0, stag = idle * (und ? 0.1 : 0.06) * z;
      const front = act?.tr.front === q ? 1 : -1, e = Math.max(0, env) * (1 - cr * 0.7), wind = Math.max(0, -env) * (1 - cr * 0.7), dp = (act?.tr.deep || 1) * (und ? 1 : 1.3);
      const th = -H * f - bend * (q === 'L' ? 1.06 : 0.94) - st - stag + (front > 0 ? -0.62 : 0.34) * e * dp + (front > 0 ? 0.1 : -0.3) * wind, sh = kn * lerp(0.55, 1, f) + bend * 1.78 + (q === 'R' ? 0.35 * (1 - go) * Math.max(0, cr - 0.5) * 2 : 0) + Math.max(0, stag) * 1.5 + (front > 0 ? 0.66 : 0.3) * e * dp + 0.32 * wind;
      const flat = clamp(-(th + sh) * lerp(0.92, 0.5, go * (1 - cr)) - W.ank(t) * amp + (q === 'R' ? limp * go * 0.35 : 0), -0.8, 0.75), ft = lerp(flat, clamp(lerp(J.pitch(t), R.pitch(t), fast) * amp - (th + sh), -1.1, 0.95), jog);
      return [th, sh, e || wind ? lerp(ft, -(th + sh) + (front > 0 ? 0 : 0.45 * e), Math.min(1, e + wind)) : ft, H];
    };
    const legs = [];
    for (const [q, z, o] of [['L', 1, 0], ['R', -1, 0.5]]) {
      const t = c.ph + o, a = pose(t, q, z), wide = 0.05 + (und ? 0.05 : 0.02) * (1 - fast * 0.8) - fast * 0.03 + st.wide * (1 - fast * 0.6) + cr * 0.12 + (s.aim ? 0.06 : 0) + idle * (0.02 - z * shift * 0.03) + Math.abs(env) * 0.07; legs.push(a);
      c.set('thigh' + q, a[0], 0, a[3] * sd * 0.5 + z * wide); c.set('shin' + q, a[1]); c.set('foot' + q, a[2], z * (0.13 + (s.aim ? 0.1 : 0)), -z * wide * 0.8); c.set('toe' + q, -mix(W.toe(t), J.toe(t), R.toe(t)) * amp);
    }
    const a1 = c.ph * 6.283, SI = Math.cos(a1 - 0.3 * jog), CO = Math.cos(a1 * 2), tw = Math.cos(a1) * amp * f, tc = Math.cos(a1 - 0.22 * jog) * amp * f, lat = Math.sin(a1 + 0.35) * amp, bob = Math.sin(a1 * 2 + 0.6) * amp * jog * st.bounce;
    const ahead = Math.max(-0.3, Math.cos(s.rel || 0)) * (1 - aim * 0.7), tip = und ? 0 : (jog * 0.09 + fast * 0.15) * ahead, turnK = und ? 1 : 1.4;
    c.set('hips', run * 0.08 + lf * 0.5, -tw * turnK * lerp(0.09, 0.2, run) - sd * 0.25 * go, lat * lerp(0.045, 0.06, run) * sway + shift * 0.03 - ls2);
    c.set('spine', lean * 0.55 + run * 0.13 * f + tip * 0.62 + cr * 0.3 + br + lf * 0.5 + bob * 0.03, tw * turnK * lerp(0.08, 0.2, run) + sd * 0.12 * go, -lat * 0.05 * sway - shift * 0.02 + ls2 * 0.15); c.set('chest', lean * 0.55 + run * 0.08 + tip * 0.38 + cr * 0.2 + br * 1.3 - CO * 0.012 * go + lf * 0.3 + bob * 0.045, tc * turnK * lerp(0.1, 0.3, run) + sd * 0.12 * go, -lat * 0.03 * sway + ls2 * 0.2);
    c.set('neck', -lean * 0.45 - cr * 0.22 - run * 0.09 - tip * 0.42 - lf * 0.5, -tc * 0.14, lat * 0.02 + ls2 * 0.3); c.set('head', -lean * 0.5 - run * 0.1 - tip * 0.42 - cr * 0.22 - lf * 0.5 - bob * 0.05, clamp(c.lk, -0.95, 0.95) - tc * 0.1 + idle * Math.sin(c.t * 0.31) * 0.1, (K.limp ? Math.sin(c.t * 0.9) * 0.16 : 0) + lat * 0.02 + ls2 * 0.3);
    if (K.twitch) { const w = Math.sin(c.t * 1.7) * Math.sin(c.t * 0.61 + 1); if (w > 0.72) { c.add('head', Math.sin(c.t * 41) * 0.09, Math.sin(c.t * 37) * 0.12, Math.sin(c.t * 29) * 0.14); c.add('handL', Math.sin(c.t * 43) * 0.2); } }
    if (!und) c.alive(dt, s, idle, amp, a1, run);
    const swing = lerp(0.42, 0.86, run) * amp * st.swing, hunt = s.alert ? 1 : 0;
    if (und) {
      const aw = K.armW, w1 = Math.sin(c.t * 1.3) * 0.06, w2 = Math.cos(c.t * 1.1) * 0.06; c.set('jaw', 0.1 + hunt * 0.22 + Math.sin(c.t * 5) * 0.035); c.set('armL', SI * swing - hunt * K.reach + w1 + 0.06, 0, aw + run * 0.1); c.set('armR', -SI * swing - hunt * K.reach * 0.84 + w2 + 0.06, 0, -aw - run * 0.1); c.set('foreL', -0.38 - hunt * 0.45 - run * 0.4 - Math.max(0, -SI) * swing * 0.5); c.set('foreR', -0.38 - hunt * 0.36 - run * 0.4 - Math.max(0, SI) * swing * 0.5); c.set('handL', -0.1 - hunt * 0.3, 0, -0.1); c.set('handR', -0.1 - hunt * 0.3, 0, 0.1);
      if (s.alert && (K.hunch > 0.35)) { c.add('clavL', 0, 0, 0.16); c.add('clavR', 0, 0, -0.16); }
    } else { const cc = K.arms ? 1 : 0, SL = Math.cos(a1 - 0.3 * jog - 0.5); for (const [q, z, k, k2] of [['L', 1, SI, SL], ['R', -1, -SI, -SL]]) { c.set('arm' + q, k * swing * (k > 0 ? 0.72 : 1.1) + 0.05 + run * 0.1 - cr * 0.3 - idle * 0.02 + bob * 0.08, -z * run * 0.12, z * (0.17 + st.out + run * 0.1 + idle * 0.03 + Math.max(0, k) * run * 0.1)); c.set('fore' + q, -0.28 - run * 0.66 - fast * 0.34 - cr * 0.5 - Math.max(0, -k2) * swing * 0.75 + Math.max(0, k2) * swing * 0.3 - idle * 0.12 - bob * 0.1); c.set('hand' + q, cc * (0.55 + run * 0.4 + k2 * 0.16 * amp) * (c['grip' + q] > 0.5 ? 1 : 0), 0, -z * 0.06); } }
    for (const [q, z, k] of [['L', 1, SI], ['R', -1, -SI]]) c.add('clav' + q, 0, k * 0.1 * amp * z * st.roll, z * (run * 0.05 + Math.abs(br) + Math.max(0, k) * 0.05 * amp * st.roll));
    if (!und && guard > 0.01) { const g = guard * (1 - run * 0.6); c.add('spine', 0.1 * g); c.add('chest', 0.07 * g, 0.1 * g, 0); c.add('neck', -0.08 * g); c.add('head', -0.08 * g); c.add('armL', -0.34 * g, 0, 0.05 * g); c.add('armR', -0.2 * g, 0, -0.07 * g); c.add('foreL', -0.72 * g); c.add('foreR', -0.6 * g); }
    if (tired > 0.01) { c.add('spine', 0.1 * tired); c.add('chest', 0.06 * tired); c.add('head', -0.05 * tired); }
    if (hurt > 0.01) { c.add('spine', 0.07 * hurt, 0, -0.06 * hurt); c.add('foreL', -0.3 * hurt * (1 - run)); }
    // braking sits back over bent knees; a pivot drops, and the hips lead the shoulders round
    if (brake > 0.01) { c.add('hips', -0.13 * brake); c.add('spine', -0.05 * brake); c.add('armL', -0.16 * brake, 0, 0.12 * brake); c.add('armR', -0.16 * brake, 0, -0.12 * brake); }
    if (low > 0.01) { c.add('hips', 0.03 * low, -0.24 * pivot, 0); c.add('spine', 0.06 * low, 0.1 * pivot, 0); c.add('chest', 0, 0.12 * pivot, 0); c.add('armL', 0, 0, 0.16 * low); c.add('armR', 0, 0, -0.16 * low); }
    // a quick step: load the far leg, push, and land with the feet apart
    if (s.hop > 0) { const h = s.hop, a = s.rel || 0, x = Math.sin(a), y = Math.cos(a), u = smooth(0, 0.14, h) * (1 - smooth(0.42, 0.8, h)), l = smooth(0.4, 0.62, h) * (1 - smooth(0.72, 1, h)); for (const [q, z] of [['L', 1], ['R', -1]]) { const lead = (z * x > 0 ? 1 : -1) * Math.abs(x); c.set('thigh' + q, -0.42 - 0.3 * l - 0.3 * u * y * z, 0, z * 0.09 + x * u * (lead > 0 ? 0.55 : 0.22) + z * l * 0.16); c.set('shin' + q, 0.72 + 0.4 * l + 0.25 * u * (lead > 0 ? 1 : 0.2)); c.set('foot' + q, -0.25); } c.add('spine', 0.12 + 0.12 * l - 0.12 * u * y, 0, -x * 0.16 * u); c.add('hips', 0, 0, x * 0.14 * u); }
    if (aim) { const pt = s.pitch || 0; c.set('spine', 0.06 - pt * 0.35 + cr * 0.15, -0.18, 0); c.set('chest', 0.05 - pt * 0.45 + cr * 0.1, -0.32, 0); c.set('neck', 0, 0.2, 0); c.set('head', 0.08 - pt * 0.15 - cr * 0.2, 0.28, -0.12); }
    if (s.torch && !aim) { c.set('armL', -0.75, 0, 0.1); c.set('foreL', -0.75); c.set('handL', 0); }
    if (s.climb) c.rungs();
    if (s.cling) { c.set('armL', -2.6, 0, 0.9); c.set('armR', -1.7, 0, -1.1); c.set('foreL', -0.8); c.set('foreR', -1.1); c.set('thighL', -1.4, 0, 0.9); c.set('thighR', -0.8, 0, -0.9); c.set('shinL', 1.7); c.set('shinR', 1.4); c.set('neck', -0.6); c.set('head', -0.7, Math.sin(c.t) * 0.5, 0); }
    if (s.air) { c.set('armL', -1.5, 0, 0.7); c.set('armR', -1.9, 0, -0.7); c.set('thighL', -1.2, 0, 0.2); c.set('thighR', -0.3, 0, -0.2); c.set('shinL', 1.5); c.set('shinR', 1); c.set('jaw', 0.7); }
    if (s.ram) { c.set('spine', 0.45); c.set('chest', 0.5, 0.35, 0); c.set('head', -0.75, -0.2, 0); c.set('armR', -0.9, 0, 0.3); c.set('foreR', -1.9); c.set('armL', 0.5, 0, 0.4); c.set('foreL', -0.9); }
    if (s.down) { c.set('thighL', -1.5, 0, 0.2); c.set('shinL', 1.6); c.set('thighR', -0.1, 0, -0.2); c.set('shinR', 1.7); c.set('footR', 0.7); c.set('spine', 0.5); c.set('chest', 0.4); c.set('head', 0.5); c.set('armL', -0.7, 0, 0.1); c.set('armR', -0.2, 0, -0.2); }
    if (s.roll > 0) { c.set('hips', 0, 0, 0); c.set('spine', 0.75, 0.25, 0.1); c.set('chest', 0.75, 0.3, 0.1); c.set('neck', 0.35); c.set('head', 0.55); for (const [q, z] of [['L', 1], ['R', -1]]) { c.set('thigh' + q, -2, 0, z * 0.1); c.set('shin' + q, 2.1); c.set('arm' + q, -1.2); c.set('fore' + q, -1.6); } }
    if (s.stag) { c.stT = (c.stT || 0) + dt; const hard = Math.exp(-c.stT * 2.2), w = Math.sin(c.t * 4.1) * (0.1 + hard * 0.22), w2 = Math.sin(c.t * 2.9 + 1) * (0.07 + hard * 0.16), sag = 1 - hard; c.set('hips', 0, w * 0.6, w2 * 0.7); c.set('spine', lerp(-0.25, 0.42, sag), w, w * 0.8); c.set('chest', lerp(-0.3, 0.36, sag), w * 1.2, w2); c.set('neck', 0.1, 0, w); c.set('head', lerp(-0.3, 0.5, sag), w2, w * 1.8); c.set('armL', 0.1 - hard * 0.7 + w, 0, 0.25 + hard * 0.8); c.set('armR', 0.1 - hard * 0.5 - w, 0, -0.25 - hard * 0.7); c.set('foreL', -0.35 - hard * 0.5 + w2); c.set('foreR', -0.3 - hard * 0.6 - w2); for (const q of ['L', 'R']) { c.add('thigh' + q, -0.26); c.add('shin' + q, 0.5); c.add('foot' + q, -0.24); } } else c.stT = 0;
    if (s.dead) { c.set('armL', -0.5, 0, 0.9); c.set('armR', 0.25, 0, -0.7); c.set('foreL', -0.7); c.set('foreR', -0.35); c.set('thighL', -0.45, 0, 0.22); c.set('thighR', 0.05, 0, -0.14); c.set('shinL', 0.8); c.set('shinR', 0.2); c.set('footL', 0.5); c.set('footR', 0.55); c.set('head', 0.12, 0.7 * c.fallDir, 0.1); c.set('jaw', 0.35); c.set('spine', 0.02); c.set('chest', 0.05, 0.12, 0); }
    if (s.dead) { const k = smooth(0, 0.26, c.dt || 0) * (1 - smooth(0.4, 1, c.fall)); if (k > 0.001) { for (const [q, a, b] of [['L', -0.12, 1.62], ['R', -0.5, 1.8]]) { const i = BI['thigh' + q] * 3, j = BI['shin' + q] * 3, m = BI['foot' + q] * 3; c.tgt[i] = lerp(c.tgt[i], a, k); c.tgt[j] = lerp(c.tgt[j], b, k); c.tgt[m] = lerp(c.tgt[m], 0.5, k); } c.add('spine', 0.35 * k * c.fallDir, 0.15 * k); c.add('chest', 0.3 * k * c.fallDir); c.add('head', 0.45 * k, 0, 0.25 * k); } }
    let open = 0; if (c.act) {
      const a = c.act; a.t += dt * a.sp; const tr = a.tr; tr.map ||= mapT(tr); for (const n in tr.map) { const ks = tr.map[n], t = a.t + (LEAD[n] || 0) * Math.min(1.6, tr.dur); c.set(n, keyed(ks, t, 0), keyed(ks, t, 1), keyed(ks, t, 2)); }
      if (tr.front && !tr.map.hips) c.add('hips', Math.max(0, env) * (und ? 0.08 : 0.13), (tr.front === 'R' ? 1 : -1) * env * (und ? 0.26 : 0.38), 0);
      // shoulders travel with a raised arm, claws spread before a strike
      for (const [q, z] of [['L', 1], ['R', -1]]) if (tr.map['arm' + q]) { const x = c.tgt[BI['arm' + q] * 3]; c.add('clav' + q, 0, z * clamp(-x * 0.1, -0.2, 0.2), z * clamp(-x * 0.16, 0, 0.42)); } open = und ? 1 : 0; if (a.t >= tr.dur) c.act = null;
    }
    if (!und && c.live) c.loosen(dt, s, lf, ls2, amp, free);
    // fingers: weapons are gripped, claws stay hooked and open as they swing
    const tw2 = Math.sin(c.t * 2.3); for (const [q, z] of [['L', -1], ['R', 1]]) { const g = c['grip' + q], base = und ? K.curl * (1 - open * 0.6) : 0.32, a = lerp(base * (0.75 + 0.1 * tw2), 1.35, g), b = lerp(base * 1.35, 1.5, g); for (let i = 2; i < 6; i++) { const sp2 = (i - 3.4) * (0.05 + open * 0.13) * (1 - g); c.set(`f${i}a${q}`, sp2 + (und ? 0 : 0), 0, z * (a + i * 0.045 * (1 - g))); c.set(`f${i}b${q}`, 0, 0, z * b); } c.set(`f1a${q}`, lerp(0.1, 0.35, g), 0, z * lerp(0.15, 0.55, g)); c.set(`f1b${q}`, 0, 0, z * lerp(0.2, 0.75, g)); }
    c.kick = damp(c.kick || 0, 0, 11, dt); c.flinch = damp(c.flinch, c.kick, 34, dt); if (c.flinch > 0.01) { const k = c.flinch, z = k * c.fz; c.add('chest', -0.32 * z, c.fx * 0.4 * k, 0); c.add('head', -0.4 * z, -c.fx * 0.3 * k, c.fx * 0.3 * k); c.add('spine', -0.14 * z, c.fx * 0.2 * k, 0); }
    // A change of action carries the old pose and its momentum into the new one, then lets go of it. Nothing is smoothed in between, so no movement is dulled.
    const cu = c.cur, key = `${c.act ? c.act.id : 0}|${s.roll > 0 ? 1 : s.hop > 0 ? 2 : 0}|${s.stag ? 1 : 0}|${s.dead ? 1 : 0}|${s.air ? 1 : 0}|${s.ram ? 1 : 0}|${s.down ? 1 : 0}|${s.torch ? 1 : 0}|${aim}|${s.cling ? 1 : 0}|${s.climb ? 1 : 0}|${s.alert ? 1 : 0}|${back}|${c.gripL}`;
    if (key !== c.key) { const first = c.key === ''; c.key = key; c.ease = s.dead ? 9 : s.roll > 0 || s.hop > 0 ? 26 : c.act ? 21 : 14; for (let i = 0; i < NF; i++) { const v = (cu[i] - c.last[i]) / Math.max(dt, 0.008); c.ox[i] = first ? 0 : cu[i] - c.tgt[i]; c.ov[i] = first ? 0 : clamp(v * 0.7, -14, 14); } }
    { const w = c.ease || 14, e = Math.exp(-w * dt), X = c.ox, Y = c.ov; for (let i = 0; i < NF; i++) { const j = Y[i] + w * X[i]; X[i] = (X[i] + j * dt) * e; Y[i] = (Y[i] - w * j * dt) * e; c.last[i] = cu[i]; cu[i] = c.tgt[i] + X[i]; } }
    // planted feet: the hips ride on whichever leg reaches lower, toes included. A run leaves the ground between steps.
    const span = (a, sh, ft, z) => { const b = a + sh; ft += b; return (p.ul * Math.cos(a) + p.ll * Math.cos(b)) * Math.cos(z) + p.ankle * Math.cos(ft) + Math.max(0, Math.sin(ft)) * 0.15 + Math.max(0, -Math.sin(ft)) * 0.05; }, reach = (q) => span(cu[BI['thigh' + q] * 3], cu[BI['shin' + q] * 3], cu[BI['foot' + q] * 3], cu[BI['thigh' + q] * 3 + 2]);
    const rl = reach('L'), rr = reach('R'); let top = Math.max(rl, rr) + 0.028 * Math.log(1 + Math.exp(-Math.abs(rl - rr) / 0.028)) * go; const duty = mix(W.duty, J.duty, R.duty);
    if (jog > 0.02 && free) { const h = (c.ph * 2 - Math.floor(c.ph * 2)) / 2, left = Math.floor(c.ph * 2) % 2 === 0, q = left ? 'L' : 'R', z = left ? 1 : -1; let y; if (h < duty) y = left ? rl : rr; else { const a = pose(duty, q, z), b = pose(0, left ? 'R' : 'L', -z), u = (h - duty) / (0.5 - duty); y = lerp(span(a[0], a[1], a[2], 0), span(b[0], b[1], b[2], 0), u) + lerp(J.lift, R.lift, fast) * 4 * u * (1 - u) * amp; } top = lerp(top, y, jog * Math.min(1, go * 1.2)); }
    if (s.climb) top = p.hip;
    c.top = c.top && dt < 0.2 && !s.dead ? damp(c.top, top, 60, dt) : top; c.hx = damp(c.hx, (lat * 0.022 * sway + shift * 0.018) * (1 - (s.dead ? 1 : 0)), 12, dt); const H = c.bones[0]; H.position.set(c.hx + Math.sin(ls2) * c.top, c.top * Math.cos(ls2) + (s.cling || s.air ? 0.2 : 0), Math.sin(lf * 0.5) * c.top * 0.5 + Math.max(0, env) * (und ? 0.1 : 0.19));
    c.secondary(dt, s); for (let i = 0; i < NB; i++) c.bones[i].rotation.set(cu[i * 3], cu[i * 3 + 1], cu[i * 3 + 2]);
    // hands that were on a gun leave it smoothly
    if (c.ikd) { c.hb = 0.16; c.ikd = 0; } if (c.hb > 0) { const w = smooth(0, 0.16, c.hb); for (const n of ARMS) if (c.hold?.[n]) c.b[n].quaternion.slerp(c.hold[n], w); c.hb -= dt; }
    if (c.live && free) c.plant(dt, s, duty, go, sy, cy); else { c.sink = 0; for (const q of c.feet) q.on = q.ox = q.oz = q.g = 0; }
    if (s.dead) { c.dt = (c.dt || 0) + dt; const T = Math.max(0, c.dt - 0.2) / (0.6 * Math.sqrt(c.scale)); c.fall = T < 1 ? T * T * (0.35 + 0.65 * T) : 1 - 0.045 * Math.sin(Math.min(1, (T - 1) * 3.2) * Math.PI); } else { c.dt = 0; c.fall = damp(c.fall, 0, 8, dt); } c.body.rotation.x = -c.fall * 1.5 * c.fallDir + (s.rollA || 0) + (s.air ? 0.5 : 0) + (s.cling ? -0.2 : 0); c.body.position.y = c.fall * 0.13 + (s.hop > 0 ? 0.1 * Math.sin(clamp(s.hop / 0.62) * Math.PI) : 0); if (s.rollA) { const a = s.rollA, h = 0.4; c.body.position.y += h - h * Math.cos(a); c.body.position.z = -h * Math.sin(a); c.body.rotation.z = 0.32 * Math.sin(a / 2); } else { c.body.position.z = damp(c.body.position.z, 0, 12, dt); c.body.rotation.z = damp(c.body.rotation.z, 0, 14, dt); }
  }
  // Small signs of life: blinking, eyes that move before the head, glances, a shrug under the straps, and hair and cloth ends that trail behind.
  alive(dt, s, idle, amp, a1, run) {
    const c = this, u = c.u, rest = s.dead || s.stag || s.down || c.act ? 0 : 1, calm = idle * rest * (1 - (c.guard || 0)) * (s.aim ? 0 : 1);
    if ((c.bl = (c.bl ?? 1 + Math.random() * 3) - dt) < -0.17) c.bl = Math.random() < 0.18 ? 0.1 : 1.8 + Math.random() * 4.2;
    const blink = c.bl < 0 ? Math.sin(clamp(-c.bl / 0.17) * Math.PI) : 0; c.shut = damp(c.shut || 0, s.dead ? 0.92 : s.aim ? 0.24 : (c.hurt || 0) * 0.22, s.dead ? 3 : 10, dt); u.uLid.value = Math.max(blink, c.shut);
    if ((c.gt = (c.gt ?? 1) - dt) < 0) { c.gt = 1.4 + Math.random() * 3.6; const away = Math.random() < 0.62; c.gx = away ? (Math.random() * 2 - 1) * 0.62 : 0; c.gy = away ? (Math.random() - 0.6) * 0.16 : 0; }
    c.ex = damp(c.ex || 0, (c.gx || 0) * rest, 26, dt); c.gw = damp(c.gw || 0, (c.gx || 0) * calm, 4.2, dt); c.gv = damp(c.gv || 0, (c.gy || 0) * calm, 4.2, dt);
    const lead = clamp((c.ex - c.gw) * 0.5, -0.2, 0.2); u.uGaze.value.set(lead + Math.sin(c.t * 2.7) * 0.012, clamp(((c.gy || 0) - c.gv) * 0.5, -0.1, 0.1));
    c.add('neck', c.gv * 0.4, c.gw * 0.4, 0); c.add('head', c.gv * 0.6, c.gw * 0.6, -c.gw * 0.08); c.add('chest', 0, c.gw * 0.14, 0);
    // now and then the load is shrugged back into place
    if ((c.fd = (c.fd ?? 5 + Math.random() * 6) - dt) < -1.7) c.fd = 7 + Math.random() * 9;
    const f = c.fd < 0 ? Math.sin(clamp(-c.fd / 1.7) * Math.PI) ** 2 * calm : 0; c.fk = damp(c.fk || 0, f, 18, dt); if (c.fk > 0.002) { const k = c.fk; c.add('clavL', 0, -0.06 * k, 0.17 * k); c.add('clavR', 0, 0.06 * k, -0.2 * k); c.add('chest', -0.05 * k, 0, 0.03 * k); c.add('neck', 0.05 * k, 0, 0.05 * k); }
    // trailing ends: a spring pulled by speed and by each step
    const y = c.root.rotation.y, sy = Math.sin(y), cy = Math.cos(y), vx = c.vel.x * cy - c.vel.z * sy, vz = c.vel.x * sy + c.vel.z * cy, w = (c.tr ||= { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0 }), h = Math.min(dt, 0.033);
    const want = { x: clamp(-vx * 0.03, -0.15, 0.15) + Math.sin(a1) * 0.03 * amp, y: Math.min(0.12, Math.hypot(vx, vz) * 0.014) + Math.cos(a1 * 2) * 0.03 * run, z: clamp(-vz * 0.032, -0.2, 0.12) };
    for (const a of ['x', 'y', 'z']) { w['v' + a] += ((want[a] - w[a]) * 95 - w['v' + a] * 9) * h; w[a] = clamp(w[a] + w['v' + a] * h, -0.26, 0.26); } u.uTrail.value.set(w.x, w.y, w.z);
  }
  // A foot that is down stays exactly where it landed: the leg bends to reach it while the body moves over it.
  plant(dt, s, duty, go, sy, cy) {
    const c = this, p = c.K.p, k = c.scale, P = c.root.position, H = c.bones[0]; 
    // the ground under each boot, measured from the ground under the body. The hips sink until the lower boot can reach.
    const G = c.ground; let least = 0;
    for (const F of c.feet) { let g = 0; if (G) { if (!F.on || F.gy === undefined) { const y = F.nx === undefined ? P.y : G(F.nx, F.nz, P.y); F.gy = Math.abs(y - P.y) > 0.46 * k ? P.y : y; } g = clamp((F.gy - P.y) / k, -0.42, 0.42); } else F.gy = undefined; F.g = damp(F.g || 0, g, 22, dt); if (F.on || go < 0.25) least = Math.min(least, F.g); }
    c.sink = damp(c.sink || 0, least, 14, dt); H.position.y += c.sink;
    _m.makeRotationFromEuler(H.rotation); _m.setPosition(H.position); const inv = _m2.copy(_m).invert();
    for (let i = 0; i < 2; i++) {
      const q = i ? 'R' : 'L', F = c.feet[i], T = c.b['thigh' + q], S = c.b['shin' + q], B = c.b['foot' + q], off = T.position, t = c.ph + i * 0.5, u = t - Math.floor(t), th = T.rotation.x, sh = S.rotation.x, z = T.rotation.z;
      const wy = p.ul + p.ll * Math.cos(sh), wz = -p.ll * Math.sin(sh), ay = -Math.cos(z) * wy; _a.set(off.x + Math.sin(z) * wy, off.y + ay * Math.cos(th) - wz * Math.sin(th), off.z + ay * Math.sin(th) + wz * Math.cos(th)).applyMatrix4(_m);
      const ft = H.rotation.x + th + sh + B.rotation.x, flat = p.ankle * Math.cos(ft) + Math.max(0, Math.sin(ft)) * 0.15 + Math.max(0, -Math.sin(ft)) * 0.05, low = flat + F.g, down = go > 0.25 ? u > 0.01 && u < duty - 0.02 : _a.y - c.sink < flat + 0.05;
      const x = P.x + (_a.x * cy + _a.z * sy) * k, zz = P.z + (_a.z * cy - _a.x * sy) * k;
      if (down && F.on && Math.hypot(F.x - x, F.z - zz) > (go > 0.25 ? 0.34 : 0.2) * k) { F.on = 0; F.wait = 0.16; }
      F.wait = Math.max(0, (F.wait || 0) - dt);
      if (down && !F.on && !F.wait && Math.hypot(F.ox, F.oz) < 0.16 * k) { F.on = 1; F.x = x + F.ox; F.z = zz + F.oz; }
      if (!down) F.on = 0;
      F.nx = x + F.ox; F.nz = zz + F.oz;
      if (F.on) { F.ox = F.x - x; F.oz = F.z - zz; } else { const e = Math.exp(-(go > 0.25 ? 13 : 16) * dt); F.ox *= e; F.oz *= e; }
      const dx = (F.ox * cy - F.oz * sy) / k, dz = (F.oz * cy + F.ox * sy) / k, slide = Math.hypot(dx, dz); _a.x += dx; _a.z += dz; F.y = damp(F.y || 0, F.on ? 1 : 0, 26, dt);
      _a.y = Math.max(low, lerp(_a.y + (F.on ? 0 : slide * 0.45), low, F.y)); if (!F.on) _a.y += Math.max(0, F.g) * (1 - F.y); _a.applyMatrix4(inv).sub(off);
      const L = clamp(_a.length(), Math.abs(p.ul - p.ll) + 0.12, p.ul + p.ll - 0.002), ns = Math.acos(clamp((L * L - p.ul * p.ul - p.ll * p.ll) / (2 * p.ul * p.ll), -1, 1)), my = p.ul + p.ll * Math.cos(ns), mz = -p.ll * Math.sin(ns), nz = Math.asin(clamp(_a.x / my, -0.8, 0.8)), nx = Math.atan2(_a.z, -_a.y), cur = Math.atan2(mz, Math.cos(nz) * my), nt0 = -(nx - cur), sure = smooth(0.12, 0.34, -_a.y), nt = th + Math.atan2(Math.sin(nt0 - th), Math.cos(nt0 - th)) * sure;
      const kn = lerp(sh, ns, sure), lat = lerp(z, nz, sure); T.rotation.set(nt, 0, lat); S.rotation.x = kn; B.rotation.x += th + sh - nt - kn; B.rotation.z -= lat - z;
    }
  }
  // coat tails, rags and capes: damped springs pulled by the legs, the wind and the body's own movement
  // The upper body rides the hips on a loose spring: it swings past every stop and turn, gives at each footfall and rolls on after a blow.
  loosen(dt, s, lf, side, amp, free) {
    const c = this, w = (c.lo ||= new Float32Array(8)), h = Math.min(dt, 0.033), a = c.act, yaw = c.root.rotation.y;
    const yr = dt > 1e-4 ? Math.atan2(Math.sin(yaw - (c.ly ?? yaw)), Math.cos(yaw - (c.ly ?? yaw))) / dt : 0; c.ly = yaw;
    if (c.step) w[5] += 0.5 * amp;
    if (a && a.tr.hit && a.id !== c.struck && a.t >= a.tr.hit[0]) { c.struck = a.id; w[1] += a.tr.dur > 0.8 ? 0.7 : 1.5; w[5] += 0.8; }
    const k = free * (1 - (c.aimW || 0) * 0.8), T = [lf * 1.5 * k, side * 1.2 * k, clamp(-yr * 0.03, -0.32, 0.32) * k];
    for (const [i, t, f, d] of [[0, T[0], 130, 8], [2, T[1], 130, 8], [4, 0, 240, 13], [6, T[2], 110, 9]]) { w[i + 1] += ((t - w[i]) * f - w[i + 1] * d) * h; w[i] = clamp(w[i] + w[i + 1] * h, -0.45, 0.45); }
    const [x, , z, , dip, , y] = w;
    c.add('spine', x * 0.4 + dip * 0.5, y * 0.35, -z * 0.3); c.add('chest', x * 0.45 + dip * 0.6, y * 0.5, -z * 0.35); c.add('neck', -x * 0.35 - dip * 0.4, -y * 0.3, z * 0.2); c.add('head', -x * 0.35 - dip * 0.5, -y * 0.45, z * 0.3);
    if (!a) for (const [q, m] of [['L', 1], ['R', -1]]) { c.add('arm' + q, x * 0.9 + y * m * 0.5, 0, -z * 0.5 + m * (Math.abs(y) * 0.3 + dip * 0.5)); c.add('fore' + q, -Math.abs(x) * 0.5 - dip * 0.9); }
  }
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
    this.ikd = 1; const K = (this.hold ||= {}); for (const n of ['arm', 'fore', 'hand']) (K[n + s] ||= new THREE.Quaternion()).copy(this.b[n + s].quaternion);
  }
  world(n, v = V()) { return v.setFromMatrixPosition(this.b[n].matrixWorld); }
  dispose() { this.mat.dispose(); this.mesh.skeleton.dispose(); }
}
function mapT(tr) { const m = {}; for (const [t, p] of tr.keys) for (const n in p) (m[n] ||= []).push([t, p[n]]); return m; }
// Freeze a posed character into plain geometry (corpses, distant hordes)
export function bake(k, pose, scale = 1, lod = 1, plain = false) {
  const c = new Character(k, scale); pose(c); c.root.updateMatrixWorld(true); const g = c.K.g, L = c.K.A.lod, [at, all] = L[Math.min(lod, L.length - 1)], n = all - (plain ? c.K.A.extra : 0), src = g.index.array, map = new Map(), idx = new Uint16Array(n); for (let i = 0; i < n; i++) { const v = src[at + i]; let o = map.get(v); if (o === undefined) { o = map.size; map.set(v, o); } idx[i] = o; }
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
  const anim = new THREE.DataTexture(data, w, h, THREE.RGBAFormat, THREE.FloatType); anim.needsUpdate = true; return { geo, anim, w, m: c.look(charMaterial(0, c.K.A.skin)) };
}
