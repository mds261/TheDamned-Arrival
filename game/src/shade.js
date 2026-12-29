// Shadows that street lamps, fires and flares throw behind people. Real shadow maps for a dozen lamps would
// cost far too much, so each figure gets a soft, stretched silhouette on the ground, away from the
// strongest light near it, the way large games draw their "capsule" shadows.
import * as THREE from 'three';

const N = 40,
  _m = new THREE.Matrix4(),
  _q = new THREE.Quaternion(),
  _p = new THREE.Vector3(),
  _s = new THREE.Vector3(),
  UP = new THREE.Vector3(0, 1, 0);
// how a lamp at height h stretches someone `tall` standing d away: length on the ground and how dark
export function cast(d, h, tall, range, i) {
  if (d > range || h < 0.4) return [0, 0];
  const over = Math.max(h - tall * 0.8, 0.45),
    len = Math.min(tall * 2.4, (tall * d) / over),
    near = 1 - d / range;
  return [Math.max(0.5, len), Math.min(1, i / 18) * Math.min(1, near * 1.9) * Math.min(1, d / 0.9)];
}
export class Shades {
  constructor(scene) {
    const g = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).translate(0, 0, 0.5);
    this.k = new THREE.InstancedBufferAttribute(new Float32Array(N * 2), 2).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('iK', this.k);
    const m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      vertexShader: 'attribute vec2 iK; varying vec2 v,k; varying float far; void main(){ v=vec2(position.x,position.z); k=iK; vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.); far=-p.z; gl_Position=projectionMatrix*p; }',
      // legs that meet at the hips, a torso, a head; softer the farther it falls from the feet
      fragmentShader: `varying vec2 v,k; varying float far;
        float seg(vec2 p,vec2 a,vec2 b,float r){ vec2 q=p-a,d=b-a; return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r; }
        void main(){ vec2 p=vec2(v.x*1.1,v.y*1.9); float x=abs(p.x);
          float d=min(seg(vec2(x,p.y),vec2(.1,.03),vec2(.075,.85),.055),min(seg(p,vec2(0.,.95),vec2(0.,1.42),.15),seg(p,vec2(0.,1.62),vec2(0.,1.74),.095)));
          d=min(d,seg(vec2(x,p.y),vec2(.2,1.44),vec2(.27,.92),.045)); float soft=.03+.2*v.y; float a=1.-smoothstep(-soft*.55,soft,d);
          a*=k.x*(1.-.72*v.y)*smoothstep(34.,20.,far)*smoothstep(1.,.86,v.y); if(a<.004) discard; gl_FragColor=vec4(0.,0.,0.,a); }`
    });
    this.mesh = new THREE.InstancedMesh(g, m, N);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.layers.set(1);
    this.mesh.renderOrder = 1;
    this.mesh.count = 0;
    scene.add(this.mesh);
  }
  // bodies: [{p, h}]; lamps: the lights that are on right now
  update(bodies, lamps, eye) {
    let n = 0;
    for (const b of bodies) {
      if (n >= N) break;
      if (Math.abs(b.p.x - eye.x) + Math.abs(b.p.z - eye.z) > 44) continue;
      let top = 0,
        L = null,
        D = 0;
      for (const { l, e } of lamps) {
        if (!e || l.intensity < 1) continue;
        const d = Math.hypot(l.position.x - b.p.x, l.position.z - b.p.z),
          h = l.position.y - b.p.y,
          [, k] = cast(d, h, b.h, e.r, l.intensity);
        if (k > top) ((top = k), (L = l), (D = d));
      }
      if (top < 0.06) continue;
      const [len, k] = cast(D, L.position.y - b.p.y, b.h, L.distance, L.intensity),
        a = Math.atan2(b.p.x - L.position.x, b.p.z - L.position.z);
      _m.compose(_p.set(b.p.x, b.p.y + 0.022, b.p.z), _q.setFromAxisAngle(UP, a), _s.set(b.h * 0.62, 1, len));
      this.mesh.setMatrixAt(n, _m);
      this.k.setXY(n, k * 0.72, 0);
      n++;
    }
    this.mesh.count = n;
    this.mesh.instanceMatrix.needsUpdate = this.k.needsUpdate = true;
  }
}
