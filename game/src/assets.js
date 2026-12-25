import * as THREE from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { TX, MAT } from './gfx.js';

const PHOTO = {
  brick: 'brick',
  stone: 'stone',
  plaster: 'plaster',
  concrete: 'concrete',
  asphalt: 'asphalt',
  cobble: 'cobble',
  flag: 'flag',
  wood: 'wood',
  metal: 'metal'
};

const METERS = {
  brick: 2.2,
  stone: 2.8,
  plaster: 3.4,
  concrete: 3.6,
  asphalt: 4.2,
  cobble: 2.6,
  flag: 3.2,
  wood: 1.8,
  metal: 2.4
};

function tex(loader, url, srgb) {
  return new Promise((resolve, reject) => {
    loader.load(url, t => {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = 8;
      t.magFilter = THREE.LinearFilter;
      t.minFilter = THREE.LinearMipmapLinearFilter;
      t.generateMipmaps = true;
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      resolve(t);
    }, undefined, reject);
  });
}

export async function applyPhotoSurfaces(root = 'game/assets/tex') {
  const loader = new THREE.TextureLoader();
  const jobs = Object.entries(PHOTO).map(async ([mat, folder]) => {
    const base = `${root}/${folder}`;
    const [map, normalMap, arm] = await Promise.all([
      tex(loader, `${base}/diff.jpg`, true),
      tex(loader, `${base}/nor.jpg`, false),
      tex(loader, `${base}/arm.jpg`, false)
    ]);
    const pack = TX[mat];
    if (!pack) return;
    pack.map = map;
    pack.normalMap = normalMap;
    pack.roughnessMap = arm;
    pack.metalnessMap = arm;
    pack.meters = METERS[mat] || pack.meters;
    const m = MAT[mat];
    if (m) {
      m.map = map;
      m.normalMap = normalMap;
      m.roughnessMap = arm;
      m.metalnessMap = arm;
      m.userData.m = pack.meters;
      m.color.set(mat === 'brick' ? 0x8a7064 : mat === 'plaster' ? 0x8e8a82 : mat === 'stone' ? 0x8a847a : mat === 'concrete' ? 0x8a8c8a : mat === 'wood' ? 0x8a7460 : mat === 'metal' ? 0x9a9c98 : 0xffffff);
      m.needsUpdate = true;
    }
  });
  const results = await Promise.allSettled(jobs);
  return results.filter(r => r.status === 'fulfilled').length;
}

const MODELS = ['barrel_03', 'wooden_crate_01', 'old_military_crate', 'concrete_road_barrier', 'metal_trash_can', 'fire_hydrant', 'trashbag', 'wooden_military_crate', 'ammo_box'];

export async function loadPhotoModels(root = 'game/assets/models') {
  const loader = new GLTFLoader();
  const out = {};
  await Promise.allSettled(MODELS.map(async name => {
    const gltf = await loader.loadAsync(`${root}/${name}/${name}_1k.gltf`);
    gltf.scene.traverse(o => {
      if (!o.isMesh) return;
      o.castShadow = true;
      o.receiveShadow = true;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) {
        if (!m) continue;
        m.envMapIntensity = 1.05;
        if (m.map) m.map.anisotropy = 8;
        if (m.normalMap) m.normalMap.anisotropy = 8;
      }
    });
    out[name] = gltf.scene;
  }));
  return out;
}

export async function loadHdri(renderer, scene, url) {
  const hdr = await new HDRLoader().loadAsync(url);
  hdr.mapping = THREE.EquirectangularReflectionMapping;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromEquirectangular(hdr).texture;
  pmrem.dispose();
  hdr.dispose();
  scene.environment = env;
  scene.background = null;
  return env;
}
