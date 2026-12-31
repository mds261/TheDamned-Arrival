import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { FXAAShader } from 'three/examples/jsm/shaders/FXAAShader.js';
import * as THREE from 'three';
import { Storm } from './storm.js';
import { Shades } from './shade.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { SMAAPass } from 'three/examples/jsm/postprocessing/SMAAPass.js';
import { V, clamp, lerp, damp, fbm, noise2, rng, rand, smooth } from './util.js';

export const U = { uContact: { value:null }, uT: { value: 0 }, uFogC: { value: new THREE.Color() }, uNoise: { value: null }, uRef: { value: null }, uRefM: { value: new THREE.Matrix4() }, uRefOn: { value: 1 }, uFlash: { value: 0 }, uUV: { value: 0 }, uWet: { value: 1 } };

/* ---------- procedural surfaces ---------- */
export const TX = {};
// Fog that thins with height, so rooftops and spires stand clear of the street haze, lies thickest around the ankles, and darkens far off to meet the skyline.
THREE.ShaderChunk.fog_pars_vertex = '#ifdef USE_FOG\n varying float vFogDepth; varying float vFogY;\n#endif';
THREE.ShaderChunk.fog_vertex = '#ifdef USE_FOG\n vFogDepth = -mvPosition.z; vFogY = dot(viewMatrix[1].xyz, mvPosition.xyz - viewMatrix[3].xyz);\n#endif';
THREE.ShaderChunk.fog_pars_fragment = '#ifdef USE_FOG\n uniform vec3 fogColor; varying float vFogDepth; varying float vFogY; uniform float fogDensity;\n#endif';
THREE.ShaderChunk.fog_fragment = '#ifdef USE_FOG\n float fd = fogDensity * mix(1., .4, smoothstep(3., 34., vFogY)) * (1. + .45 * smoothstep(-5., -.5, vFogY) * (1. - smoothstep(0., 2.2, vFogY))); float fogFactor = 1. - exp(-fd * fd * vFogDepth * vFogDepth); gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor * mix(1., .55, max(smoothstep(2., 30., vFogY), smoothstep(45., 150., vFogDepth))), fogFactor * mix(1., .86, smoothstep(8., 40., vFogY)));\n#endif';
// Lamps as a real loop that skips any lamp out of reach. Three writes each lamp out in full, which took the graphics
// driver over a second for every material, and shaded lamps that add nothing. No lamp here casts a real shadow.
THREE.ShaderChunk.lights_fragment_begin = THREE.ShaderChunk.lights_fragment_begin.replace(
  /#pragma unroll_loop_start\s+for \( int i = 0; i < NUM_POINT_LIGHTS[\s\S]*?#pragma unroll_loop_end/,
  `for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
    getPointLightInfo( pointLights[ i ], geometryPosition, directLight );
    if ( directLight.visible ) { RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight ); }
  }`
);
function surface(name, n, meters, fn, nstr = 2.5) {
  if (TX[name]) return TX[name];
  const H = new Float32Array(n * n), C = new Uint8ClampedArray(n * n * 4), R = new Uint8ClampedArray(n * n * 4), N = new Uint8ClampedArray(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = x + y * n, o = fn(x / n, y / n); H[i] = o[0]; C.set([o[1], o[2], o[3], 255], i * 4); R.set([255, (o[4] ?? .8) * 255, (o[5] || 0) * 255, 255], i * 4); }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const g = (a, b) => H[(a + n) % n + ((b + n) % n) * n]; const dx = (g(x - 1, y) - g(x + 1, y)) * nstr * n / 256, dy = (g(x, y - 1) - g(x, y + 1)) * nstr * n / 256, l = Math.hypot(dx, dy, 1), i = (x + y * n) * 4; N.set([(dx / l * .5 + .5) * 255, (dy / l * .5 + .5) * 255, (1 / l * .5 + .5) * 255, 255], i); }
  const mk = (d, srgb) => { const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = 1000; t.magFilter = 1006; t.minFilter = 1008; t.generateMipmaps = true; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; };
  const r = mk(R); return TX[name] = { map: mk(C, 1), normalMap: mk(N), roughnessMap: r, metalnessMap: r, meters };
}
const mixc = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
export function buildSurfaces() {
  const g = 128; const F = (u, v, s, o = 4) => fbm(u * s, v * s, o, s);
  const blocks = (u, v, cols, rows, gap) => { const r = Math.floor(v * rows), uu = (u * cols + (r % 2) * .5) % cols, c = Math.floor(uu), fx = uu - c, fy = v * rows - r; const ex = Math.min(fx, 1 - fx) * (rows / cols), ey = Math.min(fy, 1 - fy); return [smooth(0, gap, Math.min(ex, ey)), noise2(c * 7.3 + .5, r * 3.7 + .5)]; };
  surface('brick', 512, 2.4, (u, v) => { const [e, id] = blocks(u, v, 10, 32, .16), n = F(u, v, 8), f = F(u, v, 64, 2), c = mixc([62, 60, 58], mixc([92, 62, 50], [70, 52, 46], id), e), s = .45 + n * .8; return [e * .5 + f * .25 + id * .1, c[0] * s, c[1] * s, c[2] * s, .92 - n * .35]; });
  surface('stone', 512, 3.2, (u, v) => { const [e, id] = blocks(u, v, 4, 8, .05), n = F(u, v, 6), f = F(u, v, 48, 3), st = smooth(.45, .75, fbm(u * 24, v * 3, 3, 24)); const c = mixc([54, 54, 52], mixc([128, 124, 114], [104, 102, 96], id), e), s = (.5 + n * .75) * (1 - st * .35); return [e * .6 + f * .3 + id * .08, c[0] * s, c[1] * s, c[2] * s, .95 - n * .3]; });
  surface('plaster', 512, 4, (u, v) => { const n = F(u, v, 5), f = F(u, v, 40, 3), st = smooth(.4, .8, fbm(u * 30, v * 2, 3, 30)), cr = smooth(.03, 0, Math.abs(F(u, v, 7) - .5)); const s = (.55 + n * .7) * (1 - st * .4) * (1 - cr * .5); return [f * .4 - cr * .5, 122 * s, 116 * s, 104 * s, .9 - st * .3]; });
  surface('concrete', 512, 4, (u, v) => { const n = F(u, v, 6), f = F(u, v, 80, 2), st = smooth(.45, .8, fbm(u * 26, v * 2, 3, 26)); const s = (.6 + n * .6) * (1 - st * .35); return [f * .35 + n * .2, 112 * s, 113 * s, 112 * s, .95 - n * .35]; });
  surface('asphalt', 512, 5, (u, v) => { const n = F(u, v, 5), f = F(u, v, 128, 2), cr = smooth(.014, 0, Math.abs(F(u, v, 6) - .5)); const s = .5 + n * .6 + f * .35 - cr * .35; return [f * .5 - cr * .3, 62 * s, 64 * s, 66 * s, .75]; }, .9);
  surface('cobble', 512, 3, (u, v) => { const G = 10; let a = 9, b = 9, id = 0; const x = u * G, y = v * G, xi = Math.floor(x), yi = Math.floor(y); for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const cx = (xi + i + G) % G, cy = (yi + j + G) % G, px = xi + i + .5 + (noise2(cx * 5.1 + .3, cy * 9.7 + .3) - .5) * .7, py = yi + j + .5 + (noise2(cx * 8.3 + .3, cy * 4.9 + .3) - .5) * .7, d = Math.hypot(x - px, y - py); if (d < a) { b = a; a = d; id = noise2(cx * 3.3 + .3, cy * 6.1 + .3); } else if (d < b) b = d; } const e = smooth(.04, .3, b - a), n = F(u, v, 10), s = (.35 + e * .5) * (.6 + id * .6) * (.7 + n * .5); return [e + n * .15, 104 * s, 101 * s, 95 * s, .8 - e * .15]; }, 3);
  surface('ground', 512, 6, (u, v) => { const n = F(u, v, 5), f = F(u, v, 60, 3), m = smooth(.42, .62, F(u, v, 9)); const c = mixc([60, 50, 38], [44, 52, 32], m), s = .45 + n * .5 + f * .4; return [f * .7 + n * .4, c[0] * s, c[1] * s, c[2] * s, .95 - .4 * (1 - m)]; }, 2.6);
  surface('flag', 512, 4, (u, v) => { const [e, id] = blocks(u, v, 4, 4, .025), n = F(u, v, 7), f = F(u, v, 60, 2); const s = (.4 + e * .4) * (.65 + id * .5) * (.7 + n * .55); return [e * .5 + f * .15 + id * .1, 128 * s, 122 * s, 108 * s, .55 + n * .3]; });
  surface('tile', 512, 1.6, (u, v) => { const [e, id] = blocks(u, v, 8, 16, .07), g = smooth(.5, .85, F(u, v, 4)), st = smooth(.5, .8, fbm(u * 16, v * 2, 3, 16)); const s = (.45 + e * .5) * (.85 + id * .2) * (1 - g * .55) * (1 - st * .3); return [e * .4, 172 * s, 176 * s, 158 * s, .25 + g * .6 + (1 - e) * .3]; });
  surface('wood', 512, 1.6, (u, v) => { const r = Math.floor(u * 8), fx = u * 8 - r, e = smooth(0, .06, Math.min(fx, 1 - fx)), gr = fbm(u * 64 + r * 9, v * 4 + r * 3.1, 3, 256), id = noise2(r * 5.3 + .5, 3.3); const s = (.3 + e * .5) * (.6 + id * .4) * (.55 + gr * .8); return [e * .5 + gr * .4, 134 * s, 100 * s, 70 * s, .85]; });
  surface('metal', 512, 3, (u, v) => { const n = F(u, v, 6), f = F(u, v, 50, 3), r = smooth(.5, .66, n * .7 + f * .3); const c = mixc([96, 98, 96], [92, 52, 30], r), s = .55 + f * .5; return [f * .2 - r * .15, c[0] * s, c[1] * s, c[2] * s, lerp(.42, .92, r), lerp(.75, .1, r)]; }, 1.5);
  surface('flesh', 256, 1.2, (u, v) => { const n = F(u, v, 6), w = 1 - Math.abs(F(u, v, 7) * 2 - 1) * 2; const s = .5 + n * .7; return [w + n * .5, 120 * s, 66 * s, 62 * s, .3 + n * .2]; }, 3);
  surface('slate', 256, 2.2, (u, v) => { const r = Math.floor(v * 14), uu = (u * 10 + (r % 2) * .5) % 10, c = Math.floor(uu), fx = uu - c - .5, fy = v * 14 - r, e = smooth(.5, .42, Math.abs(fx)) * smooth(0, .16, fy), id = noise2(c * 5.3 + .5, r * 3.1 + .5), n = F(u, v, 9), s = (.35 + e * .5) * (.6 + id * .7) * (.7 + n * .5); return [e * .5 + (1 - fy) * .5, 78 * s, 82 * s, 92 * s, .62 + n * .2]; });
  const nn = 256, d = new Uint8Array(nn * nn * 4); for (let y = 0; y < nn; y++) for (let x = 0; x < nn; x++) { const u = x / nn, v = y / nn; d.set([255 * fbm(u * 4, v * 4, 6, 4), 255 * fbm(u * 8 + 3, v * 8 + 5, 5, 8), 255 * fbm(u * 32, v * 32, 3, 32), 255], (x + y * nn) * 4); } const t = new THREE.DataTexture(d, nn, nn); t.wrapS = t.wrapT = 1000; t.magFilter = 1006; t.minFilter = 1008; t.generateMipmaps = true; t.needsUpdate = true; U.uNoise.value = t;
}
export const MAT = {};
// pale sheet with rust blooms, chips and runs; vertex colour supplies the paint beneath
function wornTex() {
  const n = 512, c = document.createElement('canvas'); c.width = c.height = n;
  const x = c.getContext('2d');
  let s = 91; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  // everything is drawn nine times over so that the sheet tiles without seams
  const wrap = (draw) => { for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) draw(i * n, j * n); };
  x.fillStyle = '#e4e0da'; x.fillRect(0, 0, n, n);
  for (let k = 0; k < 90; k++) { const X = r() * n, Y = r() * n, R = 12 + r() * 60, a = 0.05 + r() * 0.12; wrap((ox, oy) => { const g = x.createRadialGradient(X + ox, Y + oy, 0, X + ox, Y + oy, R); g.addColorStop(0, `rgba(40,34,28,${a})`); g.addColorStop(1, 'rgba(40,34,28,0)'); x.fillStyle = g; x.fillRect(X + ox - R, Y + oy - R, R * 2, R * 2); }); }
  for (let k = 0; k < 46; k++) {
    const X = r() * n, Y = r() * n, R = 3 + r() * r() * 26, run = 30 + r() * 130, dots = Array.from({ length: 40 }, () => [(r() - 0.5) * R * 2, (r() - 0.5) * R * 1.6, 1 + r() * R * 0.34, r()]);
    wrap((ox, oy) => {
      const g = x.createLinearGradient(0, Y + oy, 0, Y + oy + run); g.addColorStop(0, 'rgba(120,58,22,.5)'); g.addColorStop(1, 'rgba(120,58,22,0)'); x.fillStyle = g; x.fillRect(X + ox - R * 0.3, Y + oy, R * 0.6, run);
      for (const [dx, dy, d, t] of dots) { x.fillStyle = t < 0.3 ? '#3a2014' : t < 0.75 ? '#8a4a24' : '#b06a34'; x.beginPath(); x.arc(X + ox + dx, Y + oy + dy, d, 0, 7); x.fill(); }
    });
  }
  for (let k = 0; k < 420; k++) { const X = r() * n, Y = r() * n; x.strokeStyle = r() < 0.5 ? 'rgba(50,30,18,.5)' : 'rgba(255,255,255,.5)'; x.lineWidth = 0.6 + r(); x.beginPath(); x.moveTo(X, Y); x.lineTo(X + (r() - 0.5) * 22, Y + (r() - 0.5) * 9); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = 'srgb'; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
}
export function mats() {
  const tint = {brick:0xbd9e90, stone:0xb7b4ac, concrete:0xb0b4b4, plaster:0xc1beb2, wood:0xae957c, metal:0xc2c2c2, slate:0xaab0b8};
  for (const k in TX) { const { meters, ...t } = TX[k]; MAT[k] = new THREE.MeshStandardMaterial({ ...t, color: t.aoMap ? tint[k] ?? 0xffffff : 0xffffff, vertexColors: true, roughness: 1, metalness: k === 'metal' || k === 'rust' ? 1 : 0, envMapIntensity: 1.05 }); MAT[k].userData.m = meters; }
  MAT.paint = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .38, metalness: .42, roughnessMap: TX.metal.roughnessMap, normalMap: TX.metal.normalMap, envMapIntensity: 1.2 }); MAT.paint.userData.m = 3;
  MAT.worn = new THREE.MeshStandardMaterial({ map: wornTex(), vertexColors: true, roughness: .55, metalness: .3, roughnessMap: TX.metal.roughnessMap, normalMap: TX.metal.normalMap, envMapIntensity: 1.1 }); MAT.worn.userData.m = 3;
  MAT.glass = new THREE.MeshStandardMaterial({ color: 0x0b1014, roughness: .08, metalness: .82, vertexColors: true, envMapIntensity: 1.9 }); MAT.dark = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85 });
  for (const k of ['brick', 'stone', 'plaster', 'concrete', 'wood', 'slate', 'metal', 'paint', 'bark', 'rust', 'canvas']) if (MAT[k]) weather(MAT[k], k);
  weather(MAT.worn, 'paint');
  MAT.iron = new THREE.MeshStandardMaterial({ map: ironTex(), alphaTest: .4, side: 2, vertexColors: true, roughness: .5, metalness: .6 });
  MAT.lit = new THREE.MeshBasicMaterial({ vertexColors: true }); MAT.sheet = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95, side: 2, normalMap: TX.concrete.normalMap }); MAT.sheet.userData.m = 4;
  // if a scan did not load, the plain surface stands in for it
  MAT.bark ||= MAT.wood; MAT.rust ||= MAT.metal; if (MAT.canvas) { MAT.canvas.side = 2; MAT.canvas.color.setScalar(2.1); } else MAT.canvas = MAT.sheet;
  return MAT;
}
// Rain streaks, soot near the pavement, moss on ledges and slow tonal drift break up the tiling.
function weather(m, k) {
  m.onBeforeCompile = s => { s.uniforms.uNoise = U.uNoise; s.uniforms.uWet = U.uWet;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp,vWn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz; vWn=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp,vWn; uniform sampler2D uNoise; uniform float uWet; float gUp,gSt;')
      .replace('#include <color_fragment>', `#include <color_fragment>
      { float a=texture2D(uNoise,vWp.xz*.021+vWp.y*.017).r,b=texture2D(uNoise,vec2((vWp.x+vWp.z)*.31,vWp.y*.02)).g,c=texture2D(uNoise,vec2((vWp.x-vWp.z)*.12,vWp.y*.13)).b; gUp=smoothstep(.45,.9,vWn.y); gSt=smoothstep(.42,.72,b)*(1.-gUp);
      diffuseColor.rgb*=${k === 'paint' ? '.82+.3*a' : '.62+.68*a'}; diffuseColor.rgb*=1.-.4*gSt*(.5+.5*c); float low=smoothstep(2.4,0.,vWp.y+c*1.6-.5); diffuseColor.rgb*=mix(vec3(1.),vec3(.5,.47,.43),low*${k === 'paint' ? '.3' : '.8'}); ${k === 'metal' || k === 'paint' || k === 'wood' || k === 'rust' || k === 'canvas' ? '' : 'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.035,.045,.018)*(.6+c),smoothstep(.5,.75,a*.6+c*.5)*(gUp*.75+low*.35));'} }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor*=1.-uWet*(gUp*.42+gSt*.3);');
  }; m.customProgramCacheKey = () => 'weather' + (k === 'paint' ? 1 : k === 'metal' || k === 'wood' || k === 'rust' || k === 'canvas' ? 2 : 0);
}
function ironTex() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.strokeStyle = x.fillStyle = '#fff'; x.lineCap = 'round'; const L = (a, b, d, e, w) => { x.lineWidth = w; x.beginPath(); x.moveTo(a, b); x.lineTo(d, e); x.stroke(); };
  L(0, 12, 256, 12, 13); L(0, 62, 256, 62, 7); L(0, 236, 256, 236, 11); for (let i = 0; i < 5; i++) L(26 + i * 51, 12, 26 + i * 51, 256, 9);
  x.lineWidth = 7; for (let i = 0; i < 5; i++) { const X = i * 51; for (const s of [-1, 1]) { x.beginPath(); for (let k = 0; k < 26; k++) { const t = k / 25, a = t * 5.6, r = 21 * (1 - t * .75); const px = X + s * (23 - r + r * (1 - Math.cos(a)) * .5) * .5, py = 150 + s * 0 + Math.sin(a) * r * 1.7; k ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); } x.beginPath(); x.arc(X, 37, 14, 0, 7); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = 1000; t.anisotropy = 8; return t;
}
/* Wet ground: puddles, rain ripples and a planar reflection of the world */
const GROUND_TINT = { asphalt: 0x83868b, flag: 0x848079, cobble: 0x7b7870, concrete: 0x848684, ground: 0xf4e6d4, ballast: 0x9a968f };
export function groundMat(name, { line = 0, wet = 1, tint } = {}) {
  const { meters, ...t } = TX[name] || TX.concrete, m = new THREE.MeshStandardMaterial({ ...t, color: tint ?? GROUND_TINT[name] ?? 0xffffff, roughness: 1, metalness: 0, envMapIntensity: .28 }); m.userData.m = meters; m.normalScale = new THREE.Vector2(1, 1).multiplyScalar(name === 'ground' ? .55 : 1);
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U, { uLine: { value: line }, uWet: { value: wet } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vWp; uniform sampler2D uNoise,uRef,uContact; uniform mat4 uRefM; uniform float uT,uLine,uWet,uRefOn;
      float pud(){ vec2 p=vWp.xz; float a=texture2D(uNoise,p*.021).r*.75+texture2D(uNoise,p*.09).g*.3; return smoothstep(.53,.6,a)*uWet; }
      vec2 rip(vec2 p,float t){ vec2 i=floor(p),f=fract(p)-.5; vec4 h=texture2D(uNoise,(i+.5)/61.7); f-=(h.rg-.5)*.5; float q=fract(t+h.b*7.+h.r*13.); float d=length(f); float w=sin((d-q*.5)*48.)*smoothstep(.09,0.,abs(d-q*.5))*(1.-q); return f/(d+.01)*w; }`)
      .replace('#include <map_fragment>', `#include <map_fragment>
      float pd=pud(); float big=texture2D(uNoise,vWp.xz*.008).r; diffuseColor.rgb*=.58+.5*big;
      if(uLine>.5){ float c=uLine>1.5?vWp.z:vWp.x; float l=smoothstep(.06,.09,abs(c))*smoothstep(.23,.2,abs(c)); float wear=smoothstep(.22,.49,texture2D(uNoise,vWp.xz*.26).g);
        float stripe=1.-smoothstep(.065,.085,abs(abs(c)-6.5));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.39,.052),l*wear);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.48,.46,.39),stripe*wear); }
      diffuseColor.rgb*=mix(1.-.52*uWet,.16,pd);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor*mix(1.,.48,uWet),.105,pd);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      vec3 upV=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz); float nd=length(vViewPosition); vec2 rp=(rip(vWp.xz*2.2,uT*1.3)+rip(vWp.xz*3.1+7.3,uT*1.6+.4))*smoothstep(26.,6.,nd)*uWet; normal=normalize(mix(normal,upV,pd)+(viewMatrix*vec4(rp.x,0.,rp.y,0.)).xyz*.22*pd);`)
      .replace('#include <lights_fragment_maps>', '').replace('#include <opaque_fragment>', `
      { vec3 wn=inverseTransformDirection(normal,viewMatrix); vec4 rc=uRefM*vec4(vWp,1.); vec2 ruv=rc.xy/rc.w+wn.xz*vec2(.09,.05)*mix(1.,.55,pd); vec3 rf=vec3(0.); float rough=mix(.05,.006,pd)*min(1.,9./nd); float tw=0.; for(int i=0;i<7;i++){ float o=(float(i)-3.)/3.; float w=1.-.6*abs(o); vec2 j=vec2((texture2D(uNoise,vWp.xz*1.7+o).b-.5)*rough*.5,o*rough); rf+=min(texture2D(uRef,clamp(ruv+j,.002,.998)).rgb,vec3(6.))*w; tw+=w; } rf/=tw;
        float cs=clamp(dot(normalize(vViewPosition),normal),0.,1.); float fr=.035+.965*pow(1.-cs,5.);
        vec2 edge=min(ruv,1.-ruv);
        float fit=smoothstep(0.,.065,min(edge.x,edge.y))*step(0.,rc.w);
        outgoingLight=mix(outgoingLight,rf,fr*mix(.54*uWet,.94,pd)*fit*uRefOn); outgoingLight*=1.-.83*texture2D(uContact,vWp.xz/384.+.5).r; }
      #include <opaque_fragment>`);
  }; m.customProgramCacheKey = () => 'ground'; return m;
}

