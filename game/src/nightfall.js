// Nightfall's architecture uses the city's material batches. Keep transparent effects
// out of the reflection pass, especially the water which samples that render target.
import * as T from 'three';
import { V, rng } from './util.js';
import { Batch, U } from './gfx.js';

const iron = 0x363c40,
  brass = 0xb08146,
  stone = 0x89847a,
  red = new T.Color(5, 0.09, 0.025),
  amber = new T.Color(5, 2, 0.42),
  ice = new T.Color(1.2, 3.2, 3.8);
const pi = Math.PI;
function beam(B, a, b, r, c = iron, mat = 'metal') {
  const delta = b.clone().sub(a);
  const g = new T.CylinderGeometry(r, r, delta.length(), 6);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), delta.normalize()));
  B.add(mat, g.translate(...a.clone().lerp(b, 0.5).toArray()), c);
}
function halo(B, x, y, z, r, ry = 0) {
  const ring = (a, b, m, c, Y = y) => B.geo(m, new T.TorusGeometry(a, b, 6, 48), x, Y, z, { ry, c });
  ring(r, 0.08 * r, 'metal', brass);
  ring(0.91 * r, 0.016 * r, 'lit', red);
  ring(0.65 * r, 0.02 * r, 'metal', brass);
  const pos = (a, d) =>
    V(x + Math.cos(ry) * Math.sin(a) * d * r, y + Math.cos(a) * d * r, z - Math.sin(ry) * Math.sin(a) * d * r);
  for (let i = 0; i < 24; i++) {
    const a = (i * pi) / 12;
    beam(B, pos(a, 0.67), pos(a, i % 3 ? 1.05 : 1.32), r * 0.019, brass);
  }
  for (const s of [-1, 1]) {
    beam(B, pos(s * 1.24, 0.58), pos(pi, 0.78), r * 0.045, red, 'lit');
    beam(B, pos(s * 1.24, 0.58), pos(0, 0.66), r * 0.045, brass);
  }
  ring(0.145 * r, 0.042 * r, 'lit', red);
}
function vapor(W, x, y, z, width, height, ry, color, cone = false) {
  const mat = new T.ShaderMaterial({
    uniforms: { uT: U.uT, uNoise: U.uNoise, tint: { value: new T.Color(color) }, shaft: { value: cone ? 1 : 0 } },
    vertexShader: `varying vec2 v; varying float d; void main(){
   v=uv; vec4 p=modelViewMatrix*vec4(position,1.);d=-p.z;gl_Position=projectionMatrix*p;}`,
    fragmentShader: `varying vec2 v; varying float d;uniform float uT,shaft;uniform sampler2D uNoise;uniform vec3 tint;
   void main(){
   float q=texture2D(uNoise,v*vec2(.52,.17)+vec2(.014*uT,d*.0006)).r;
   float n=texture2D(uNoise,v*vec2(.2,.1)-vec2(.023*uT,0.)).r;
   float w=mix(1.,1.09-v.y,shaft);
   float k=max(0.,1.-abs(v.x*2.-1.)/w);
   float a=mix(sin(v.y*3.14)*smoothstep(.54,1.54,q+n),(.15+q*.23)*v.y,shaft);
   gl_FragColor=vec4(tint,k*k*a*smoothstep(.3,3.,d)*(1.-smoothstep(32.,74.,d)));}`,
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
    side: T.DoubleSide,
    forceSinglePass: true
  });
  const mesh = new T.Mesh(new T.PlaneGeometry(width, height), mat);
  mesh.position.set(x, y, z);
  mesh.rotation.y = ry;
  mesh.layers.set(1);
  W.scene.add(mesh);
}
function flood(W) {
  const water = new T.Mesh(
    new T.PlaneGeometry(73, 15.6).rotateX(-pi / 2),
    new T.ShaderMaterial({
      uniforms: {
        uT: U.uT,
        uNoise: U.uNoise,
        uRef: U.uRef,
        uRefM: U.uRefM,
        uRefOn: U.uRefOn,
        foot: { value: V(0, -5, 0) }
      },
      vertexShader: `varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
      fragmentShader: `varying vec3 p;uniform sampler2D uRef,uNoise;uniform float uT,uRefOn;uniform mat4 uRefM;uniform vec3 foot;
  void main(){
   vec2 q=p.xz;float d=length(cameraPosition-p);
   vec2 wave=texture2D(uNoise,q*.06+uT*.016).rg+texture2D(uNoise,q*vec2(.16,.09)-uT*.024).gr-1.;
   float l=length(p-foot);float wake=sin(l*18.-uT*8.)*(1.-smoothstep(.1,2.8,l));
   wave+=wake*.26;
   vec4 clip=uRefM*vec4(p,1.);
   vec2 uv=clip.xy/max(.01,clip.w)+wave*vec2(.016,.034);
   vec3 base=vec3(.009,.044,.049);
   vec3 refl=mix(base,texture2D(uRef,clamp(uv,.002,.998)).rgb,uRefOn);
   float fr=1.-clamp((cameraPosition.y-p.y)/d,0.,1.);
   vec3 c=mix(base,refl,.22+.56*fr*fr);
   // Broken light trails from each overhead tube also work without planar mirrors.
   vec2 eye=cameraPosition.xz;vec2 dir=normalize(q-eye);
   for(int i=0;i<6;i++){
    vec2 to=vec2(68.+float(i)*12.,-2.)-eye;
    float w=abs(dot(to,vec2(-dir.y,dir.x))+wave.x*1.4);
    float dist=abs(length(to)-d);
    c+=(i==3?vec3(.9,.06,.015):vec3(.08,.43,.47))*exp(-w*1.6-dist*.24)*step(0.,dot(to,dir))*(.4+wave.y);
   }
   gl_FragColor=vec4(c+max(0.,wake)*.026,.82);}`,
      transparent: true,
      depthWrite: false
    })
  );
  water.position.set(97, 0.14, 0);
  water.layers.set(1);
  W.scene.add(water);
  W.flood = water;
  const B = W.B;
  for (let i = 0; i < 6; i++) {
    const x = 68 + i * 12,
      bad = i === 3;
    for (const dx of [-1, 1]) beam(B, V(x + dx, 5, -2), V(x + dx, 7.8, -2), 0.03);
    B.box('metal', x, 4.96, -2, 2.8, 0.24, 0.5, iron);
    B.box('lit', x, 4.88, -2, 2.6, 0.1, 0.32, bad ? red : ice);
    W.g.light(V(x, 4.35, -2), bad ? 0xff3419 : 0x67edff, 52, 11, bad ? 0.35 : 0.07);
    vapor(W, x, 2.5, -2, 10, 4.85, pi / 2, bad ? 0xee4827 : 0x8fdbed, true);
    vapor(W, x + 3, 0.67, 0, 20, 1.6, pi / 2, 0x406478);
    for (const y of [1.4, 1.9]) beam(B, V(x - 6, y, -7.1), V(x + 6, y, -7.1), 0.16, 0x893f25);
    for (let j = 0; j < 4; j++) B.box('paint', x + j * 3 - 5, 0.18, 1.55, 2.7, 0.035, 0.16, 0xe4b134);
  }
  W.sign('04   /   NIGHT SERVICE', 84, 3.7, -1, 5, 0.78, -pi / 2, '#082324', '#bddeda', 0.7);
  W.sign('EVAC    ›', 112, 3.8, -1, 3.5, 0.82, -pi / 2, '#731913', '#ffdda2', 0.8);
}
function bridge(W) {
  const B = W.B;
  for (const x of [-118, -66]) {
    halo(B, x - 1, 10.6, 0, 2.45, pi / 2);
    for (const s of [-1, 1]) {
      for (const off of [0, 0.53]) {
        const pts = [V(x, 2, 7.75 * s), V(x, 7, 7.6 * s), V(x, 10 + off, 5.65 * s), V(x, 13 + off, 0)];
        B.add('stone', new T.TubeGeometry(new T.CatmullRomCurve3(pts), 16, off ? 0.22 : 0.46, 7), stone);
      }
      for (let j = 1; j <= 6; j++) {
        const h = j * 0.71;
        B.box('metal', x, 13.5 - h, j * s, 0.12, h, 0.13, brass);
      }
      for (let j = -1; j <= 1; j++) {
        B.geo('stone', new T.ConeGeometry(0.86, 8 - Math.abs(j) * 3, 6), x + j * 1.62, 29, s * 9.4, { c: iron });
      }
      for (let i = 0; i < 3; i++) {
        const xx = x - 5 - i * 7.6;
        const z = 7.48 * s;
        B.box('stone', xx, 0.6, z, 0.85, 1.25, 0.86, stone);
        B.geo('metal', new T.CylinderGeometry(0.58, 0.22, 0.66, 8), xx, 2.1, z, { c: brass });
        W.fire(xx, 2.43, z, 0.68);
        for (let j = 0; j < 6; j++)
          beam(B, V(xx, 2, z), V(xx + 0.57 * Math.cos(j), 2.82, z + 0.57 * Math.sin(j)), 0.045);
      }
    }
    W.g.light(V(x - 2, 9, 0), 0xff3215, 135, 16, 0.15);
    vapor(W, x - 1, 5.5, 0, 14, 10, pi / 2, 0xb43524, true);
  }
  for (let x = -150; x < 55; x += 24) vapor(W, x, 0.84, 0, 25, 2.1, pi / 2, 0x69747f);
  for (let z = -78; z < 60; z += 21) vapor(W, 0, 0.84, z, 25, 2.1, 0, 0x77808c);
}
function crypt(W) {
  const B = W.B,
    R = rng(7351);
  const block = (x, z, w, d, h) => {
    B.box('stone', x, 0, z, w, h, d, stone);
    W.col(x, z, w, d, h);
  };
  W.ground('flag', 17, -135, 31, -101, { wet: 0.62 });
  W.roofs.push([17, -135, 31, -101]);
  for (const z of [-101, -135]) block(24, z, 15, 0.62, 9);
  for (const x of [17, 31]) block(x, -118, 0.6, 34, 9);
  B.box('stone', 24, 8.7, -118, 15, 0.6, 35, iron);
  B.box('paint', 24, 0.018, -118, 3, 0.022, 32, 0x461016);
  for (const x of [22.6, 25.4]) B.box('metal', x, 0.04, -118, 0.07, 0.02, 32, brass);
  for (const [x, z] of [
    [28, -90.4],
    [24, -101.44]
  ]) {
    B.box('dark', x, 0, z, 2.4, 3.9, 0.2, 0x110c0c);
    for (let i = -5; i <= 5; i++) B.box('metal', x + i * 0.215, 0, z, 0.075, 3.8, 0.26, iron);
    halo(B, x, 2.42, z + 0.22, 1);
    W.g.light(V(x, 2, z + 1), 0xff380d, 22, 6, 0.14);
  }
  W.sign('THE OSSUARY', 28, 4.25, -90.32, 3.45, 0.62, 0, '#270f12', '#ebbf8a', 0.76);
  W.sign('ASCEND', 24, 4.25, -101.56, 3, 0.62, pi, '#270f12', '#ebbf8a', 0.76);
  halo(B, 24, 4.25, -134.28, 3);
  for (let z = -105; z >= -132; z -= 5.3) {
    for (const s of [-1, 1]) {
      const x = 24 + s * 5.55;
      B.geo('stone', new T.CylinderGeometry(0.48, 0.6, 5.2, 10), x, 2.6, z, { c: stone });
      W.col(x, z, 1.15, 1.15, 5.2);
      for (const y of [0, 0.6, 4.4, 4.77]) B.box('stone', x, y, z, 1.36, 0.3, 1.36, stone);
      const curve = new T.CatmullRomCurve3([V(x, 4.8, z), V(x - s, 6.58, z), V(24 + s * 2, 7.83, z), V(24, 8.6, z)]);
      B.add('stone', new T.TubeGeometry(curve, 12, 0.49, 7), stone);
      for (let y = 0.12; y < 4; y += 1.35) {
        B.box('dark', x + s * 0.92, y, z - 2.6, 0.18, 1.24, 3.9, 0x100a09);
        B.box('stone', x + s * 0.58, y, z - 2.6, 1.22, 0.15, 4, stone);
        for (let j = 0; j < 6; j++) {
          const px = x + s * R.range(0.21, 0.63),
            pz = z - 4.1 + j * 0.56;
          B.geo('stone', new T.IcosahedronGeometry(0.219, 1), px, y + 0.46, pz, { c: 0xd5c4a2 });
          B.box('stone', px - s * 0.09, y + 0.19, pz, 0.17, 0.17, 0.24, 0xb2a481);
          for (const k of [-1, 1])
            B.box('dark', px - s * 0.188, y + 0.36, pz + 0.081 * k, 0.044, 0.095, 0.096, 0x171313);
        }
      }
      for (let i = 0; i < 8; i++) {
        const h = R.range(0.18, 0.63),
          cx = x - s * R.range(0.61, 1.28),
          cz = z + R.range(-0.6, 0.6);
        B.geo('stone', new T.CylinderGeometry(0.061, 0.07, h, 6), cx, h / 2, cz, { c: 0xf5d4ab });
        B.geo('lit', new T.ConeGeometry(0.035, 0.135, 6), cx, h + 0.07, cz, { c: amber });
      }
      W.g.light(V(x - s * 1.45, 1, z), 0xff7436, 42, 9, 0.21);
    }
    B.geo('metal', new T.TorusGeometry(1.54, 0.09, 6, 24), 24, 5.8, z, { rx: pi / 2, c: brass });
    for (let j = 0; j < 12; j++) {
      const x = 24 + 1.54 * Math.sin((j * pi) / 6),
        zz = z + 1.54 * Math.cos((j * pi) / 6);
      B.box('lit', x, 5.84, zz, 0.072, 0.33, 0.072, amber);
      if (j % 3 === 0) beam(B, V(x, 5.8, zz), V(24, 8.7, z), 0.034);
    }
    W.g.light(V(24, 5.28, z), 0xff3421, 145, 13, 0.08);
    vapor(W, 24, 0.53, z, 18, 1.45, 0, 0xa62f26);
  }
  W.g.light(V(24, 3, -132), 0xff240b, 130, 12, 0.12);
  // Echo the same reliquary in the nave.
  for (const z of [-109, -127, -143]) {
    for (const s of [-1, 1]) vapor(W, 5 * s, 7, z, 9, 14, 0.24 * s, 0xea4e29, true);
  }
}
function radio(B, x, y, z) {
  B.box('paint', x, y, z, 1.8, 0.95, 0.85, 0x4c5b46);
  B.box('metal', x, y + 0.98, z, 1.34, 0.58, 0.58, iron);
  for (const side of [-1, 1]) {
    B.box('lit', x, y + 1.19, z + side * 0.297, 0.85, 0.21, 0.02, ice);
    for (let j = 0; j < 9; j++)
      B.box('metal', x - 0.42 + j * 0.104, y + 1.19, z + side * 0.312, 0.018, 0.21, 0.02, iron);
  }
  beam(B, V(x + 0.5, y + 1.48, z), V(x + 0.8, y + 3, z), 0.025);
  B.box('lit', x + 0.8, y + 3, z, 0.07, 0.11, 0.07, red);
}
function rooftops(W) {
  const B = W.B;
  W.col(38, 26, 12, 8, 4.8, { y0: 4.3 });
  W.ladder(35, 21.74, 0, 0, 4.8, 35, 23);
  W.ladder(12, 9.53, 0, 0, 4.7, 12, 11);
  W.sign('↑   RELAY', 35, 3.47, 21.87, 2, 0.55, pi, '#082324', '#d7ffde', 0.9);
  W.sign('↑   TRIAGE', 12, 3.37, 9.92, 2, 0.55, pi, '#671417', '#ffe4ce', 0.9);
  W.col(28.1, 23.8, 8.2, 2.6, 4.8, { y0: 4.5 });
  for (let i = 0; i < 26; i++)
    B.box('wood', 24.2 + i * 0.312, 4.58, 23.8, 0.292, 0.22, 2.6, i % 4 ? 0x957353 : 0xb68760);
  for (const z of [22.6, 25]) {
    for (let i = 0; i <= 4; i++) B.box('metal', 24 + i * 2, 4.48, z, 0.07, 1.45, 0.07, iron);
    beam(B, V(24, 5.9, z), V(32, 5.9, z), 0.046, brass);
  }
  radio(B, 41, 4.8, 26);
  W.col(41, 26, 1.8, 0.85, 6.34, { y0: 4.8 });
  for (const x of [40.5, 41.5]) {
    beam(B, V(x, 4.8, 28), V(41, 14, 28), 0.075);
    for (let i = 0; i < 7; i++) beam(B, V(x, 5 + i, 28), V(82 - x, 6 + i, 28), 0.026);
  }
  for (let y = 12; y <= 14; y += 1) B.box('metal', 41, y, 28, 2, 0.064, 0.064, iron);
  B.box('lit', 41, 14, 28, 0.2, 0.38, 0.2, red);
  W.g.light(V(41, 6.7, 25), 0x48edfe, 22, 6);
  // Field ward on the pharmacy roof. The stretcher carries the serum.
  for (const x of [15, 22]) for (const z of [12, 18]) B.box('metal', x, 4.7, z, 0.085, 3.2, 0.085, iron);
  for (const s of [-1, 1]) {
    B.box('sheet', 18.5 + s * 1.84, 8.17, 15, 3.95, 0.06, 6.4, 0x665c50, 0, 0, -s * 0.23);
    B.box('sheet', 18.5, 5.1, 15 + s * 3, 6.85, 2.84, 0.06, 0x938971);
    B.box('paint', 18.5, 5.62, 15 + s * 3.05, 0.55, 1.83, 0.05, 0xa51e14);
    B.box('paint', 18.5, 6.24, 15 + s * 3.05, 1.83, 0.55, 0.055, 0xa51e14);
    const z = 15 + s * 1.96;
    B.box('paint', 18, 5.36, z, 2.45, 0.21, 1, 0xb3b5a4);
    W.col(18, z, 2.45, 1, 5.57, { y0: 4.7 });
    for (const x of [17, 19]) B.box('metal', x, 4.7, z, 0.075, 0.66, 0.8, iron);
    B.box('sheet', 19, 5.57, z, 0.47, 0.16, 0.81, 0xfaf0d2);
  }
  B.box('lit', 18, 7.74, 15, 2.32, 0.07, 0.14, ice);
  W.g.light(V(18, 7.3, 15), 0xaceeff, 25, 7, 0.08);
  for (let i = 0; i < 4; i++) {
    const z = 12.6 + i * 1.58;
    B.box('metal', 15.5, 4.7, z, 0.09, 2.1, 0.09, iron);
    B.box('metal', 15.5, 6.78, z, 0.69, 0.07, 0.07, iron);
    B.box('glass', 15.74, 6.27, z, 0.19, 0.5, 0.13, 0x87231e);
    beam(B, V(15.74, 6.27, z), V(16.1, 5.5, z), 0.013, 0xd6c4a3);
  }
  for (let i = 0; i < 6; i++) {
    const x = 13 + i * 1.61;
    B.box('metal', x, 4.7, 24, 0.075, 0.92, 0.075, iron);
    B.box('wood', x, 4.7, 11.28, 1.48, 0.5, 0.8, 0x6f533b);
    B.box('paint', x, 5.16, 11.28, 1.52, 0.1, 0.83, 0x565945);
  }
  beam(B, V(13, 5.6, 24), V(21.05, 5.6, 24), 0.04);
  W.col(18, 15, 0.83, 0.52, 5.7, { y0: 4.7 });
  B.box('paint', 18, 4.7, 15, 0.83, 1, 0.52, 0x4a584f);
  for (const s of [-1, 1]) {
    B.box('lit', 18 + s * 0.417, 4.88, 15, 0.03, 0.46, 0.12, red);
    B.box('lit', 18 + s * 0.417, 5.05, 15, 0.03, 0.12, 0.42, red);
  }
  for (let j = -1; j <= 1; j++)
    B.geo('lit', new T.CylinderGeometry(0.052, 0.052, 0.24, 8), 18, 5.82, 15 + j * 0.15, { c: ice });
  radio(B, 86, 0, -4);
  W.col(86, -4, 1.8, 0.85, 1.54);
  W.g.light(V(86, 2, -4), 0xff9234, 23, 6);
}
function haven(W) {
  const B = W.B;
  W.facilities = {};
  for (const x of [-9, 9]) {
    for (const a of [-1, 1])
      for (const b of [-1, 1]) {
        const px = x + a * 1.42,
          z = 62 + b * 1.44;
        B.box('metal', px, 3.25, z, 0.19, 6, 0.19, iron);
        beam(B, V(px, 3.48, z), V(x - a * 1.42, 6.68, z), 0.083);
        beam(B, V(px, 3.48, z), V(px, 6.68, 62 - b * 1.44), 0.083);
        B.box('lit', x + a * 0.64, 7.87, 62 + b * 1.51, 1.12, 0.61, 0.06, amber);
      }
    for (const y of [3.39, 6.61, 9.25]) B.box('metal', x, y, 62, 3.82, 0.22, 3.82, iron);
    B.box('paint', x, 6.83, 62, 3, 2.4, 3, 0x45483e);
    B.geo('metal', new T.ConeGeometry(3, 1.35, 4), x, 10.1, 62, { ry: pi / 4, c: 0x4c524c });
    B.box('lit', x, 10.87, 62, 0.14, 0.45, 0.14, red);
    for (const s of [-1, 1]) {
      B.box('metal', x, 6.36, 62 + s * 1.9, 1.64, 0.52, 0.4, iron);
      B.box('lit', x, 6.42, 62 + s * 2.12, 1.42, 0.39, 0.08, ice);
      W.g.light(V(x, 5.6, 62 + s * 2.68), 0xaff1ff, 60, 13, 0.045);
      vapor(W, x, 3.16, 62 + s * 2.31, 10, 6.3, 0, 0xb4d7ee, true);
    }
  }
  for (const y of [4.16, 5.61]) B.box('metal', 0, y, 62, 16, 0.15, 1.45, iron);
  for (let i = -7; i <= 7; i++) {
    B.box('metal', i, 4.3, 62, 0.056, 1.4, 1.34, iron);
    if (i % 2 === 0) B.box('lit', i, 4, 62, 0.14, 0.15, 0.14, amber);
  }
  for (const s of [-1, 1])
    W.sign('S A I N T    /    0 9', 0, 5, 62 + s * 0.79, 7, 1.22, s === 1 ? 0 : pi, '#142123', '#f4d197', 0.86);
  for (const x of [-13, -3, 7]) {
    for (let i = 0; i < 8; i++) {
      const a = V(x + i, 3.12 - 0.58 * Math.sin((i * pi) / 8), 88);
      beam(B, a, V(x + i + 1, 3.12 - 0.58 * Math.sin(((i + 1) * pi) / 8), 88), 0.018);
      B.geo('lit', new T.SphereGeometry(0.09, 6, 5), a.x, a.y - 0.09, 88, { c: amber });
    }
    W.g.light(V(x + 4, 2.4, 87.6), 0xff993b, 18, 7, 0.12);
  }
  for (const [id, label, x] of [
    ['works', 'FOUNDRY', -8],
    ['clinic', 'INFIRMARY', 6],
    ['garden', 'NURSERY', 0]
  ]) {
    const group = new T.Group(),
      D = new Batch(group);
    const lamp = W.g.light(V(x, 4, 87), id === 'clinic' ? 0x86ffff : 0xffad4c, 40, 9, 0.04);
    W.facilities[id] = { group, lamp };
    const sign = W.sign(label, x, 4.1, 89.83, 4.7, 0.95, pi, '#152827', '#ffdeaa', 0.88);
    if (sign?.isObject3D) group.add(sign);
    D.box('sheet', x, 3.38, 88.72, 5.36, 0.12, 2.67, id === 'clinic' ? 0xe5d7be : 0x426f56, 0, -0.12);
    D.box('lit', x, 3.2, 87.47, 4, 0.08, 0.08, id === 'clinic' ? ice : amber);
    for (const side of [-1, 1]) beam(D, V(x + side * 2.52, 2.1, 89.9), V(x + side * 2.52, 3.4, 87.46), 0.056);
    if (id === 'clinic') {
      D.box('lit', x, 1.24, 89.68, 0.38, 1.64, 0.08, red);
      D.box('lit', x, 1.86, 89.67, 1.63, 0.38, 0.09, red);
    } else if (id === 'works') {
      for (let i = 0; i < 5; i++) D.box('paint', x - 1.4 + i * 0.56, 0.9, 89.11, 0.5, 0.3, 0.36, 0x667046);
    } else {
      for (let i = -6; i <= 6; i++) {
        D.box('wood', i * 0.44, 5.22, 90.52, 0.435, 0.49, 1, 0xad8461);
        for (let j = -2; j <= 2; j++)
          D.geo('sheet', new T.ConeGeometry(0.174, 1.2, 4), i * 0.44, 6, 90.47, {
            rz: j * 0.48,
            c: j % 2 ? 0x649335 : 0x406427
          });
      }
    }
    D.build();
    W.scene.add(group);
    group.visible = lamp.on = false;
  }
}
export function nightfall(W) {
  bridge(W);
  flood(W);
  crypt(W);
  rooftops(W);
  haven(W);
}
