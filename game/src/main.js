import { enableDiagnostics, presetFor, chipName } from './performance.js';
import { Gfx, buildSurfaces, mats, U } from './gfx.js';
import { claim, raise, mapOf, MAPS } from './maps.js';
import { Audio } from './audio.js';
import { Game } from './game.js';
import { bake } from './flesh.js';
import { kind, KIND_NAMES, ACTOR_FILES, charUni, detail } from './characters.js';
import { loadActor, loadActorTextures, fetchSkins, summon } from './actor-assets.js';
import { applyPhotoSurfaces, loadHdri, loadPhotoModels } from './assets.js';
import { DefaultLoadingManager } from 'three';
import { setupMenu } from './menu.js';
import { setupLobby } from './lobby.js';
import { UI } from './ui.js';
import { useKeys } from './keys.js';
import { read, checkpoint } from './checkpoints.js';
import { Controller } from './gamepad.js';

const $ = (selector) => document.querySelector(selector);
const opt = {
  q: 'auto',
  sens: 1,
  vol: 0.8,
  br: 1,
  inv: false,
  diff: 'hunter',
  motion: !matchMedia('(prefers-reduced-motion: reduce)').matches,
  ...read('damnedOpt')
};
const quality = opt.q === 'auto' ? presetFor(chipName()) : opt.q, skinSize = quality === 'low' ? 1024 : 2048;
const meter = enableDiagnostics();
const audio = new Audio();
audio.vol = opt.vol;
const ui = new UI({ opt, a: audio });
useKeys(opt);
const menu = setupMenu(opt, audio, ui, launch);
let game;
const lobby = setupLobby({ opt, ui, launch, back: () => menu() });
window.__pad = new Controller({ game: () => game, opt, audio, ui });

async function progress(value, text) {
  ui.load(value, text);
  await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));
}

// Downloads begin on the title screen, so most of the wait is over before anyone presses start.
const net = { done: 0, total: 0, moved: 0 };
function moved() {
  net.moved = performance.now();
  if (net.show) ui.load(0.04 + 0.64 * Math.min(1, net.done / Math.max(net.total, 131)), `Loading the district ${Math.min(99, Math.floor((100 * net.done) / Math.max(net.total, 131)))}%`);
}
const track = (p) => {
  net.total++;
  return p.then((v) => {
    net.done++;
    moved();
    return v;
  });
};
let files;
function download() {
  if (files) return files;
  const fetched = meter?.time('downloadsMs');
  let seen = 0;
  DefaultLoadingManager.onProgress = (url, done, total) => {
    net.done += done - seen;
    net.total = Math.max(net.total, total + ACTOR_FILES.length + 5);
    seen = done;
    moved();
  };
  files = {
    skins: Promise.all(fetchSkins(skinSize).map(track)),
    actors: Promise.all(ACTOR_FILES.map((name) => track(loadActor(name)))),
    surfaces: applyPhotoSurfaces(),
    models: loadPhotoModels()
  };
  if (fetched) Promise.allSettled(Object.values(files)).then(fetched);
  for (const p of Object.values(files)) p.catch(() => {});
  return files;
}
// Scenery has stand-ins, so a connection that goes quiet for 20 seconds never holds the game back.
const optional = (promise, fallback) =>
  new Promise((resolve) => {
    const timer = setInterval(() => {
      if (performance.now() - net.moved > 20000) finish(fallback);
    }, 1000);
    const finish = (v) => {
      clearInterval(timer);
      resolve(v);
    };
    promise.then(finish, () => finish(fallback));
  });

let relief;
async function prepare(map) {
  net.show = true;
  net.moved = performance.now();
  await progress(0.04, 'Loading the district');
  moved();
  const gfx = new Gfx($('#view'), quality);
  const get = download();
  const quiet = setInterval(() => {
    if (!net.show) return clearInterval(quiet);
    const stuck = performance.now() - net.moved > 25000;
    $('#retry').hidden = !stuck;
    $('#retry').onclick = () => location.reload();
    if (stuck) $('#load span').textContent = 'The connection has gone quiet. Wait, or reload to try again.';
  }, 1000);
  relief = quality === 'low' ? null : bake(gfx.r);
  const skins = loadActorTextures(undefined, skinSize, meter);
  const hdr = meter?.time('lightingMs');
  const lighting = Promise.allSettled(
    ['overcast', 'night', 'dusk'].map((name) => loadHdri(gfx.r, `game/assets/hdri/${name}_1k.hdr`))
  );
  if (hdr) lighting.then(hdr);
  await optional(get.surfaces);
  const props = await optional(get.models, {});
  await get.actors;
  await skins;
  net.show = false;
  $('#retry').hidden = true;
  await progress(0.69, 'Weathering the streets');
  const materials = meter?.time('materialsMs');
  buildSurfaces();
  mats();
  for (const name of KIND_NAMES) for (let v = 0; v < 3; v++) kind(name, v);
  detail.bias = { low: 0.6, medium: 1, high: 1.6 }[quality] || 1;
  detail.shadow = quality === 'high' ? 1 : 2;
  detail.fine = quality === 'low' ? 0 : 1;
  charUni.uRimD.value = gfx.rimD;
  charUni.uRimC.value = gfx.rimC;
  charUni.uWet = U.uWet;
  materials?.();
  const [dusk, night, dawn] = await optional(lighting, [{}, {}, {}]);
  gfx.hdri = { dusk: dusk.value, night: night.value, dawn: dawn.value };
  await progress(0.73, 'Raising the barricades');
  const built = meter?.time(map === 'harbor' ? 'harborBuildMs' : 'cityBuildMs');
  const world = raise(gfx, map);
  claim(gfx, world, () => world.build(props));
  built?.();
  await progress(0.89, 'Lighting the fires');
  const initialized = meter?.time('sessionInitMs');
  const session = new Game(gfx, world, audio, opt);
  initialized?.();
  session.models = props;
  session.returnToMenu = menu;
  session.staged = () => settle(session);
  session.rejoin = (code, name) => {
    session.title();
    lobby.rejoin(code, name);
  };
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
  $('#journal .back').onclick = () => session.key('KeyM');
  return session;
}

