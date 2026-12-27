// Public Meshy renders are local textures. A missing image leaves the original
// crest or the metal tracery intact and never delays a game or a co-op join.
import * as THREE from 'three';
import { V, rng } from './util.js';

const pictures = new Map();
function picture(name, paint) {
  if (!pictures.has(name)) {
    const img = new Image();
    img.src = 'game/assets/meshy/' + name + '.webp';
    pictures.set(
      name,
      img.decode().then(
        () => img,
        () => null
      )
    );
  }
  pictures.get(name).then((img) => {
    if (img) paint(img);
  });
}

export function heraldry(texture, name) {
  picture(name, (img) => {
    const ctx = texture.image.getContext('2d');
    ctx.save();
    ctx.globalCompositeOperation = 'source-atop';
    const halo = ctx.createRadialGradient(128, 210, 15, 128, 210, 198);
    halo.addColorStop(0, '#bd4525');
    halo.addColorStop(0.5, '#721420');
    halo.addColorStop(1, '#240a11');
    ctx.fillStyle = halo;
    ctx.fillRect(22, 0, 212, 345);
    ctx.strokeStyle = '#daac64';
    for (const r of [78, 85, 97]) {
      ctx.lineWidth = r === 85 ? 4 : 1;
      ctx.beginPath();
      ctx.arc(128, 202, r, 0, 2 * Math.PI);
      ctx.stroke();
    }
    for (let i = 0; i < 24; i++) {
      const a = (Math.PI * i) / 12,
        x = Math.cos(a),
        y = Math.sin(a);
      ctx.beginPath();
      ctx.moveTo(128 + x * 86, 202 + y * 86);
      ctx.lineTo(128 + x * 96, 202 + y * 96);
      ctx.stroke();
    }
    ctx.filter = 'sepia(.5) brightness(1.45)';
    if (name === 'vampire') ctx.drawImage(img, -6, 111, 268, 201);
    else ctx.drawImage(img, 9, 49, 238, 317);
    ctx.filter = 'none';
    const r = rng(493);
    for (let i = 0; i < 660; i++) {
      ctx.fillStyle = 'rgba(15,3,5,' + r() * 0.38 + ')';
      ctx.fillRect(22 + r() * 210, r() * 350, 1 + r() * 2, r() * 70);
    }
    ctx.restore();
    texture.needsUpdate = true;
  });
}

// Repoussé panels. The render drives the relief and enamel in the same UV space.
// The hardware uses the existing world batches.
export function reliquaries(W) {
  const B = W.B;
  function panel(name, x, y, z, yaw, height) {
    const size = height * 0.75,
      normal = V(Math.sin(yaw), 0, Math.cos(yaw));
    const loc = (dx, dy, d) => V(x + dx * normal.z + d * normal.x, y + dy, z - dx * normal.x + d * normal.z);
    const at = (mat, geo, dx, dy, d, c) => {
      const p = loc(dx, dy, d);
      B.geo(mat, geo, p.x, p.y, p.z, { ry: yaw, c });
    };
    const bronze = 0x967050,
      red = new THREE.Color(3.9, 0.18, 0.04);
    at('dark', new THREE.BoxGeometry(size * 0.92, height, 0.21), 0, 0, 0, 0x210f14);
    for (const s of [-1, 1]) {
      const edge = size * 0.465 * s;
      at('metal', new THREE.CylinderGeometry(0.065, 0.085, height * 1.12, 8), edge, 0, 0.14, bronze);
      at('metal', new THREE.ConeGeometry(0.15, 0.64, 6), edge, height * 0.56 + 0.27, 0.14, bronze);
      at('metal', new THREE.BoxGeometry(size, 0.08, 0.09), 0, s * height * 0.48, 0.14, bronze);
      at('lit', new THREE.OctahedronGeometry(0.104), edge, s * height * 0.48, 0.19, red);
    }
    for (const k of [0.39, 0.42])
      at('metal', new THREE.TorusGeometry(size * k, 0.036, 5, 40), 0, height * 0.11, 0.15, bronze);
    at('lit', new THREE.TorusGeometry(size * 0.405, 0.015, 4, 48), 0, height * 0.11, 0.16, red);
    const pos = loc(0, 0, 0.19);
    picture(name, (img) => {
      const tex = new THREE.Texture(img);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      tex.needsUpdate = true;
      const m = new THREE.MeshStandardMaterial({
        map: tex,
        displacementMap: tex,
        displacementScale: height * 0.047,
        alphaTest: 0.45,
        emissiveMap: tex,
        emissive: 0xffccb0,
        emissiveIntensity: 0.54,
        roughness: 0.55,
        metalness: 0.18
      });
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(size, height, 36, 48), m);
      panel.position.copy(pos);
      panel.rotation.y = yaw;
      panel.name = 'Relief: ' + name;
      W.scene.add(panel);
    });
    W.g.light(loc(0, -height * 0.29, 1.35), 0xff5026, 14, 6, 0.07);
  }
  panel('count', 0, 9.1, -151.07, 0, 4.9);
  panel('wraith', 133.45, 3.46, 0, -Math.PI / 2, 5.9);
}
