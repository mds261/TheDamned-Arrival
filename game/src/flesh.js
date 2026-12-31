// How the bodies take light: skin that lets a little red through, cloth with folds and a soft edge,
// worn metal, darker hollows, and a rim from the moon that lifts a figure off the night.
// The ideas are the usual ones for characters in games: wrapped light per color channel for scattering,
// two highlights on wet skin, curvature for wear and dirt, and fill light that comes mostly from above.
import * as THREE from 'three';

// curvature of the sculpt at each vertex: x is fine (edges and creases), y is broad (muscle and bone)
export function curve(g) {
  if (g.attributes.aCrv) return;
  const P = g.attributes.position.array,
    N = g.attributes.normal,
    I = g.index.array,
    n = P.length / 3,
    id = new Uint32Array(n),
    seen = new Map();
  for (let i = 0; i < n; i++) {
    const k = `${Math.round(P[i * 3] * 2e4)},${Math.round(P[i * 3 + 1] * 2e4)},${Math.round(P[i * 3 + 2] * 2e4)}`;
    if (!seen.has(k)) seen.set(k, i);
    id[i] = seen.get(k);
  }
  const sum = new Float32Array(n),
    cnt = new Float32Array(n),
    E = [];
  const edge = (a, b) => {
    const x = P[b * 3] - P[a * 3],
      y = P[b * 3 + 1] - P[a * 3 + 1],
      z = P[b * 3 + 2] - P[a * 3 + 2],
      d = x * x + y * y + z * z;
    if (d < 1e-9) return;
    const c = ((N.getX(b) - N.getX(a)) * x + (N.getY(b) - N.getY(a)) * y + (N.getZ(b) - N.getZ(a)) * z) / d,
      i = id[a],
      j = id[b];
    sum[i] += c;
    sum[j] += c;
    cnt[i]++;
    cnt[j]++;
    E.push(i, j);
  };
  // the first level of detail holds every vertex; the others reuse them
  for (let i = 0; i < I.length; i += 3) (edge(I[i], I[i + 1]), edge(I[i + 1], I[i + 2]), edge(I[i + 2], I[i]));
  let v = sum.map((s, i) => s / (cnt[i] || 1));
  const soften = (a, times) => {
    for (let t = 0; t < times; t++) {
      const o = Float32Array.from(a, (x) => x * 2),
        w = new Float32Array(n).fill(2);
      for (let k = 0; k < E.length; k += 2) {
        o[E[k]] += a[E[k + 1]];
        o[E[k + 1]] += a[E[k]];
        w[E[k]]++;
        w[E[k + 1]]++;
      }
      a = o.map((x, i) => x / w[i]);
    }
    return a;
  };
  const fine = soften(v, 1),
    broad = soften(v, 9),
    out = new Int8Array(n * 2),
    b = (x) => Math.max(-127, Math.min(127, Math.round(x * 127)));
  for (let i = 0; i < n; i++) {
    out[i * 2] = b(fine[id[i]] / 55);
    out[i * 2 + 1] = b((broad[id[i]] - 6) / 20);
  }
  g.setAttribute('aCrv', new THREE.BufferAttribute(out, 2, true));
}

export const fleshUni = { uRel: { value: null }, uRimD: { value: new THREE.Vector3(0.7, 0.6, -0.3) }, uRimC: { value: new THREE.Color(0.2, 0.26, 0.34) } };

export const VS = { head: 'attribute vec2 aCrv; varying vec2 vCrv;', body: 'vCrv=aCrv;' };
export const HEAD = `
  varying vec2 vCrv; uniform vec3 uRimD,uRimC,uFleshC; uniform float uFlesh; float gSk=0.,gCl=0.,gWet=0.,gHr=0.; vec3 gHT=vec3(0.,1.,0.); vec3 gSheen=vec3(0.); vec3 grain=vec3(0.);
  uniform mediump sampler2DArray uRel; vec3 slope; vec2 rel3(vec3 p,vec3 w,float l){ vec4 a=texture(uRel,vec3(p.zy,l)),b=texture(uRel,vec3(p.xz,l)),c=texture(uRel,vec3(p.xy,l)); slope=vec3(0.,a.a-.502,a.b-.502)*w.x+vec3(b.b-.502,0.,b.a-.502)*w.y+vec3(c.b-.502,c.a-.502,0.)*w.z; return a.rg*w.x+b.rg*w.y+c.rg*w.z; }`;