// A map seen for the first time builds its shaders before play begins. The opening film keeps running meanwhile.
async function settle(session) {
  const { g, W } = session;
  if (W.warm) return;
  W.warm = session.cold = true;
  const done = meter?.time('shadersMs');
  await null; // let the reset that called this put everyone on stage first
  try {
    const shaders = g.warm((part) => {
      ui.show('#load', session.mode !== 'cine' && session.mode !== 'menu');
      ui.load(0.9 + 0.1 * part, `Lighting the fires ${Math.floor(100 * part)}%`);
    });
    await Promise.all([shaders, relief]);
  } catch (error) {
    console.warn('Shaders will build during play', error);
  }
  done?.();
  session.cold = false;
  ui.show('#load', false);
}

async function launch(mode, resume = false, room = null) {
  meter?.begin(mode, resume, quality, Boolean(game));
  ui.show('#menu', false);
  ui.show('#load');
  audio.start();
  try {
    // the story opens in the house, and the one who sleeps there has to be fetched first
    const house = mode === 'story' && (!resume || Boolean(checkpoint('story')?.S.house)),
      lord = house && summon('lord', skinSize);
    if (!game) {
      game = await prepare(house ? 'house' : mode === 'harbor' ? 'harbor' : 'city');
      window.__game = game;
      requestAnimationFrame(loop);
    }
    if (room) {
      room.onstate = null;
      if (room.role === 'guest' && !room.live.length) throw new Error('The host left before the game began.');
      game.online(room);
    }
    if (room?.role === 'guest') {
      // the host's answer opens the game
      if (!game.co?.started) {
        ui.load(1, 'Waiting for the host to begin');
        $('#retry').textContent = 'Leave';
        $('#retry').hidden = false;
        $('#retry').onclick = () => {
          ui.show('#load', false);
          game.title();
        };
      }
      return;
    }
    if (mode === 'harbor' && !game.worlds.harbor) await progress(0.94, 'Rowing out to Blackwater');
    if (house && !game.worlds.house) await progress(0.94, 'Walking up to the house');
    await lord;
    const buildHarbor = mode === 'harbor' && !game.worlds.harbor ? meter?.time('harborSetupMs') : null;
    if (resume) game.load(mode);
    else game.start(mode);
    buildHarbor?.();
    if (!game.cold) ui.show('#load', false);
  } catch (error) {
    console.error(error);
    room?.close();
    net.show = false;
    ui.load(0, /^The host/.test(error.message) ? error.message : /character file/.test(error.message) ? 'The download was interrupted. Check your connection and try again.' : 'Unable to start. This game needs WebGL 2: turn on graphics acceleration in your browser settings.');
    $('#retry').hidden = false;
    $('#retry').onclick = () => location.reload();
  }
}

let last;
const running = () => !game.cold && (game.mode === 'play' || Boolean(game.co?.live()));
function loop(now) {
  requestAnimationFrame(loop);
  frame(now, true);
}
// A hidden tab gets no animation frames, but other players may be relying on this one.
const ticker = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),50)'], { type: 'text/javascript' })));
ticker.onmessage = () => document.hidden && game?.co && frame(performance.now(), false);
function frame(now, draw) {
  const ms = last === undefined ? 16 : Math.max(0, now - last);
  last = now;
  if (game.manual || !running()) {
    if (meter && draw) meter.pause();
    return;
  }
  const gfx = game.g;
  // Subdivide slow frames so input windows and collisions survive frame drops.
  let remaining = Math.min(0.1, ms / 1000);
  while (remaining > 0 && running()) {
    const dt = Math.min(remaining, 1 / 30);
    game.step(dt);
    remaining -= dt;
  }
  if (!draw) return;
  charUni.uT.value = game.t;
  gfx.render();
  meter?.frame(now, game, !document.hidden);
  gfx.perf(ms);
}

// Let the title screen draw first.
setTimeout(download, 600);
