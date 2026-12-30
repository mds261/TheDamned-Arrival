// The river under the bridge: moving water that carries the sky and the burning city, stone quays, moored boats and wrecks.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import * as K from './harborkit.js';

const WEST = -160,
  EAST = -62.9,
  LEVEL = -12,
  QUAY = 5.4,
  END = 300;
// the boats still burning: the water near them glows
const FIRES = [[-131, -37], [-92, 58]];

// Skyline blocks keep out of the channel, so the river runs on between its banks.
export const channel = (x, z) => x > WEST - 12 && x < EAST + 13 && Math.abs(z) < 285;

export function river(W) {
  W.river = true;
  const B = W.B,
    plane = (w, h, x, y, z, wall = 0) => {
      const g = new THREE.PlaneGeometry(w, h);
      return (wall ? g.rotateY((wall * Math.PI) / 2) : g.rotateX(-Math.PI / 2)).translate(x, y, z);
    },
    g = mergeGeometries([
      plane(EAST - WEST, END * 2, (EAST + WEST) / 2, LEVEL, 0),
      plane(END * 2, QUAY, WEST, LEVEL + QUAY / 2, 0, 1),
      plane(END * 2, -LEVEL - 0.2, EAST - 0.05, LEVEL / 2 - 0.1, 0, -1),
      plane(190, END * 2, WEST - 95, LEVEL + QUAY, 0)
    ]),
    m = new THREE.ShaderMaterial({
      uniforms: W.g.skyU,
      vertexShader: 'varying vec3 p,n; void main(){ p=position; n=normal; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }',
      fragmentShader: `varying vec3 p,n; uniform sampler2D uNoise; uniform float uT,uFlash,uFire,uGl; uniform vec3 uTop,uHor,uGlow,uFogC;
      vec4 N(vec2 q){ return texture2D(uNoise,q); }
      // what the water sees: the sky, the glow of the fires, and the dark city with its last lit windows
      vec3 above(vec3 r){
        float h=max(r.y,0.), a=atan(r.x,-r.z);
        vec3 c=mix(uHor*.72,uTop,smoothstep(0.,.55,h))*1.35+uGlow*exp(-196.*(h-.075)*(h-.075))*uGl*.45+vec3(1.15,.34,.08)*uFire*exp(-h*8.4)*(.2+.8*pow(max(0.,cos(a-.35)),6.));
        float roof=.035+.2*pow(N(vec2(a*.31,.37)).r,1.6)+.05*N(vec2(a*1.9,.71)).g, city=1.-smoothstep(roof-.03,roof+.07,h);
        vec2 w=vec2(a*46.,h*30.); float lit=step(.93,fract(sin(dot(floor(w),vec2(12.98,78.2)))*43758.5))*step(.02,h);
        return mix(c*vec3(.74,.84,.95),uHor*.14+uTop*.4+uFogC*.08+vec3(1.1,.56,.2)*lit*(1.-smoothstep(.0,.2,h)*.6),city);
      }
      void main(){
        vec3 v=p-cameraPosition; float d=length(v); v/=d; vec3 c, haze=mix(uFogC*.5,uHor*.5,.55);
        if(n.y<.5){
          // the quay: courses of cut stone, green and wet near the waterline
          float y=p.y-(${LEVEL}.), row=floor(y/.62); vec2 f=vec2(fract(p.z/1.7+row*.5),fract(y/.62)); float gap=smoothstep(.0,.05,min(f.x,1.-f.x))*smoothstep(0.,.1,min(f.y,1.-f.y));
          c=vec3(.085,.088,.084)*(.45+.9*N(vec2(p.z*.09,y*.11)).r)*(.45+.55*gap); c=mix(vec3(.012,.026,.014),c,smoothstep(.2,1.9,y+.8*N(vec2(p.z*.05,.3)).g)); c*=.5+uHor*2.2+uFogC;
        } else if(p.y>${LEVEL + 1}.){ c=vec3(.03,.032,.033)*(.6+.8*N(p.xz*.05).r); }
        else {
          vec2 q=p.xz, run=vec2(0.,uT*.012); float far=smoothstep(15.,170.,d);
          vec2 s=(N(q*vec2(.021,.013)+run).rg+N(q*vec2(.061,.043)+run*1.9+.4).gr-1.)*.55+(N(q*vec2(.31,.17)+run*5.).rg-.5)*.4*(1.-far*.8);
          vec3 u=normalize(vec3(s.x,1./mix(.3,.075,far),s.y)), r=reflect(v,u); r.y=abs(r.y);
          float fr=.05+.95*pow(1.-clamp(-dot(v,u),0.,1.),3.6);
          c=mix(vec3(.008,.019,.021)+uFogC*(.07+.1*s.x+.08*s.y),above(r),fr);
          // eddies, scum lines and foam, dragged along by the current
          float lane=N(vec2(q.x*.055+s.x*.12,q.y*.009+uT*.008)).g, fleck=N(q*vec2(.24,.09)+run*7.).r; c+=uFogC*(.5*smoothstep(.6,.74,lane)*smoothstep(.42,.7,fleck)+.1*max(0.,s.y));
          for(int i=0;i<6;i++){ vec2 k=abs(q-vec2(-170.+52.*float(i%3),i<3?9.4:-9.4))-vec2(2.1,1.6); float e=length(max(k,0.)); c+=uFogC*.9*(1.-smoothstep(.0,1.5+fleck,e))*(.3+fleck); }
          c+=uFogC*.5*(1.-smoothstep(0.,1.2+fleck,q.x-(${WEST}.)))*fleck;
          vec2 fire[2]; ${FIRES.map(([x, z], i) => `fire[${i}]=vec2(${x}.,${z}.);`).join(' ')}
          for(int i=0;i<2;i++){ vec3 o=vec3(fire[i].x,${LEVEL + 2}.4,fire[i].y)-p; float t=max(dot(o,r),0.), e=length(r*t-o); c+=vec3(1.5,.5,.12)*(.8+.2*sin(uT*9.+float(i)*2.+q.y))*(exp(-e*e*.22)*fr*2.6+exp(-dot(o,o)*.012)*.1); }
        }
        c+=vec3(.55,.65,.8)*uFlash*.12; c=mix(c,haze,1.-exp(-pow(d*.0072,2.)));
        gl_FragColor=vec4(c,1.);
      }`
    }),
    o = new THREE.Mesh(g, m);
  o.layers.set(1);
  W.scene.add(o);
  // boats: moored along both quays, one rolled over, two on fire
  const boat = (x, z, ry, c, rx = 0, rz = 0, y = LEVEL) => K.fishingBoat(new K.Local(B, x, y, z, ry, rx, rz), c, 0);
  boat(-156, 27, 0.04, 0x3a5a3c);
  boat(-155.6, -52, 3.1, 0x4a2a3a);
  boat(-67, 34, 3.18, 0x2a4a56);
  boat(-67.2, -28, -0.05, 0x6a5a2a);
  boat(-106, 27, 0.7, 0x4a5a52, 0.22, 0.5, LEVEL - 0.9);
  boat(-141, 62, 2.3, 0x3a3a44, -0.3, 0.2, LEVEL - 1.2);
  for (const [i, [x, z]] of FIRES.entries()) {
    boat(x, z, 0.5 + i * 1.9, 0x2a2624, 0.05, 0.14, LEVEL - 0.3);
    W.fire(x, LEVEL + 1.7, z, 1.5);
  }
  // timber and drums adrift
  for (const [x, z, l, r] of [[-112, 15, 3.2, 0.6], [-109, 17.5, 2.4, 1.9], [-98, -16, 3.6, 0.2], [-126, -20, 2.8, 1.2], [-84, 19, 2.2, 2.4], [-80, -22, 3, 0.9], [-146, 18, 2.6, 0.4]]) B.box('wood', x, LEVEL - 0.05, z, l, 0.14, 0.36, 0x5a4a38, r);
}