// after the base color is known
export const COLOR = `
  { float cvx=max(vCrv.x,0.), cav=max(-vCrv.x,0.), far=length(vViewPosition), fn=clamp(1.7-far*.075,0.,1.);
    gSk=isSkin>.5?1.:0.; gCl=(lay==1.&&isSkin<.5)?1.:0.;
    #ifdef SCAN
    if(uStone<.5&&isSkin<.5){ float mud=smoothstep(.5,.02,vB.y+(dt.r-.5)*.3); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.036,.028),mud*.3); }
    #else
    if(isEye<.5&&uStone<.5){
      #ifdef FINE
      if(fn>0.){
        if(isSkin>.5){
          vec2 ff=rel3(vB*2.3,tw,0.); float f=ff.r; vec3 g1=slope; diffuseColor.rgb*=1.-uFlesh*uFlesh*.62*smoothstep(.42,.78,ff.g+(.5-f)*.5)*fn; float pore=rel3(vB*8.5,tw,2.).r; vec3 g3=slope;
          float m=(mix(.03,.22,uEye)+.78*uFlesh)*fn; grain=-(g1*1.7*m+g3*(.045+.155*uEye)*fn);
          float groove=1.-smoothstep(.22,.62,f);
          diffuseColor.rgb*=1.-groove*vec3(.5,.7,.7)*m; diffuseColor.rgb*=1.+(pore-.62)*(.05+.17*uEye)*fn;
        } else if(lay==1.){
          vec2 f=rel3(vB*1.7+vCol.r*3.,tw,1.); grain=-slope*1.75*fn;
          diffuseColor.rgb*=mix(1.,.55+1.15*f.r,fn)*(.75+.5*f.g);
        } else if(lay==0.){ float f=rel3(vB*4.6,tw,2.).r; grain=-slope*.5*fn; diffuseColor.rgb*=1.+(f-.6)*.55*fn; }
        else if(lay==3.){ float f=rel3(vB*3.4,tw,2.).r; grain=-slope*.6*fn; diffuseColor.rgb*=1.+(f-.6)*.7*fn; }
        else if(lay==2.){ float f=rel3(vB*2.6,tw,3.).r; grain=-slope*mix(.4,.75,uEye)*fn; diffuseColor.rgb*=mix(.8,.62,uEye)+mix(.35,.65,uEye)*f; }
      }
      #endif
      if(isSkin>.5){
        float lum=dot(diffuseColor.rgb,vec3(.3,.56,.14)); diffuseColor.rgb=mix(diffuseColor.rgb,uFleshC*(.35+lum*2.1),uFlesh);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.42,.2,.19),min(1.,cav*1.1)); diffuseColor.rgb*=mix(vec3(1.),vec3(1.12,1.04,1.),min(1.,cvx)); diffuseColor.rgb*=clamp(1.06+vCrv.y*.6,.6,1.35);
      } else if(lay==2.){
        float wear=smoothstep(.2,.75,cvx+(dt.r-.5)*.5); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.58,.56,.52)*mix(.42,1.,uEye),wear*.7); diffuseColor.rgb*=1.-min(1.,cav*1.7)*.75;
      } else {
        diffuseColor.rgb*=1.-min(1.,cav*1.5)*.6; diffuseColor.rgb*=1.+cvx*.55;
        float mud=smoothstep(.62,.02,vB.y+(dt.r-.5)*.3); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.036,.028),mud*(lay==0.?.28:.55));
      }
    }
    #endif
    diffuseColor.rgb*=diffuse; gSheen=gCl*(diffuseColor.rgb*.6+.035); gWet=uWet; }`;
export const ROUGH = `

  #ifndef SCAN
  if(uStone<.5&&isEye<.5){ if(isSkin>.5) roughnessFactor=clamp(roughnessFactor*mix(1.,.82,uFlesh)+max(vCrv.x,0.)*.12,.2,1.); else if(lay==2.) roughnessFactor=clamp(roughnessFactor-max(vCrv.x,0.)*.22*uEye+max(-vCrv.x,0.)*.35,.14,1.); }
  #endif
  `;
// light by light
export const LIGHT = `
  void RE_Direct_Actor( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
    float raw=dot(geometryNormal,directLight.direction), nl=saturate(raw); vec3 lit=vec3(nl);
    if(gSk>.5){ vec3 w=vec3(.46,.15,.1); vec3 s=clamp((raw+w)/(1.+w),0.,1.); lit=mix(s*s*vec3(1.05,1.,1.),vec3(nl),.28); }
    if(gHr>.5){ float s=saturate((raw+.35)/1.35); lit=vec3(s*s); }
    #ifdef WING
    lit+=saturate(.12-raw)*vMat.z*vec3(1.5,.3,.12); // light from behind glows red through the thin skin of his wings
    #endif
    vec3 E=directLight.color*lit;
    reflectedLight.directDiffuse+=E*BRDF_Lambert(material.diffuseColor);
    vec3 S=directLight.color*nl;
    if(gHr>.5){ vec3 h=normalize(directLight.direction+geometryViewDir); float a=dot(normalize(gHT+geometryNormal*.12),h),b=dot(normalize(gHT-geometryNormal*.1),h); float vis=saturate(raw*.8+.35); reflectedLight.directSpecular+=directLight.color*vis*(pow(sqrt(max(0.,1.-a*a)),110.)*.05+pow(sqrt(max(0.,1.-b*b)),22.)*(material.diffuseColor*.55+.004)); return; }
    if(nl>0.){
      reflectedLight.directSpecular+=S*BRDF_GGX(directLight.direction,geometryViewDir,geometryNormal,material);
      if(gSk>.5){ vec3 h=normalize(directLight.direction+geometryViewDir); float nh=saturate(dot(geometryNormal,h)); reflectedLight.directSpecular+=S*(pow(nh,90.)*(.10+.22*gWet)+pow(nh,14.)*.035); }
    }
    if(gCl>.5){ float v=1.-saturate(dot(geometryNormal,geometryViewDir)); reflectedLight.directSpecular+=directLight.color*saturate(raw*.6+.4)*gSheen*v*v*v*.55; }
  }
  #undef RE_Direct
  #define RE_Direct RE_Direct_Actor`;