/* ---------- static geometry batching ---------- */
// Small dressing: skipped in reflections, and beyond the distance where the haze hides it.
const HDR = { type: THREE.UnsignedInt101111Type, format: THREE.RGBFormat };
const DETAIL = new Set(['metal', 'dark', 'iron', 'print', 'sheet', 'wood', 'glass', 'bark', 'rust', 'canvas', 'varnish', 'boards', 'tile', 'paper', 'lime', 'cloth', 'rug', 'art']);
export class Batch {
  constructor(scene, cell = 44) { this.s = scene; this.c = cell; this.m = {}; }
  add(mat, g, color = 0xffffff, layer = 0) { // expects world-space geometry
    if (!g.boundingBox) g.computeBoundingBox(); const c = g.boundingBox.getCenter(V()), k = mat + '|' + Math.floor(c.x / this.c) + '|' + Math.floor(c.z / this.c) + '|' + layer; (this.m[k] ||= []).push([g, new THREE.Color(color)]);
  }
  box(mat, x, y, z, w, h, d, color = 0xffffff, ry = 0, rx = 0, rz = 0) { // y = bottom
    const g = new THREE.BoxGeometry(w, h, d), t = MAT[mat].userData.m || 1, uv = g.attributes.uv, D = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]; const ox = Math.abs(x * 3.7 + z * 1.3) % 1, oy = 0; for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) { const q = f * 4 + i; uv.setXY(q, uv.getX(q) * D[f][0] / t + ox, uv.getY(q) * D[f][1] / t + oy); }
    g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')).setPosition(x, y + h / 2, z)); this.add(mat, g, color); return g;
  }
  geo(mat, g, x, y, z, { ry = 0, rx = 0, rz = 0, s = 1, c = 0xffffff } = {}) { const T0 = g.type, q0 = g.parameters; g = g.clone(); const mm = MAT[mat].userData.m; if (mm && g.attributes.uv && q0) { const uv = g.attributes.uv; let a = 1, b = 1; if (T0 === 'CylinderGeometry') { a = Math.max(1, Math.round(6.28 * q0.radiusBottom / mm * 2)) ; b = q0.height / mm; } else if (T0 === 'TorusGeometry') { a = q0.radius * q0.arc / mm; b = Math.max(.25, 6.28 * q0.tube / mm); } else if (T0 === 'ConeGeometry') { a = 6.28 * q0.radius / mm; b = q0.height / mm; } for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * a, uv.getY(i) * b); } if (typeof s === 'number') s = [s, s, s]; g.applyMatrix4(new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), V(...s))); g.boundingBox = null; this.add(mat, g, c); }
  build() {
    let tris = 0; for (const k in this.m) { const [mat] = k.split('|'), L = this.m[k]; let nv = 0, ni = 0; for (const [g] of L) { nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
      const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), C = new Float32Array(nv * 3), T = new Float32Array(nv * 2), I = new Uint32Array(ni); let v = 0, i = 0; for (const [g, c] of L) { const n = g.attributes.position.count; P.set(g.attributes.position.array, v * 3); N.set(g.attributes.normal.array, v * 3); if (g.attributes.uv) T.set(g.attributes.uv.array, v * 2); if (g.attributes.color) C.set(g.attributes.color.array, v * 3); else for (let q = 0; q < n; q++) { C[(v + q) * 3] = c.r; C[(v + q) * 3 + 1] = c.g; C[(v + q) * 3 + 2] = c.b; } if (g.index) for (let q = 0; q < g.index.count; q++) I[i++] = g.index.array[q] + v; else for (let q = 0; q < n; q++) I[i++] = q + v; v += n; }
      const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(P, 3)); G.setAttribute('normal', new THREE.BufferAttribute(N, 3)); G.setAttribute('color', new THREE.BufferAttribute(C, 3)); G.setAttribute('uv', new THREE.BufferAttribute(T, 2)); G.setIndex(new THREE.BufferAttribute(I, 1)); const o = new THREE.Mesh(G, MAT[mat]); o.name = k; o.castShadow = mat !== 'lit' && mat !== 'link'; o.receiveShadow = true; o.matrixAutoUpdate = false; if (DETAIL.has(mat)) { o.layers.set(2); G.computeBoundingSphere(); (this.detail ||= []).push(o); } this.s.add(o); tris += ni / 3; } this.m = {}; return tris;
  }
}

