// Parts for the old house: panelled walls, windows, doors, furniture, hangings, and what has grown over them.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { V, rng, lerp, clamp, smooth, noise2 } from './util.js';
import { MAT, TX, U } from './gfx.js';
import * as K from './kit.js';

const PI = Math.PI,
  C3 = (c) => new THREE.Color(c);
export const OAK = 0x7d5a42,
  WALNUT = 0x5c3d2c,
  EBONY = 0x33241c,
  BRASS = 0x9a7a3c,
  IRON = 0x25211e;

/* ---------- surfaces ---------- */
// age is painted in place, by where a surface stands: damp climbs from the floor, stains run from the ceiling
function aged(m, key, colour, rough = '') {
  m.onBeforeCompile = (s) => {
    s.uniforms.uNoise = U.uNoise;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWp;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWp; uniform sampler2D uNoise; float gK;')
      .replace('#include <color_fragment>', `#include <color_fragment>\n{ gK=0.; ${colour} }`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${rough}`);
  };
  m.customProgramCacheKey = () => 'house-' + key;
  return m;
}
const canvas = (w, h, draw, o = {}) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = 'srgb';
  t.anisotropy = 8;
  if (!o.once) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};
// a half-drop damask, in greys: each room dyes it with its own colour
function damask(x, w, h) {
  x.fillStyle = '#8a8a8a';
  x.fillRect(0, 0, w, h);
  // a petal with a round end, standing on its foot
  const petal = (l, b) => {
      x.beginPath();
      x.moveTo(0, 0);
      x.bezierCurveTo(b * 0.5, -l * 0.35, b * 1.5, -l, 0, -l);
      x.bezierCurveTo(-b * 1.5, -l, -b * 0.5, -l * 0.35, 0, 0);
      x.fill();
    },
    at = (X, Y, a, f) => {
      x.save();
      x.translate(X, Y);
      x.rotate(a);
      f();
      x.restore();
    },
    curl = (r, t, d) => {
      x.lineWidth = d;
      x.beginPath();
      for (let i = 0; i <= 30; i++) {
        const a = (i / 30) * t,
          q = r * (1 - i / 36);
        x.lineTo(Math.sin(a) * q, -Math.cos(a) * q + r);
      }
      x.stroke();
    },
    bulb = (W, H) => {
      x.beginPath();
      x.moveTo(0, -H);
      x.bezierCurveTo(W * 0.25, -H * 0.62, W, -H * 0.5, W, 0);
      x.bezierCurveTo(W, H * 0.62, W * 0.3, H * 0.72, 0, H);
      x.bezierCurveTo(-W * 0.3, H * 0.72, -W, H * 0.62, -W, 0);
      x.bezierCurveTo(-W, -H * 0.5, -W * 0.25, -H * 0.62, 0, -H);
      x.fill();
    };
  const motif = (cx, cy) =>
    at(cx, cy, 0, () => {
      const W = w * 0.5,
        H = h * 0.5;
      x.lineCap = 'round';
      for (const s of [-1, 1]) {
        x.save();
        x.scale(s, 1);
        // the net: a stem that swells into leaves as it climbs
        const P = (t) => [Math.sin(t * PI) * W * 0.84, H * 0.98 - t * H * 1.96];
        x.strokeStyle = x.fillStyle = '#969696';
        x.lineWidth = 9;
        x.beginPath();
        for (let i = 0; i <= 30; i++) x.lineTo(...P(i / 30));
        x.stroke();
        for (let i = 2; i < 19; i++) {
          const [a, b] = P(i / 20),
            [c, d] = P(i / 20 + 0.01),
            q = Math.atan2(c - a, -(d - b));
          at(a, b, q + (i % 2 ? 0.8 : -0.8), () => petal(H * 0.11, W * 0.05));
        }
        // scrolls that carry the flower
        x.strokeStyle = '#949494';
        at(W * 0.06, H * 0.52, 0.5, () => curl(H * 0.12, 5.2, 11));
        at(W * 0.1, H * 0.3, 1.25, () => curl(H * 0.09, 5, 9));
        x.restore();
      }
      x.fillStyle = '#979797';
      bulb(W * 0.42, H * 0.46);
      x.fillStyle = '#878787';
      bulb(W * 0.34, H * 0.385);
      x.fillStyle = '#989898';
      at(0, H * 0.27, 0, () => {
        for (const a of [-1.15, -0.76, -0.38, 0, 0.38, 0.76, 1.15]) at(0, 0, a, () => petal(H * (0.52 - Math.abs(a) * 0.2), W * 0.055));
      });
      at(0, -H * 0.44, 0, () => {
        for (const a of [-0.6, 0, 0.6]) at(0, 0, a, () => petal(H * 0.15, W * 0.05));
      });
    });
  for (const [a, b] of [[0.5, 0.5], [0, 0], [1, 0], [0, 1], [1, 1]]) motif(a * w, b * h);
  const r = rng(5);
  for (let i = 0; i < 9000; i++) {
    x.fillStyle = r() < 0.5 ? `rgba(40,36,30,${r() * 0.1})` : `rgba(255,250,236,${r() * 0.07})`;
    x.fillRect(r() * w, r() * h, 1 + r() * 2, 2 + r() * 14);
  }
}
function carpet(x, w, h) {
  const r = rng(31),
    red = ['#4a1210', '#571914', '#3f0f0e'];
  x.fillStyle = '#4c1412';
  x.fillRect(0, 0, w, h);
  const band = (i, c) => {
    x.fillStyle = c;
    x.fillRect(i, i, w - i * 2, h - i * 2);
  };
  band(10, '#14181f');
  band(20, '#8a6a3a');
  band(26, '#171c26');
  // a border of small rosettes
  const ros = (cx, cy, s, a, b) => {
    x.fillStyle = a;
    for (let i = 0; i < 8; i++) {
      x.beginPath();
      x.ellipse(cx + Math.cos((i * PI) / 4) * s * 0.55, cy + Math.sin((i * PI) / 4) * s * 0.55, s * 0.42, s * 0.2, (i * PI) / 4, 0, 7);
      x.fill();
    }
    x.fillStyle = b;
    x.beginPath();
    x.arc(cx, cy, s * 0.3, 0, 7);
    x.fill();
  };
  for (let i = 62; i < w - 40; i += 44) for (const y of [58, h - 58]) ros(i, y, 17, '#8f3a2a', '#b99a5c');
  for (let i = 100; i < h - 80; i += 44) for (const y of [58, w - 58]) ros(y, i, 17, '#8f3a2a', '#b99a5c');
  band(88, '#8a6a3a');
  band(94, '#5a1a15');
  for (let i = 0; i < 260; i++) {
    const cx = 110 + r() * (w - 220),
      cy = 110 + r() * (h - 220);
    x.fillStyle = ['#2b2f3a', '#7d5a30', '#3a0f0e', '#6d2a20'][(r() * 4) | 0];
    x.save();
    x.translate(cx, cy);
    x.rotate(((r() * 8) | 0) * (PI / 4));
    x.beginPath();
    x.ellipse(0, 0, 3 + r() * 9, 1.5 + r() * 3, 0, 0, 7);
    x.fill();
    x.restore();
  }
  // the medallion
  x.save();
  x.translate(w / 2, h / 2);
  for (const [s, c] of [[1, '#8a6a3a'], [0.95, '#141a24'], [0.72, '#8a6a3a'], [0.68, '#6a2018'], [0.36, '#1a202c']]) {
    x.fillStyle = c;
    x.beginPath();
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * PI * 2,
        q = s * (0.82 + 0.18 * Math.cos(a * 8));
      x.lineTo(Math.cos(a) * w * 0.25 * q, Math.sin(a) * h * 0.3 * q);
    }
    x.fill();
  }
  x.restore();
  for (let i = 0; i < 16; i++) ros(w / 2 + Math.cos((i / 16) * PI * 2) * w * 0.2, h / 2 + Math.sin((i / 16) * PI * 2) * h * 0.24, 13, '#94432f', '#b99a5c');
  for (let i = 0; i < h; i += 2) {
    x.fillStyle = `rgba(${r() < 0.5 ? '10,8,8' : '200,180,150'},${0.03 + r() * 0.05})`;
    x.fillRect(0, i, w, 1);
  }
  x.globalAlpha = 1;
}
// eight dark oils: six sitters, two landscapes. Someone has been at two of the faces.
function oils(x, w, h) {
  const r = rng(91),
    cw = w / 4,
    ch = h / 2;
  for (let i = 0; i < 8; i++) {
    const X = (i % 4) * cw,
      Y = (i >> 2) * ch;
    x.save();
    x.beginPath();
    x.rect(X, Y, cw, ch);
    x.clip();
    x.translate(X, Y);
    const g = x.createRadialGradient(cw * 0.42, ch * 0.34, 10, cw * 0.5, ch * 0.5, ch * 0.72);
    g.addColorStop(0, ['#4a3a24', '#3a3626', '#43301f', '#33332c'][i % 4]);
    g.addColorStop(1, '#0c0805');
    x.fillStyle = g;
    x.fillRect(0, 0, cw, ch);
    if (i === 7) {
      scrawl(x, cw, ch, r);
      x.restore();
      continue;
    }
    if (i % 4 === 3) {
      // a landscape: the house itself, small, under a bad sky
      const s = x.createLinearGradient(0, 0, 0, ch);
      s.addColorStop(0, '#1b2226');
      s.addColorStop(0.5, '#5f5a42');
      s.addColorStop(0.6, '#1d1a10');
      s.addColorStop(1, '#0b0905');
      x.fillStyle = s;
      x.fillRect(0, 0, cw, ch);
      x.fillStyle = '#0d0b08';
      x.fillRect(cw * 0.36, ch * 0.42, cw * 0.3, ch * 0.16);
      for (const [a, b] of [[0.34, 0.68], [0.55, 0.7]]) {
        x.beginPath();
        x.moveTo(cw * a, ch * 0.43);
        x.lineTo(cw * (a + b) * 0.5, ch * 0.33);
        x.lineTo(cw * b, ch * 0.43);
        x.fill();
      }
      x.fillStyle = '#c9a24a';
      x.fillRect(cw * 0.5, ch * 0.47, 4, 6);
    } else {
      const lx = cw * (0.46 + r() * 0.08),
        fy = ch * 0.34,
        fw = cw * 0.135,
        fh = ch * 0.125;
      // coat, collar, and the face with the light on one side
      x.fillStyle = ['#0f0d0c', '#1a0c0c', '#0d1114', '#120f0b'][(r() * 4) | 0];
      x.beginPath();
      x.moveTo(cw * 0.06, ch);
      x.bezierCurveTo(cw * 0.1, ch * 0.62, cw * 0.3, ch * 0.56, lx, ch * 0.52);
      x.bezierCurveTo(cw * 0.7, ch * 0.56, cw * 0.9, ch * 0.62, cw * 0.95, ch);
      x.fill();
      x.fillStyle = '#a89c84';
      x.beginPath();
      x.moveTo(lx - fw * 0.5, ch * 0.47);
      x.lineTo(lx + fw * 0.5, ch * 0.47);
      x.lineTo(lx + fw * 0.12, ch * 0.62);
      x.lineTo(lx - fw * 0.12, ch * 0.62);
      x.fill();
      const f = x.createRadialGradient(lx - fw * 0.4, fy - fh * 0.2, 2, lx, fy, fh * 1.3);
      f.addColorStop(0, '#c2a27c');
      f.addColorStop(0.55, '#8a6644');
      f.addColorStop(1, '#2a1a10');
      x.fillStyle = f;
      x.beginPath();
      x.ellipse(lx, fy, fw, fh, 0, 0, 7);
      x.fill();
      x.fillStyle = '#17100b';
      x.beginPath();
      x.ellipse(lx, fy - fh * 0.62, fw * 1.12, fh * 0.62, 0, PI, 0);
      x.fill();
      x.fillStyle = 'rgba(20,10,6,.75)';
      for (const s of [-1, 1]) {
        x.beginPath();
        x.ellipse(lx + s * fw * 0.4, fy - fh * 0.08, fw * 0.24, fh * 0.12, 0, 0, 7);
        x.fill();
      }
      x.fillStyle = 'rgba(50,20,12,.7)';
      x.fillRect(lx - fw * 0.34, fy + fh * 0.48, fw * 0.68, 3);
      x.fillStyle = 'rgba(40,24,14,.5)';
      x.beginPath();
      x.moveTo(lx, fy - fh * 0.1);
      x.lineTo(lx + fw * 0.2, fy + fh * 0.26);
      x.lineTo(lx, fy + fh * 0.28);
      x.fill();
      if (i === 1 || i === 4) {
        x.strokeStyle = 'rgba(196,182,150,.85)';
        for (let k = 0; k < 46; k++) {
          x.lineWidth = 0.8 + r() * 1.8;
          x.beginPath();
          x.moveTo(lx - fw * 1.1 + r() * fw * 2.2, fy - fh + r() * fh * 2);
          x.lineTo(lx - fw * 1.1 + r() * fw * 2.2, fy - fh + r() * fh * 2);
          x.stroke();
        }
      }
    }
    // brush marks, craquelure, brown varnish
    for (let k = 0; k < 900; k++) {
      x.fillStyle = r() < 0.6 ? `rgba(8,5,3,${r() * 0.2})` : `rgba(190,150,90,${r() * 0.07})`;
      x.fillRect(r() * cw, r() * ch, 2 + r() * 16, 1 + r() * 2);
    }
    x.strokeStyle = 'rgba(0,0,0,.28)';
    x.lineWidth = 0.6;
    for (let k = 0; k < 90; k++) {
      const a = r() * cw,
        b = r() * ch;
      x.beginPath();
      x.moveTo(a, b);
      x.lineTo(a + (r() - 0.5) * 40, b + (r() - 0.5) * 40);
      x.stroke();
    }
    x.restore();
  }
}
// what the boy in the nursery drew: the house, himself beside it, and his friend over the roof
function scrawl(x, w, h, r) {
  x.fillStyle = '#b3a686';
  x.fillRect(0, 0, w, h);
  x.scale(w / 100, h / 100);
  x.lineCap = 'round';
  const wax = (c, d, ...L) => {
    x.strokeStyle = c;
    for (let q = 0; q < 3; q++) {
      x.lineWidth = d * (0.45 + r() * 0.5);
      x.globalAlpha = 0.55;
      x.beginPath();
      for (const [a, b] of L) x.lineTo(a + r() * 1.4, b + r() * 1.4);
      x.stroke();
    }
    x.globalAlpha = 1;
  };
  const fill = (c, x0, y0, x1, y1, n) => {
    for (let i = 0; i < n; i++) wax(c, 1.5, [x0 + r() * 3, lerp(y0, y1, i / n)], [x1 - r() * 3, lerp(y0, y1, (i + 0.6) / n)]);
  };
  wax('#c9a02c', 1.6, ...Array.from({ length: 30 }, (_, i) => [16 + Math.cos(i * 0.9) * (1 + i * 0.24), 15 + Math.sin(i * 0.9) * (1 + i * 0.24)]));
  fill('#6d3226', 28, 60, 72, 90, 15);
  wax('#3a2018', 1.8, [27, 60], [27, 91], [73, 91], [73, 60], [27, 60], [50, 44], [73, 60]);
  for (const [a, b] of [[34, 66], [58, 66], [34, 79], [58, 79]]) wax('#1e1c1a', 1.4, [a, b], [a + 7, b], [a + 7, b + 6], [a, b + 6], [a, b]);
  wax('#1e1c1a', 1.6, [47, 91], [47, 79], [53, 79], [53, 91]);
  wax('#4a5a2a', 1.8, [3, 92], [30, 91], [60, 93], [97, 91]);
  // him
  for (const s of [-1, 1]) {
    wax('#15120f', 2.6, [50, 22], [50 + s * 18, 12], [50 + s * 40, 20], [50 + s * 32, 26], [50 + s * 27, 34], [50 + s * 20, 28], [50 + s * 13, 36], [50, 30]);
    for (let i = 0; i < 9; i++) wax('#15120f', 1.8, [50 + s * (5 + i * 3.6), 16 + Math.abs(i - 4) * 0.8], [50 + s * (4 + i * 3.1), 30 - i * 0.4]);
    wax('#15120f', 1.6, [50 + s * 2, 38], [50 + s * 4, 47]);
    wax('#15120f', 1.4, [50 + s * 2.4, 12], [50 + s * 5, 6]);
  }
  fill('#15120f', 46, 18, 54, 39, 11);
  fill('#15120f', 46.5, 10.5, 53.5, 17, 6);
  for (const s of [-1, 1]) wax('#c2241a', 1.7, [49.6 + s * 1.8, 13], [50 + s * 1.8, 13.4]);
  // and the boy, holding his hand up
  wax('#26405e', 1.3, [83, 78], [83, 86], [80, 91]);
  wax('#26405e', 1.3, [83, 86], [86, 91]);
  wax('#26405e', 1.3, [79, 82], [83, 80], [87, 73]);
  wax('#26405e', 1.1, ...Array.from({ length: 9 }, (_, i) => [83 + Math.cos(i * 0.8) * 2.6, 74.5 + Math.sin(i * 0.8) * 2.6]));
  for (let i = 0; i < 260; i++) {
    x.fillStyle = `rgba(60,40,20,${r() * 0.16})`;
    x.fillRect(r() * 100, r() * 100, r() * 3, r() * 2);
  }
}
function cobweb(x, w, h) {
  // spun into the lower left corner
  const r = rng(8),
    n = 9,
    ends = [];
  x.clearRect(0, 0, w, h);
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * (PI / 2),
      L = w * (0.72 + r() * 0.28);
    ends.push([Math.cos(a) * L, Math.sin(a) * L]);
  }
  x.strokeStyle = 'rgba(214,220,224,.75)';
  x.lineWidth = 1.5;
  for (const [a, b] of ends) {
    x.beginPath();
    x.moveTo(0, h);
    x.lineTo(a, h - b);
    x.stroke();
  }
  for (let k = 2; k < 17; k++) {
    if (r() < 0.12) continue;
    const t = (k / 17) ** 1.15;
    for (let i = 0; i < n; i++) {
      if (r() < 0.14) continue;
      const [a, b] = ends[i],
        [c, d] = ends[i + 1];
      x.lineWidth = 0.6 + r() * 1.1;
      x.strokeStyle = `rgba(210,216,220,${0.35 + r() * 0.4})`;
      x.beginPath();
      x.moveTo(a * t, h - b * t);
      x.quadraticCurveTo(((a + c) / 2) * t * 0.9, h - ((b + d) / 2) * t * 0.9, c * t, h - d * t);
      x.stroke();
    }
  }
  for (let i = 0; i < 70; i++) {
    x.fillStyle = `rgba(200,204,206,${r() * 0.5})`;
    x.beginPath();
    x.arc(r() * w * 0.6, h - r() * h * 0.6, r() * 3, 0, 7);
    x.fill();
  }
}
export function surfaces() {
  if (MAT.paper) return;
  const { meters: wm, ...wood } = TX.wood,
    std = (o) => new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0, vertexColors: true, ...o }),
    keep = (name, m, metres) => {
      m.userData.m = metres;
      return (MAT[name] = m);
    };
  keep('paper', aged(std({ map: canvas(768, 1152, damask), normalMap: TX.plaster.normalMap, envMapIntensity: 0.6 }), 'paper', `
    vec2 q=vec2(vWp.x+vWp.z*1.01,vWp.y); float lv=vWp.y>3.9?vWp.y-4.:vWp.y;
    float a=texture2D(uNoise,q*.047+.13).r, b=texture2D(uNoise,q*.19+.3).g, c=texture2D(uNoise,vec2(q.x*.62,q.y*.05)).b, e=texture2D(uNoise,q*.83).r;
    float run=smoothstep(.46,.74,c)*smoothstep(.4,3.5,lv);
    diffuseColor.rgb*=(.5+.85*a)*(1.-.5*run); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.4,.36,.28),smoothstep(1.7,.3,lv+b*1.3));
    diffuseColor.rgb*=mix(1.,.55,smoothstep(2.9,3.7,lv+a*.5));
    float k=a*.5+b*.36+e*.14+smoothstep(1.8,3.6,lv)*.05, p=smoothstep(.0,.01,k-.615), lip=smoothstep(-.02,-.003,k-.615)*(1.-p), lath=smoothstep(.0,.012,k-.71);
    diffuseColor.rgb=mix(diffuseColor.rgb+lip*vec3(.055,.05,.04),vec3(.17,.155,.13)*(.55+.8*e),p);
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.008,.007,.006),vec3(.075,.052,.034)*(.6+.8*b),step(.3,fract(vWp.y*21.))),lath); gK=p;`), 0.62);
  keep('boards', aged(std({ ...wood, color: 0x9c8672, envMapIntensity: 0.8 }), 'boards', `
    float a=texture2D(uNoise,vWp.xz*.11).r, b=texture2D(uNoise,vWp.xz*.47).g, d=smoothstep(.4,.72,a*.65+b*.35);
    diffuseColor.rgb*=.62+.6*b; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.098,.088)*(.6+.7*b),d*.62); gK=d;`, 'roughnessFactor*=mix(.62,1.,gK);'), wm * 0.8);
  const { meters: pm, ...plaster } = TX.plaster;
  keep('tile', aged(std({ map: plaster.map, normalMap: plaster.normalMap, envMapIntensity: 0.9 }), 'tile', `
    float a=texture2D(uNoise,vWp.xz*.13).r, b=texture2D(uNoise,vWp.xz*.6).g, v=abs(texture2D(uNoise,vWp.xz*.31+a*.4).b-.5);
    diffuseColor.rgb*=1.2+.8*b; diffuseColor.rgb*=1.-.35*smoothstep(.03,.0,v);
    float d=smoothstep(.42,.75,a*.6+b*.4); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.1,.093,.083)*(.6+.7*b),d*.66); gK=d;`, 'roughnessFactor*=mix(.34,1.,gK);'), pm);
  keep('lime', aged(std({ map: plaster.map, normalMap: plaster.normalMap, envMapIntensity: 0.5 }), 'lime', `
    vec2 q=vec2(vWp.x+vWp.z*.71,vWp.y+vWp.z*.7); float a=texture2D(uNoise,q*.06+.4).r, b=texture2D(uNoise,q*.21).g, e=texture2D(uNoise,q*.9).b;
    diffuseColor.rgb*=1.15*(.5+.65*b); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.5,.42,.3),.8*smoothstep(.45,.75,a*.6+b*.4));
    diffuseColor.rgb*=1.-.5*smoothstep(.012,.0,abs(texture2D(uNoise,q*.35+b*.2).r-.5));
    float p=smoothstep(0.,.012,a*.55+b*.33+e*.12-.66); diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.01,.008,.007),vec3(.062,.042,.027)*(.6+.8*e),smoothstep(.12,.24,fract(vWp.y*21.))),p); gK=p;`), pm);
  keep('varnish', aged(std({ ...wood, color: 0xa58d79, envMapIntensity: 0.9 }), 'varnish', `
    float a=texture2D(uNoise,vec2(vWp.x+vWp.z,vWp.y)*.23).r, b=texture2D(uNoise,vec2(vWp.x-vWp.z,vWp.y*.4)*1.1).g;
    diffuseColor.rgb*=.6+.62*a; diffuseColor.rgb*=1.-.35*smoothstep(.5,.8,b); gK=smoothstep(.45,.8,b);`, 'roughnessFactor*=mix(.52,.95,gK);'), wm * 0.55);
  keep('rug', aged(std({ map: canvas(1024, 640, carpet), normalMap: TX.canvas?.normalMap || TX.concrete.normalMap, side: 2, envMapIntensity: 0.25 }), 'rug', `
    float a=texture2D(uNoise,vWp.xz*.16).r, b=texture2D(uNoise,vWp.xz*.72).g, w=smoothstep(.5,.72,a*.6+b*.4);
    diffuseColor.rgb*=.55+.6*b; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.1,.085,.068)*(.6+.7*b),w*.75);`), 0);
  keep('art', std({ map: canvas(1024, 1024, oils, { once: 1 }), roughness: 0.5, envMapIntensity: 0.5 }), 0);
  keep('cloth', aged(std({ map: TX.canvas?.map || null, normalMap: TX.canvas?.normalMap || TX.concrete.normalMap, color: TX.canvas ? 0xffffff : 0x8a8a80, side: 2, envMapIntensity: 0.25 }), 'cloth', `
    float a=texture2D(uNoise,vec2(vWp.x+vWp.z,vWp.y)*.3).r, b=texture2D(uNoise,vec2(vWp.x+vWp.z,vWp.y*.3)*1.3).g;
    diffuseColor.rgb*=2.*(.5+.75*a)*(1.-.45*smoothstep(.45,.8,b));`), 0.7);
  // the two that light passes through are drawn apart from the rest, and throw no shadow
  MAT.pane = aged(std({ vertexColors: false, color: 0x8fa6b2, roughness: 0.16, transparent: true, opacity: 0.2, side: 2, depthWrite: false, envMapIntensity: 1.3 }), 'pane', `
    vec2 q=vec2(vWp.x+vWp.z,vWp.y); float a=texture2D(uNoise,q*.5).r, b=texture2D(uNoise,vec2(q.x*2.1,q.y*.35)).g; diffuseColor.a*=.35+2.2*smoothstep(.42,.85,a*.6+b*.4);`);
  MAT.pane.userData.m = 0;
  MAT.web = std({ vertexColors: false, map: canvas(256, 256, cobweb, { once: 1 }), transparent: true, opacity: 0.5, side: 2, depthWrite: false, envMapIntensity: 0.3 });
  MAT.web.userData.m = 0;
}

/* ---------- a builder in its own frame ---------- */
const GRAIN = new Set(['varnish', 'boards', 'wood']);
export class Kit {
  constructor(B, M = new THREE.Matrix4(), R = rng(3)) {
    this.B = B;
    this.M = M;
    this.R = R;
  }
  at(x, y, z, ry = 0, rx = 0, rz = 0, s = 1) {
    return new Kit(this.B, this.M.clone().multiply(K.mat4(x, y, z, ry, rx, rz, s)), this.R);
  }
  put(mat, g, c = 0xffffff) {
    const q = g.clone().applyMatrix4(this.M);
    q.boundingBox = null;
    this.B.add(mat, q, c);
  }
  // y is the underside. Grain runs along the longest side, and no two pieces are cut from the same place.
  box(mat, x, y, z, w, h, d, c, ry = 0, rx = 0, rz = 0) {
    const g = new THREE.BoxGeometry(w, h, d);
    this.map(g, mat, [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]], Math.max(w, h, d));
    this.put(mat, g.applyMatrix4(K.mat4(x, y + h / 2, z, ry, rx, rz)), c);
  }
  map(g, mat, D, long) {
    const uv = g.attributes.uv,
      m = MAT[mat].userData.m || 1,
      a = this.R(),
      b = this.R(),
      n = uv.count / D.length;
    for (let f = 0; f < D.length; f++)
      for (let i = 0; i < n; i++) {
        const q = f * n + i,
          s = (uv.getX(q) * D[f][0]) / m,
          t = (uv.getY(q) * D[f][1]) / m;
        GRAIN.has(mat) && D[f][1] === long && D[f][0] !== long ? uv.setXY(q, t + a, s + b) : uv.setXY(q, s + a, t + b);
      }
  }
  // the same with its edges eased, for anything a hand would rest on
  soft(mat, x, y, z, w, h, d, r, c, seg = 1, ry = 0, rx = 0, rz = 0) {
    const g = new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
    this.map(g, mat, [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]], Math.max(w, h, d));
    this.put(mat, g.applyMatrix4(K.mat4(x, y + h / 2, z, ry, rx, rz)), c);
  }
  turn(mat, pts, x, y, z, c, n = 10, ry = 0, rx = 0, rz = 0) {
    const g = new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(Math.max(a, 0.0005), b)), n);
    this.put(mat, g.applyMatrix4(K.mat4(x, y, z, ry, rx, rz)), c);
  }
  tube(mat, pts, r, c, n = 5, seg = pts.length * 3) {
    this.put(mat, limb(pts, r, r, n, seg), c);
  }
  bar(mat, a, b, r, c, n = 6) {
    const L = a.distanceTo(b),
      q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
    this.put(mat, new THREE.CylinderGeometry(r, r, L, n).applyMatrix4(new THREE.Matrix4().compose(a.clone().lerp(b, 0.5), q, V(1, 1, 1))), c);
  }
  // a moulding on a wall: the wall is z = 0, the profile is [out, up], and it runs from a to b
  run(mat, prof, a, b, y, c, z = 0) {
    const P = [],
      N = [],
      T = [],
      I = [],
      m = MAT[mat].userData.m || 1,
      o = this.R();
    let v = o;
    for (let i = 0; i < prof.length - 1; i++) {
      const [p, q] = [prof[i], prof[i + 1]],
        dx = q[0] - p[0],
        dy = q[1] - p[1],
        l = Math.hypot(dx, dy) || 1,
        k = P.length / 3;
      for (const [x, e, w] of [[a, p, v], [b, p, v], [b, q, v + l / m], [a, q, v + l / m]]) {
        P.push(x, y + e[1], z + e[0]);
        N.push(0, -dx / l, dy / l);
        T.push(x / m + o, w);
      }
      I.push(k, k + 1, k + 2, k, k + 2, k + 3);
      v += l / m;
    }
    this.put(mat, mesh(P, N, T, I), c);
  }
  // a flat piece of wall, papered so that the pattern carries on from one piece to the next
  skin(mat, x0, y0, x1, y1, z, t, c) {
    if (x1 - x0 < 0.004 || y1 - y0 < 0.004) return;
    const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, t).translate((x0 + x1) / 2, (y0 + y1) / 2, z - t / 2),
      p = g.attributes.position,
      n = g.attributes.normal,
      uv = g.attributes.uv,
      m = MAT[mat].userData.m || 1;
    for (let i = 0; i < p.count; i++) uv.setXY(i, (Math.abs(n.getX(i)) > 0.5 ? p.getZ(i) : p.getX(i)) / m, (Math.abs(n.getY(i)) > 0.5 ? p.getZ(i) : p.getY(i)) / m / (mat === 'paper' ? 1.5 : 1));
    this.put(mat, g, c);
  }
}
function mesh(P, N, T, I, C) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  if (N) g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2));
  if (C) g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  g.setIndex(I);
  if (!N) g.computeVertexNormals();
  return g;
}
// a tube that thins from r0 to r1
export function limb(pts, r0, r1, n = 6, seg = 12, lump = 0) {
  const path = new THREE.CatmullRomCurve3(pts),
    g = new THREE.TubeGeometry(path, seg, 1, n),
    p = g.attributes.position,
    q = V();
  for (let i = 0; i <= seg; i++) {
    path.getPointAt(i / seg, q);
    for (let j = 0; j <= n; j++) {
      const k = i * (n + 1) + j,
        r = lerp(r0, r1, i / seg) * (1 + lump * (noise2(i * 0.9 + pts[0].x * 7 + 40, (j % n) * 1.3 + pts[0].z * 5 + 40) - 0.5) * 2);
      p.setXYZ(k, q.x + (p.getX(k) - q.x) * r, q.y + (p.getY(k) - q.y) * r, q.z + (p.getZ(k) - q.z) * r);
    }
  }
  g.computeVertexNormals();
  return g;
}

/* ---------- walls ---------- */
const BASE = [[0.045, 0], [0.045, 0.15], [0.034, 0.17], [0.03, 0.2], [0.012, 0.215], [0, 0.215]],
  DADO = [[0, 0], [0.03, 0.012], [0.034, 0.03], [0.052, 0.045], [0.058, 0.07], [0.05, 0.085], [0, 0.09]],
  CROWN = [[0, 0], [0.02, 0.01], [0.03, 0.05], [0.07, 0.09], [0.12, 0.17], [0.135, 0.2], [0.16, 0.21], [0.16, 0.24]],
  RAIL = [[0, 0], [0.022, 0.008], [0.03, 0.024], [0.02, 0.04], [0, 0.044]];
// a sheet of wall with openings { a, b, y, h } in it, none above another; `arch` ones are pointed
export function pierce(k, mat, L, H, holes, t, c) {
  let u = 0;
  for (const h of holes.slice().sort((p, q) => p.a - q.a)) {
    const top = h.y + h.h;
    k.skin(mat, u, 0, h.a, H, 0, t, c);
    k.skin(mat, h.a, 0, h.b, h.y, 0, t, c);
    k.skin(mat, h.a, top, h.b, H, 0, t, c);
    if (h.arch) {
      const w = (h.b - h.a) / 2,
        sp = top - w * 1.72,
        m = MAT[mat].userData.m || 1;
      for (const s of [-1, 1]) {
        const q = new THREE.Shape();
        q.moveTo(s * w, sp);
        q.quadraticCurveTo(s * w * 0.96, sp + (top - sp) * 0.66, 0, top);
        q.lineTo(s * w, top);
        const g = new THREE.ExtrudeGeometry(q, { depth: t, bevelEnabled: false, curveSegments: 8 }).translate((h.a + h.b) / 2, 0, -t),
          uv = g.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / m, uv.getY(i) / m);
        k.put(mat, g, c);
      }
    }
    u = h.b;
  }
  k.skin(mat, u, 0, L, H, 0, t, c);
}
// one side of one wall, in its own frame. Holes are { a, b, y, h } along it.
export function face(k, L, H, holes, o = {}) {
  const { paper = 0x8f9a7c, wood = OAK, wains = 0.92, t = 0.15, mat = 'paper', crown = 1, rail = 1 } = o,
    hs = holes.slice().sort((p, q) => p.a - q.a);
  let u = 0;
  pierce(k, mat, L, H, hs, t, paper);
  if (crown) k.run('plaster', CROWN, 0, L, H - 0.24, 0x8e8878);
  // woodwork stops at the door frames
  const doors = hs.filter((h) => h.y < 0.5),
    spans = [];
  u = 0;
  for (const h of doors) {
    spans.push([u, h.a - 0.15]);
    u = h.b + 0.15;
  }
  spans.push([u, L]);
  for (const [a, b] of spans) {
    if (b - a < 0.05) continue;
    k.run('varnish', BASE, a, b, 0, wood);
    if (rail) k.run('varnish', RAIL, a, b, Math.min(H - 0.55, 2.95), wood);
    if (!wains) continue;
    k.run('varnish', [[0.006, 0], [0.006, wains]], a, b, 0, C3(wood).multiplyScalar(0.72));
    k.run('varnish', DADO, a, b, wains, wood);
    k.run('varnish', [[0.006, 0], [0.026, 0.006], [0.026, 0.085], [0.006, 0.091]], a, b, wains - 0.09, wood);
    const n = Math.max(1, Math.round((b - a) / 0.62)),
      s = (b - a) / n;
    for (let i = 0; i <= n; i++) k.box('varnish', clamp(a + i * s, a + 0.045, b - 0.045), 0.2, 0.015, 0.09, wains - 0.28, 0.022, wood);
    for (let i = 0; i < n; i++) if (s > 0.3) k.soft('varnish', a + (i + 0.5) * s, 0.29, 0.008, s - 0.2, wains - 0.46, 0.024, 0.01, C3(wood).multiplyScalar(0.9));
  }
}
// the frame round a door or window, on the side that faces +z
export function casing(k, w, h, c = OAK, o = {}) {
  const J = 0.13,
    y = o.y || 0;
  for (const s of [-1, 1]) {
    k.box('varnish', s * (w / 2 + J / 2), y, 0.018, J, h, 0.036, c);
    k.box('varnish', s * (w / 2 + J * 0.28), y, 0.034, J * 0.22, h, 0.02, C3(c).multiplyScalar(0.85));
    if (!y) k.box('varnish', s * (w / 2 + J / 2), 0, 0.028, J + 0.02, 0.24, 0.056, c);
    k.box('varnish', s * (w / 2 + J / 2), y + h, 0.026, J + 0.01, 0.15, 0.052, c);
    k.turn('varnish', [[0, 0.012], [0.03, 0.01], [0.034, 0], [0.05, 0]], s * (w / 2 + J / 2), y + h + 0.075, 0.052, c, 10, 0, PI / 2);
  }
  k.box('varnish', 0, y + h, 0.02, w, 0.15, 0.04, c);
  k.run('varnish', [[0, 0], [0.05, 0.012], [0.06, 0.04], [0.1, 0.06], [0.1, 0.085], [0, 0.09]], -w / 2 - J - 0.05, w / 2 + J + 0.05, y + h + 0.15, c);
  if (y) {
    k.box('varnish', 0, y - 0.045, 0.06, w + J * 2 + 0.1, 0.045, 0.16, c);
    k.box('varnish', 0, y - 0.15, 0.018, w + J * 2, 0.105, 0.034, c);
  }
}
// boards that line the thickness of the wall inside an opening
export function lining(k, w, h, t, c = OAK, y = 0) {
  for (const s of [-1, 1]) k.box('varnish', s * (w / 2 - 0.012), y, 0, 0.024, h, t, c);
  k.box('varnish', 0, y + h - 0.024, 0, w, 0.024, t, c);
  if (y) k.box('varnish', 0, y, 0, w, 0.024, t, c);
}
// a sash window seen from both sides. `out` takes the glass: whole, cracked or gone.
export function sash(k, w, h, o = {}) {
  const { c = 0x8d867a, bad = 0.4, nx = 2, ny = 4, out } = o,
    R = k.R,
    F = 0.055,
    bar = (x, y, a, b, d = 0.045, z = 0) => k.box('varnish', x, y, z, a, b, d, c);
  for (const s of [-1, 1]) bar(s * (w / 2 - F / 2), 0, F, h);
  bar(0, 0, w, F * 1.4);
  bar(0, h - F, w, F);
  bar(0, h / 2 - F / 2, w, F, 0.07);
  for (let i = 1; i < nx; i++) bar(-w / 2 + (w * i) / nx, 0, 0.024, h, 0.03);
  for (let j = 1; j < ny; j++) if (j * 2 !== ny) bar(0, (h * j) / ny - 0.012, w, 0.024, 0.03);
  for (let i = 0; i < nx; i++)
    for (let j = 0; j < ny; j++) {
      const x0 = -w / 2 + (w * i) / nx,
        y0 = (h * j) / ny,
        a = w / nx,
        b = h / ny;
      if (R() > bad) out(k, new THREE.PlaneGeometry(a, b).translate(x0 + a / 2, y0 + b / 2, 0));
      else {
        // teeth of glass left in the putty
        for (const [px, py, qx, qy] of [[0, 0, 1, 0], [1, 0, 1, 1], [1, 1, 0, 1], [0, 1, 0, 0]]) {
          if (R() < 0.4) continue;
          const s0 = R.range(0, 0.3),
            s1 = R.range(0.55, 1),
            mx = lerp(px, qx, (s0 + s1) / 2) + (0.5 - (px + qx) / 2) * R.range(0.3, 0.95),
            my = lerp(py, qy, (s0 + s1) / 2) + (0.5 - (py + qy) / 2) * R.range(0.3, 0.95),
            f = (t) => [x0 + lerp(px, qx, t) * a, y0 + lerp(py, qy, t) * b, 0];
          out(k, mesh([...f(s0), ...f(s1), x0 + mx * a, y0 + my * b, 0], [0, 0, 1, 0, 0, 1, 0, 0, 1], [0, 0, 1, 0, 0, 1], [0, 1, 2]));
        }
      }
    }
}
export function boardUp(k, w, h, n = 4, c = 0x6e6256) {
  const R = k.R;
  for (let i = 0; i < n; i++) k.box('wood', R.range(-0.08, 0.08), (h * (i + 0.3)) / n + R.range(-0.08, 0.08), 0.05 + i * 0.004, w + R.range(0.2, 0.5), 0.19, 0.028, C3(c).multiplyScalar(R.range(0.6, 1.1)), 0, 0, R.range(-0.16, 0.16));
}
// a six-panel door, hung on its left edge
export function leaf(k, w, h, c = WALNUT, o = {}) {
  const D = 0.05,
    s = 0.115;
  k.box('varnish', w / 2, 0, 0, w, h, D * 0.5, C3(c).multiplyScalar(0.75));
  for (const x of [s / 2, w - s / 2]) k.box('varnish', x, 0, 0, s, h, D, c);
  if (w > 0.7) k.box('varnish', w / 2, 0, 0, s * 0.85, h, D, c);
  for (const [y, a] of [[0, 0.22], [h * 0.36, 0.2], [h * 0.76, 0.12], [h - 0.12, 0.12]]) k.box('varnish', w / 2, y, 0, w, a, D * 0.98, c);
  const cols = w > 0.7 ? 2 : 1,
    pw = (w - s * (cols + 1)) / cols;
  for (let i = 0; i < cols; i++)
    for (const [y0, y1] of [[0.22, h * 0.36], [h * 0.36 + 0.2, h * 0.76], [h * 0.76 + 0.12, h - 0.12]])
      k.soft('varnish', s + pw / 2 + i * (pw + s), y0 + 0.035, 0, pw - 0.07, y1 - y0 - 0.07, D * 0.82, 0.012, C3(c).multiplyScalar(0.92));
  for (const z of [-1, 1]) {
    k.turn('metal', [[0, 0.055], [0.022, 0.052], [0.03, 0.036], [0.024, 0.02], [0.011, 0.012], [0.011, 0]], w - s / 2, h * 0.36 + 0.1, (z * D) / 2, BRASS, 10, 0, (z * PI) / 2);
    k.box('metal', w - s / 2, h * 0.36 - 0.02, z * (D / 2 + 0.002), 0.05, 0.22, 0.004, BRASS);
  }
  if (o.torn) for (let i = 0; i < 3; i++) k.box('dark', w * 0.3 + i * 0.09, h * 0.5 + i * 0.05, D / 2 + 0.002, 0.022, 0.42, 0.004, 0x0a0705, 0, 0, 0.32);
}

/* ---------- stairs and rails ---------- */
const SPINDLE = [[0.028, 0], [0.028, 0.09], [0.015, 0.12], [0.03, 0.17], [0.037, 0.25], [0.03, 0.36], [0.017, 0.52], [0.014, 0.6], [0.027, 0.645], [0.015, 0.69], [0.02, 0.74], [0.028, 0.76], [0.028, 0.86]];
let spindleG;
export function spindle(k, x, y, z, c = OAK, h = 0.86, rx = 0, rz = 0) {
  spindleG ||= new THREE.LatheGeometry(SPINDLE.map(([a, b]) => new THREE.Vector2(a, b / 0.86)), 7);
  k.put('varnish', spindleG.clone().applyMatrix4(K.mat4(x, y, z, 0, rx, rz, [1, h, 1])), c);
}
export function newel(k, x, y, z, h = 1.12, c = WALNUT) {
  k.soft('varnish', x, y, z, 0.15, h * 0.42, 0.15, 0.01, c);
  k.turn('varnish', [[0.066, 0], [0.076, 0.02], [0.05, 0.05], [0.058, h * 0.12], [0.044, h * 0.3], [0.07, h * 0.36], [0.07, h * 0.38]], x, y + h * 0.42, z, c, 12);
  k.soft('varnish', x, y + h * 0.8, z, 0.14, h * 0.2, 0.14, 0.01, c);
  k.box('varnish', x, y + h, z, 0.19, 0.035, 0.19, c);
  k.turn('varnish', [[0.04, 0], [0.032, 0.02], [0.062, 0.05], [0.074, 0.09], [0.062, 0.13], [0.03, 0.158], [0, 0.165]], x, y + h + 0.035, z, c, 14);
}
const GRIP = [[-0.036, 0], [0.036, 0], [0.04, 0.02], [0.036, 0.045], [0.018, 0.062], [0, 0.066], [-0.018, 0.062], [-0.036, 0.045], [-0.04, 0.02]];
export function grip(k, a, b, c = WALNUT) {
  const g = K.extrude(GRIP, a.distanceTo(b)),
    d = b.clone().sub(a).normalize(),
    side = V(0, 1, 0).cross(d).normalize(),
    up = d.clone().cross(side);
  g.applyMatrix4(new THREE.Matrix4().makeBasis(side, up, d).setPosition(a.clone().lerp(b, 0.5)));
  k.put('varnish', g, c);
}
// a level balustrade from a to b; some of it has been kicked out
export function balustrade(k, a, b, gone = 0.08, c = OAK) {
  const L = a.distanceTo(b),
    n = Math.round(L / 0.17),
    q = V();
  for (let i = 1; i < n; i++) {
    if (k.R() < gone) continue;
    q.lerpVectors(a, b, i / n);
    spindle(k, q.x, q.y + 0.07, q.z, c, 0.86, 0, k.R() < 0.05 ? 0.14 : 0);
  }
  const m = a.clone().lerp(b, 0.5),
    ry = Math.atan2(-(b.z - a.z), b.x - a.x);
  k.box('varnish', m.x, a.y, m.z, L, 0.07, 0.09, c, ry);
  grip(k, a.clone().setY(a.y + 0.93), b.clone().setY(b.y + 0.93));
}

/* ---------- hangings ---------- */
// one curtain: gathered at the rail, tied back or hanging, its hem in ribbons
export function drape(k, x, y, w, h, side = 1, o = {}) {
  const { c = 0x5a1c1a, tie = 1, rag = 0.16, z = 0.1, folds = 5 } = o,
    nx = 26,
    ny = 16,
    s0 = k.R() * 20,
    P = [],
    T = [],
    I = [];
  for (let j = 0; j <= ny; j++)
    for (let i = 0; i <= nx; i++) {
      const t = i / nx,
        s = j / ny,
        pull = tie ? lerp(1, 0.34, smooth(0, 0.6, s)) + 0.3 * smooth(0.62, 1, s) : 1 - 0.1 * s,
        hem = s > 0.93 ? rag * noise2(i * 0.8 + s0, 4) * (0.4 + noise2(i * 2.3 + s0, 9)) : 0;
      P.push(x + side * t * w * pull, y - h * (s - hem), z + Math.sin(t * folds * PI * 2 + s * 1.2) * 0.04 * (0.55 + 0.5 * s) + (noise2(t * 3 + s0, s * 3) - 0.5) * 0.05);
      T.push((t * w * 1.5) / 0.7, (s * h) / 0.7);
    }
  for (let j = 0; j < ny; j++)
    for (let i = 0; i < nx; i++) {
      const a = j * (nx + 1) + i,
        b = a + nx + 1;
      side > 0 ? I.push(a, b, a + 1, b, b + 1, a + 1) : I.push(a, a + 1, b, b, a + 1, b + 1);
    }
  k.put('cloth', mesh(P, null, T, I), c);
}
export function curtains(k, w, h, y, o = {}) {
  k.bar('metal', V(-w / 2 - 0.35, y, 0.1), V(w / 2 + 0.35, y, 0.1), 0.018, BRASS, 8);
  for (const s of [-1, 1]) k.turn('metal', [[0, 0], [0.03, 0.012], [0.036, 0.035], [0.022, 0.06], [0, 0.07]], s * (w / 2 + 0.35), y, 0.1, BRASS, 8, 0, 0, (-s * PI) / 2);
  if (o.left !== 0) drape(k, -w / 2 - 0.3, y - 0.01, w * 0.62, h, 1, o);
  if (o.right !== 0) drape(k, w / 2 + 0.3, y - 0.01 - (o.slip || 0), w * 0.62, h, -1, o);
}
// a carpet with the ripples of being walked over and never straightened
export function rug(k, x, z, w, d, ry = 0, o = {}) {
  const nx = Math.ceil(w * 5),
    nz = Math.ceil(d * 5),
    g = new THREE.PlaneGeometry(w, d, nx, nz).rotateX(-PI / 2),
    p = g.attributes.position,
    s = x * 3 + z;
  for (let i = 0; i < p.count; i++) {
    const a = p.getX(i),
      b = p.getZ(i),
      e = Math.min(w / 2 - Math.abs(a), d / 2 - Math.abs(b)),
      r = noise2(a * 1.6 + s, b * 0.5 + 9) - 0.5;
    p.setY(i, 0.012 + Math.max(0, smooth(0.12, 0.42, r) * 0.05) * smooth(0, 0.3, e) + (e < 0.02 ? noise2(a * 3, b * 3 + s) * 0.03 : 0));
  }
  g.computeVertexNormals();
  if (o.part) {
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * o.part[0], uv.getY(i) * o.part[1]);
  }
  k.put('rug', g.applyMatrix4(K.mat4(x, o.y || 0, z, ry)), o.c || 0xffffff);
}
export function picture(k, x, y, w, h, n, o = {}) {
  const f = 0.07,
    t = k.at(x, y, 0.03, 0, o.lean || 0.04, o.tilt || 0),
    g = new THREE.PlaneGeometry(w, h),
    uv = g.attributes.uv;
  for (let i = 0; i < 4; i++) uv.setXY(i, ((n % 4) + uv.getX(i) * 0.98 + 0.01) / 4, (1 - (n >> 2) + uv.getY(i) * 0.98 + 0.01) / 2);
  t.put('art', g.translate(0, 0, 0.012));
  const gilt = 0x8a6a34,
    prof = [[0, 0], [0.03, 0.004], [0.045, 0.02], [0.03, 0.045], [0.04, 0.06], [0.02, f + 0.01], [0, f + 0.015]];
  for (const [a, b, L] of [[0, h / 2, w], [PI, h / 2, w], [PI / 2, w / 2, h], [-PI / 2, w / 2, h]]) t.at(0, 0, 0, 0, 0, a).run('metal', prof, -L / 2 - f, L / 2 + f, b - 0.005, gilt);
  t.box('dark', 0, -h / 2, -0.012, w, h, 0.02, 0x0c0806);
}
export function mirror(k, x, y, w, h, o = {}) {
  const t = k.at(x, y, 0.04, 0, 0.03, o.tilt || 0),
    g = new THREE.PlaneGeometry(w, h);
  t.put('glass', g.translate(0, 0, 0.012), 0xffffff);
  const prof = [[0, 0], [0.04, 0.005], [0.055, 0.03], [0.035, 0.06], [0.05, 0.085], [0, 0.1]];
  for (const [a, b, L] of [[0, h / 2, w], [PI, h / 2, w], [PI / 2, w / 2, h], [-PI / 2, w / 2, h]]) t.at(0, 0, 0, 0, 0, a).run('metal', prof, -L / 2 - 0.09, L / 2 + 0.09, b - 0.005, 0x7d6030);
  for (const s of [-1, 1]) t.tube('metal', [V(0, h / 2 + 0.1, 0.03), V(s * w * 0.12, h / 2 + 0.2, 0.03), V(s * w * 0.3, h / 2 + 0.15, 0.03), V(s * w * 0.4, h / 2 + 0.07, 0.03)], 0.02, 0x7d6030, 5, 10);
}

/* ---------- furniture ---------- */
const TURNED = [[0.03, 0], [0.036, 0.03], [0.022, 0.07], [0.034, 0.16], [0.042, 0.3], [0.036, 0.42], [0.024, 0.52], [0.04, 0.56], [0.026, 0.6], [0.036, 0.64], [0.036, 0.72]];
const leg = (k, x, z, h, c, s = 1) => k.turn('varnish', TURNED.map(([a, b]) => [a * s, (b / 0.72) * h]), x, 0, z, c, 9);
export function chair(k, c = WALNUT, seat = 0x4a2420) {
  for (const [x, z] of [[-0.2, 0.2], [0.2, 0.2]]) leg(k, x, z, 0.45, c, 0.8);
  for (const x of [-0.2, 0.2]) k.tube('varnish', [V(x, 0, -0.27), V(x, 0.25, -0.21), V(x, 0.46, -0.2), V(x * 0.96, 0.8, -0.24), V(x * 0.94, 1.12, -0.31)], 0.021, c, 6, 12);
  k.box('varnish', 0, 0.4, 0, 0.47, 0.06, 0.46, c);
  k.soft('cloth', 0, 0.44, 0.005, 0.44, 0.075, 0.43, 0.035, seat, 2);
  k.box('varnish', 0, 1.04, -0.295, 0.43, 0.1, 0.028, c, 0, -0.18);
  k.box('varnish', 0, 0.58, -0.213, 0.36, 0.045, 0.022, c, 0, -0.1);
  // a pierced splat
  for (const x of [-0.09, -0.03, 0.03, 0.09]) k.tube('varnish', [V(x * 0.6, 0.6, -0.215), V(x * 1.35, 0.78, -0.235), V(x * 0.55, 0.92, -0.265), V(x * 1.1, 1.05, -0.29)], 0.0095, c, 5, 10);
  for (const s of [-1, 1]) k.bar('varnish', V(s * 0.2, 0.17, 0.2), V(s * 0.2, 0.2, -0.22), 0.011, c, 5);
}
export function sofa(k, w = 2, c = 0x3d4a3c, wood = WALNUT) {
  const dark = C3(c).multiplyScalar(0.72);
  k.box('varnish', 0, 0.16, 0, w, 0.12, 0.74, wood);
  for (const x of [-w / 2 + 0.08, w / 2 - 0.08]) for (const z of [-0.3, 0.3]) k.turn('varnish', [[0.02, 0], [0.032, 0.02], [0.028, 0.05], [0.045, 0.12], [0.05, 0.17]], x, 0, z, wood, 9);
  const n = Math.round(w / 0.68);
  for (let i = 0; i < n; i++) k.soft('cloth', -w / 2 + 0.14 + ((w - 0.28) * (i + 0.5)) / n, 0.27, 0.05, (w - 0.28) / n - 0.012, 0.2, 0.62, 0.075, c, 3, 0, k.R.range(-0.03, 0.03), k.R.range(-0.03, 0.03));
  // a buttoned back between scrolled arms
  k.soft('cloth', 0, 0.36, -0.31, w - 0.1, 0.62, 0.2, 0.09, dark, 3, 0, -0.14);
  for (let i = 0; i < n * 3; i++) for (let j = 0; j < 2; j++) k.turn('cloth', [[0.016, 0], [0.012, 0.008], [0, 0.011]], -w / 2 + 0.2 + ((w - 0.4) * (i + (j ? 0.5 : 0.1))) / (n * 3), 0.62 + j * 0.17, -0.2 - j * 0.026, C3(c).multiplyScalar(0.45), 6, 0, PI / 2);
  for (const s of [-1, 1]) {
    k.soft('cloth', s * (w / 2 - 0.08), 0.22, 0, 0.16, 0.36, 0.76, 0.05, dark, 2);
    k.put('cloth', new THREE.CylinderGeometry(0.115, 0.105, 0.78, 14).rotateX(PI / 2).translate(s * (w / 2 - 0.05), 0.6, 0.005), c);
    k.turn('varnish', [[0, 0.02], [0.05, 0.018], [0.07, 0.006], [0.108, 0]], s * (w / 2 - 0.05), 0.6, 0.392, wood, 14, 0, PI / 2);
  }
  k.tube('varnish', [V(-w / 2 + 0.05, 0.86, -0.4), V(-w / 4, 1, -0.44), V(0, 1.06, -0.45), V(w / 4, 1, -0.44), V(w / 2 - 0.05, 0.86, -0.4)], 0.032, wood, 7, 22);
}
export function wingChair(k, c = 0x4a2a22) {
  const d = C3(c).multiplyScalar(0.75);
  for (const [x, z] of [[-0.28, 0.28], [0.28, 0.28], [-0.26, -0.28], [0.26, -0.28]]) k.turn('varnish', [[0.016, 0], [0.024, 0.06], [0.036, 0.18]], x, 0, z, WALNUT, 8);
  k.soft('cloth', 0, 0.17, 0, 0.7, 0.2, 0.7, 0.05, d, 2);
  k.soft('cloth', 0, 0.35, 0.05, 0.52, 0.15, 0.58, 0.065, c, 3);
  k.soft('cloth', 0, 0.36, -0.29, 0.66, 0.84, 0.17, 0.08, c, 3, 0, -0.15);
  for (const s of [-1, 1]) {
    k.soft('cloth', s * 0.32, 0.3, 0.02, 0.13, 0.32, 0.66, 0.06, d, 3);
    k.soft('cloth', s * 0.335, 0.62, -0.2, 0.09, 0.5, 0.34, 0.045, c, 2, s * 0.14, -0.1);
  }
}
export function table(k, w, d, h = 0.76, c = WALNUT, legs = 4) {
  k.soft('varnish', 0, h - 0.045, 0, w, 0.045, d, 0.016, c);
  k.box('varnish', 0, h - 0.15, 0, w - 0.16, 0.105, d - 0.16, C3(c).multiplyScalar(0.85));
  const n = legs / 2;
  for (let i = 0; i < n; i++) for (const s of [-1, 1]) leg(k, lerp(-w / 2 + 0.13, w / 2 - 0.13, n > 1 ? i / (n - 1) : 0.5), s * (d / 2 - 0.13), h - 0.06, c, 1.25);
}
export function roundTable(k, r = 0.42, h = 0.7, c = WALNUT) {
  k.turn('varnish', [[0, h], [r - 0.02, h], [r, h - 0.012], [r - 0.012, h - 0.03], [0, h - 0.034]].reverse(), 0, 0, 0, c, 26);
  k.turn('varnish', [[0.05, 0.12], [0.075, 0.17], [0.04, 0.25], [0.06, 0.4], [0.032, 0.56], [0.09, h - 0.05], [0.1, h - 0.034]], 0, 0, 0, c, 12);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * PI * 2;
    k.tube('varnish', [V(0, 0.2, 0), V(Math.cos(a) * 0.14, 0.2, Math.sin(a) * 0.14), V(Math.cos(a) * 0.25, 0.08, Math.sin(a) * 0.25), V(Math.cos(a) * 0.34, 0.02, Math.sin(a) * 0.34)], 0.024, c, 6, 10);
  }
}
const SPINES = [0x4a1c18, 0x1f2c24, 0x26303c, 0x5a4428, 0x33261c, 0x6a5a3c, 0x1c1a1a, 0x503020];
export function books(k, x0, x1, y, z, h = 0.27, full = 0.86) {
  const R = k.R;
  let x = x0;
  while (x < x1 - 0.05) {
    const w = R.range(0.022, 0.06);
    if (R() > full) {
      x += R.range(0.05, 0.3);
      continue;
    }
    const lean = R() < 0.08 ? R.range(-0.24, 0.24) : 0,
      b = h * R.range(0.68, 1);
    k.box('cloth', x + w / 2, y, z + R.range(-0.012, 0.012), w * 0.94, b, R.range(0.15, 0.2), C3(R.pick(SPINES)).multiplyScalar(R.range(0.5, 1.1)), 0, 0, lean);
    x += w + Math.abs(lean) * 0.2;
  }
}
export function bookcase(k, w = 1.5, h = 2.7, o = {}) {
  const c = o.c || WALNUT,
    n = 6,
    d = 0.34;
  k.box('varnish', 0, 0, -d / 2 + 0.01, w, h, 0.02, C3(c).multiplyScalar(0.5));
  for (const s of [-1, 1]) k.box('varnish', s * (w / 2 - 0.02), 0, 0, 0.04, h, d, c);
  k.box('varnish', 0, 0, 0, w, 0.12, d, c);
  k.at(0, 0, d / 2).run('varnish', [[0, 0], [0.03, 0.01], [0.05, 0.06], [0.09, 0.1], [0.09, 0.14], [0, 0.15]], -w / 2 - 0.02, w / 2 + 0.02, h - 0.1, c);
  k.box('varnish', 0, h - 0.02, 0.01, w, 0.03, d + 0.02, c);
  for (let i = 0; i < n; i++) {
    const y = 0.12 + ((h - 0.24) * i) / n;
    if (i) k.box('varnish', 0, y - 0.024, 0, w - 0.08, 0.024, d - 0.03, c, 0, 0, o.bad && i === 3 ? 0.07 : 0);
    books(k, -w / 2 + 0.05, w / 2 - 0.05, y, 0.03, ((h - 0.24) / n) * 0.82, o.full ?? 0.86);
  }
}
export function clockTall(k, c = WALNUT) {
  k.soft('varnish', 0, 0, 0, 0.52, 0.42, 0.3, 0.012, c);
  k.soft('varnish', 0, 0.42, 0, 0.36, 1.08, 0.24, 0.012, c);
  k.box('glass', 0, 0.52, 0.122, 0.2, 0.88, 0.004, 0xffffff);
  k.turn('metal', [[0, 0.012], [0.06, 0.01], [0.07, 0]], 0, 0.72, 0.126, BRASS, 16, 0, PI / 2);
  k.box('metal', 0, 0.76, 0.126, 0.008, 0.6, 0.004, BRASS);
  k.soft('varnish', 0, 1.5, 0, 0.48, 0.52, 0.29, 0.012, c);
  k.turn('plaster', [[0, 0.004], [0.17, 0.004], [0.175, 0]], 0, 1.77, 0.146, 0xb0a68c, 24, 0, PI / 2);
  for (let i = 0; i < 12; i++) k.box('dark', Math.sin((i / 6) * PI) * 0.145, 1.757 + Math.cos((i / 6) * PI) * 0.145, 0.152, 0.008, 0.026, 0.003, 0x0b0908, 0, 0, (-i / 6) * PI);
  k.box('dark', 0.03, 1.77, 0.155, 0.01, 0.1, 0.003, 0x0b0908, 0, 0, -0.55);
  k.box('dark', -0.006, 1.77, 0.157, 0.007, 0.135, 0.003, 0x0b0908, 0, 0, 0.1);
  for (const s of [-1, 1]) {
    k.tube('varnish', [V(s * 0.24, 2.02, 0.12), V(s * 0.16, 2.1, 0.12), V(s * 0.06, 2.2, 0.12), V(s * 0.03, 2.15, 0.12)], 0.026, c, 6, 10);
    k.turn('varnish', [[0.02, 0], [0.03, 0.04], [0, 0.1]], s * 0.21, 2.02, 0.1, c, 8);
  }
}
export function fireplace(k, w = 1.7, o = {}) {
  const st = o.c || 0x58534c,
    iw = w - 0.66,
    ih = 0.95;
  for (const s of [-1, 1]) {
    k.soft('stone', s * (w / 2 - 0.16), 0, 0.14, 0.33, 1.16, 0.28, 0.012, st);
    k.soft('stone', s * (w / 2 - 0.16), 0, 0.17, 0.37, 0.16, 0.34, 0.012, st);
    k.turn('stone', [[0.07, 0], [0.085, 0.03], [0.06, 0.07], [0.052, 0.7], [0.075, 0.76], [0.09, 0.8]], s * (w / 2 - 0.16), 0.2, 0.31, st, 14);
  }
  k.soft('stone', 0, ih, 0.14, w, 0.24, 0.28, 0.012, st);
  k.turn('stone', [[0, 0.03], [0.05, 0.026], [0.08, 0.01], [0.1, 0]], 0, ih + 0.12, 0.28, st, 14, 0, PI / 2);
  k.soft('stone', 0, 1.19, 0.2, w + 0.26, 0.07, 0.5, 0.02, st);
  k.at(0, 0, 0.28).run('stone', [[0, 0], [0.03, 0.01], [0.05, 0.05], [0.12, 0.075]], -w / 2 - 0.02, w / 2 + 0.02, 1.115, st);
  // the firebox goes back into the breast
  k.box('dark', 0, 0, 0.012, iw + 0.02, ih, 0.02, 0x080605);
  k.box('brick', 0, 0, 0.03, iw, ih, 0.02, 0x2a1d18);
  for (const s of [-1, 1]) k.box('brick', s * (iw / 2 - 0.02), 0, 0.14, 0.05, ih, 0.24, 0x2a1d18);
  k.box('stone', 0, 0, 0.42, w + 0.3, 0.035, 0.62, 0x3c3834);
  for (let i = 0; i < 9; i++) k.box('metal', -iw * 0.36 + (iw * 0.72 * i) / 8, 0.12, 0.26, 0.014, 0.18, 0.014, IRON);
  for (const y of [0.12, 0.28]) k.box('metal', 0, y, 0.26, iw * 0.78, 0.018, 0.018, IRON);
  for (let i = 0; i < 4; i++) k.put('bark', new THREE.CylinderGeometry(0.045, 0.052, iw * 0.62, 7).rotateZ(PI / 2).rotateY(k.R.range(-0.25, 0.25)).translate(0, 0.15 + (i > 1 ? 0.085 : 0), 0.12 + (i % 2) * 0.1), 0x1c1512);
  for (let i = 0; i < 16; i++) k.turn('dark', [[0.03, 0], [0.024, 0.02], [0, 0.026]], k.R.range(-iw * 0.4, iw * 0.4), 0.036, k.R.range(0.1, 0.6), 0x1b1816, 5);
  if (o.breast !== 0) {
    k.skin(o.mat || 'paper', -w / 2 - 0.05, 1.26, w / 2 + 0.05, o.top || 3.46, 0.16, 0.16, o.paper || 0x8f9a7c);
    for (const s of [-1, 1]) k.at(s * (w / 2 + 0.05), 0, 0, (s * PI) / 2).skin(o.mat || 'paper', s > 0 ? -0.16 : 0, 1.26, s > 0 ? 0 : 0.16, o.top || 3.46, 0, 0.02, o.paper || 0x8f9a7c);
  }
}
export function upright(k, c = EBONY) {
  k.soft('varnish', 0, 0, -0.12, 1.5, 1.24, 0.34, 0.015, c);
  k.soft('varnish', 0, 0.62, 0.17, 1.5, 0.12, 0.34, 0.015, c);
  k.soft('varnish', 0, 1.24, -0.1, 1.56, 0.035, 0.42, 0.012, c);
  for (const s of [-1, 1]) {
    k.soft('varnish', s * 0.72, 0, 0.18, 0.075, 0.74, 0.3, 0.012, c);
    k.turn('varnish', TURNED.map(([a, b]) => [a * 1.05, b * 0.86]), s * 0.68, 0, 0.28, c, 10);
    k.turn('metal', [[0.03, 0], [0.012, 0.02], [0.012, 0.09], [0.028, 0.1], [0.02, 0.12]], s * 0.5, 1.0, 0.1, BRASS, 8);
  }
  for (let i = 0; i < 36; i++) k.box('plaster', -0.63 + i * 0.036, 0.742 - (k.R() < 0.14 ? 0.012 : 0), 0.22, 0.033, 0.018, 0.15, k.R() < 0.08 ? 0x3a3228 : 0xb5aa8e);
  for (let i = 0; i < 35; i++) if ([1, 1, 0, 1, 1, 1, 0][i % 7]) k.box('dark', -0.612 + i * 0.036, 0.76, 0.19, 0.019, 0.014, 0.09, 0x0b0a0a);
  k.box('varnish', 0, 0.96, 0.075, 0.7, 0.26, 0.014, C3(c).multiplyScalar(1.4), 0, -0.2);
}
export function sideboard(k, w = 2, c = WALNUT) {
  k.soft('varnish', 0, 0.12, 0, w, 0.82, 0.5, 0.012, c);
  k.soft('varnish', 0, 0.94, 0.01, w + 0.08, 0.045, 0.56, 0.016, c);
  k.box('varnish', 0, 0, 0, w - 0.1, 0.12, 0.42, C3(c).multiplyScalar(0.6));
  const n = Math.round(w / 0.62);
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + (w * (i + 0.5)) / n,
      a = w / n - 0.09;
    k.soft('varnish', x, 0.72, 0.252, a, 0.17, 0.02, 0.008, C3(c).multiplyScalar(1.15));
    k.soft('varnish', x, 0.2, 0.252, a, 0.46, 0.02, 0.008, C3(c).multiplyScalar(1.05));
    k.soft('varnish', x, 0.27, 0.262, a - 0.14, 0.32, 0.018, 0.008, C3(c).multiplyScalar(0.85));
    for (const y of [0.8, 0.43]) k.turn('metal', [[0, 0.026], [0.014, 0.022], [0.016, 0.012], [0.008, 0]], x + (y < 0.5 ? a * 0.38 : 0), y, 0.27, BRASS, 8, 0, PI / 2);
  }
  k.box('varnish', 0, 0.98, -0.23, w, 0.16, 0.03, c);
}
export function wardrobe(k, c = WALNUT) {
  k.soft('varnish', 0, 0.1, 0, 1.35, 2.0, 0.56, 0.014, c);
  k.box('varnish', 0, 0, 0, 1.4, 0.12, 0.6, c);
  k.at(0, 0, 0.28).run('varnish', CROWN.map(([a, b]) => [a * 0.7, b * 0.8]), -0.72, 0.72, 2.06, c);
  k.box('varnish', 0, 2.1, 0.02, 1.4, 0.14, 0.6, c);
  for (const s of [-1, 1]) {
    k.soft('varnish', s * 0.33, 0.2, 0.285, 0.6, 1.8, 0.024, 0.01, C3(c).multiplyScalar(1.1));
    k.soft('varnish', s * 0.33, 0.32, 0.297, 0.42, 0.66, 0.02, 0.01, C3(c).multiplyScalar(0.85));
    if (s > 0) k.box('glass', 0.33, 1.08, 0.3, 0.42, 0.8, 0.012, 0xffffff);
    else k.soft('varnish', -0.33, 1.08, 0.297, 0.42, 0.8, 0.02, 0.01, C3(c).multiplyScalar(0.85));
  }
}
// four posts, a canopy in rags, and whatever is left of the bedding
export function bed(k, w = 1.7, L = 2.1, o = {}) {
  const c = o.wood || EBONY,
    H = 2.35,
    cloth = o.c || 0x4c2023;
  for (const x of [-w / 2, w / 2]) for (const z of [-L / 2, L / 2]) {
    k.turn('varnish', [[0.05, 0], [0.062, 0.05], [0.042, 0.12], [0.06, 0.3], [0.06, 0.62], [0.036, 0.7], [0.05, 0.9], [0.034, 1.3], [0.028, 1.9], [0.045, 1.96], [0.03, 2.02], [0.04, H]], x, 0, z, c, 10);
    k.turn('varnish', [[0.03, 0], [0.05, 0.05], [0.03, 0.1], [0, 0.18]], x, H, z, c, 8);
  }
  for (const s of [-1, 1]) {
    k.box('varnish', (s * w) / 2, 0.32, 0, 0.05, 0.2, L, c);
    k.box('varnish', (s * w) / 2, H - 0.06, 0, 0.05, 0.06, L, c);
    k.box('varnish', 0, H - 0.06, (s * L) / 2, w, 0.06, 0.05, c);
  }
  k.soft('varnish', 0, 0.32, -L / 2, w, 1, 0.05, 0.02, c);
  k.box('varnish', 0, 0.32, L / 2, w, 0.36, 0.05, c);
  k.soft('cloth', 0, 0.42, 0, w - 0.1, 0.22, L - 0.1, 0.07, 0x7c7462, 3);
  for (const s of [-1, 1]) k.soft('cloth', s * w * 0.23, 0.62, -L / 2 + 0.3, w * 0.4, 0.15, 0.36, 0.07, 0x857c68, 3, s * 0.12, 0, s * 0.05);
  // the counterpane, dragged half off
  const nx = 22, nz = 26, P = [], T = [], I = [];
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const u = i / nx - 0.5, v = j / nz, x = u * (w + 0.9) + 0.18, z = -L / 2 + 0.75 + v * (L - 0.75), over = Math.max(0, Math.abs(x) - w / 2 + 0.03);
    P.push(Math.sign(x) * Math.min(Math.abs(x), w / 2 + 0.02 + over * 0.1), 0.665 - over * 0.95 + (noise2(x * 4 + 9, z * 4 + 3) - 0.5) * 0.07, z);
    T.push(u * 2, v * 2);
  }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; I.push(a, b, a + 1, b, b + 1, a + 1); }
  k.put('cloth', mesh(P, null, T, I), cloth);
  // canopy and the hangings at its corners
  const Q = [], S = [], J = [];
  for (let j = 0; j <= 10; j++) for (let i = 0; i <= 10; i++) { const a = i / 10 - 0.5, b = j / 10 - 0.5; Q.push(a * w, H + 0.01 - 0.2 * Math.cos(a * PI) * Math.cos(b * PI) * (0.6 + noise2(i * 0.6, j * 0.6 + 5) * 0.8), b * L); S.push(a * 3, b * 3); }
  for (let j = 0; j < 10; j++) for (let i = 0; i < 10; i++) { const a = j * 11 + i; if (noise2(i * 0.9 + 3, j * 0.9 + 7) < 0.72) J.push(a, a + 11, a + 1, a + 11, a + 12, a + 1); }
  k.put('cloth', mesh(Q, null, S, J), C3(cloth).multiplyScalar(0.8));
  // the one at the foot, on the left, is pushed back to its post
  for (const x of [-1, 1]) for (const z of [-1, 1]) drape(k.at((x * w) / 2, 0, (z * L) / 2, z > 0 ? 0 : PI), 0, H - 0.05, x < 0 && z > 0 ? 0.13 : 0.42, 1.85 + k.R() * 0.3, x * z > 0 ? -1 : 1, { c: cloth, tie: 0, z: 0, rag: 0.3, folds: 3 });
}
export function cradle(k, c = OAK) {
  for (const z of [-0.42, 0.42]) {
    k.tube('varnish', [V(-0.36, 0.09, z), V(-0.18, 0.03, z), V(0, 0.012, z), V(0.18, 0.03, z), V(0.36, 0.09, z)], 0.02, c, 6, 14);
    k.box('varnish', 0, 0.06, z, 0.4, 0.42 + (z < 0 ? 0.3 : 0), 0.03, c);
  }
  for (const s of [-1, 1]) for (let i = 0; i < 8; i++) spindle(k, s * 0.24, 0.12, -0.36 + i * 0.103, c, 0.34);
  for (const s of [-1, 1]) k.soft('varnish', s * 0.24, 0.46, 0, 0.045, 0.04, 0.86, 0.015, c);
  k.box('varnish', 0, 0.12, 0, 0.44, 0.02, 0.84, c);
  k.soft('cloth', 0, 0.13, 0, 0.42, 0.1, 0.8, 0.04, 0x857c68, 2);
  k.soft('cloth', 0.03, 0.2, 0.14, 0.4, 0.07, 0.48, 0.03, 0x5c6470, 2, 0.1);
  // the hood
  const g = new THREE.CylinderGeometry(0.26, 0.26, 0.34, 14, 1, true, -PI / 2, PI).rotateX(PI / 2);
  k.put('varnish', g.translate(0, 0.62, -0.27), C3(c).multiplyScalar(0.8));
}
export function rocker(k, c = 0x6a4a38) {
  // a rocking horse, one ear gone
  for (const x of [-0.13, 0.13]) k.tube('varnish', [V(x, 0.16, -0.62), V(x, 0.05, -0.34), V(x, 0.015, 0), V(x, 0.05, 0.34), V(x, 0.16, 0.62)], 0.022, c, 6, 16);
  for (const z of [-0.36, 0.36]) k.bar('varnish', V(-0.13, 0.055, z), V(0.13, 0.055, z), 0.014, c);
  for (const [x, z, a, b] of [[-1, 1, 0.36, 0.2], [1, 1, 0.36, 0.2], [-1, -1, -0.36, -0.2], [1, -1, -0.36, -0.2]]) k.put('varnish', limb([V(x * 0.12, 0.05, a), V(x * 0.1, 0.24, (a + b) / 2 + 0.03 * z), V(x * 0.07, 0.48, b)], 0.022, 0.045, 7, 8), 0x9a8e78);
  k.put('varnish', new THREE.SphereGeometry(0.15, 14, 10).scale(0.86, 0.9, 2).translate(0, 0.56, 0), 0x9a8e78);
  k.put('varnish', limb([V(0, 0.58, 0.18), V(0, 0.78, 0.32), V(0, 0.93, 0.36)], 0.1, 0.06, 9, 8), 0x9a8e78);
  k.put('varnish', limb([V(0, 0.95, 0.32), V(0, 0.9, 0.46), V(0, 0.82, 0.55)], 0.066, 0.04, 9, 6), 0x9a8e78);
  k.turn('varnish', [[0.022, 0], [0.014, 0.05], [0, 0.08]], 0.035, 0.98, 0.33, 0x9a8e78, 6);
  k.soft('cloth', 0, 0.68, -0.02, 0.24, 0.05, 0.3, 0.02, 0x5a1c1a, 2);
  for (let i = 0; i < 9; i++) k.tube('cloth', [V(0, 0.96 - i * 0.035, 0.27 - i * 0.013), V(0.03, 0.9 - i * 0.035, 0.2 - i * 0.012), V(0.045, 0.8 - i * 0.03, 0.19 - i * 0.02)], 0.008, 0x1c1714, 4, 5);
}
export function range(k) {
  // a cast-iron kitchen range with its flue
  k.soft('metal', 0, 0.1, 0, 1.5, 0.76, 0.66, 0.02, 0x2b2826);
  k.soft('metal', 0, 0.86, 0, 1.58, 0.05, 0.74, 0.014, 0x37332f);
  for (const [x, w] of [[-0.44, 0.5], [0.44, 0.5]]) {
    k.soft('metal', x, 0.2, 0.33, w, 0.5, 0.03, 0.014, 0x3a3632);
    k.bar('metal', V(x - 0.18, 0.62, 0.38), V(x + 0.18, 0.62, 0.38), 0.011, BRASS);
  }
  k.soft('metal', 0, 0.2, 0.33, 0.28, 0.3, 0.03, 0.014, 0x3a3632);
  for (let i = 0; i < 5; i++) k.box('metal', -0.1 + i * 0.05, 0.52, 0.34, 0.012, 0.2, 0.012, 0x141210);
  for (const x of [-0.5, -0.05, 0.42]) k.turn('metal', [[0.13, 0], [0.13, 0.008], [0.1, 0.012], [0, 0.012]], x, 0.91, 0.08, 0x1d1b19, 18);
  k.box('metal', 0, 0.91, -0.34, 1.58, 0.42, 0.04, 0x2b2826);
  k.bar('metal', V(-0.79, 1.3, -0.24), V(0.79, 1.3, -0.24), 0.014, BRASS);
  k.put('metal', new THREE.CylinderGeometry(0.1, 0.1, 2.5, 14).translate(0.4, 2.5, -0.22), 0x1f1d1b);
}
const POT = [[0, 0.004], [0.12, 0], [0.14, 0.02], [0.142, 0.15], [0.152, 0.16], [0.146, 0.165], [0.134, 0.155], [0.13, 0.03], [0, 0.024]];
export function pot(k, x, y, z, s = 1, c = 0x6a4a34, tip = 0) {
  k.turn('metal', POT.map(([a, b]) => [a * s, b * s]), x, y, z, c, 16, 0, tip);
  k.at(x, y, z, 0, tip).tube('metal', [V(0.14 * s, 0.12 * s, 0), V(0.26 * s, 0.14 * s, 0), V(0.38 * s, 0.15 * s, 0)], 0.011 * s, c, 5, 6);
}
export function plate(k, x, y, z, r = 0.13, c = 0x9c9482, tilt = 0) {
  k.turn('plaster', [[0, 0.004], [r * 0.6, 0.004], [r * 0.72, 0.014], [r, 0.022], [r, 0.026], [r * 0.7, 0.019], [0, 0.009]], x, y, z, c, 20, 0, tilt);
}
export function bottle(k, x, y, z, c = 0x1f2f22, lay = 0) {
  k.turn('glass', [[0, 0], [0.036, 0], [0.038, 0.01], [0.038, 0.17], [0.03, 0.2], [0.013, 0.225], [0.013, 0.29], [0.017, 0.295], [0.016, 0.31], [0, 0.31]], x, y + (lay ? 0.038 : 0), z, c, 12, k.R() * 6, lay ? PI / 2 : 0);
}
export function goblet(k, x, y, z, lay = 0) {
  k.turn('metal', [[0.034, 0], [0.03, 0.006], [0.007, 0.014], [0.006, 0.07], [0.02, 0.085], [0.036, 0.12], [0.036, 0.16]], x, y + (lay ? 0.034 : 0), z, 0x8a8272, 12, k.R() * 6, lay ? PI / 2 : 0);
}
export function candelabra(k, x, y, z, W, lit = 1, s = 1) {
  const t = k.at(x, y, z, k.R() * 3, 0, 0, s);
  t.turn('metal', [[0.09, 0], [0.085, 0.015], [0.03, 0.035], [0.018, 0.08], [0.028, 0.13], [0.014, 0.2], [0.02, 0.3], [0.012, 0.36]], 0, 0, 0, BRASS, 12);
  for (let i = 0; i < 5; i++) {
    const a = (i / 4) * PI * 2,
      r = i < 4 ? 0.17 : 0,
      cx = Math.cos(a) * r,
      cz = Math.sin(a) * r,
      h = i < 4 ? 0.36 : 0.44,
      L = k.R.range(0.05, 0.15);
    if (r) t.tube('metal', [V(0, 0.24, 0), V(cx * 0.55, 0.2, cz * 0.55), V(cx, 0.26, cz), V(cx, 0.36, cz)], 0.008, BRASS, 5, 10);
    else t.bar('metal', V(0, 0.34, 0), V(0, 0.44, 0), 0.01, BRASS);
    t.turn('metal', [[0.008, 0], [0.034, 0.012], [0.036, 0.018], [0.014, 0.016]], cx, h, cz, BRASS, 10);
    t.turn('plaster', [[0.013, 0], [0.012, L * 0.8], [0.009, L], [0, L]], cx, h + 0.015, cz, 0xcfc2a0, 7);
    if (lit) W.flames.push([...V(cx, h + L + 0.045, cz).applyMatrix4(t.M).toArray(), 0.042]);
  }
}
// a full sack, tied at the neck
export function sack(k, c = 0x5e5340) {
  const g = new THREE.LatheGeometry([[0, 0], [0.2, 0.005], [0.27, 0.06], [0.285, 0.2], [0.26, 0.36], [0.17, 0.47], [0.06, 0.53], [0.05, 0.55], [0.1, 0.6], [0.125, 0.64], [0, 0.6]].map(([a, b]) => new THREE.Vector2(a || 0.0005, b)), 20),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const a = Math.atan2(p.getZ(i), p.getX(i)),
      y = p.getY(i),
      f = 1 + 0.07 * Math.sin(a * 3 + y * 9) + (y > 0.42 ? 0.16 * Math.sin(a * 7) : 0);
    p.setXYZ(i, p.getX(i) * f, y * (1 - 0.06 * Math.sin(a * 2)), p.getZ(i) * f * 0.82);
  }
  g.computeVertexNormals();
  k.put('cloth', g, c);
  k.put('cloth', new THREE.TorusGeometry(0.056, 0.012, 5, 14).rotateX(PI / 2).scale(1, 1, 0.82).translate(0, 0.54, 0), 0x2e2418);
}
export function hat(k, c = 0x140e0a) {
  k.turn('cloth', [[0.12, 0.012], [0.2, 0], [0.285, 0.026], [0.29, 0.034], [0.2, 0.012], [0.134, 0.028], [0.126, 0.11], [0.1, 0.145], [0.05, 0.152], [0, 0.135]], 0, 0, 0, c, 24);
  k.turn('cloth', [[0.137, 0.028], [0.135, 0.062]], 0, 0, 0, 0x0f0b08, 24);
}
export function lantern(k, c = IRON) {
  k.turn('metal', [[0.08, 0], [0.085, 0.02], [0.07, 0.035]], 0, 0, 0, c, 8);
  k.turn('metal', [[0.075, 0.24], [0.085, 0.25], [0.04, 0.32], [0.014, 0.34]], 0, 0, 0, c, 8);
  for (let i = 0; i < 4; i++) k.bar('metal', V(Math.cos(i * 1.571) * 0.068, 0.03, Math.sin(i * 1.571) * 0.068), V(Math.cos(i * 1.571) * 0.068, 0.25, Math.sin(i * 1.571) * 0.068), 0.006, c, 4);
  k.put('metal', new THREE.TorusGeometry(0.05, 0.006, 5, 14).translate(0, 0.39, 0), c);
}

/* ---------- ruin and growth ---------- */
export function web(k, x, y, z, s, ry, out, roll = 0) {
  out(k, new THREE.PlaneGeometry(s, s).translate(s / 2, s / 2, 0).rotateZ(roll).rotateY(ry).translate(x, y, z), 'web');
}
// what a ceiling leaves on the floor
export function plasterFall(k, x, z, r, n = 26, y = 0) {
  const R = k.R;
  for (let i = 0; i < n; i++) {
    const a = R() * 7,
      d = Math.sqrt(R()) * r,
      s = R.range(0.04, 0.2) * (1 - (d / r) * 0.5);
    const g = K.extrude(Array.from({ length: 5 }, (_, j) => [Math.cos((j / 5) * PI * 2) * s * R.range(0.6, 1), Math.sin((j / 5) * PI * 2) * s * R.range(0.6, 1)]), 0.022);
    k.put('plaster', g.applyMatrix4(K.mat4(x + Math.cos(a) * d, y + 0.015 + R() * 0.05 * (1 - d / r), z + Math.sin(a) * d, R() * 6, PI / 2 + R.range(-0.4, 0.4), R.range(-0.4, 0.4))), R.pick([0x7e786a, 0x8c8576, 0x5c564a]));
  }
  for (let i = 0; i < n / 5; i++) k.box('wood', x + R.range(-r, r) * 0.7, y + 0.01 + R() * 0.06, z + R.range(-r, r) * 0.7, R.range(0.4, 1.1), 0.012, 0.035, 0x57483a, R() * 6, 0, R.range(-0.1, 0.1));
}
const FLESH = [0x7a4a44, 0x6a3a38, 0x8a5a4e, 0x5a3030];
// a root of the nest between two points, sagging or hugging whatever `hug` says
export function root(k, a, b, r = 0.08, o = {}) {
  const R = k.R,
    n = o.n || 5,
    p = [],
    w = o.wob ?? 0.35;
  for (let i = 0; i <= n; i++) {
    const t = i / n,
      e = Math.sin(t * PI) * w,
      q = a.clone().lerp(b, t).add(V(R.range(-e, e), R.range(-e, e) * 0.7 - Math.sin(t * PI) * (o.sag || 0), R.range(-e, e)));
    if (o.hug) o.hug(q);
    p.push(q);
  }
  k.put('flesh', limb(p, r, r * (o.thin ?? 0.35), 6, n * 3, 0.28), C3(R.pick(FLESH)).multiplyScalar(R.range(0.7, 1.05)));
  return p;
}
const lumps = {};
function sac(seed) {
  const g = new THREE.SphereGeometry(1, 15, 11),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)],
      f = 0.86 + 0.34 * noise2(x * 2.3 + seed * 9 + 30, y * 2.3 + z * 1.9 + 30) + 0.12 * smooth(0.12, 0, Math.abs(noise2(x * 4 + seed * 5 + 60, y * 4 + z * 4 + 60) - 0.5));
    p.setXYZ(i, x * f, y * f * 1.25, z * f);
  }
  g.computeVertexNormals();
  return g;
}
export function lump(k, x, y, z, s, flat = 1) {
  const n = (k.R() * 5) | 0,
    g = (lumps[n] ||= sac(3 + n * 2));
  k.put('flesh', g.clone().applyMatrix4(K.mat4(x, y, z, k.R() * 7, 0, 0, [s, s * 0.8 * flat, s])), C3(k.R.pick([0xa07868, 0x8a6256, 0xb08c78])).multiplyScalar(k.R.range(0.6, 0.95)));
}