export const FINISH = `
  if(isEye<.5&&uStone<.5){ vec3 vd=normalize(vViewPosition); vec3 wn=inverseTransformDirection(normal,viewMatrix); float fill=mix(.38,1.,smoothstep(-.8,.85,wn.y))*mix(.55,1.,ao);
    outgoingLight-=reflectedLight.indirectDiffuse*(1.-fill); outgoingLight+=reflectedLight.directDiffuse*(gSk>.5?.75:.45); outgoingLight-=reflectedLight.indirectSpecular*(1.-mix(.45,1.,ao*fill));
    float f=pow(1.-saturate(dot(normal,vd)),2.4), r=smoothstep(.05,.85,dot(normal,uRimD)); outgoingLight+=uRimC*f*r*mix(.4,1.,ao)*(.35+1.6*diffuseColor.rgb+metalnessFactor*.5); }`;

// Surface relief, drawn once on the graphics card when the game loads: r height, g a second mask, ba slope.
// Layers: 0 muscle and tendon, 1 cloth folds, 2 pores and fine wrinkles, 3 beaten metal
export async function bake(r, size = 512) {
  const rt = new THREE.WebGLArrayRenderTarget(size, size, 4, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: Math.min(4, r.capabilities.getMaxAnisotropy()) }),
    m = new THREE.ShaderMaterial({
      uniforms: { uL: { value: 0 } },
      depthTest: false,
      vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }',
      fragmentShader: `varying vec2 v; uniform float uL;
        vec2 h2(vec2 p,vec2 per){ p=mod(p,per)+.5; vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
        float n2(vec2 p,vec2 per){ vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.); 
          #define G(o) dot(normalize(h2(i+o,per)*2.-1.+1e-4),f-o)
          return mix(mix(G(vec2(0,0)),G(vec2(1,0)),u.x),mix(G(vec2(0,1)),G(vec2(1,1)),u.x),u.y)*1.4; }
        float cell(vec2 p,vec2 per){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.; for(int y=-1;y<2;y++) for(int x=-1;x<2;x++){ vec2 o=vec2(x,y); float d=length(o+h2(i+o,per)-f); if(d<a){ b=a; a=d; } else b=min(b,d); } return b-a; }
        float bill(vec2 p,vec2 per){ return sqrt(abs(n2(p,per))+.002); }
        float height(vec2 u){ float o=0.;
          vec2 w=vec2(n2(u*3.,vec2(3.)),n2(u*3.+7.,vec2(3.)));
          if(uL<.5){ vec2 q=u+w*vec2(.06,.05); float a=bill(q*vec2(5.,2.),vec2(5.,2.)), b=bill(q*vec2(13.,4.)+a*.6,vec2(13.,4.)), c=bill(q*vec2(34.,7.)+b*.5,vec2(34.,7.)); o=a*.62+b*.27+c*.11; }
          else if(uL<1.5){ vec2 q=u+w*vec2(.1,.06); float a=n2(vec2(q.x*4.+q.y*4.,q.y*2.),vec2(4.,2.)), b=n2(vec2(q.x*6.-q.y*6.,q.y*3.),vec2(6.,3.)), c=n2(q*vec2(11.,3.),vec2(11.,3.)); float r1=exp(-a*a*16.), r2=exp(-b*b*22.); o=.22+.42*r1+.27*r2*(1.-r1*.5)+.14*c; }
          else if(uL<2.5){ float p=cell(u*44.+w*2.,vec2(44.)), k=cell(u*vec2(19.,25.)+w*1.5,vec2(19.,25.)); float g=n2(u*9.,vec2(9.)); o=.2+.42*smoothstep(0.,.32,k)+.26*smoothstep(0.,.4,p)+.16*g; }
          else { float d=n2(u*7.,vec2(7.))*.5+n2(u*15.,vec2(15.))*.28, pit=smoothstep(.16,.42,n2(u*31.,vec2(31.))+n2(u*8.+3.,vec2(8.))*.5); o=.58+.5*d-pit*.34+n2(u*vec2(60.,9.),vec2(60.,9.))*.06; }
          return o; }
        void main(){ float e=1./${size}., h=height(v), x=height(v+vec2(e,0.))-height(v-vec2(e,0.)), y=height(v+vec2(0.,e))-height(v-vec2(0.,e)); vec2 s=vec2(x,y)/(2.*e)*.022; gl_FragColor=vec4(clamp(h,0.,1.),.5+.5*n2(v*4.,vec2(4.)),s+.502); }`
    }),
    quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m),
    scene = new THREE.Scene(),
    cam = new THREE.Camera(),
    was = r.getRenderTarget();
  quad.frustumCulled = false;
  scene.add(quad);
  // this shader takes seconds to build on a first visit: let that happen while files download
  r.setRenderTarget(rt, 0);
  const ready = r.compileAsync(scene, cam);
  r.setRenderTarget(was);
  await ready;
  for (let i = 0; i < 4; i++) {
    m.uniforms.uL.value = i;
    // mipmaps are made from the last layer drawn, once all of them are there
    rt.texture.generateMipmaps = i === 3;
    r.setRenderTarget(rt, i);
    r.render(scene, cam);
  }
  r.setRenderTarget(was);
  quad.geometry.dispose();
  m.dispose();
  fleshUni.uRel.value = rt.texture;
}