/* ---------- renderer ---------- */
export const Q = { low: { px: .75, sh: 1024, refl: .22, msaa: 0, rain: 2200, lights: 6, bloom: 1, ao: 1, smaa: 0, rays: 0 }, medium: { px: 1, sh: 2048, refl: .34, msaa: 0, rain: 3400, lights: 8, bloom: 1, ao: 1, smaa: 1, rays: 1 }, high: { px: 1.25, sh: 3072, refl: .58, msaa: 0, rain: 5600, lights: 12, bloom: 1, ao: 1, smaa: 1, rays: 1 } };
export class Gfx {
  constructor(canvas, q) {
    this.q = Q[q] || Q.medium; const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); r.setPixelRatio(1); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NoToneMapping; r.info.autoReset = false; r.debug.checkShaderErrors = new URLSearchParams(location.search).has('debug'); /* reading the logs stalls the first frame */ r.outputColorSpace = THREE.SRGBColorSpace;
    this.scene = new THREE.Scene(); this.scene.fog = new THREE.FogExp2(0x2b353a, .0135); this.cam = new THREE.PerspectiveCamera(58, 1, .08, 700); this.cam.layers.enable(1); this.cam.layers.enable(2); this.refCam = new THREE.PerspectiveCamera(); this.refCam.mirror = true;
    this.hemi = new THREE.HemisphereLight(0x8fa4ad, 0x2a2624, .6);
    this.sun = new THREE.DirectionalLight(0xaec3cf, 1);
    this.sun.castShadow = true;
    const s = this.sun.shadow;
    this.shadowRadius = this.q.sh === 1024 ? 28 : 36;
    s.mapSize.setScalar(this.q.sh);
    Object.assign(s.camera, {
      left: -this.shadowRadius, right: this.shadowRadius,
      top: this.shadowRadius, bottom: -this.shadowRadius, near: 1, far: 148
    });
    s.camera.updateProjectionMatrix();
    s.bias = -.00022;
    s.normalBias = .023;
    s.radius = 2.4;
    this.shadowFocus = V();
    this.shadowRight = V();
    this.shadowUp = V();
    this.shadowDirection = V();
    this.sunDir = V(46, 37, -19).normalize();
    this.sunBaseColor = this.sun.color.clone();
    this.sunBaseIntensity = this.sun.intensity;
    this.stormExposure = 1;
    this.stormColor = new THREE.Color(0xc8ddff);
    this.storm = new Storm(this.scene);
    this.scene.add(this.hemi, this.sun, this.sun.target);
    this.rim = new THREE.DirectionalLight(0x7a9ab4, .48);
    this.rim.position.set(-18, 12, -22);
    this.rim.target = this.sun.target;
    this.rimD = V(.7, .6, -.3);
    this.rimC = new THREE.Color();
    this.scene.add(this.rim);
    this.pool = []; for (let i = 0; i < this.q.lights; i++) { const l = new THREE.PointLight(0xffffff, 0, 14, 1.8); this.scene.add(l); this.pool.push({ l, e: null, w: 0 }); } this.emit = [];
    this.flash = new THREE.PointLight(0xffc070, 0, 18, 1.6); this.scene.add(this.flash); this.torch = new THREE.SpotLight(0xffeccc, 0, 34, .46, .55, 1.3); this.torch.castShadow = q === 'high'; this.torch.shadow.mapSize.setScalar(1024); this.torch.shadow.bias = -.00045; this.torch.shadow.normalBias = .018; this.torch.shadow.camera.near = .5; this.scene.add(this.torch, this.torch.target);
    const depthTexture = new THREE.DepthTexture(4, 4); depthTexture.type = THREE.UnsignedIntType;
    this.rt = new THREE.WebGLRenderTarget(4, 4, { ...HDR, samples: this.q.msaa, depthTexture }); this.comp = new EffectComposer(r, this.rt); this.comp.addPass(new RenderPass(this.scene, this.cam));
    this.ao = new ShaderPass({ defines: { TAPS: this.q.px < 1 ? 6 : 10, STEPS: this.q.px < 1 ? 5 : 9 }, uniforms: { tDiffuse: { value: null }, tDepth: { value: depthTexture }, uCamNear: { value: .08 }, uCamFar: { value: 700 }, uProj: { value: new THREE.Matrix4() }, uInvProj: { value: new THREE.Matrix4() }, uRes: { value: new THREE.Vector2(1, 1) }, uAmt: { value: this.q.ao ? .72 : 0 }, uSunV: { value: V(0, 1, 0) }, uCon: { value: 0 }, uSun: { value: new THREE.Vector2(.5, .72) }, uRay: { value: 0 }, uFlash: U.uFlash, uDof: { value: 0 }, uFoc: { value: 5 } }, vertexShader: 'varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `
      uniform sampler2D tDiffuse,tDepth; uniform vec2 uSun; uniform float uCamNear,uCamFar,uAmt,uRay,uFlash,uDof,uFoc; uniform mat4 uProj,uInvProj; uniform vec2 uRes; uniform vec3 uSunV; uniform float uCon; varying vec2 v;
      float depth(vec2 uv){ return texture2D(tDepth,uv).x; }
      vec3 viewPos(vec2 uv,float d){ vec4 c=uInvProj*vec4(uv*2.-1.,d*2.-1.,1.); return c.xyz/c.w; }
      vec3 shafts(){ if(uRay<.01) return vec3(0.); vec2 d=uSun-v; vec3 acc=vec3(0.); float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); for(int i=0;i<8;i++){ vec3 s=texture2D(tDiffuse,v+d*(float(i)+j)*.106).rgb; acc+=s*smoothstep(.55,1.4,dot(s,vec3(.3,.5,.2))); } return acc*.125*uRay*(.55+uFlash*.8); }
      float lin(float d){ return uCamNear*uCamFar/(uCamFar-(uCamFar-uCamNear)*d); }
      float coc(vec2 u){ float z=lin(depth(u)); return clamp(abs(z-uFoc)/max(z,.3)-.12,0.,1.)*uDof; }
      vec3 lens(vec2 u){ float c0=coc(u), z0=lin(depth(u)); vec3 s=texture2D(tDiffuse,u).rgb; float w=1.; float j=fract(sin(dot(u,vec2(12.9898,78.233)))*43758.5453)*6.28; for(int i=1;i<29;i++){ float f=float(i), r=sqrt(f/28.); vec2 o=vec2(cos(f*2.39996+j*.25),sin(f*2.39996+j*.25))*r*uDof*vec2(uRes.y/uRes.x,1.)*.016; float c=coc(u+o), z=lin(depth(u+o)); float k=smoothstep(r*uDof-.12,r*uDof+.02,z<z0-.2?c:min(c,max(c0,.0)+.001*c)); vec3 q=min(texture2D(tDiffuse,u+o).rgb,vec3(6.)); k*=1.+dot(q,vec3(.2)); s+=q*k; w+=k; } return s/w; }
      void main(){ vec3 col=uDof>.01?lens(v):texture2D(tDiffuse,v).rgb; vec3 ray=shafts(); float d=depth(v); if(uAmt<.01||d>=.999){ gl_FragColor=vec4(col+ray,1.); return; }
        vec3 p=viewPos(v,d); vec3 dx=viewPos(v+vec2(1./uRes.x,0.),depth(v+vec2(1./uRes.x,0.)))-p; vec3 dy=viewPos(v+vec2(0.,1./uRes.y),depth(v+vec2(0.,1./uRes.y)))-p; vec3 n=normalize(cross(dx,dy));
        float ign=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))), con=0.;
        // short shadows the shadow map is too coarse for: under a chin, a strap, a boot
        if(uCon>0.&&-p.z<24.&&dot(n,uSunV)>-.1){ vec3 o=p+n*(.012-p.z*.0012); for(int i=0;i<STEPS;i++){ float t=(float(i)+ign)/float(STEPS); vec3 s=o+uSunV*(.015+.38*t*t); vec4 c=uProj*vec4(s,1.); vec2 u=c.xy/c.w*.5+.5; if(u.x<0.||u.y<0.||u.x>1.||u.y>1.) break; float z=lin(depth(u)), k=-s.z-z; if(k>.012-p.z*.0012&&k<.3){ con=1.-t*.75; break; } } con*=smoothstep(24.,14.,-p.z); }
        float occ=0., rad=clamp(.065*uRes.y*uProj[1][1]/max(.2,-p.z),1.6,13.);
        for(int i=0;i<TAPS;i++){ float a=float(i)*2.39996+ign*1.6; vec2 off=vec2(cos(a),sin(a))*(.45+float(i)*1.7/float(TAPS))*rad/uRes; float sd=depth(v+off); vec3 sp=viewPos(v+off,sd); vec3 dir=sp-p; float dist=length(dir); float nd=max(dot(n,dir/max(dist,1e-4))-.085,0.); occ+=nd*(1.-smoothstep(.015,.55,dist)); }
        occ=clamp(1.-occ/float(TAPS)*1.7,0.,1.); float hot=smoothstep(.7,2.2,dot(col,vec3(.3,.5,.2))); col*=mix(1.,occ,uAmt*(1.-hot))*(1.-con*uCon*(1.-hot)); gl_FragColor=vec4(col+ray,1.); }` }); this.ao.enabled = !!this.q.ao; this.comp.addPass(this.ao); { const ao = this.ao, base = ao.render.bind(ao); ao.render = (renderer, writeBuffer, readBuffer, dt, maskActive) => { ao.uniforms.tDepth.value = readBuffer.depthTexture || depthTexture; base(renderer, writeBuffer, readBuffer, dt, maskActive); }; }
    this.bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), .28, .42, 1.28); const bs = this.bloom.setSize.bind(this.bloom); this.bloom.setSize = (w, h) => bs(w * .5 | 0, h * .5 | 0); for (const t of [this.bloom.renderTargetBright, ...this.bloom.renderTargetsHorizontal, ...this.bloom.renderTargetsVertical]) Object.assign(t.texture, HDR); this.comp.addPass(this.bloom);
    s.autoUpdate = false; s.needsUpdate = true;
    this.grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uPx: { value: new THREE.Vector2(1, 1) }, uCrisp: { value: this.q.px < 1 ? .85 : .45 }, uT: U.uT, uHurt: { value: 0 }, uSense: { value: 0 }, uFade: { value: 0 }, uExp: { value: 1.25 }, uAsp: { value: 1.7 }, uLow: { value: 0 }, uWarm: { value: 0 }, uBlood: { value: 0 }, uRain: { value: 1 }, uWv: { value: new THREE.Vector4() }, uRage: { value: 0 } }, vertexShader: 'varying vec2 vv; void main(){vv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `
      uniform sampler2D tDiffuse; uniform vec2 uPx; uniform float uCrisp,uT,uHurt,uSense,uFade,uExp,uLow,uAsp,uWarm,uBlood,uRain,uRage; uniform vec4 uWv; varying vec2 vv; 
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      vec3 aces(vec3 x){ const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=a*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(b*x,0.,1.); }
      void main(){ vec2 v=vv; float ring=0.; if(uWv.w>0.){ vec2 d=(v-uWv.xy)*vec2(uAsp,1.); float l=length(d); ring=exp(-pow((l-uWv.z)*11.,2.)); v-=d/max(l,.001)*ring*uWv.w; } vec2 c=v-.5; float r=dot(c,c); vec2 o=c*r*(.0016+uHurt*.012+uRage*.02); vec3 x=vec3(texture2D(tDiffuse,v-o).r,texture2D(tDiffuse,v).g,texture2D(tDiffuse,v+o).b);
        // the picture is drawn small and stretched: give edges back their bite, limited so lamps do not ring
        vec3 nb=(texture2D(tDiffuse,v+vec2(uPx.x,0.)).rgb+texture2D(tDiffuse,v-vec2(uPx.x,0.)).rgb+texture2D(tDiffuse,v+vec2(0.,uPx.y)).rgb+texture2D(tDiffuse,v-vec2(0.,uPx.y)).rgb)*.25; x=max(vec3(0.),x+clamp((x-nb)*uCrisp,-.3*x,.3*x)); x*=uExp;
        float l=dot(x,vec3(.2126,.7152,.0722)); float red=clamp((x.r-max(x.g,x.b))/(x.r+.02),0.,1.); x=mix(vec3(l),x,.8+.36*red+uWarm*.22); x*=mix(vec3(.78,1.02,1.14),vec3(1.05,.97,.88),smoothstep(.02,.72,l)); x=mix(x,vec3(l)*vec3(.5,.62,.75),uSense*.65); x=aces(x*1.02); x=pow(x,vec3(1./2.2)); x=mix(x,x*x*(3.-2.*x),.27);
        float vg=smoothstep(1.14,.3,r*1.62); x*=mix(.58,1.,vg); x=mix(x,vec3(.32,0.,0.)*(l+.25),clamp((uHurt+uLow*(.6+.4*sin(uT*5.)))*smoothstep(.12,.55,r),0.,.85));
        if(uRage>.01){ float e=smoothstep(.06,.5,r)*(.75+.25*sin(uT*7.)); x=mix(x,x*vec3(1.3,.88,.82),uRage*.6); x+=vec3(.36,.02,.0)*e*uRage*(.3+l); } float drop=0.; if(uRain>.01) for(int i=0;i<4;i++){ float fi=float(i); vec2 p=vec2(h(vec2(fi,2.1)), fract(h(vec2(fi,7.7))+uT*(.08+h(vec2(fi,3.3))*.12))); p.x=p.x*.92+.04; vec2 d=(v-p)*vec2(uAsp,1.); float m=smoothstep(.045,.0,length(d*vec2(1.,1.6))); drop=max(drop,m); }
        x+=drop*uRain*.08; x+=(h(v*vec2(911.,577.)+fract(uT)*13.)-.5)*.024; x=mix(x,vec3(l)*.7+vec3(.18,.012,.02),uBlood*.42); gl_FragColor=vec4(x*(1.-uFade),1.); }` }); this.comp.addPass(this.grade);
    if (this.q.smaa) { this.smaa = new SMAAPass(); this.comp.addPass(this.smaa); } else if (!this.q.msaa) { this.fx = new ShaderPass(FXAAShader); this.comp.addPass(this.fx); }
    this.ref = new THREE.WebGLRenderTarget(4, 4, HDR); U.uRef.value = this.ref.texture; this.shades = new Shades(this.scene); this.sky(); this.rain(); this.particles(); this.decals(); this.env(); this.resize(); addEventListener('resize', () => this.resize());
  }
  // Bake static footprints once so vehicles and walls sit firmly on wet ground.
  bakeContact(colliders) {
    const canvas = document.createElement('canvas');
    const size = canvas.width = canvas.height = 1536;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#000';
    ctx.fillRect(0,0,size,size);
    ctx.translate(size/2,size/2);
    ctx.scale(size/384,size/384);
    for(const c of colliders) {
      if (!c.on || c.thin || c.y0 > .1 || c.y1 < .35) continue;
      ctx.save();
      ctx.translate(c.x,c.z);
      ctx.rotate(-c.rot);
      ctx.fillStyle = '#fff';
      for(const [radius,alpha] of [[.72,.1],[.44,.16],[.24,.25],[.09,.37],[-.08,.62]]) {
        const w = c.hw + radius, d = c.hd + radius;
        if (w <= 0 || d <= 0) continue;
        ctx.globalAlpha = alpha;
        ctx.fillRect(-w,-d,2*w,2*d);
      }
      ctx.restore();
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.flipY = false;
    U.uContact.value = texture;
  }
  resize() { const w = innerWidth || 1280, h = innerHeight || 720; this.dyn ??= 1; let p = Math.min(devicePixelRatio || 1, 1.5) * this.q.px; p = Math.min(p, (this.q.px < 1 ? 1100 : this.q.px > 1 ? 2200 : 1700) / w) * this.dyn; const W = Math.max(2, w * p | 0), H = Math.max(2, h * p | 0); this.r.setSize(W, H, false); this.comp.setSize(W, H); if (this.fx) this.fx.uniforms.resolution.value.set(1 / W, 1 / H); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.ref.setSize(Math.max(2, W * this.q.refl | 0), Math.max(2, H * this.q.refl | 0)); this.grade.uniforms.uAsp.value = w / h; this.grade.uniforms.uPx.value.set(1 / W, 1 / H); if (this.ao) { this.ao.uniforms.uRes.value.set(W, H); this.ao.uniforms.uProj.value.copy(this.cam.projectionMatrix); this.ao.uniforms.uInvProj.value.copy(this.cam.projectionMatrixInverse); } }
  // Fewer pixels when frames run late, but only while that helps: a scene held up by its geometry keeps its sharpness.
  perf(ms) {
    this.avg = lerp(this.avg || 16, Math.min(ms, 100), .04); this.pw = (this.pw || 0) + 1; if (this.pw < 90) return;
    // Low aims for a steady 30 and is already soft, so it gives up less
    const [late, early, least] = this.q.px < 1 ? [35, 27, .74] : [21, 17.5, .6];
    if (this.before) { const gained = this.avg < this.before[1] * .95, back = this.before[0]; this.before = null; if (!gained) { this.dyn = back; this.pw = -1200; return this.resize(); } }
    if (this.avg > late && this.dyn > least) { this.before = [this.dyn, this.avg]; this.dyn = Math.max(least, this.dyn - .14); this.pw = 0; this.resize(); }
    else if (this.avg < early && this.dyn < 1) { this.dyn = Math.min(1, this.dyn + .08); this.pw = -400; this.resize(); }
  }
  env() { const s = new THREE.Scene(), pm = new THREE.PMREMGenerator(this.r); const m = new THREE.Mesh(new THREE.SphereGeometry(10, 24, 16), new THREE.ShaderMaterial({ side: 1, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;void main(){vec3 d=normalize(p);float h=d.y;vec3 c=mix(vec3(.22,.27,.3),vec3(.04,.055,.07),smoothstep(0.,.6,h));c+=vec3(.55,.52,.46)*exp(-pow((h-.08)*9.,2.))*.55;c=mix(c,vec3(.02),smoothstep(.02,-.2,h));c+=vec3(2.2,.38,.1)*pow(max(0.,dot(d,normalize(vec3(-.8,.05,-.5)))),60.);c+=vec3(1.7,.12,.06)*pow(max(0.,dot(d,normalize(vec3(.9,.02,.4)))),40.);gl_FragColor=vec4(c,1.);}' })); s.add(m); this.scene.environment = pm.fromScene(s, .03).texture; this.scene.environmentIntensity = .85; this.pmrem = pm; }
  sky() {
    this.skyU = { ...U, uMoon: { value: 0 }, uPale: { value: 0 }, uAt: { value: V(1, .345, -.44).normalize() }, uTop: { value: new THREE.Color(0x0b0f14) }, uHor: { value: new THREE.Color(0x39454b) }, uGlow: { value: new THREE.Color(0xc9b98c) }, uFire: { value: .6 }, uGl: { value: .5 } };
    const m = new THREE.Mesh(new THREE.SphereGeometry(500, 48, 28), new THREE.ShaderMaterial({ side: 1, depthWrite: false, fog: false, uniforms: this.skyU, vertexShader: 'varying vec3 p;void main(){p=position;vec4 q=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=q.xyww;}', fragmentShader: `
      varying vec3 p; uniform sampler2D uNoise; uniform float uT,uFlash,uFire,uGl,uMoon,uPale; uniform vec3 uTop,uHor,uGlow,uFogC,uAt; void main(){ vec3 d=normalize(p); float h=max(d.y,0.); vec2 q=d.xz/(h+.16); float a=texture2D(uNoise,q*.035+uT*.0012).r,b=texture2D(uNoise,q*.11+a*.25-uT*.002).g,c2=texture2D(uNoise,q*.28-uT*.003).b; float c=smoothstep(.28,.78,a*.55+b*.4+c2*.18); vec3 col=mix(uHor*.62,uTop,smoothstep(0.,.55,h)); col=mix(col*.48,col*1.85,c); float az=atan(d.x,-d.z);
        float band=exp(-196.*(h-.075)*(h-.075)); col+=uGlow*band*uGl*(.35+.65*smoothstep(-1.,.9,cos(az+.9)))*(.55+.6*b); col+=vec3(1.15,.34,.08)*uFire*exp(-h*8.4)*(pow(max(0.,cos(az-.35)),10.)+.9*pow(max(0.,cos(az+1.2)),18.)+.62*pow(max(0.,cos(az-1.9)),16.)+.48*pow(max(0.,cos(az+2.4)),14.))*(.7+.6*a); col*=.78+.22*c;
        // Angular distance keeps the eclipsed moon round even near the horizon.
        vec3 moon = uAt;
        float r = length(d-moon);
        float cloud = smoothstep(.28,.77,.37*a+.45*b+.18*c2);
        float veil = uMoon*(1.-.82*cloud);
        col += mix(vec3(1.,.15,.045),vec3(.34,.44,.54),uPale)*veil*(.54*exp(-r*6.)+.91*exp(-abs(r-.079)*61.));
        if(r<.083){
          vec2 uv = (d.zy-moon.zy)*5.7+.5;
          float crater = texture2D(uNoise,uv).r*.75 + texture2D(uNoise,uv*2.9).g*.25;
          float limb = smoothstep(.043,.08,r);
          vec3 disk = mix(vec3(.49,.041,.021),vec3(3.4,.78,.23),limb*limb);
          disk = mix(disk,vec3(1.9,2.05,2.1)*(.72+.28*limb),uPale);
          disk *= .37+1.08*crater;
          col=mix(col,disk,veil*(1.-smoothstep(.078,.081,r)));
        }
        col=mix(uFogC,col,smoothstep(.0,.12,h)); col+=vec3(.55,.65,.8)*uFlash*c*(.4+a); gl_FragColor=vec4(col,1.); }` })); m.frustumCulled = false; m.renderOrder = -10; this.skyM = m; this.scene.add(m);
  }
  rain() {
    const n = this.q.rain, g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const a = new Float32Array(n * 4); for (let i = 0; i < n * 4; i++) a[i] = Math.random(); g.setAttribute('s', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = n;
    this.rainU = { ...U, uC: { value: V() }, uAmt: { value: 1 }, uZ: { value: Array.from({ length: 4 }, () => new THREE.Vector4(1e4, 1e4, 1e4, 1e4)) } };
    const m = this.rainM = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: this.rainU, side: 2, vertexShader: `attribute vec4 s; uniform float uT; uniform vec3 uC; uniform vec4 uZ[4]; varying float a; varying vec2 u; void main(){ vec3 B=vec3(32.,18.,32.); vec3 p=s.xyz*B; p.y-=uT*(16.+s.w*8.); p.x-=uT*2.8; p=mod(p-uC,B)-B*.5+uC; float L=.28+s.w*.49; vec3 dir=normalize(vec3(.18,1.,.06)); vec3 c=normalize(cross(dir,cameraPosition-p)); vec3 w=p+dir*L*position.y+c*position.x*.0036*(1.+s.w); a=.19+.21*s.w; if(w.y<0.) a=0.; for(int i=0;i<4;i++) if(p.x>uZ[i].x&&p.x<uZ[i].z&&p.z>uZ[i].y&&p.z<uZ[i].w) a=0.; float dd=distance(p,cameraPosition); a*=smoothstep(.45,1.8,dd)*smoothstep(28.,14.,dd); u=vec2(position.x,position.y); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`, fragmentShader: 'varying float a; varying vec2 u; uniform float uAmt,uFlash; void main(){ gl_FragColor=vec4(vec3(.58,.66,.72)*(.62+uFlash*2.2),a*uAmt*(1.-u.x*u.x)*smoothstep(0.,.28,u.y)*smoothstep(1.,.55,u.y)); }' })); m.frustumCulled = false; m.layers.set(1); this.scene.add(m);
  }
  /* looping GPU fire and smoke; everything is a function of time */
  fires(list) { // {p,kind:'fire'|'smoke'|'red'|'mist',s}
    const mk = (L, add) => { const per = { fire: 16, smoke: 9, red: 12, mist: 3, ember: 14 }, D = []; for (const f of L) for (let i = 0; i < per[f.kind]; i++) D.push([f, i / per[f.kind]]); if (!D.length) return; const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const o = new Float32Array(D.length * 4), k = new Float32Array(D.length * 4); D.forEach(([f, s], i) => { o.set([f.p.x, f.p.y, f.p.z, f.s], i * 4); k.set([s, Math.random(), { fire: 0, smoke: 1, red: 2, mist: 3, ember: 4 }[f.kind], Math.random()], i * 4); }); g.setAttribute('o', new THREE.InstancedBufferAttribute(o, 4)); g.setAttribute('k', new THREE.InstancedBufferAttribute(k, 4)); g.instanceCount = D.length;
      const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: add ? 2 : 1, vertexShader: `attribute vec4 o,k; uniform float uT; varying vec2 u; varying vec4 vk; varying float L,fg,wy; void main(){ u=position.xy; vk=k; float K=k.z; float sp=K<.5?1.1:K<1.5?.13:K<2.5?.32:K<3.5?.03:.45; L=fract(k.x+uT*sp*(.8+.4*k.y)); float S=o.w; vec3 p=o.xyz; float a=k.w*6.28; float sz;
        if(K<.5){ p+=vec3(cos(a)*.38*(1.-L),L*1.35+.15,sin(a)*.38*(1.-L))*S; sz=S*mix(.42,.1,L); } else if(K<1.5){ p+=vec3(-L*3.2+cos(a)*.3,L*8.,sin(a)*.4+L)*S; sz=S*mix(.6,3.2,L); } else if(K<2.5){ p+=vec3(-L*1.4+cos(a)*.1,L*2.6,sin(a)*.1+L*.3)*S; sz=S*mix(.16,1.,L); } else if(K<3.5){ p+=vec3(sin(uT*.05+a)*4.,0.,cos(uT*.04+a)*4.); sz=S; } else { p+=vec3(sin(a+uT)*.6*L-L*1.2,L*4.5,cos(a*3.+uT*1.3)*.6*L)*S; sz=.022+.02*k.y; }
        vec4 mv=viewMatrix*vec4(p,1.); float r=k.y*6.28+L*(K<.5?0.:1.); mat2 R=mat2(cos(r),-sin(r),sin(r),cos(r)); vec2 q=K<.5?position.xy*vec2(1.,1.5):K>2.5&&K<3.5?position.xy*vec2(1.,.22):R*position.xy; mv.xy+=q*sz; wy=p.y+(viewMatrix[1][0]*q.x+viewMatrix[1][1]*q.y)*sz; fg=exp(-pow(length(mv.xyz)*.011,2.)); gl_Position=projectionMatrix*mv; }`, fragmentShader: `uniform sampler2D uNoise; uniform float uT; uniform vec3 uFogC; varying vec2 u; varying vec4 vk; varying float L,fg,wy; void main(){ float d=length(u); float K=vk.z; float n=texture2D(uNoise,u*.16+vk.yw+vec2(0.,-uT*(K<.5?.55:.03))).g; vec4 c;
        if(K<.5){ float a=smoothstep(1.,.1,d+(n-.45)*1.5)*smoothstep(0.,.12,L)*(1.-L); c=vec4(mix(vec3(1.,.16,.02),vec3(1.,.62,.2),a*a)*a*2.1*fg,1.); } else if(K<1.5){ float a=smoothstep(1.,.1,d+(n-.5)*1.6)*smoothstep(0.,.1,L)*smoothstep(1.,.4,L)*.42*smoothstep(.0,.5,wy); c=vec4(mix(uFogC*.9,mix(vec3(.3,.09,.03),vec3(.022,.024,.026),smoothstep(0.,.25,L)),fg),a); } else if(K<2.5){ float a=smoothstep(1.,.0,d+(n-.5)*1.5)*smoothstep(0.,.06,L)*pow(1.-L,1.6)*.38; c=vec4(mix(uFogC,mix(vec3(.95,.1,.06),vec3(.18,.04,.04),smoothstep(0.,.75,L)),fg),a); } else if(K<3.5){ float a=smoothstep(1.,.0,d)*smoothstep(.3,.7,n)*smoothstep(0.,.2,L)*smoothstep(1.,.8,L)*.3*smoothstep(.0,.9,wy); c=vec4(uFogC*1.35,a); } else c=vec4(vec3(1.,.35,.06)*3.*smoothstep(1.,.2,d)*(1.-L)*fg,1.); gl_FragColor=c; }` })); m.frustumCulled = false; m.renderOrder = add ? 6 : 5; if (!add) m.layers.set(1); this.scene.add(m); return m; };
    return [mk(list.filter(f => f.kind === 'fire' || f.kind === 'ember'), true), mk(list.filter(f => f.kind !== 'fire' && f.kind !== 'ember'), false)].filter(Boolean);
  }
  particles() { const n = this.pn = 900; this.pd = Array.from({ length: n }, () => ({ l: 0, p: V(), v: V() })); this.pi = 0; const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.pa = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); this.pc = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); this.pv = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); g.setAttribute('a', this.pa); g.setAttribute('c', this.pc); g.setAttribute('w', this.pv); const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, vertexShader: 'attribute vec4 a,c; attribute vec3 w; varying vec4 k; varying vec2 u; void main(){ k=c;u=position.xy; vec4 mv=viewMatrix*vec4(a.xyz,1.); vec2 s=(viewMatrix*vec4(w,0.)).xy*.035; float l=length(s); vec2 d=l>.001?s/l:vec2(1.,0.); mv.xy+=d*u.x*(a.w+min(l,.35))+vec2(-d.y,d.x)*u.y*a.w; gl_Position=projectionMatrix*mv; }', fragmentShader: 'uniform sampler2D uNoise; varying vec4 k; varying vec2 u; void main(){ float d=length(u); float a=smoothstep(1.,.35,d+(texture2D(uNoise,u*.12+k.xy).g-.5)*.8); gl_FragColor=vec4(k.rgb*a,a*k.a); }' })); m.frustumCulled = false; m.renderOrder = 7; this.scene.add(m); }
  puff(p, n, { c = [.25, .005, .003], a = 1, sp = 3, up = 1, s = .04, life = .7, g = 9, dir, grow = 0, sprd = 1, j = .05 } = {}) { const low = this.under(p.x, p.z, p.y) + .02; for (let i = 0; i < n; i++) { const o = this.pd[this.pi = (this.pi + 1) % this.pn]; o.low = low; o.l = o.m = life * rand(.5, 1.2); o.p.copy(p); o.p.x += rand(-j, j); o.p.y += rand(-j, j); o.p.z += rand(-j, j); o.v.set(rand(-1, 1) * sprd, rand(-.6, 1) * sprd + up, rand(-1, 1) * sprd).multiplyScalar(sp * rand(.3, 1)); if (dir) o.v.addScaledVector(dir, sp * rand(.4, 1.3)); o.c = c; o.a = a; o.s = s * rand(.5, 1.5); o.g = g; o.gr = grow; } }
  // where the floor is: a map with more than one of them sets `base`, the others stand on the ground
  under(x, z, y = this.shadowFocus.y) { return this.base ? this.base(x, z, y) : 0; }
  blood(p, dir, n = 22) {
    this.puff(p, n, { dir, sp: 3.4, s: .019, life: .7, c: [.17, .004, .003] });
    this.puff(p, n * .4 | 0, { dir, sp: 5.6, up: .7, s: .014, life: .8, sprd: .5, c: [.3, .007, .004] });
    this.puff(p, 5, { dir, sp: 1, s: .16, life: .45, a: .8, g: 2, grow: .6, c: [.1, .003, .002] });
    for (let i = 0; i < Math.min(3, n / 7); i++) this.decal(p.x + (dir ? dir.x : 0) * rand(.3, 1.6) + rand(-.4, .4), p.z + (dir ? dir.z : 0) * rand(.3, 1.6) + rand(-.4, .4), rand(.25, .8), 0, p.y);
    if (dir) this.onBlood?.(p, dir, n);
  }
  sparks(p, n = 14, c = [6, 2.6, .7]) { this.puff(p, n, { c, a: 0, sp: 5, s: .012, life: .35, g: 12 }); }
  decals() { const n = 260, c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'); for (let q = 0; q < 2; q++) { x.save(); x.translate(q * 256, 0); x.fillStyle = q ? '#fff' : '#fff'; const r = rng(q * 7 + 3); for (let i = 0; i < (q ? 90 : 120); i++) { const a = r() * 6.28, d = q ? r() * 110 : Math.pow(r(), .6) * 105, s = q ? 3 + r() * 9 : (1 - d / 125) * 32 * (.3 + r()); x.globalAlpha = q ? .25 : .9; x.beginPath(); x.arc(128 + Math.cos(a) * d, 128 + Math.sin(a) * d, s, 0, 7); x.fill(); } x.restore(); } const t = new THREE.CanvasTexture(c); t.anisotropy = 4;
    const g = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2); const m = this.dm = new THREE.InstancedMesh(g, new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .42, metalness: 0, alphaMap: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, envMapIntensity: .12, specularIntensity: .35 }), n); const uv = g.attributes.uv; for (let i = 0; i < 4; i++) uv.setX(i, uv.getX(i) * .5); m.frustumCulled = false; m.count = n; this.di = 0; const z = new THREE.Matrix4().makeScale(0, 0, 0); for (let i = 0; i < n; i++) { m.setMatrixAt(i, z); m.setColorAt(i, INK[0]); } this.dn = n; this.grown = []; m.renderOrder = 1; m.receiveShadow = true; this.scene.add(m); }
  put(m, ink = 0) { const i = this.di = (this.di + 1) % this.dn; this.grown = this.grown.filter(g => g.i !== i); this.dm.setMatrixAt(i, m); this.dm.setColorAt(i, INK[ink]); this.dm.instanceMatrix.needsUpdate = this.dm.instanceColor.needsUpdate = true; return i; }
  decal(x, z, s, ink = 0, y) { return this.put(new THREE.Matrix4().compose(V(x, this.under(x, z, y) + .015 + ((this.di + 1) % 8) * .0015, z), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), rand(6)), V(s * 2, 1, s * 2 * rand(.7, 1.2))), ink); }
  // a mark on any surface; `tall` stretches it down a wall
  decalAt(p, n, s, ink = 0, tall = 1) { const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), n); if (tall === 1) q.multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), rand(6))); else { const up = V(0, 1, 0), x = V().crossVectors(up, n).normalize(); q.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, n, V().crossVectors(x, n))); } return this.put(new THREE.Matrix4().compose(p, q, V(s * 2, 1, s * 2 * tall)), ink); }
  // blood that spreads under a body
  bleed(x, z, s) { const i = this.decal(x, z, .01); this.grown.push({ i, x, z, s, t: 0, r: rand(6), y: this.under(x, z) + .014 + (i % 8) * .0015 }); }
  // screen ripple from a blast, plus an expanding ring of dust
  shockwave(p, color, k = 1) { this.wv = { p: p.clone(), t: 0, k }; const c = new THREE.Color(color || 0xffffff); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; this.puff(V(p.x, this.under(p.x, p.z, p.y) + .15, p.z), 1, { c: [.13 + c.r * .12, .12 + c.g * .12, .115 + c.b * .12], a: .32, sp: 5.5 * k, sprd: .05, up: .06, dir: V(Math.sin(a), 0, Math.cos(a)), s: .22, life: .8, g: -.2, grow: .9 }); } }
  light(p, color, i, range, flick = 0, o = {}) { const e = { p, c: new THREE.Color(color), i, r: range, f: flick, ph: rand(100), on: true, ...o }; this.emit.push(e); return e; }
  drop(e) { const i = this.emit.indexOf(e); if (i >= 0) this.emit.splice(i, 1); }
  // how far round the player the moon's shadows are drawn: a shorter reach is a sharper edge
  reach(r = this.q.sh === 1024 ? 28 : 36) {
    if (r === this.shadowRadius) return;
    const c = this.sun.shadow.camera;
    this.shadowRadius = c.right = c.top = r;
    c.left = c.bottom = -r;
    c.updateProjectionMatrix();
    this.sun.shadow.needsUpdate = true;
  }
  strike(focus, heading) {
    return this.storm.strike(focus, heading);
  }
  shadowLight(focus) {
    const pulse = this.storm.flash;
    const sun = this.sun;
    const direction = this.shadowDirection.copy(this.sunDir).lerp(this.storm.direction, pulse).normalize();
    const right = this.shadowRight.set(direction.z, 0, -direction.x).normalize();
    const up = this.shadowUp.crossVectors(direction, right);
    const step = 2 * this.shadowRadius / this.q.sh;
    const anchor = this.shadowFocus.copy(focus);
    // Snap in light space so character shadows stay stable as the camera moves.
    const x = anchor.dot(right), y = anchor.dot(up);
    anchor.addScaledVector(right, Math.round(x / step) * step - x);
    anchor.addScaledVector(up, Math.round(y / step) * step - y);
    sun.target.position.copy(anchor);
    sun.position.copy(anchor).addScaledVector(direction, 68);
    sun.color.copy(this.sunBaseColor).lerp(this.stormColor, pulse);
    sun.intensity = this.sunBaseIntensity + 3.6 * pulse * this.stormExposure;
    if (pulse > 0 || this.previousStormPulse > 0) sun.shadow.needsUpdate = true;
    this.previousStormPulse = pulse;
    this.rim.position.copy(anchor).add(V(-22, 14, -18));
  }
  tick(dt, t, focus, weatherDt = dt) {
    U.uT.value = t;
    for (const g of this.grown) { g.t += dt; const k = g.s * 2 * (1 - Math.exp(-g.t * .75)); this.dm.setMatrixAt(g.i, new THREE.Matrix4().compose(V(g.x, g.y, g.z), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), g.r), V(k, 1, k * .85))); this.dm.instanceMatrix.needsUpdate = true; }
    if (this.grown.length) this.grown = this.grown.filter(g => g.t < 5);
    { const w = this.grade.uniforms.uWv.value, q = this.wv; if (q) { q.t += dt; const s = V().copy(q.p).project(this.cam), d = Math.max(3, q.p.distanceTo(this.cam.position)); w.set(s.x * .5 + .5, s.y * .5 + .5, q.t * 9 / d, s.z < 1 ? q.k * .035 * Math.max(0, 1 - q.t / .55) : 0); if (q.t > .55) this.wv = null; } else w.w = 0; }
    U.uUV.value = damp(U.uUV.value, this.uv || 0, 5, dt); U.uWet.value = this.dry ? damp(U.uWet.value, 0, .8, dt) : this.rainU?.uAmt.value ?? 1; const cp = this.cam.position; for (const e of this.emit) { e.d = e.on ? e.p.distanceTo(focus) - e.r * .8 : 1e9; e.u = false; } const best = this.best = this.emit.filter(e => e.on && e.d < 45).sort((a, b) => a.d - b.d).slice(0, this.pool.length); best.forEach(e => e.u = true); const have = new Set(this.pool.map(p => p.e));
    for (const p of this.pool) { if (p.e && !p.e.u) { p.w = damp(p.w, 0, 9, dt); if (p.w < .04) p.e = null; } if (!p.e) { const e = best.find(e => !have.has(e)); if (e) { p.e = e; have.add(e); p.w = 0; } } if (p.e) { if (p.e.u) p.w = damp(p.w, 1, 6, dt); const e = p.e, k = e.f ? 1 + e.f * (noise2(t * 9 + e.ph, e.ph) - .5) * 2 : 1; p.l.position.copy(e.p); p.l.color.copy(e.c); p.l.intensity = e.i * p.w * k; p.l.distance = e.r; } else p.l.intensity = 0; }
    this.flash.intensity = damp(this.flash.intensity, 0, 22, dt);
    this.storm.tick(weatherDt);
    U.uFlash.value = this.storm.flash;
    const A = this.pa.array, C = this.pc.array, W = this.pv.array; for (let i = 0; i < this.pn; i++) { const o = this.pd[i]; if (o.l <= 0) { if (A[i * 4 + 3]) { A[i * 4 + 3] = 0; } continue; } o.l -= dt; o.v.y -= o.g * dt; o.p.addScaledVector(o.v, dt); if (o.p.y < o.low) { o.p.y = o.low; o.v.set(0, 0, 0); } const k = clamp(o.l / o.m); A.set([o.p.x, o.p.y, o.p.z, o.l > 0 ? o.s * (1 + o.gr * (1 - k) * 4) * (o.gr ? 1 : Math.min(1, k * 3)) : 0], i * 4); const f = o.gr ? k : 1; C.set([o.c[0] * f, o.c[1] * f, o.c[2] * f, o.a * f], i * 4); W.set([o.v.x, o.v.y, o.v.z], i * 3); } this.pa.needsUpdate = this.pc.needsUpdate = this.pv.needsUpdate = true;
    this.rainU.uC.value.copy(cp);
    this.shadowLight(focus);
    // no drops on the lens or splashes on the floor under a roof that keeps the rain out
    this.grade.uniforms.uRain.value = this.dry ? 0 : 1;
    if (!this.dry && this.rainU.uAmt.value > .2 && Math.random() < dt * 18) this.puff(V(cp.x + rand(-6, 6), .04, cp.z + rand(-6, 6)), 1, { c: [.18, .2, .22], a: .22, sp: .4, up: 1.4, s: .025, life: .28, g: 6 });
  }
  // Build every shader the scene can need off the main thread, so the first frame in play does not freeze.
  // The last few (shadows) have no such route: one hidden frame covers them.
  async warm(report) {
    const r = this.r,
      post = new THREE.Scene();
    for (const p of this.comp.passes) for (const v of [p, ...Object.values(p)].flat()) for (const m of v?.isMaterial ? [v] : [v?.material].filter((x) => x?.isMaterial)) post.add(new THREE.Mesh(this.quad ||= new THREE.PlaneGeometry(2, 2).deleteAttribute('normal'), m));
    r.setRenderTarget(this.comp.renderTarget1);
    const jobs = [r.compileAsync(this.scene, this.cam), r.compileAsync(post, this.cam)];
    r.setRenderTarget(null);
    const all = [...r.info.programs],
      tell = () => report?.(all.filter((p) => p.isReady()).length / all.length),
      timer = setInterval(tell, 120);
    try {
      // meanwhile hand the pictures over a few at a time, instead of all in the first frame
      const pictures = new Set();
      this.scene.traverse((o) => {
        for (const m of [o.material].flat()) if (m) for (const v of [...Object.values(m), ...Object.values(r.properties.get(m).uniforms || {}).map((u) => u?.value)]) if (v?.isTexture && !v.isRenderTargetTexture && !v.isDepthTexture && v.image) pictures.add(v);
      });
      let t = performance.now();
      for (const p of pictures) {
        r.initTexture(p);
        if (performance.now() - t < 12) continue;
        await new Promise((next) => setTimeout(next));
        t = performance.now();
      }
      await Promise.all(jobs);
    } finally {
      clearInterval(timer);
    }
    this.render();
  }
  render() {
    const r = this.r, c = this.cam; r.info.reset(); c.updateMatrixWorld(); this.fn = (this.fn || 0) + 1; if (this.q.sh > 2048 || this.fn % 2 === 0) this.sun.shadow.needsUpdate = true;
    if (this.detail) { const far = { 0.75: 52, 1: 72 }[this.q.px] || 110, p = c.position; for (const o of this.detail) { const s = o.boundingSphere || o.geometry.boundingSphere; o.visible = s.center.distanceTo(p) - s.radius < far; } }
    // puddles are redrawn on the frames the shadows are not
    if (this.q.refl && !this.dry && (this.q.sh > 2048 || this.fn % 2)) { const R = this.refCam, p = V().setFromMatrixPosition(c.matrixWorld), d = c.getWorldDirection(V()), up = V(0, 1, 0).applyQuaternion(c.getWorldQuaternion(new THREE.Quaternion())); R.position.set(p.x, -p.y, p.z); R.up.set(up.x, -up.y, up.z); R.lookAt(p.x + d.x, -(p.y + d.y), p.z + d.z); R.projectionMatrix.copy(c.projectionMatrix); R.projectionMatrixInverse.copy(c.projectionMatrixInverse); R.near = c.near; R.far = c.far; R.layers.set(0); R.updateMatrixWorld(); R.matrixWorldInverse.copy(R.matrixWorld).invert(); U.uRefM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(R.projectionMatrix).multiply(R.matrixWorldInverse); r.setRenderTarget(this.ref); r.clear(); r.render(this.scene, R); r.setRenderTarget(null); }
    { const d = this.rimD.copy(this.shadowDirection).transformDirection(c.matrixWorldInverse), s = d.x < 0 ? -1 : 1; if (this.ao) { this.ao.uniforms.uSunV.value.copy(d); this.ao.uniforms.uCon.value = this.q.ao ? .46 : 0; } this.rimD.set(s * Math.max(.62, Math.abs(d.x)), .62, -.28).normalize(); this.rimC.copy(this.skyU.uHor.value).lerp(this.rim.color, .55).multiplyScalar(.55 + this.rim.intensity * 1.3); }
    if (this.ao) { this.ao.uniforms.uProj.value.copy(c.projectionMatrix); this.ao.uniforms.uInvProj.value.copy(c.projectionMatrixInverse); this.ao.uniforms.uCamNear.value = c.near; this.ao.uniforms.uCamFar.value = c.far; }
    // the shafts are made for a dim red moon: a white one needs far less of them
    if (this.q.rays) { const sp = this.shadowDirection.clone().multiplyScalar(80).add(c.position); sp.project(c); this.ao.uniforms.uSun.value.set(sp.x * .5 + .5, sp.y * .5 + .5); this.ao.uniforms.uRay.value = sp.z < 1 ? (this.skyU.uPale.value ? .08 : .22) + U.uFlash.value * .2 : 0; }
    this.comp.render();
  }
}

const INK = [new THREE.Color(0x1a0101), new THREE.Color(0x050505), new THREE.Color(0x0b0906)];
/* Merge the fixed parts of a small prop so it draws in one or two calls */
export function flat(g, keep = []) {
  const by = {}; for (const c of [...g.children]) if (c.isMesh && !keep.includes(c) && !c.children.length) (by[c.material.uuid + c.castShadow + c.layers.mask] ||= []).push(c);
  for (const L of Object.values(by)) { if (L.length < 2) continue; const G = mergeGeometries(L.map(m => { m.updateMatrix(); return (m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()).applyMatrix4(m.matrix); })); if (!G) continue; const o = new THREE.Mesh(G, L[0].material); o.castShadow = L[0].castShadow; o.receiveShadow = L[0].receiveShadow; o.layers.mask = L[0].layers.mask; L.forEach(m => g.remove(m)); g.add(o); }
  return g;
}
