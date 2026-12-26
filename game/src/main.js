import { Gfx, buildSurfaces, mats } from './gfx.js';
import { World } from './world.js';
import { Audio } from './audio.js';
import { Game } from './game.js';
import { kind, KIND_NAMES, ACTOR_FILES, charUni, detail } from './characters.js';
import { loadActor, loadActorTextures } from './actor-assets.js';
import { applyPhotoSurfaces, loadHdri, loadPhotoModels } from './assets.js';
import { setupMenu } from './menu.js';
import { UI } from './ui.js';
import { read } from './checkpoints.js';
import { Controller } from './gamepad.js';

const $ = (selector) => document.querySelector(selector);
const opt = {
  q: 'medium',
  sens: 1,
  vol: 0.8,
  br: 1,
  inv: false,
  diff: 'hunter',
  motion: !matchMedia('(prefers-reduced-motion: reduce)').matches,
  ...read('damnedOpt')
};
const audio = new Audio();
audio.vol = opt.vol;
const ui = new UI({ opt, a: audio });
const menu = setupMenu(opt, audio, ui, launch);
let game;
window.__pad = new Controller({ game: () => game, opt, audio, ui });

async function progress(value, text) {
  ui.load(value, text);
  await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));
}

async function prepare() {
  await progress(0.06, 'Loading the district');
  const gfx = new Gfx($('#view'), opt.q);
  const models = loadPhotoModels();
  const skins = loadActorTextures(undefined, opt.q === 'low' ? 1024 : 2048);
  const lighting = Promise.allSettled(
    ['overcast', 'night', 'dusk'].map((name) => loadHdri(gfx.r, `game/assets/hdri/${name}_1k.hdr`))
  );
  await applyPhotoSurfaces();
  await progress(0.24, 'Weathering the streets');
  buildSurfaces();
  mats();
  // Characters stream in alongside everything else; each one advances the bar as it lands.
  let landed = 0;
  await Promise.all([
    skins,
    ...ACTOR_FILES.map((name) =>
      loadActor(name).then(() => ui.load(0.34 + (++landed * 0.36) / ACTOR_FILES.length, 'Waking the dead'))
    )
  ]);
  for (const name of KIND_NAMES) for (let v = 0; v < 3; v++) kind(name, v);
  detail.bias = { low: 0.6, medium: 1, high: 1.6 }[opt.q] || 1;
  detail.shadow = opt.q === 'high' ? 1 : 2;
  const [dusk, night, dawn] = await lighting;
  gfx.hdri = { dusk: dusk.value, night: night.value, dawn: dawn.value };
  await progress(0.73, 'Raising the barricades');
  const world = new World(gfx);
  world.build(await models);
  await progress(0.89, 'Lighting the fires');
  const session = new Game(gfx, world, audio, opt);
  session.returnToMenu = menu;
  $('#pRes').onclick = () => {
    ui.show('#pause', false);
    session.play();
  };
  $('#pCk').onclick = () => {
    ui.show('#pause', false);
    session.load();
  };
  $('#pQuit').onclick = () => {
    ui.show('#pause', false);
    session.title();
  };
  $('#bag .back').onclick = () => session.key('Tab');
  $('#journal .back').onclick = () => session.key('KeyJ');
  return session;
}

async function launch(mode, resume = false) {
  ui.show('#menu', false);
  ui.show('#load');
  audio.start();
  try {
    if (!game) {
      game = await prepare();
      window.__game = game;
      requestAnimationFrame(loop);
    }
    if (resume) game.load(mode);
    else game.start(mode);
    ui.load(1, 'Entering the district');
    ui.show('#load', false);
  } catch (error) {
    console.error(error);
    ui.load(0, 'Unable to start. Check WebGL 2 and your connection.');
    $('#retry').hidden = false;
    $('#retry').onclick = () => location.reload();
  }
}

let last;
function loop(now) {
  requestAnimationFrame(loop);
  const ms = last === undefined ? 16 : now - last;
  last = now;
  if (game.manual || game.mode !== 'play') return;
  const gfx = game.g;
  // Subdivide slow frames so input windows and collisions survive frame drops.
  let remaining = Math.min(0.1, ms / 1000);
  while (remaining > 0 && game.mode === 'play') {
    const dt = Math.min(remaining, 1 / 30);
    game.step(dt);
    remaining -= dt;
  }
  charUni.uT.value = game.t;
  charUni.uWet.value = gfx.rainU.uAmt.value;
  gfx.render();
  gfx.perf(ms);
}
