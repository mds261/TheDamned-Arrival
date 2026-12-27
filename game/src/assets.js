import * as THREE from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { TX } from './gfx.js';

const PHOTO = {
  brick: 'brick',
  stone: 'stone',
  plaster: 'plaster',
  concrete: 'concrete',
  asphalt: 'asphalt',
  cobble: 'cobble',
  flag: 'flag',
  wood: 'wood',
  metal: 'metal',
  ground: 'mud',
  ballast: 'ballast',
  slate: 'slate',
  bark: 'bark',
  canvas: 'canvas',
  rust: 'rust'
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
  metal: 2.4,
  ground: 3.4,
  ballast: 2.6,
  slate: 3,
  bark: 1.6,
  canvas: 1.2,
  rust: 2.6
};

function tex(loader, url, srgb) {
  return new Promise((resolve, reject) => {
    loader.load(
      url,
      (t) => {
        t.wrapS = t.wrapT = THREE.RepeatWrapping;
        t.anisotropy = 8;
        t.magFilter = THREE.LinearFilter;
        t.minFilter = THREE.LinearMipmapLinearFilter;
        t.generateMipmaps = true;
        if (srgb) t.colorSpace = THREE.SRGBColorSpace;
        resolve(t);
      },
      undefined,
      reject
    );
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
    TX[mat] = {
      map,
      normalMap,
      roughnessMap: arm,
      metalnessMap: arm,
      aoMap: arm,
      aoMapIntensity: 0.78,
      meters: METERS[mat]
    };
  });
  await Promise.allSettled(jobs);
}

const MODELS = [
  'barrel_03',
  'wooden_crate_01',
  'old_military_crate',
  'concrete_road_barrier',
  'metal_trash_can',
  'fire_hydrant',
  'trashbag',
  'wooden_military_crate',
  'ammo_box',
  'covered_car',
  'dead_tree_trunk'
];

export async function loadPhotoModels(root = 'game/assets/models') {
  const loader = new GLTFLoader();
  const out = {};
  await Promise.allSettled(
    MODELS.map(async (name) => {
      const gltf = await loader.loadAsync(`${root}/${name}/${name}_1k.gltf`);
      gltf.scene.traverse((o) => {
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
      if (name === 'fire_hydrant') { // the file holds a clean and a weathered one side by side: keep the weathered one
        const old = []; gltf.scene.traverse((o) => { if (o.isMesh && !/_aged/.test(o.name)) old.push(o); });
        for (const o of old) o.removeFromParent();
        const c = new THREE.Box3().setFromObject(gltf.scene).getCenter(new THREE.Vector3()), g = new THREE.Group(), s = gltf.scene;
        s.position.x -= c.x; s.position.z -= c.z; g.add(s); out[name] = g; return;
      }
      out[name] = gltf.scene;
    })
  );
  return out;
}

export async function loadHdri(renderer, url) {
  const hdr = await new HDRLoader().loadAsync(url);
  hdr.mapping = THREE.EquirectangularReflectionMapping;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromEquirectangular(hdr).texture;
  pmrem.dispose();
  hdr.dispose();
  return env;
}
