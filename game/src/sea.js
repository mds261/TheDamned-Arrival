// The sea round Blackwater, the sand it covers at night, and the beam that walks across it.
import * as THREE from 'three';
import { V, lerp, clamp, noise2 } from './util.js';
import { U, groundMat } from './gfx.js';

export const LOW = -0.05,
  HIGH = 0.3;
// how far a place on the flats lies above the level of the quay: never more than a hand, so feet stay true
export function sand(x, z) {
  const edge = Math.max(Math.abs(x) - 82 - noise2(z * 0.07, 3) * 8, z - 144 - noise2(x * 0.06, 9) * 8),
    h = -0.025 + (noise2(x * 0.11 + 40, z * 0.11 + 7) - 0.5) * 0.12 + (noise2(x * 0.5, z * 0.5 + 20) - 0.5) * 0.035;
  return Math.min(edge > 0 ? h - edge * 0.14 : h, 0.012);
}
export function flats(W) {
  const x0 = -100,
    x1 = 100,
    z0 = 57,
    z1 = 164,
    s = 1.25,
    nx = Math.round((x1 - x0) / s),
    nz = Math.round((z1 - z0) / s),
    g = new THREE.PlaneGeometry(x1 - x0, z1 - z0, nx, nz).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0, (z0 + z1) / 2),
    p = g.attributes.position,
    uv = g.attributes.uv,
    m = groundMat('ground', { wet: 1, tint: 0x8d8674 });
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = p.getZ(i),
      under = Math.abs(x) < 27.4 && z < 103.4;
    p.setY(i, under ? -0.3 : z < 60.5 ? -1.2 : sand(x, z));
    uv.setXY(i, x / m.userData.m, -z / m.userData.m);
  }
  g.computeVertexNormals();
  const q = new THREE.Mesh(g, m);
  q.receiveShadow = true;
  q.layers.set(1);
  W.scene.add(q);
}
// `land` is a list of rectangles the water never covers
export function sea(W, land) {
  const n = 768,
    c = document.createElement('canvas');
  c.width = c.height = n;
  const x = c.getContext('2d'),
    k = n / 384;
  x.fillStyle = '#000';
  x.fillRect(0, 0, n, n);
  x.fillStyle = '#0f0';
  x.fillRect((-84 + 192) * k, (60 + 192) * k, 168 * k, 86 * k);
  x.filter = 'blur(6px)';
  x.drawImage(c, 0, 0);
  x.filter = 'none';
  x.fillStyle = '#f00';
  for (const [a, b, d, e] of land) x.fillRect((a + 192) * k, (b + 192) * k, (d - a) * k, (e - b) * k);
  const mask = new THREE.CanvasTexture(c);
  mask.flipY = false;
  mask.generateMipmaps = false;
  mask.minFilter = THREE.LinearFilter;
  const water = new THREE.Mesh(
    new THREE.PlaneGeometry(1400, 1400, 1, 1).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uT: U.uT, uNoise: U.uNoise, uRef: U.uRef, uRefM: U.uRefM, uRefOn: U.uRefOn, uFogC: U.uFogC, uMask: { value: mask }, uTide: { value: 0 }, uSpot: { value: V(0, 0, 0) }, uSpotK: { value: 0 }, foot: { value: V(0, -5, 0) }, uBlood: { value: 0 } },
      vertexShader: 'varying vec3 p; void main(){ p=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }',
      fragmentShader: `varying vec3 p; uniform sampler2D uRef,uNoise,uMask; uniform float uT,uRefOn,uTide,uSpotK,uBlood; uniform mat4 uRefM; uniform vec3 foot,uFogC,uSpot;
      void main(){
        vec2 q=p.xz; vec3 m=texture2D(uMask,q/384.+.5).rgb; if(m.r>.5) discard;
        float d=length(cameraPosition-p), shoal=m.g, far=smoothstep(20.,160.,d);
        vec2 w=texture2D(uNoise,q*.021+vec2(uT*.007,-uT*.004)).rg+texture2D(uNoise,q*vec2(.05,.075)-vec2(uT*.013,uT*.009)).gr-1.;
        vec2 rip=texture2D(uNoise,q*.33+uT*.05).rg-.5; w=mix(w*1.35+rip*.5,w*.7,far);
        float l=length(p-foot), wake=sin(l*15.-uT*8.)*(1.-smoothstep(.1,3.,l)); w+=wake*.3;
        vec4 clip=uRefM*vec4(p,1.); vec2 uv=clip.xy/max(.01,clip.w)+w*vec2(.02,.045);
        vec3 deep=vec3(.004,.017,.021), silt=vec3(.032,.036,.026);
        vec3 base=mix(deep,silt,shoal*(1.-.55*uTide)); base=mix(base,vec3(.055,.004,.003),uBlood);
        float fr=pow(1.-clamp((cameraPosition.y-p.y)/d,0.,1.),2.);
        vec3 sky=uFogC*1.25+vec3(.012,.018,.02)*(.6+w.x);
        vec3 refl=mix(sky,texture2D(uRef,clamp(uv,.002,.998)).rgb,uRefOn*(1.-far));
        vec3 c=mix(base,refl,.14+.62*fr);
        // crests: short bright scratches that thicken over the shoals
        float crest=smoothstep(.62,.8,texture2D(uNoise,q*vec2(.09,.034)+vec2(uT*.02,uT*.006)+w*.03).g*(.82+.35*w.y+.12*shoal));
        c+=uFogC*crest*(.55+.5*shoal)*(1.-far*.8);
        // where the water meets sand and stone
        float shore=smoothstep(.02,.5,shoal)*(1.-smoothstep(.5,.98,shoal));
        c+=vec3(.16,.18,.17)*shore*smoothstep(.45,.75,texture2D(uNoise,q*.12+vec2(0.,uT*.02)).g)*(.5+.5*sin(uT*.7+q.x*.1));
        vec2 to=uSpot.xz-q; float s=length(to); c+=vec3(1.,.82,.5)*uSpotK*exp(-s*s*.022)*(.1+.35*max(0.,w.x+.3)+crest*.5);
        c+=max(0.,wake)*.03;
        float a=mix(.95,.5+.3*uTide,shoal); a=max(a,fr*.92);
        float fog=1.-exp(-pow(d*.0085,2.)); c=mix(c,uFogC,fog);
        gl_FragColor=vec4(c,a);
      }`
    })
  );
  water.position.y = LOW;
  water.renderOrder = 2;
  water.layers.set(1);
  water.frustumCulled = false;
  W.scene.add(water);
  return water;
}
// light you can see from the side: a cone from the lens to the spot it burns
export function ray() {
  const g = new THREE.CylinderGeometry(1, 0.09, 1, 40, 1, true).translate(0, 0.5, 0).rotateX(Math.PI / 2),
    m = new THREE.Mesh(
      g,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: 2,
        side: 2,
        uniforms: { uT: U.uT, uNoise: U.uNoise, uK: { value: 0 }, uC: { value: new THREE.Color(1, 0.86, 0.58) } },
        vertexShader: 'varying vec3 w,n; varying float t; void main(){ t=position.z; vec4 q=modelMatrix*vec4(position,1.); w=q.xyz; n=normalize(mat3(modelMatrix)*vec3(normal.xy,0.)); gl_Position=projectionMatrix*viewMatrix*q; }',
        fragmentShader: `varying vec3 w,n; varying float t; uniform float uT,uK; uniform vec3 uC; uniform sampler2D uNoise;
        void main(){ float f=pow(abs(dot(normalize(n),normalize(cameraPosition-w))),2.4); float s=texture2D(uNoise,w.xz*.035+vec2(uT*.02,w.y*.05)).g;
          float a=f*(.35+.9*s)*mix(1.,.42,t)*smoothstep(0.,.02,t)*smoothstep(1.,.86,t); gl_FragColor=vec4(uC*a*uK,1.); }`
      })
    );
  m.frustumCulled = false;
  m.renderOrder = 7;
  m.layers.set(1);
  return m;
}
export const level = (t) => lerp(LOW, HIGH, clamp(t));