// Deepen the anatomy that is already there: push the skin away from a smoothed copy of itself,
// so muscles stand out and the lines between them sink. Clothing and armor stay as they are.
export function carve(g, lod, k, soft, times = 7) {
  const P = g.attributes.position,
    N = g.attributes.normal,
    J = g.attributes.skinIndex,
    C = g.attributes.aCol,
    I = g.index.array,
    n = P.count,
    id = new Uint32Array(n),
    seen = new Map();
  for (let i = 0; i < n; i++) {
    const key = `${Math.round(P.getX(i) * 2e4)},${Math.round(P.getY(i) * 2e4)},${Math.round(P.getZ(i) * 2e4)}`;
    if (!seen.has(key)) seen.set(key, i);
    id[i] = seen.get(key);
  }
  const [from, count] = lod[0],
    a = Float32Array.from(P.array);
  let s = Float32Array.from(a);
  for (let t = 0; t < times; t++) {
    const o = Float32Array.from(s),
      w = new Float32Array(n).fill(1);
    for (let i = from; i < from + count; i += 3)
      for (let e = 0; e < 3; e++) {
        const x = id[I[i + e]],
          y = id[I[i + ((e + 1) % 3)]];
        for (let c = 0; c < 3; c++) ((o[x * 3 + c] += s[y * 3 + c]), (o[y * 3 + c] += s[x * 3 + c]));
        w[x]++;
        w[y]++;
      }
    for (let i = 0; i < n; i++) if (id[i] === i) for (let c = 0; c < 3; c++) o[i * 3 + c] /= w[i];
    s = o;
  }
  const move = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const j = id[i];
    if (C.getW(i) < 0.5) continue;
    const d = (a[j * 3] - s[j * 3]) * N.getX(j) + (a[j * 3 + 1] - s[j * 3 + 1]) * N.getY(j) + (a[j * 3 + 2] - s[j * 3 + 2]) * N.getZ(j);
    move[i] = Math.max(-0.02, Math.min(0.02, d * k)) * (soft[J.getX(i)] ?? 1);
  }
  for (let i = 0; i < n; i++) P.setXYZ(i, a[i * 3] + N.getX(i) * move[id[i]], a[i * 3 + 1] + N.getY(i) * move[id[i]], a[i * 3 + 2] + N.getZ(i) * move[id[i]]);
  const f = new Float32Array(n * 3),
    A = new THREE.Vector3(),
    B = new THREE.Vector3(),
    D = new THREE.Vector3();
  for (let i = from; i < from + count; i += 3) {
    A.fromBufferAttribute(P, I[i]);
    B.fromBufferAttribute(P, I[i + 1]).sub(A);
    D.fromBufferAttribute(P, I[i + 2]).sub(A);
    B.cross(D);
    for (let e = 0; e < 3; e++) {
      const q = id[I[i + e]] * 3;
      f[q] += B.x;
      f[q + 1] += B.y;
      f[q + 2] += B.z;
    }
  }
  for (let i = 0; i < n; i++) {
    if (C.getW(i) < 0.5) continue;
    const q = id[i] * 3;
    A.set(f[q], f[q + 1], f[q + 2]);
    if (A.lengthSq() < 1e-16) continue;
    A.normalize();
    N.setXYZ(i, A.x, A.y, A.z);
  }
}
