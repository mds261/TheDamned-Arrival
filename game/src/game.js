import { dawnDistrict, districtKill, districtTick, districtUse, resetDistrict, stage, hungry, dressing, wounded, inCrypt } from './district.js';
import * as THREE from 'three';
import { changeMap, claim, mapOf, rain } from './maps.js';
import { blackwater, harborWave, omen, DAY, TEMPER, reach } from './blackwater.js';
import { V, clamp, lerp, damp, dampAng, turnTo, angDiff, rand, pick, dist2, smooth, noise2 } from './util.js';
import { pad, label } from './gamepad.js';
import { U, flat } from './gfx.js';
import { Character, LADDER, makeAxe, makeGun, makeCleaver } from './characters.js';
import { Foe, Ally, Npc } from './entities.js';
import { UI, cost } from './ui.js';
import { ITEMS, UPGRADES, LOOT, FORCED, BUILD, SPAWNS, GUNS, DIFFICULTY, nightWave, fieldCrowd } from './data.js';
import { backRig, sling, seat, holster } from './rig.js';
import { Horde } from './horde.js';
import { powers } from './powers.js';
import { orders } from './orders.js';
import { makePickup } from './pickups.js';
import { Hazards } from './hazards.js';
import { Coop } from './coop.js';
import { ROLL_TIME, finisher, dodgeKind, dodgeSpeed, drive, heading, rollAngle, steer, travel } from './motion.js';
import { Wounds } from './wounds.js';
import { arsenal, BLADES } from './arsenal.js';
import { film } from './film.js';
import { hunters, HUNTERS, whoIs, struck } from './hunters.js';
import { keyboard } from './keyboard.js';
import { translate } from './keys.js';
import { Breakables } from './breakables.js';
import { Chat } from './chat.js';
import { story } from './story.js';
import { arrival } from './arrival.js';
import { trackerTick } from './tactics.js';
import { voice } from './voice.js';
import { ascended, GIFTS } from './ascend.js';
import { direct } from './staging.js';
import { NestField } from './nests.js';
import { ThreatDirector } from './director.js';
import { checkpoint, storeCheckpoint, write } from './checkpoints.js';
import { makeWorld, normalizeWorld } from './state.js';
const $ = (s) => document.querySelector(s),
  _a = V(),
  _b = V(),
  _c = V(),
  _d = V(),
  PI = Math.PI,
  C3 = (a) => new THREE.Color(a);
const fresh = (who = 'hunter') => ({
  who,
  world: makeWorld(),
  mode: 'story',
  inv: { shells: 6, medkit: 1, cloth: 1 },
  stash: {},
  sk: {},
  up: {},
  xp: 0,
  lvl: 1,
  pts: 0,
  nights: 0,
  night: false,
  time: 600,
  home: false,
  crossed: false,
  gen: false,
  mara: false,
  cole: false,
  church: false,
  boss: false,
  sacs: [],
  opened: [],
  dead: [],
  notes: [],
  segs: null,
  slots: null,
  kills: 0,
  silent: 0,
  t: 0,
  mag: { shotgun: 6, carbine: 0, crossbow: 1 },
  shotgun: true,
  axes: true,
  carbine: false,
  crossbow: false,
  cleaver: false,
  blade: 'axes',
  thr: 'purge',
  fury: 0,
  seals: [],
  matron: false,
  hangman: false,
  fallen: false,
  nk: 0,
  tonic: 0,
  talk: '',
  seen: {},
  hp: HUNTERS[who].hp,
  // each hunter sets out with their own weapons, and finds the others' on the way
  ...(who === 'mara'
    ? { shotgun: false, carbine: true, mag: { shotgun: 0, carbine: 20, crossbow: 1 }, inv: { rounds: 20, medkit: 1, cloth: 1 } }
    : who === 'cole'
      ? { axes: false, blade: 'cleaver' }
      : {})
});
const S_notes = (G) => G.S.notes || [];
const TRAIL = { steel: new THREE.Color(0.3, 0.35, 0.4), rage: new THREE.Color(2.2, 0.3, 0.06), violet: new THREE.Color(0.55, 0.2, 1.5) };
const LIGHT = {
  dusk: {
    fog: 0x485660,
    den: 0.0162,
    top: 0x172630,
    hor: 0x936658,
    gl: 1.14,
    fire: 1.83,
    hemi: 1.2,
    hc: 0x9bb6c6,
    gc: 0x45352c,
    sun: 2.7,
    sc: 0xffc798,
    exp: 1.19,
    env: 0.76
  },
  late: {
    fog: 0x394b54,
    den: 0.02,
    top: 0x0c1216,
    hor: 0x32444c,
    gl: 0.64,
    fire: 1.28,
    hemi: 0.82,
    hc: 0x7490a0,
    gc: 0x1a1816,
    sun: 1.18,
    sc: 0x92a8b6,
    exp: 1.16,
    env: 0.52
  },
  night: {
    fog: 0x2f4956,
    den: 0.027,
    top: 0x05080b,
    hor: 0x101a21,
    gl: 0.2,
    fire: 1.55,
    hemi: 0.84,
    hc: 0x86b0bf,
    gc: 0x121014,
    sun: 0.86,
    sc: 0x9cc2d0,
    exp: 1.38,
    env: 0.32
  },
  dawn: {
    fog: 0x8d8377,
    den: 0.0082,
    top: 0x4c5358,
    hor: 0xb5a184,
    gl: 1.9,
    fire: 0.3,
    hemi: 2.5,
    hc: 0xd0c4b4,
    gc: 0x4a4038,
    sun: 4.4,
    sc: 0xffd2a0,
    exp: 1.4,
    env: 1.25
  },
  metro: { fog: 0x1a1e1a, den: 0.018, hemi: 0.55, hc: 0xa0a490, gc: 0x2c2a24, sun: 0, exp: 1.38, env: 0.26 },
  church: { fog: 0x412836, den: 0.014, hemi: 1.02, hc: 0xb5acbd, gc: 0x322c26, sun: 0, exp: 1.34, env: 0.46 },
  shop: { fog: 0x323c44, den: 0.013, hemi: 0.82, hc: 0xa0a8a0, gc: 0x2c2a26, sun: 0.0, exp: 1.34, env: 0.38 }
};
export class Game {
  constructor(gfx, world, audio, opt) {
    Object.assign(this, {
      g: gfx,
      W: world,
      a: audio,
      opt,
      foes: [],
      allies: [],
      prompts: [],
      keys: {},
      yaw: PI / 2,
      pitch: -0.05,
      shake: 0,
      ts: 1,
      slow: 0,
      hitT: 0,
      senseT: 0,
      senseC: 0,
      mode: 'menu',
      t: 0,
      picks: [],
      bombs: [],
      obj: { t: '' },
      holdT: 0,
      cur: {},
      ft: 0,
      S: fresh()
    });
    this.ui = new UI(this);
    const s = this.g.scene;
    this.worlds = { [world.id]: world };
    rain(gfx, world);
    // the height under one boot; bodies near enough to see ask for it
    this.ground = (x, z, y) => this.W.floor(x, z, y, 0.05);
    const c = new Character('hero');
    c.live = true;
    c.ground = this.ground;
    s.add(c.root);
    this.bodies = { hunter: c };
    this.wards = [];
    this.P = {
      k: 'hunter',
      c,
      p: V(-160, 0, 2),
      v: V(),
      yaw: PI / 2,
      hp: 100,
      max: 100,
      st: 100,
      stMax: 100,
      aim: 0,
      crouch: 0,
      spread: 0,
      mag: this.S.mag,
      gun: 'shotgun',
      sp: 0,
      vy: 0,
      inv: 0,
      hurt: (d, e, un) => this.hurtP(d, e, un)
    };
    this.axes = ['L', 'R'].map((x, i) => {
      const h = makeAxe(),
        b = makeAxe();
      h.position.set(i ? -0.005 : 0.005, -0.088, 0.0);
      c.b['hand' + x].add(h);
      holster(c.b, b, i, HUNTERS.hunter.fit);
      return { h, b };
    });
    this.guns = Object.fromEntries(Object.keys(GUNS).map((k) => [k, makeGun(k)]));
    this.cleaver = { h: makeCleaver(), b: makeCleaver() };
    this.cleaver.h.position.set(-0.005, -0.088, 0.0);
    c.b.handR.add(this.cleaver.h);
    this.back = backRig();
    c.b.chest.add(this.back);
    seat(this.back, HUNTERS.hunter.fit);
    sling(this.back, this.cleaver.b, { u: -0.15, v: 0.03, lift: 0.014, a: 0.36 });
    this.haz = new Hazards(this);
    this.gore = new Wounds(this);
    this.horde = new Horde(this);
    this.seals = [];
    this.finds = [];
    this.g.onBlood = (p, dir, n) => this.gore.spray(p, dir, n > 25 ? 3 : 1);
    this.allies = [new Ally(this, 'mara', 128.5, -3), new Ally(this, 'cole', -45.6, -24)];
    claim(gfx, world, () => {
      this.nests = new NestField(gfx, world, world.nestSites);
      this.props = new Breakables(this, world.places);
    });
    this.chat = new Chat(this);
    this.director = new ThreatDirector(this);
    this.input();
    claim(gfx, world, () => {
      this.setStage();
      this.slotMeshes();
    });
    this.ines = new Npc(this, 'ines', -12.3, 81.5, -PI / 2); // on the radio wherever the line is held, so no map owns her
    this.sentT = 0;
    this.beam = new THREE.Mesh(
      new THREE.SphereGeometry(1, 40, 28),
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: 2,
        blending: 2,
        uniforms: { opacity: { value: 0 }, uT: { value: 0 } },
        vertexShader:
          'varying vec3 n,w,o; void main(){ o=position; vec4 q=modelMatrix*vec4(position,1.); w=q.xyz; n=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*q; }',
        fragmentShader: `uniform float opacity,uT; varying vec3 n,w,o;
          float h(vec3 p){ return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5); }
          float ns(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
          void main(){ float f=pow(1.-abs(dot(normalize(n),normalize(cameraPosition-w))),2.6); float k=ns(o*5.+uT*2.)*.6+ns(o*13.-uT*3.)*.4; float v=pow(1.-abs(k-.5)*2.,7.); gl_FragColor=vec4(vec3(.62,.24,2.1)*(f*1.7+v*(.25+f)*1.3)*opacity,1.); }`
      })
    );

    this.beam.visible = false;
    s.add(this.beam);
    this.purL = gfx.light(V(), 0x8a4cff, 160, 24, 0);
    this.purL.on = false;
    this.muz = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.07, 1),
      new THREE.MeshBasicMaterial({ color: C3(0xffb050).multiplyScalar(1.6), transparent: true, blending: 2 })
    );
    this.muz.visible = false;
    s.add(this.muz);
    this.applyLight(1);
  }
  /* ---------- input ---------- */
  input() {
    const canvas = this.g.r.domElement;
    addEventListener('keydown', (event) => {
      if (this.mode === 'menu' || this.mode === 'cine' || this.mode === 'dead' || this.mode === 'end') return;
      const k = translate(event.code);
      if (this.mode === 'play' && !event.ctrlKey && !event.metaKey && (k || event.code === 'Tab' || event.code === 'Slash')) event.preventDefault();
      if (event.repeat) return;
      if (this.movie) return this.skipFilm();
      if (this.mode === 'bag' && k === 'Tab') event.preventDefault();
      if (this.mode === 'play') this.keys[k] = 1;
      this.key(k);
    });
    addEventListener('keyup', (event) => {
      const k = translate(event.code);
      this.keys[k] = 0;
      this.keyUp(k);
    });
    addEventListener('blur', () => {
      if (this.mode === 'play' && !this.P.dead) this.pause();
    });
    addEventListener('mousemove', (event) => {
      if (this.mode !== 'play' || !(document.pointerLockElement || this.drag)) return;
      const speed = 0.0021 * this.opt.sens * (this.P.aim > 0.5 && !GUNS[this.P.gun].power ? 0.6 : 1);
      this.yaw -= clamp(event.movementX, -160, 160) * speed;
      this.pitch = clamp(
        this.pitch - clamp(event.movementY, -160, 160) * speed * (this.opt.inv ? -1 : 1),
        -1.15,
        1
      );
    });
    canvas.addEventListener('mousedown', (event) => {
      if (this.mode !== 'play' || this.P.dead) return;
      if (!document.pointerLockElement) this.lock();
      if (this.movie) return this.skipFilm();
      if (event.button === 1) {
        event.preventDefault();
        return this.rage();
      }
      if (event.button === 2) this.rd = true;
      if (event.button !== 0) return;
      this.press();
    });
    addEventListener('mouseup', (event) => {
      if (event.button === 0) {
        this.letGo();
      }
      if (event.button === 2) this.rd = false;
    });
    addEventListener('contextmenu', (event) => event.preventDefault());
    addEventListener('wheel', (event) => {
      if (this.mode === 'play' && !this.movie && Math.abs(event.deltaY) > 5) this.cycleGun(event.deltaY > 0 ? 1 : -1);
    });
    document.addEventListener('pointerlockerror', () => {
      this.drag = !document.pointerLockElement;
    });
    document.addEventListener('pointerlockchange', () => {
      if (document.pointerLockElement && this.mode !== 'play') document.exitPointerLock();
      else if (document.pointerLockElement) this.drag = false;
      else if (this.mode === 'play' && !this.P.dead && !this.drag) this.pause();
    });
  }
  // attack or fire: a short press is a light blow, a long one a heavy blow
  press() {
    this.md = true;
    this.mdT = 0;
    this.aimClick = !this.S.house && (this.rd || this.P.aim > 0.5 || Boolean(GUNS[this.P.gun].power));
    if (this.aimClick) this.shotBuffer = 0.2;
  }
  letGo() {
    if (this.md && this.mode === 'play' && !this.aimClick && this.mdT < 0.32) this.swing('light');
    this.md = false;
  }
  async lock() {
    if (pad.on || document.pointerLockElement || this.mode !== 'play') return;
    try {
      await this.g.r.domElement.requestPointerLock();
    } catch {
      this.drag = true;
    }
  }
  clearInput() {
    this.keys = {};
    this.md = this.rd = this.aimClick = this.aimKey = this.fireKey = false;
    this.shotBuffer = this.holdT = 0;
    this.holdI = this.use = this.fin = null;
    this.P.next = null;
  }
  key(k) {
    const P = this.P,
      S = this.S;
    if (this.mode === 'note') {
      this.ui.show('#note', false);
      this.play();
      return;
    }
    if (this.mode === 'bag') {
      if (k === 'Tab' || k === 'Escape') {
        this.ui.show('#bag', false);
        this.play();
      }
      return;
    }
    if (this.mode === 'pause') {
      if (k === 'Escape' || k === 'KeyP') $('#pRes').click();
      return;
    }
    if (this.mode === 'journal') {
      if (k === 'KeyM' || k === 'Escape') {
        this.ui.show('#journal', false);
        this.play();
      }
      return;
    }
    if (this.mode !== 'play' || P.dead) return;
    if (this.orderKey(k)) return;
    if (k === 'KeyM') {
      this.mode = 'journal';
      this.free();
      this.ui.journal();
      this.ui.show('#journal');
      $('#journal .box').scrollTop = 0;
      return;
    }
    if (k === 'Escape' || k === 'KeyP') {
      this.pause();
      return;
    }
    if (k === 'Tab') {
      this.mode = 'bag';
      this.free();
      this.ui.bag();
      this.ui.show('#bag');
      $('#bag .box').scrollTop = 0;
      return;
    }
    if (k === 'Chat') return this.chat.open();
    if (k === 'KeyC') P.wantC = !P.wantC;
    if (k === 'KeyT') {
      P.torch = !P.torch;
      this.a.play('ui');
    }
    if (k === 'KeyR') this.soon('reload');
    if (k === 'Digit1') this.soon('swap', 'shotgun');
    if (k === 'Digit2') this.soon('swap', 'carbine');
    if (k === 'Digit3') this.soon('swap', 'crossbow');
    if (k === 'Digit4') this.swapBlade();
    if (k === 'Digit5') this.swapThrown();
    if (k === 'KeyY') this.rage();
    if (k === 'KeyH') this.soon('heal');
    if (k === 'KeyG') this.soon('throwP');
    if (k === 'KeyX') this.sense();
    if (k === 'KeyN') this.bloodGift();
    if (k === 'Space') this.dodge();
    if (k === 'KeyQ') this.parry();
    if (this.keyDown(k)) return;
    if (k === 'KeyV') this.swing('heavy');
    if (k === 'KeyF' && this.fin) this.fin();
    if (k === 'KeyE' && this.use) this.use();
    if (k === 'KeyZ') this.openOrders();
  }
  free() {
    this.clearInput();
    if (document.pointerLockElement) document.exitPointerLock?.();
  }
  play() {
    this.mode = 'play';
    this.ui.show('#journal', false);
    this.ui.show('#hud');
    this.lock();
  }
  pause() {
    this.mode = 'pause';
    this.a.music.duck = 0.35;
    this.free();
    $('#pause .row').hidden = false;
    $('#pause .box').scrollTop = 0;
    $('#pT').textContent = this.co ? 'The night goes on' : 'Paused';
    $('#pCk').hidden = Boolean(this.co?.guest);
    $('#pCk').textContent = this.co ? 'Restart from checkpoint for everyone' : 'Restart from checkpoint';
    $('#pQuit').textContent = this.co ? 'Leave the game' : 'Quit to title';
    $('#pBody').innerHTML = (this.co ? `<p class="invite">Invite code <b>${this.co.room.code}</b></p>` + this.chat.panel() : '') + this.ui.settings() + this.ui.keys();
    this.ui.bindSettings();
    this.ui.bindKeys();
    this.chat.shut();
    this.chat.bind();
    this.ui.show('#pause');
    $('#pRes').focus();
  }
  /* ---------- items ---------- */
  cap() {
    return this.S.up.bag ? 16 : 12;
  }
  used(inv = this.S.inv) {
    let n = 0;
    for (const k in inv) if (k !== 'fuel') n += Math.ceil((inv[k] || 0) / ITEMS[k][1]);
    return n;
  }
  count(k) {
    return this.S.inv[k] || 0;
  }
  atHome() {
    const p = this.P.p;
    return Math.abs(p.x) < 29 && p.z > 54 && p.z < 100;
  }
  nearBench() {
    return dist2(this.P.p, this.W.bench) < 2.6;
  }
  have(k) {
    return this.count(k) + (this.atHome() ? this.S.stash[k] || 0 : 0);
  }
  can(c) {
    return Object.entries(c).every(([k, n]) => this.have(k) >= n);
  }
  room(k) {
    // fuel hangs off the belt, so a full satchel never blocks the story
    if (k === 'fuel') return 8 - this.count(k);
    const st = ITEMS[k][1],
      h = this.count(k),
      fr = this.cap() - this.used();
    return ((st - (h % st)) % st) + fr * st;
  }
  give(k, n, q) {
    // an over-full satchel takes nothing, and must not make the case hold more than it did
    const r = Math.max(0, Math.min(n, this.room(k)));
    if (r > 0) {
      this.S.inv[k] = this.count(k) + r;
      if (!q) this.ui.toast(`+${r} ${ITEMS[k][0]}`);
    }
    return n - r;
  }
  pay(c) {
    for (const k in c) {
      let n = c[k];
      if (this.atHome()) {
        const s = Math.min(n, this.S.stash[k] || 0);
        this.S.stash[k] = (this.S.stash[k] || 0) - s;
        n -= s;
      }
      this.S.inv[k] = this.count(k) - n;
    }
  }
  canCraft(k, n, c) {
    if (!this.can(c)) return false;
    if (this.atHome()) return true;
    const inv = { ...this.S.inv };
    for (const [item, amount] of Object.entries(c)) inv[item] -= amount;
    inv[k] = (inv[k] || 0) + n;
    return this.used(inv) <= this.cap();
  }
  craft(k, n, c) {
    if (!this.canCraft(k, n, c)) return;
    this.pay(c);
    const l = this.give(k, n, 1);
    if (l > 0) this.S.stash[k] = (this.S.stash[k] || 0) + l;
    this.a.play('craft');
  }
  recalc() {
    const P = this.P;
    P.stMax = this.S.sk.lungs ? 140 : 100;
    P.max = this.who().hp + (this.S.lvl - 1) * 4 + (this.S.tonic ? 25 : 0) + (this.S.tn?.heart ? 40 : 0);
  }
  need() {
    return Math.round(90 * Math.pow(this.S.lvl, 1.28));
  }
  xp(n, w) {
    const S = this.S;
    S.xp += n;
    this.ui.toast(`+${n} XP${w ? ' ' + w : ''}`, 'xp');
    while (S.xp >= this.need()) {
      S.xp -= this.need();
      S.lvl++;
      S.pts++;
      this.recalc();
      this.P.hp = Math.min(this.P.max, this.P.hp + 20);
      this.a.play('level');
      this.ui.toast('Level ' + S.lvl + '. Press ' + label('Tab') + ' to spend a skill point', 'xp');
    }
  }
  /* ---------- player ---------- */
  // a press made a moment too early still counts
  later(what, arg) {
    this.want = { what, arg, t: 0.32 };
  }
  // a press made mid-roll, or a medkit or throw mid-swing, waits its turn instead of being lost
  soon(what, arg) {
    const P = this.P;
    if (P.roll > 0 || (P.sw && (what === 'heal' || what === 'throwP'))) return this.later(what, arg);
    this[what](arg);
  }
  retry(dt) {
    const q = this.want;
    if (!q || (q.t -= dt) <= 0) return (this.want = null);
    if (this.busy() || (this.P.sw && (q.what === 'heal' || q.what === 'throwP')) || (q.what === 'swing' && this.P.aim > 0.5) || (q.what === 'parry' && this.P.parT > -0.25)) return;
    this.want = null;
    this[q.what](q.arg);
  }
  busy() {
    const P = this.P;
    return P.lamp || P.roll > 0 || P.tw || P.ex || P.dead || P.down || P.useT > 0 || P.thT > 0;
  }
  axeDmg() {
    const S = this.S;
    return (
      (1 + (S.up.axe1 ? 0.25 : 0) + (S.up.axe2 ? 0.25 : 0)) * (S.sk.edge ? 1.2 : 1) *
      (this.red() ? 1.5 : 1) * (1 + (S.lvl - 1) * 0.03) *
      (S.district?.vault ? 1.15 : 1) * (stage(S) >= 3 ? 1.35 : 1) *
      (1 + this.links() * 0.2) *
      (S.path === 'berserker' && this.P.hp < this.P.max / 2 ? 1.4 : 1)
    );
  }
  gunDmg() {
    return (this.S.district?.vault ? 1.15 : 1) * (this.S.sk.steady ? 1.2 : 1) * (1 + (this.S.lvl - 1) * 0.025) * (this.S.tn?.salt ? 1.2 : 1) * (TEMPER[(this.S.fg?.[this.P.gun] || 0) - 1]?.k || 1);
  }
  noise(r, p = this.P.p) {
    r *= p === this.P.p && this.S.sk.soft ? 0.5 : 1;
    this.director?.noise(r);
    if (this.co?.guest) return this.co.send({ t: 'noise', r, at: p.toArray() });
    for (const e of this.foes) e.hear(p, r);
  }
  spendStamina(amount) {
    if (this.red()) amount *= 0.4;
    if (this.P.st < amount) {
      this.ui.toast('Recover stamina');
      return false;
    }
    this.P.st -= amount;
    return true;
  }
  swing(k) {
    const P = this.P;
    if (P.roll > 0 || P.ex) return this.later('swing', k);
    if (this.busy() || P.aim > 0.5 || P.mist > 0) return;
    const prey = k === 'light' && this.lungeAt();
    if (prey) return this.lunge(prey);
    const A = P.c.act;
    if (A && P.sw) {
      if (A.t >= A.tr.hit[0] - 0.1) P.next = k;
      return;
    }
    const B = this.blade();
    if (!this.spendStamina(B.cost[k === 'heavy' ? 1 : 0] * (k === 'heavy' && this.is('hunter') && !this.red() ? 1.15 : 1))) return;
    P.stD = 0.6;
    if (P.reT > 0) P.reT = 0;
    const n =
      k === 'heavy'
        ? B.heavy
        : B.light[(P.combo = P.comboT > 0 ? ((P.combo || 0) + 1) % B.light.length : 0)];
    P.comboT = 1.3;
    P.c.play(n, {
      speed: (k === 'heavy' ? B.speed[1] * (this.S.up.axe2 ? 1.15 : 1) : B.speed[0]) * (this.red() ? 1.22 : 1) * (1 + this.links() * 0.08)
    });
    P.sw = { n, hit: false, k, A: this.strike() };
    let b = null,
      bs = 4.6;
    const mv = this.wish(_a) ? Math.atan2(_a.x, _a.z) : this.yaw;
    for (const e of this.foes) {
      if (e.dead || !e.vis) continue;
      const d = dist2(P.p, e.p) - e.r;
      if (d > 3.6 || Math.abs(e.p.y - P.p.y) > 2 || !this.W.canReach(P.p, e.p)) continue;
      const an = Math.abs(angDiff(mv, Math.atan2(e.p.x - P.p.x, e.p.z - P.p.z)));
      const s = d + an * 1.3;
      if (an < 1.7 && s < bs) {
        bs = s;
        b = e;
      }
    }
    P.lock = b;
    P.face = b ? null : mv;
    if (k !== 'heavy') this.a.play('swing', P.p);
    this.noise(4.5);
  }
  swingHit() {
    const P = this.P,
      k = P.sw.k,
      B = this.blade(),
      R = B.reach[k === 'heavy' ? 1 : 0],
      third = P.sw.n === 'slash3',
      A = P.sw.A,
      // Countercut: the first axe hit after a parry
      stagger = (this.red() ? 1.5 : 1) * (P.counterT > 0 && B === BLADES.axes ? 1.4 : 1) * (k === 'heavy' && this.is('mara') ? 0.8 : 1);
    let n = 0;
    for (const e of this.foes) {
      if (e.dead || e.air) continue;
      const d = dist2(P.p, e.p) - e.r;
      if (d > R || Math.abs(e.p.y - P.p.y) > 1.8 || !this.W.canReach(P.p, e.p)) continue;
      const an = Math.abs(angDiff(P.yaw, Math.atan2(e.p.x - P.p.x, e.p.z - P.p.z)));
      if (an > (third ? B.wide : B.arc)) continue;
      const dir = V(e.p.x - P.p.x, 0, e.p.z - P.p.z).normalize(),
        D = (k === 'heavy' ? B.dmg[1] : third ? B.dmg[2] : B.dmg[0]) * this.axeDmg();
      e.hurt(D, {
        type: k === 'heavy' ? 'heavy' : 'axe',
        dir,
        poise: (k === 'heavy' ? B.poise[1] * (this.S.up.axe2 ? 1.4 : 1) : B.poise[0]) * stagger,
        big: k === 'heavy' || this.red() || B !== BLADES.axes,
        a: A.id
      });
      if (this.S.up.axe3 && !e.dead) e.burn = Math.max(e.burn, 1.2);
      this.award(k === 'heavy' && this.is('hunter') ? 7 : 4, A);
      n++;
    }
    if (n) {
      if (B === BLADES.axes) P.counterT = 0;
      if (this.red()) {
        const q = Math.min(5, 30 - P.healed, P.max - P.hp);
        P.hp += q;
        P.healed += q;
      }
      if (P.sw.lunge && P.lunges > 0) P.lungeT = 1;
    }
    for (const nest of this.nests?.list || [])
      if (nest.active && !nest.dead && Math.hypot(nest.x - P.p.x, nest.z - P.p.z) < 2.8) {
        this.nests.hurt(nest, k === 'heavy' ? 55 : 24, this);
        n++;
      }
    for (const s of this.W.sacs)
      if (!s.dead && Math.hypot(s.x - P.p.x, s.z - P.p.z) < 2.4) {
        this.hitSac(s, k === 'heavy' ? 9 : 4);
        n++;
      }
    if (this.props.swing(P, R, third ? B.wide : B.arc, k === 'heavy' ? 30 : 14)) n++;
    this.siphon(n);
    if (n) {
      this.hitT = 0.12;
      this.hitKind = 'hit';
      this.stop = (k === 'heavy' ? 0.085 : 0.05) + Math.min(3, n - 1) * 0.012;
      this.shake = Math.max(this.shake, k === 'heavy' ? 0.28 : 0.14);
    } else {
      // nothing there but a wall: the blade says so
      const from = _a.copy(P.p).setY(P.p.y + 1.2),
        to = _b.set(P.p.x + Math.sin(P.yaw) * (R - 0.3), from.y, P.p.z + Math.cos(P.yaw) * (R - 0.3)),
        f = this.W.ray(from, to);
      if (f >= 1) return;
      this.g.sparks(from.lerp(to, f), 9);
      this.a.play('clang', P.p);
      this.shake = Math.max(this.shake, 0.12);
      this.stop = 0.035;
      this.noise(9);
    }
  }
  dodge() {
    const P = this.P;
    if (this.S.house) return; // it would only be another way to run
    if (P.roll > 0 || P.ex) return this.later('dodge');
    if (this.busy()) return;
    const f = this.wish(_a) ? Math.atan2(_a.x, _a.z) : this.yaw;
    const fx = Math.sin(f),
      fz = Math.cos(f);
    let top = 0;
    for (const c of this.W.near(P.p.x + fx * 0.8, P.p.z + fz * 0.8)) {
      if (!c.on || c.thin) continue;
      const [lx, lz] = this.W.loc(c, P.p.x + fx * 0.8, P.p.z + fz * 0.8);
      if (
        Math.abs(lx) < c.hw + 0.15 &&
        Math.abs(lz) < c.hd + 0.15 &&
        c.y1 > P.p.y + 0.4 &&
        c.y0 < P.p.y + 1.2
      )
        top = Math.max(top, c.y1);
    }
    if (top && top - P.p.y < 1.75) {
      const to = V(P.p.x + fx * 1.35, top + 0.02, P.p.z + fz * 1.35),
        q = to.clone();
      this.W.resolve(q, 0.3, 0.1);
      if (q.distanceTo(to) < 0.5) {
        P.tw = { a: P.p.clone(), b: to, t: 0, d: 0.42 + (top - P.p.y) * 0.16, up: 1 };
        P.yaw = f;
        P.sw = null;
        P.c.act = null;
        return;
      }
    }
    if (!this.spendStamina(this.kit('counter') ? 28 : 19)) return;
    const sprint = P.sp > 4.4 && (this.keys.ShiftLeft) ? 1 : 0;
    P.next = null;
    P.stD = 0.7;
    P.roll = 0.001;
    P.rollY = f;
    P.rollK = dodgeKind(angDiff(this.yaw, f), P.guard > 0.5 || P.aim > 0.3, sprint);
    P.rollS = sprint;
    P.yv = P.steadyT = 0;
    if (P.rollK === 'roll') P.yaw = f;
    P.sw = null;
    P.c.act = null;
    P.reT = 0;
    this.a.play('swing', P.p);
    this.noise(5);
  }
  parry() {
    const P = this.P;
    if (P.roll > 0) return this.later('parry');
    if (this.busy() || P.aim > 0.5 || P.parT > -0.25) return;
    P.parT = 0.3;
    P.reT = 0;
    P.sw = P.next = null;
    P.c.play('parry');
  }
  hurtP(d, e, un) {
    const P = this.P;
    if (P.dead || P.down || P.ex || this.god || P.mist > 0 || (this.co && P.inv > 0)) return;
    if (P.tw && P.tw.kill) return;
    if (P.roll > 0 && P.roll < 0.75) {
      if (e && !P.pd) {
        P.pd = 1;
        this.slow = 0.32;
        P.st = Math.min(P.stMax, P.st + 14);
        this.award(10);
        this.ui.toast('Perfect dodge');
      }
      return;
    }
    if (P.parT > 0 && e && !un && e.k !== 'warlord') {
      const A = this.strike();
      this.award(this.is('hunter') ? 14 : 4, A);
      if (this.is('hunter')) P.counterT = 2;
      this.a.play('clang', P.p);
      this.g.sparks(
        _c
          .copy(P.p)
          .setY(P.p.y + 1.3)
          .add(V(Math.sin(P.yaw) * 0.6, 0, Math.cos(P.yaw) * 0.6)),
        24
      );
      if (!e.D.boss) e.poise = 0;
      if (this.kit('counter'))
        for (const f of this.foes)
          if (f !== e && !f.dead && !f.D.boss && dist2(f.p, P.p) < 3.6 && this.W.canReach(P.p, f.p)) f.hurt(4, { type: 'parry', poise: 60, a: A.id });
      e.hurt(4, { type: 'parry', poise: e.D.boss ? 85 : 999, a: A.id });
      this.slow = 0.35;
      this.shake = 0.2;
      P.parT = 0;
      this.xp(4, 'parry');
      return;
    }
    if (e && !un && P.parT <= 0 && P.parT > -0.22) this.ui.toast('Parried too early');
    d *= (this.S.up.coat ? 0.8 : 1) * (DIFFICULTY[this.opt?.diff] || DIFFICULTY.hunter)[1] * (this.red() ? 0.6 : 1);
    if (this.pow('heart')) d *= 0.5;
    if (e && this.ascendedNow()) d *= 0.7;
    d = this.shelter(P.p, d);
    if (this.S.path === 'guardian' && this.inside(P.p)) d *= 0.75;
    const set = e && this.kit('plates') && P.sp < 0.6 && !(P.roll > 0);
    if (set) d *= 0.65;
    if (this.links()) ((P.linkT = 0), this.ui.toast('Chain broken'));
    wounded(this, d, e);
    P.hp -= d;
    P.hurtT = 1;
    this.damageAngle = e ? Math.atan2(e.p.x - P.p.x, e.p.z - P.p.z) : null;
    this.shake = Math.max(this.shake, 0.3);
    this.a.play('hurt');
    this.g.blood(P.c.world('chest'), null, 10);
    if (!P.sw && !P.useT) P.c.play('hit');
    if (e) {
      _a.subVectors(P.p, e.p).setY(0).normalize();
      P.v.addScaledVector(_a, set ? 0 : un ? 7 : 3);
    }
    if (P.useT > 0 && d > 12) {
      P.useT = 0;
      P.c.act = null;
    }
    if (P.hp <= 0) this.die('You fell in the dark.');
  }
  // online, a hunter who falls can be helped up; only losing everyone, or the generator, ends the night
  die(why, all) {
    const P = this.P;
    if (P.dead) return;
    if (!all && this.breathe()) return;
    if (this.co && !all) return this.co.fell(why);
    if (this.co && !this.co.guest) this.co.send({ t: 'over', gen: this.W.gen.hp <= 0 ? 1 : 0 });
    P.dead = true;
    this.endFury();
    P.hp = 0;
    P.fallT = 0;
    this.slow = 0.8;
    this.a.play('hurt');
    this.why = why;
  }
  heal() {
    const P = this.P;
    if (this.busy() || P.sw || !this.count('medkit') || P.hp >= P.max - 1) return;
    P.reT = 0;
    P.useT = 1.15;
    P.useF = () => {
      if (!this.count('medkit')) return;
      this.S.inv.medkit--;
      P.hp = Math.min(P.max, P.hp + dressing(this.S));
      this.a.play('heal');
    };
    P.c.play('use');
    this.a.play('loot');
  }
  throwP() {
    const P = this.P;
    const k = this.thrown();
    if (this.busy() || P.sw || !this.count(k)) return;
    P.reT = 0;
    P.throwing = k;
    this.S.inv[k]--;
    P.c.play('throwIt');
    P.thT = 0.3;
    P.face = this.yaw;
  }
  burnNest(n) {
    if (!n.active || n.dead || !this.count('purge')) return;
    this.S.inv.purge--;
    if (this.co) {
      const m = { t: 'throw', k: 'purge', at: [n.x, 0.1, n.z], v: [0, 0, 0] };
      this.co.send(m);
    }
    this.purge(V(n.x, 1, n.z));
  }
  swap(k) {
    const P = this.P;
    if (k === P.gun || !GUNS[k] || !this.owns(k) || this.busy()) return;
    P.gun = k;
    P.reT = 0;
    this.a.play('reload');
  }
  reload() {
    const P = this.P,
      I = GUNS[P.gun];
    if (this.S.house || I.power || P.sw || P.reT > 0 || P.mag[P.gun] >= I.mag || !this.count(I.ammo) || this.busy()) return;
    P.reT = P.reloadDuration = I.load * (this.S.sk.quick ? 0.6 : 1) * (this.pow('speed') ? 0.6 : 1) * (this.S.tn?.salt ? 0.7 : 1) * (this.red() ? 0.6 : 1) * (this.is('cole') ? 1.15 : 1);
    if (P.gun === 'crossbow') this.a.play('crank', P.p);
  }
  sense() {
    if (this.senseC > 0) return;
    this.senseT = (this.S.sk.hawk ? 10 : 5) + [0, 3, 3, 3, 7][stage(this.S)];
    this.senseC = this.S.path === 'scout' ? 4 : 9;
    this.a.play('sense');
  }
  aimRay(o, d) {
    this.g.cam.getWorldPosition(o);
    this.g.cam.getWorldDirection(d);
  }
  holdGun(B, pitch, low = 0, w = 1) {
    const c = B.c,
      g = B.gun;
    if (!g) return;
    c.root.updateMatrixWorld(true);
    const y = B.yaw - low * 0.7,
      kick = (B.kick = damp(B.kick || 0, 0, 14, this.simDt));
    const S = c.world('armR', _a),
      f = V(Math.sin(y) * Math.cos(pitch), Math.sin(pitch), Math.cos(y) * Math.cos(pitch));
    g.position.copy(S).addScaledVector(f, 0.36 - kick * 0.08);
    g.position.y += (low ? -0.22 : 0.015) - (g.userData.hip || 0);
    const r = V(-Math.cos(B.yaw), 0, Math.sin(B.yaw));
    g.position.addScaledVector(r, (g.userData.hip ? 0.12 : -0.07) - low * 0.12);
    g.rotation.set(-pitch - kick * 0.12, y, 0, 'YXZ');
    g.updateMatrixWorld(true);
    const pole = V(r.x * 0.5, -1, r.z * 0.5),
      R = V(0, -0.05, -0.03).applyMatrix4(g.matrixWorld),
      L = V(0, -0.04, g.userData.fore).applyMatrix4(g.matrixWorld);
    c.ik('R', R, pole, w);
    c.ik('L', L, V(-r.x * 0.4, -1, -r.z * 0.4), w);
  }
  bladeTrails(dt) {
    const P = this.P,
      A = P.c.act,
      B = this.blade(),
      sw = P.sw && A && A.tr.hit && A.t > A.tr.hit[0] - 0.16 && A.t < A.tr.hit[0] + 0.2,
      big = B !== BLADES.axes,
      n = P.sw?.n || '';
    const col = this.red() ? TRAIL.rage : this.S.up.axe3 ? TRAIL.violet : TRAIL.steel;
    this.gore.trail(0, big ? this.cleaver.h : this.axes[1].h, sw && (big || n !== 'slash2'), col, dt);
    this.gore.trail(1, this.axes[0].h, sw && !big && n !== 'slash1', col, dt);
  }
  muzzle(gun, dir) {
    gun.updateMatrixWorld(true);
    const m = V(0, 0.035, gun.userData.muzzle).applyMatrix4(gun.matrixWorld);
    this.muz.position.copy(m);
    this.muz.visible = true;
    this.muz.scale.setScalar(rand(0.7, 1.3));
    this.muT = 0.045;
    this.g.flash.position.copy(m);
    this.g.flash.intensity = 26;
    if (!gun.userData.spin || Math.random() < 0.15) this.g.puff(m, 6, { c: [0.16, 0.15, 0.14], a: 0.3, dir, sp: 2, s: 0.08, life: 0.6, g: -1, grow: 0.8 });
    this.g.puff(m, 5, { c: [2.4, 1.1, 0.3], a: 0, dir, sp: 7, s: 0.009, life: 0.1, g: 0, sprd: 0.4 });
    return m;
  }
  fire() {
    const P = this.P,
      sg = P.gun === 'shotgun',
      mini = P.gun === 'minigun',
      train = P.gun === 'carbine' && P.train > 0,
      I = GUNS[P.gun];
    if (P.aim < 0.6 || P.fcd > 0 || P.mist > 0 || this.busy() || P.thT > 0) return;
    if (!I.power && P.mag[P.gun] <= 0 && !train) {
      this.a.play('dry');
      if (this.count(I.ammo)) this.reload();
      this.md = false;
      return;
    }
    if (P.reT > 0) P.reT = 0;
    if (train) P.train--;
    else if (!I.power) P.mag[P.gun]--;
    // the barrels take a moment to come up to speed
    if (mini) P.whirl = this.t - (P.miniT || 0) > 0.4 ? 0 : Math.min(1, (P.whirl || 0) + 0.2);
    P.miniT = this.t;
    P.fcd = train ? 0.34 : mini ? lerp(0.17, I.rate, P.whirl) : I.rate;
    this.a.play(P.gun, P.p);
    const o = V(),
      d = V();
    this.aimRay(o, d);
    if (P.gun === 'flamer') return this.flame(o, d);
    if (P.gun === 'lance') return this.lance(o, d);
    if (!mini || (P.half = !P.half)) this.co?.send({ t: 'shot', id: this.co.id, g: Object.keys(GUNS).indexOf(P.gun), d: d.toArray(), s: train ? 1 : 0 });
    this.horde.aimed(o, d, sg ? 1 : 0.42);
    if (P.gun === 'crossbow') {
      P.kick = 0.5;
      this.shake = Math.max(this.shake, 0.05);
      this.noise(I.noise);
      this.shootBolt(o, d);
      if (this.count('bolts')) this.reload();
      return;
    }
    this.muzzle(this.guns[P.gun], d);
    P.kick = 1;
    // Steady hand: Mara settles the carbine after half a second of aiming
    const calm = this.is('mara') && P.gun === 'carbine' && P.steadyT >= 0.5 ? 0.7 : 1;
    const up = (sg ? 0.06 : mini ? 0.0022 : 0.014) * calm;
    this.pitch = Math.min(1, this.pitch + up);
    this.recoil = (this.recoil || 0) + up * 0.6; // most of it settles by itself
    this.yaw += rand(-0.008, 0.008) * calm;
    this.shake = Math.max(this.shake, sg ? 0.22 : mini ? 0.13 : 0.08);
    const quiet = P.gun === 'carbine' && this.kit('quiet'),
      match = P.gun === 'carbine' && !train && this.kit('match');
    this.noise(I.noise * (quiet ? 0.35 : 1));
    this.gore.scare(P.p, 40);
    this.gore.casing(P.c.world('handR').add(V(0, 0.08, 0)), this.yaw, sg);
    const n = sg ? 9 : match ? 2 : 1,
      hits = new Map(),
      blown = new Map(),
      A = this.strike(),
      sp = (sg ? (this.S.up.choke ? 0.03 : 0.045) : mini ? 0.014 : 0.003) + P.spread * (mini ? 0.02 : 0.06) + (match && !(P.steadyT >= 0.5) ? 0.035 : 0),
      back = o.distanceTo(P.p) - 0.8;
    let line = null;
    for (let i = 0; i < n; i++) {
      // the second pass of a match round goes on along the same line, if it met a body
      if (match && i && !hits.size) break;
      const q = (line = match && i ? line : d
          .clone()
          .add(V(rand(-sp, sp), rand(-sp, sp), rand(-sp, sp)))
          .normalize()),
        L = 70,
        end = o.clone().addScaledVector(q, L);
      let wall = this.W.ray(o.clone().addScaledVector(q, Math.max(0, back)), end) * (L - back) + back;
      if (q.y < 0) {
        const gy = -o.y / q.y;
        if (gy > 0 && gy < wall) wall = gy;
      }
      if (train) {
        const far = this.pierce(o, q, wall, back, hits);
        this.tracer(V(0, 0.035, this.guns.carbine.userData.muzzle).applyMatrix4(this.guns.carbine.matrixWorld), o.clone().addScaledVector(q, far));
        const pr = this.props.ray(o, q, far + 0.3);
        if (pr) blown.set(pr.p, 40);
        if (hits.size) continue;
      }
      let best = wall,
        hit = null,
        head = false;
      for (const e of this.foes) {
        if (e.dead || !e.vis || (match && hits.has(e))) continue;
        const h = struck(e, o, q, back, best);
        if (h) {
          best = h.t;
          hit = e;
          head = h.head;
        }
      }
      let sac = null;
      for (const s of this.W.sacs)
        if (!s.dead) {
          const x = s.x - o.x,
            y = s.y - o.y,
            z = s.z - o.z,
            t = x * q.x + y * q.y + z * q.z;
          if (t > 0 && t < best && x * x + y * y + z * z - t * t < 0.9) {
            best = t;
            hit = null;
            sac = s;
          }
        }
      // the solid part of a barrel stops the shot a little behind its painted side
      const pr = this.props.ray(o, q, hit || sac ? best : best + 0.3);
      if (pr && pr.t > back) {
        blown.set(pr.p, (blown.get(pr.p) || 0) + (sg ? 12 : 31));
        continue;
      }
      const at = o.clone().addScaledVector(q, best);
      if (mini && P.half) this.tracer(V(0, 0.035, 0.8).applyMatrix4(this.guns.minigun.matrixWorld), at);
      if (sac) {
        this.hitSac(sac, sg ? 2.2 : 5);
        this.g.blood(at, q.clone().negate(), 5);
      } else if (hit) {
        const h = hits.get(hit) || { d: 0, head: 0, at };
        const f = sg ? clamp(1.35 - best / 26, 0.25, 1) : match && i ? 0.75 : 1;
        h.d += (sg ? 14 : mini ? 27 : 31) * f * (head ? 2.3 : 1) * (sg && this.S.up.choke ? 1.2 : 1);
        h.head += head ? 1 : 0;
        hits.set(hit, h);
      } else if (best < 69) {
        this.W.ray(o, o.clone().addScaledVector(q, 70));
        if (best > 0.2) this.gore.mark(at, q);
        if (Math.random() < 0.5) this.g.sparks(at, 3);
      }
    }
    for (const [p, dmg] of blown) {
      this.props.hit(p, dmg, 'gun');
      this.hitT = 0.12;
      this.hitKind = 'hit';
    }
    for (const [e, h] of hits) {
      const hd = h.head >= (sg ? 3 : 1),
        close = sg && this.is('cole') && dist2(P.p, e.p) <= 4;
      const barrel = quiet ? (e.hunting || e.st === 'siege' ? 0.8 : 1.8) : match && hd ? 1.35 : 1;
      e.hurt(h.d * barrel * this.gunDmg() * (hd && this.S.path === 'sniper' ? 1.45 : 1), {
        type: 'gun',
        dir: d.clone().setY(0).normalize(),
        at: h.at,
        head: hd,
        poise: h.d * (hd && this.S.sk.deadeye ? 3 : sg ? 0.8 : 0.7) * (close ? 1.3 : 1),
        big: sg || train,
        a: A.id,
        mark: train && hd ? 1 : 0
      });
      if (hd && this.is('mara')) this.award(10, A);
      if (close) this.award(8, A);
      this.hitT = 0.16;
      this.hitKind = e.dead ? 'kill' : hd ? 'head' : 'hit';
    }
    if (sg && [...hits.keys()].some((e) => dist2(P.p, e.p) < 5)) this.stop = Math.max(this.stop, 0.045);
    if (!train) return;
    if (P.train === 1) this.a.play('chime');
    if (!P.train) this.endFury();
  }
  wish(o) {
    if (this.autoW) return Boolean(o.copy(this.autoW));
    if (this.movie || this.P.lamp) return false;
    const K = this.keys;
    let x = (K.KeyD ? 1 : 0) - (K.KeyA ? 1 : 0),
      z = (K.KeyW ? 1 : 0) - (K.KeyS ? 1 : 0);
    if (!x && !z) {
      if (!this.stick) return false;
      x = this.stick.x;
      z = -this.stick.y;
    }
    const s = Math.sin(this.yaw),
      c = Math.cos(this.yaw);
    o.set(s * z - c * x, 0, c * z + s * x).normalize();
    return true;
  }
  player(dt) {
    const P = this.P,
      K = this.keys,
      S = this.S,
      c = P.c,
      W = this.W,
      s = {};
    for (const k of ['fcd', 'linkT', 'comboT', 'stD', 'inv', 'hurtT']) P[k] = Math.max(0, (P[k] || 0) - dt);
    P.parT = (P.parT ?? -1) - dt;
    if (P.stD <= 0) P.st = Math.min(P.stMax, P.st + (stage(this.S) && !hungry(this.S) ? 34 : 27) * dt);
    if (this.md && !this.aimClick && P.aim < 0.5) {
      this.mdT += dt;
      if (this.mdT > 0.32) {
        this.md = 0;
        this.swing('heavy');
      }
    }
    if (P.dead) {
      P.fallT += dt;
      P.v.multiplyScalar(Math.exp(-6 * dt));
      this.place();
      c.update(dt, { dead: 1 });
      this.show(false);
      if (P.fallT > 2.6 && this.mode === 'play') {
        this.mode = 'dead';
        this.free();
        this.ui.show('#hud', false);
        if (this.co?.guest) this.ui.card('The night took you', this.why + ' Waiting for the host to try again.', [['Leave the game', () => this.title()]]);
        else
          this.ui.card('The night took you', this.why, [
            [this.co ? 'Try again together' : 'Return to checkpoint', () => this.load()],
            ['Quit to title', () => this.title()]
          ]);
      }
      return;
    }
    if (P.down) {
      P.v.multiplyScalar(Math.exp(-7 * dt));
      this.move(dt);
      this.place();
      c.update(dt, { down: 1 });
      this.show(false);
      return;
    }
    this.retry(dt);
    const w = this.wish(_d),
      heavy = Boolean(GUNS[P.gun].power),
      // a heavy weapon is always up, except on the run
      aim = !S.house && !(P.mist > 0) && (this.rd || this.shotBuffer > 0 || (heavy && (this.md || !K.ShiftLeft))) && !P.sw && !this.busy();
    P.aim = damp(P.aim, aim ? 1 : 0, 13, dt);
    if (P.aim < 0.01) P.aim = 0;
    P.crouch = damp(P.crouch, P.wantC ? 1 : 0, 10, dt);
    if (P.st >= 20) P.winded = false;
    const run = w && K.ShiftLeft && !S.house && !aim && !P.winded && P.st > 1 && !P.sw && !this.busy();
    if (run) {
      if (!this.pow('speed')) P.st -= 15 * (this.is('cole') ? 1.25 : 1) * (S.tn?.gale ? 0.5 : 1) * dt;
      P.stD = 0.5;
      P.wantC = false;
      if (P.st <= 1) {
        P.stD = 0.85;
        P.winded = true;
      }
    }
    if (P.reT > 0) {
      P.reT -= dt;
      if (P.reT <= 0) {
        const I = GUNS[P.gun],
          n = Math.min(I.one || I.mag - P.mag[P.gun], this.count(I.ammo));
        P.mag[P.gun] += n;
        S.inv[I.ammo] -= n;
        this.a.play('reload');
        if (I.one && P.mag[P.gun] < I.mag && this.count(I.ammo)) this.reload();
      }
    }
    if (P.useT > 0) {
      P.useT -= dt;
      if (P.useT <= 0) {
        P.useT = 0;
        P.useF && P.useF();
      }
    }
    if (P.thT > 0) {
      P.thT -= dt;
      if (P.thT <= 0) {
        P.thT = 0;
        this.launch();
      }
    }
    if (P.tw) {
      const T = P.tw;
      T.t += dt / T.d;
      const t = Math.min(1, T.t),
        e = T.lin ? t : smooth(0, 1, t);
      if (T.up) {
        P.p.x = lerp(T.a.x, T.b.x, smooth(0.45, 1, t));
        P.p.z = lerp(T.a.z, T.b.z, smooth(0.45, 1, t));
        P.p.y = lerp(T.a.y, T.b.y, smooth(0, 0.75, t));
      } else {
        P.p.lerpVectors(T.a, T.b, e);
        if (T.h) P.p.y += Math.sin(t * PI) * T.h;
      }
      s.air = T.kill ? 1 : 0;
      s.crouch = T.up ? 0.8 : 0;
      if (T.climb) s.climb = 1;
      if (T.walk) s.speed = 2.4;
      if (T.lunge) s.speed = 6;
      this.place();
      c.update(dt, s);
      this.show(false);
      if (t >= 1) {
        P.tw = null;
        P.v.set(0, 0, 0);
        P.vy = 0;
        T.done && T.done();
      }
      return;
    }
    if (P.ex) {
      const X = P.ex;
      X.t += dt;
      P.v.set(0, 0, 0);
      if (X.e) {
        X.e.yaw = X.back ? P.yaw : P.yaw + PI;
      }
      const a = c.act;
      if (a)
        for (let i = 0; i < 2; i++)
          if (X.n === i && a.t > a.tr.hit[i]) {
            X.n++;
            const at = X.e.c.world(i ? 'neck' : 'chest'),
              dir = V(Math.sin(P.yaw), 0, Math.cos(P.yaw));
            this.a.play('flesh', P.p);
            this.g.blood(at, dir, 40);
            this.shake = 0.3;
            if (i) {
              this.slow = 0.4;
              X.kill();
            }
          }
      if (!a || X.t > 1.9) {
        if (X.n < 2) X.kill();
        X.e.locked = false;
        P.ex = null;
      }
      this.place();
      c.update(dt, {});
      this.show(false);
      return;
    }
    if (P.roll > 0) {
      const step = P.rollK === 'step',
        on = this.wish(_d) && Math.abs(angDiff(P.rollY, Math.atan2(_d.x, _d.z))) < 1,
        // a dodge that leads into a run lands at a run, and any other lands almost still
        q = (r) => dodgeSpeed(r, P.rollK, on ? (step ? 3 : P.rollS && K.ShiftLeft ? 5.2 : 3.7) : step ? 0 : 1.2, P.rollS),
        r0 = P.roll,
        r = (P.roll = Math.min(1, P.roll + dt / ROLL_TIME)),
        v = (q(r0) + 4 * q((r0 + r) / 2) + q(r)) / 6;
      P.v.set(Math.sin(P.rollY) * v, 0, Math.cos(P.rollY) * v);
      if (step) {
        P.yaw = dampAng(P.yaw, this.yaw, 20, dt);
        s.hop = r;
        s.guard = 1;
        s.rel = angDiff(P.yaw, P.rollY);
      } else {
        s.roll = r;
        s.rollA = rollAngle(r);
      }
      this.move(dt);
      if (r >= 1) {
        P.roll = 0;
        P.pd = 0;
        s.roll = 0;
        s.hop = 0;
        s.rollA = 0;
        s.speed = P.sp;
        const e = q(1);
        P.v.set(Math.sin(P.rollY) * e, 0, Math.cos(P.rollY) * e);
      }
      this.place();
      c.update(dt, s);
      this.show(false);
      return;
    }
    let sp = this.autoW ? 1.5 : run ? (this.kit('plates') ? 5.5 : 6.1) : heavy ? 3.4 : aim ? 1.9 : P.crouch > 0.5 ? 2.1 : S.house ? 2.4 : 3.7;
    if (this.stick && !run && !this.autoW) sp *= clamp(this.stick.m, 0.3, 1);
    if (this.red()) sp *= 1.12;
    if (this.pow('speed')) sp *= 1.38;
    if (P.mist > 0) sp *= 1.5;
    if (S.tn?.gale && run) sp *= 1.12;
    if (S.map && W.wet(P.p)) sp *= 0.82;
    if (P.useT > 0) sp = 1.4;
    let e = 0;
    if (P.sw) {
      P.yv = 0;
      const A = c.act;
      if (!A || A.n !== P.sw.n) {
        P.sw = null;
        if (P.next) {
          const n = P.next;
          P.next = null;
          this.swing(n);
        }
      } else {
        const h = A.tr.hit[0];
        if (P.lock && !P.lock.dead)
          P.yaw = turnTo(P.yaw, Math.atan2(P.lock.p.x - P.p.x, P.lock.p.z - P.p.z), 14 * dt);
        else if (P.face != null) P.yaw = turnTo(P.yaw, P.face, 14 * dt);
        const d = P.lock ? dist2(P.p, P.lock.p) - P.lock.r : 9,
          q = A.t < h + 0.03 && d > 0.75 ? A.tr.push * (P.lock ? clamp(d / 1.5, 0.4, 1.7) : 0.5) : 0;
        // the feet keep moving a little under a swing, so an attack flows out of a walk and back into it
        const drift = w ? sp * (P.sw.k === 'heavy' ? 0.16 : 0.3) : 0;
        P.v.x = damp(P.v.x, Math.sin(P.yaw) * q + _d.x * drift, 16, dt);
        P.v.z = damp(P.v.z, Math.cos(P.yaw) * q + _d.z * drift, 16, dt);
        // a heavy blow is heard as it falls, not while it is still being raised
        if (P.sw.k === 'heavy' && !P.sw.heard && A.t >= h - 0.15) {
          P.sw.heard = true;
          this.a.play('swing', P.p);
        }
        if (!P.sw.hit && A.t >= h) {
          P.sw.hit = true;
          this.swingHit();
        }
        if (P.next && A.t > h + 0.13) {
          const n = P.next;
          P.next = null;
          P.sw = null;
          this.swing(n);
        } else if (w && !P.next && A.t > h + (P.sw.k === 'heavy' ? 0.26 : 0.19)) {
          // the blow has landed: walking or running takes over from the follow-through
          P.sw = null;
          c.act = null;
        }
      }
    }
    if (!P.sw) {
      if (P.aim > 0.3 || P.thT > 0) {
        P.yaw = dampAng(P.yaw, this.yaw, 18, dt);
        P.yv = 0;
        travel(P, w && _d, sp, 0, dt);
      } else if (w) {
        // the turn eases in and out, and a sharp one brakes before it drives off
        e = steer(P, Math.atan2(_d.x, _d.z), dt);
        travel(P, _d, sp, e, dt);
      } else {
        travel(P, null, 0, 0, dt);
      }
      if (!w && P.aim <= 0.3 && !(P.thT > 0)) P.yaw += (P.yv = damp(P.yv || 0, 0, 14, dt)) * dt;
    }
    this.move(dt);
    P.spread = damp(P.spread, 0.05 + Math.min(1, P.sp / 4) * 0.5 + (P.crouch > 0.5 ? -0.04 : 0), 7, dt);
    P.hid =
      P.crouch > 0.6 && W.inTall(P.p.x, P.p.z) && !this.foes.some((e) => e.hunting && !e.dead && e.dist < 5);
    s.speed = P.sp;
    s.rel = heading(P.yaw, P.v);
    const still = !P.sw && P.aim < 0.3 && !this.movie;
    // braking and pivoting follow what the body is really doing, so a new move ends them at once
    s.brake = still && !w ? smooth(0.5, 3.4, P.sp) : 0;
    s.pivot = still && w ? -Math.sign(e) * (1 - drive(e)) * smooth(0.6, 2.4, P.sp) : 0;
    const near = this.foes.some((q) => q.hunting && !q.dead && q.dist < 11);
    P.guard = damp(P.guard || 0, (near || this.siege) && !this.movie ? 1 : 0, near ? 5 : 1.6, dt);
    s.guard = P.guard;
    s.tired = 1 - smooth(12, 45, P.st);
    s.hurt = 1 - smooth(0.18, 0.42, P.hp / P.max);
    s.crouch = P.crouch;
    s.aim = P.aim > 0.3 ? 1 : 0;
    s.pitch = this.pitch;
    s.look = angDiff(P.yaw, this.yaw) * 0.5;
    if (this.kneel) s.down = 1;
    this.place();
    c.update(dt, s);
    if (c.step) {
      this.a.play('step', P.p);
      this.noise(P.crouch > 0.5 ? 1.3 : run ? 10 : 4.4);
      if (this.W.indoors(P.p.x, P.p.z) < 0)
        this.g.puff(_a.copy(P.p).setY(P.p.y + 0.04), 3, {
          c: [0.1, 0.11, 0.12],
          a: 0.2,
          sp: 0.9,
          up: 1,
          s: 0.02,
          life: 0.3
        });
    }
    this.place();
    this.show(P.aim > 0.05);
  }
  move(dt) {
    const P = this.P,
      W = this.W,
      ox = P.p.x,
      oz = P.p.z;
    P.p.x += P.v.x * dt;
    P.p.z += P.v.z * dt;
    for (const e of this.foes)
      if (!e.dead && !e.air) {
        const dx = P.p.x - e.p.x,
          dz = P.p.z - e.p.z,
          d = Math.hypot(dx, dz),
          m = e.r + 0.3;
        if (d < m && d > 0.01 && Math.abs(e.p.y - P.p.y) < 1.5) {
          P.p.x += (dx / d) * (m - d) * 0.6;
          P.p.z += (dz / d) * (m - d) * 0.6;
        }
      }
    const wx = P.p.x,
      wz = P.p.z;
    W.resolve(P.p, 0.32);
    P.p.x = clamp(P.p.x, -180, 133);
    // a wall takes the speed that was going into it, so neither the legs nor the camera run on
    const bx = P.p.x - wx,
      bz = P.p.z - wz,
      b = Math.hypot(bx, bz);
    if (b > 1e-4) {
      const into = (P.v.x * bx + P.v.z * bz) / b;
      if (into < 0) {
        P.v.x -= (into * bx) / b;
        P.v.z -= (into * bz) / b;
      }
    }
    const f = W.floor(P.p.x, P.p.z, P.p.y);
    if (P.p.y > f + 0.03) {
      P.vy += 20 * dt;
      P.p.y = Math.max(f, P.p.y - P.vy * dt);
      if (P.p.y === f) {
        if (P.vy > 13) this.hurtP((P.vy - 12) * 12, null);
        if (P.vy > 5) {
          this.a.play('heavy', P.p);
          this.noise(7);
        }
        P.vy = 0;
      }
    } else {
      P.vy = 0;
      P.p.y = damp(P.p.y, f, 16, dt);
    }
    P.sp = Math.hypot(P.p.x - ox, P.p.z - oz) / Math.max(dt, 0.001);
  }
  place() {
    const P = this.P;
    P.c.root.position.copy(P.p);
    P.c.root.rotation.y = P.yaw;
  }
  show(aim) {
    const P = this.P,
      s = this.g.scene;
    const big = this.bigBlade();
    this.axes.forEach((a) => {
      a.h.visible = !aim && !big && !this.movie && !P.tw?.climb;
      a.b.visible = !a.h.visible && this.S.axes !== false;
    });
    this.cleaver.h.visible = !aim && big && !this.movie && !P.tw?.climb;
    this.cleaver.b.visible = this.ownsBig() && !this.cleaver.h.visible;
    this.guns.crossbow.userData.bolt.visible = P.mag.crossbow > 0;
    P.c.gripL = P.c.gripR = this.movie ? 0 : 1;
    for (const k in this.guns) {
      const g = this.guns[k];
      g.visible = this.owns(k);
      if (aim && k === P.gun) {
        if (g.parent !== s) s.add(g);
        P.gunM = g;
      } else if (GUNS[k].power) g.removeFromParent();
      else if (g.parent !== this.back) sling(this.back, g, GUNS[k].hold);
    }
    if (big && P.sw && !aim) {
      // the off hand follows the grip of the long blade
      P.c.root.updateMatrixWorld(true);
      const h = V(0, 0, -0.13).applyMatrix4(this.cleaver.h.matrixWorld);
      P.c.ik('L', h, V(Math.cos(P.yaw) * 0.5, -1, -Math.sin(P.yaw) * 0.5), 0.9);
    }
    if (aim)
      this.holdGun(
        {
          c: P.c,
          gun: this.guns[P.gun],
          yaw: P.yaw,
          get kick() {
            return P.kick;
          },
          set kick(v) {
            P.kick = v;
          }
        },
        lerp(this.pitch - 0.7, this.pitch, smooth(0.05, 0.7, P.aim)) - (P.reDip = damp(P.reDip || 0, P.reT > 0 ? 0.25 : 0, 12, this.simDt || 0.016)),
        (1 - smooth(0.05, 0.7, P.aim)) * 0.8,
        smooth(0.02, 0.8, P.aim)
      );
  }
  launch() {
    const P = this.P,
      d = V();
    this.g.cam.getWorldDirection(d);
    const k = P.throwing === 'bottle' ? 'bottle' : 'purge',
      from = P.c.world('handR').clone(),
      v = d.multiplyScalar(15).add(V(0, 3.2, 0)),
      big = Boolean(this.S.up.flask);
    this.co?.send({ t: 'throw', k, at: from.toArray(), v: v.toArray(), big: big ? 1 : 0 });
    this.toss(k, from, v, { big, by: this.co?.id || 0 });
  }
  toss(k, p, v, o = {}) {
    if (k === 'bottle') {
      this.a.play('swing', p);
      this.haz.shot('bottle', p, v, { g: 15, ...o });
      return;
    }
    const m = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.085, 1),
        new THREE.MeshBasicMaterial({ color: C3(0x9a5cff).multiplyScalar(4) })
      );
    m.position.copy(p);
    this.g.scene.add(m);
    this.bombs.push({ m, v: v.clone(), t: 0, by: o.by });
    this.a.play('fuse', p);
  }
  purge(p, by) {
    this.a.play('purge', p);
    this.shake = 0.5;
    this.beam.visible = true;
    this.beam.position.copy(p);
    this.beamT = 1;
    this.g.shockwave(p, 0x8a4cff);
    this.g.decal(p.x, p.z, 1.5, 2, p.y);
    if (this.S.house) this.scorch(p);
    this.gore.scare(p, 50);
    this.purL.p.copy(p).y += 0.8;
    this.purL.on = true;
    this.g.puff(p, 70, { c: [2.2, 0.7, 5], a: 0, sp: 11, s: 0.035, life: 0.8, g: 4 });
    this.g.puff(p, 26, { c: [0.3, 0.16, 0.5], a: 0.4, sp: 5, s: 0.3, life: 1.1, g: -1, grow: 0.7 });
    if (this.co?.guest) return;
    this.horde.near(p, 6.5);
    this.props.near(p, 6, 99, 'blast', by);
    this.noise(30, p);
    for (const n of this.nests?.list || [])
      if (n.active && !n.dead && Math.hypot(n.x - p.x, n.z - p.z) < 6) this.nests.hurt(n, 200, this);
    for (const e of this.foes)
      if (!e.dead) {
        const d = e.p.distanceTo(p);
        if (d < 7) {
          e.burn = 3;
          e.hurt(190 * (1 - d / 9) * (e.D.boss ? 1.4 : 1), {
            type: 'purge',
            by,
            dir: V(e.p.x - p.x, 0, e.p.z - p.z).normalize(),
            poise: 160
          });
        }
      }
    for (const s of this.W.sacs)
      if (!s.dead && Math.hypot(s.x - p.x, s.y - p.y, s.z - p.z) < 6) this.hitSac(s, 200);
  }
  hitSac(s, d) {
    if (s.dead) return;
    s.hp -= d;
    s.t = 1;
    if (s.hp <= 0) {
      s.dead = true;
      s.m.visible = false;
      const p = V(s.x, s.y, s.z);
      this.a.play('break', p);
      this.g.blood(p, null, 60);
      this.g.puff(p, 40, { c: [0.35, 0.06, 0.05], a: 0.8, sp: 6, s: 0.12, life: 1 });
      for (let i = 0; i < 4; i++) this.g.decal(s.x + rand(-1.5, 1.5), s.z + rand(-1.5, 1.5), rand(0.8, 1.6));
      this.S.sacs.push(this.W.sacs.indexOf(s));
      const n = this.W.sacs.filter((q) => !q.dead).length;
      if (this.S.church) {
        this.xp(50, 'brood sac');
        if (n) {
          this.ui.say(
            'INES',
            n === 1
              ? 'One left. The walls are screaming, I can hear it from here.'
              : pick([
                  'That is one. Keep burning.',
                  'It felt that. Everything felt that.',
                  'Good. Do not stop moving.'
                ])
          );
          for (let i = 0; i < 3; i++)
            this.addFoe(pick(['thrall', 'thrall', 'ripper']), rand(-5, 5), rand(-146, -138), { hunt: 1 });
        } else this.bossIn();
      }
    }
  }
  /* ---------- world state ---------- */
  inside(p) {
    return Math.abs(p.x) < 20 && p.z > 62 && p.z < 98;
  }
  token(e) {
    let n = 0;
    for (const f of this.foes)
      if (f !== e && !f.dead && (f.callT > 0 || f.spitT > 0 || f.chg || (f.atk && !f.atk.T.structure) || (f.air && !f.air.safe))) n++;
    return n < (this.S.night ? 3 : 2) + (this.co ? this.co.mates.length * 2 : 0);
  }
  // everyone an enemy can strike
  party() {
    return this.co ? [this.P, ...this.co.mates, ...this.allies] : [this.P, ...this.allies];
  }
  // the shadows lamps throw behind whoever stands on the ground
  throwShades() {
    const L = [];
    for (const b of [this.P, ...(this.co?.mates || []), ...this.allies, ...this.foes]) if (b.p && b.c?.root.visible && !b.dead && !b.down && !(b.air > 0) && !(b.c.fall > 0.1)) L.push({ p: b.p, h: b.c.h });
    this.g.shades.update(L, this.g.pool, this.g.cam.position);
  }
  // the closest player still on their feet
  nearest(p) {
    let b = this.P;
    if (this.co) {
      let d = b.dead || b.down ? 1e9 : dist2(p, b.p);
      for (const m of this.co.mates) {
        const q = m.dead || m.down ? 1e9 : dist2(p, m.p);
        if (q < d) ((d = q), (b = m));
      }
    }
    return b;
  }
  addFoe(k, x, z, o = {}) {
    const e = new Foe(this, k, x, z, o);
    if (o.id === 0) e.yaw = Math.PI / 2;
    if (o.hunt) {
      e.relentless = true;
      e.hunting = true;
      e.aw = 1;
      e.st = 'hunt';
    }
    this.foes.push(e);
    return e;
  }
  spawnDay() {
    this.clearFoes();
    if (this.co?.guest) return;
    const S = this.S;
    if (S.house) return; // nobody but him
    const open = S.map && reach(S.hb.open);
    (this.W.spawns || SPAWNS).forEach(([k, x, z, day, feed, area], i) => {
      if (open && !open.has(area)) return;
      if (
        S.dead.includes(i) ||
        day > S.nights ||
        (S.mode === 'hold' && !this.inside(V(x, 0, z)) && i % 3 === 0)
      )
        return;
      if (x < -62 && S.nights > 0 && i % 2) return;
      this.addFoe(k, x, z, { id: i, feed, hpx: 1 + S.nights * 0.08 });
    });
  }
  clearFoes() {
    this.trackRun = { t: 0 };
    this.foes.forEach((e) => e.dispose());
    this.foes = [];
    this.boss = null;
    this.haz.clear();
    this.gore?.clear();
  }
  killed(e, o) {
    const S = this.S,
      guest = this.co?.guest;
    if (!guest) this.co?.killed(e, o);
    const mine = !this.co || (o.by ?? 0) === this.co.id;
    S.kills++;
    districtKill(this, e, o, mine);
    if (S.map) this.earn(e, o, mine);
    if (e.id !== undefined) S.dead.push(e.id);
    if (o.silent && mine) S.silent++;
    this.xp(e.D.xp + (o.silent ? 12 : 0), o.silent ? 'silent' : o.head ? 'headshot' : '');
    this.rollPower(e);
    if (!guest && (!e.wild || this.horde.wave) && (e.st1 === 'siege' || e.st === 'siege' || e.side)) this.siege && this.siege.k++;
    if (mine && !o.ally && (o.type === 'gun' || o.type === 'bolt')) this.award(5, this.atks?.get(o.a));
    if (e.k === 'spitter') this.haz.pool('acid', e.p.x, e.p.z, 1.7, 5, e);
    if (e.k === 'ferryman') return this.tollPaid(e);
    if (e === this.boss) return e.k === 'warlord' ? this.win() : this.bossDown(e);
    const heavy = e.D.armor || e.D.heavy;
    if (Math.random() < (S.night ? 0.2 : 0.26) * (S.sk.forage ? 2 : 1) + (heavy ? 1 : e.D.xp >= 40 ? 0.2 : 0)) {
      const k = pick(['shells', ...(S.carbine ? ['rounds'] : ['shells']), ...(S.crossbow && !S.night ? ['bolts'] : [])]);
      this.drop(e.p, k, (heavy ? { shells: 5, rounds: 16, bolts: 5 } : { shells: 2, rounds: 6, bolts: 3 })[k]);
    }
    if (e.k === 'knight') this.drop(e.p, 'purge', 1);
    if (e.k === 'brute') this.drop(e.p, 'bottle', 1);
  }
  drop(p, k, n) {
    [k, n] = this.ammo(k, n);
    const m = makePickup(k);
    const y = this.S.house ? this.W.floor(p.x, p.z, p.y) : 0;
    m.position.set(p.x + rand(-0.4, 0.4), y + 0.015, p.z + rand(-0.4, 0.4));
    m.rotation.y = rand(6);
    this.g.scene.add(m);
    this.picks.push({ m, k, n, y, t: 90 });
  }
  hitSeg(s, d, e) {
    if (s.broken) return;
    if (s.wire && e) {
      e.slow = 1.2;
      this.g.sparks(V(e.p.x, 1.1, e.p.z), 10);
      e.hurt(14, { type: 'trap', poise: 16 });
    }
    s.hp -= this.shelterFence(s, d * 1.35);
    s.shake = 0.4;
    this.a.play('fence', V(s.x, 1, s.z));
    if (s.hp <= 0) {
      s.hp = 0;
      s.broken = true;
      s.wire = 0;
      this.W.restamp(s.col, false);
      this.a.play('break', V(s.x, 1, s.z));
      this.ui.news('The ' + s.n + ' is down');
      this.shake = 0.3;
      this.g.puff(V(s.x, 1, s.z), 40, { c: [0.3, 0.26, 0.22], a: 0.5, sp: 5, s: 0.1, life: 1 });
    }
  }
  hitGen(d) {
    const G = this.W.gen;
    G.hp -= this.shelter(V(G.x, 0, G.z), d * 0.45, 0.8);
    this.g.sparks(V(G.x, 1.2, G.z), 10);
    this.a.play('clang', V(G.x, 1, G.z));
    if (!this.genW && G.hp < G.max * 0.6) {
      this.genW = 1;
      this.ui.say('INES', 'They are on the generator! Get them off it!');
    }
    if (G.hp <= 0 && !this.P.dead) {
      G.hp = 0;
      this.die('The generator died, and the dark came over the fence.', true);
      this.a.play('break', V(G.x, 1, G.z));
    }
  }
  setGate(o, q) {
    const s = this.W.segs[1];
    if (!s || s.broken) return;
    s.open = o;
    this.W.restamp(s.col, !o);
    if (!q) this.a.play('fence', V(s.x, 1, s.z));
  }
  segCost(s) {
    const discount = this.S.path === 'engineer' ? 1 : 0,
      wire = this.kit('wire') ? 1 : 0;
    return s.broken
      ? [{ wood: 3 - discount, scrap: 2 + wire }, 'Rebuild the ' + s.n]
      : s.hp < s.max * 0.97
        ? [wire ? { wood: 1 - discount, scrap: 1 } : { wood: 1 - discount }, 'Repair the ' + s.n]
        : s.lvl < 3
          ? [{ wood: 4, scrap: 1 }, 'Brace the ' + s.n]
          : null;
  }
  doSeg(s) {
    const c = this.segCost(s);
    if (!c || !this.can(c[0])) return;
    this.pay(c[0]);
    if (this.is('cole') && this.siege && (s.broken || s.hp < s.max * 0.97)) {
      // one award for each stretch of fence, each night
      const done = (this.siege.fixed ||= new Set());
      if (!done.has(s)) this.award(10);
      done.add(s);
    }
    if (!s.broken && s.hp >= s.max * 0.97) this.xp(10, 'built');
    this.checkBuilt();
    const wire = this.kit('wire');
    if (!this.co?.guest) return this.mend(s, wire);
    this.a.play('hammer', V(s.x, 1, s.z));
    this.co.send({ t: 'seg', i: this.W.segs.indexOf(s), w: wire ? 1 : 0 });
  }
  mend(s, wire) {
    if (wire && (s.broken || s.hp < s.max * 0.97)) s.wire = 1;
    this.a.play('hammer', V(s.x, 1, s.z));
    if (s.broken) {
      s.broken = false;
      s.hp = s.max * 0.6;
      if (!s.open) this.W.restamp(s.col, true);
    } else if (s.hp < s.max * 0.97) s.hp = Math.min(s.max, s.hp + s.max * 0.4);
    else {
      s.lvl++;
      s.max += 170;
      s.hp = s.max;
      this.boards(s);
    }
  }
  boards(s) {
    while (s.boards.length) {
      s.g.remove(s.boards.pop());
    }
    const bg = new THREE.Group();
    this.wm ||= new THREE.MeshStandardMaterial({ color: 0x9a8468, roughness: 0.85 });
    for (let l = 0; l < s.lvl; l++)
      for (let i = 0; i < 4; i++) {
        const h = rand(1.8, 2.7),
          m = new THREE.Mesh(
            new THREE.BoxGeometry(l === 1 ? s.L * 0.24 : 0.19, l === 1 ? 0.19 : h, 0.06),
            this.wm
          );
        m.position.set(
          ((i + 0.5 - 2) * s.L) / 4 + rand(-0.5, 0.5),
          l === 1 ? rand(0.7, 1.8) : h / 2,
          0.1 + l * 0.06
        );
        m.rotation.z = rand(-0.45, 0.45);
        m.castShadow = true;
        bg.add(m);
      }
    if (s.lvl) {
      flat(bg);
      s.g.add(bg);
      s.boards.push(bg);
    }
  }
  slotMeshes() {
    const M = (c, m = 0.7) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.45, metalness: m }),
      dk = M(0x232528),
      wd = M(0x8a7458, 0);
    this.ghost = new THREE.MeshBasicMaterial({
      color: 0xe8261a,
      transparent: true,
      opacity: 0.16,
      depthWrite: false
    });
    for (const s of this.W.slots) {
      const g = new THREE.Group(),
        add = (ge, m, x, y, z, rx = 0, rz = 0) => {
          const q = new THREE.Mesh(ge, m);
          q.position.set(x, y, z);
          q.rotation.set(rx, 0, rz);
          q.castShadow = true;
          g.add(q);
          return q;
        };
      if (s.k === 'spikes') {
        for (let i = 0; i < 9; i++) {
          const q = add(
            new THREE.ConeGeometry(0.07, 1.7, 5),
            wd,
            (i - 4) * 0.85,
            0.62,
            0,
            i % 2 ? 0.75 : -0.75
          );
        }
        add(new THREE.CylinderGeometry(0.07, 0.07, 7.4, 6), wd, 0, 0.42, 0, 0, PI / 2);
      } else if (s.k === 'sentry') {
        for (let i = 0; i < 3; i++) {
          const a = i * 2.09;
          add(
            new THREE.CylinderGeometry(0.03, 0.03, 1.2, 6),
            dk,
            Math.sin(a) * 0.3,
            0.5,
            Math.cos(a) * 0.3,
            Math.cos(a) * 0.55,
            -Math.sin(a) * 0.55
          );
        }
        const h = (s.head = new THREE.Group());
        h.position.y = 1.15;
        const q = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.26, 0.5), dk),
          b = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.7, 8), dk);
        b.rotation.x = PI / 2;
        b.position.z = 0.5;
        const l = new THREE.Mesh(
          new THREE.SphereGeometry(0.03, 6, 5),
          new THREE.MeshBasicMaterial({ color: C3(0xff2010).multiplyScalar(4) })
        );
        l.position.set(0.08, 0.1, 0.26);
        h.add(q, b, l);
        g.add(h);
      } else {
        add(new THREE.CylinderGeometry(0.05, 0.07, 2.6, 8), dk, 0, 1.3, 0);
        add(new THREE.BoxGeometry(1.1, 0.5, 0.2), dk, 0, 2.7, 0, 0.2);
        s.em = add(
          new THREE.BoxGeometry(1, 0.4, 0.04),
          new THREE.MeshBasicMaterial({ color: 0x151018 }),
          0,
          2.7,
          0.12,
          0.2
        );
        s.L = this.g.light(V(s.x, 2.2, s.z - 4), 0x7a3cff, 70, 15, 0.06);
        s.L.on = false;
      }
      flat(g, [s.em]);
      g.position.set(s.x, 0, s.z);
      g.rotation.y = s.ry;
      g.visible = false;
      this.g.scene.add(g);
      s.g = g;
      const gh = new THREE.Mesh(
        new THREE.BoxGeometry(s.k === 'spikes' ? 7 : 0.9, s.k === 'uv' ? 2.6 : 1.1, 0.9),
        this.ghost
      );
      gh.position.set(s.x, s.k === 'uv' ? 1.3 : 0.55, s.z);
      gh.rotation.y = s.ry;
      gh.layers.set(1);
      this.g.scene.add(gh);
      s.gh = gh;
    }
  }
  doSlot(s) {
    const c = BUILD[s.k][1];
    if (s.lvl || !this.can(c)) return;
    this.pay(c);
    this.xp(15, 'built');
    this.checkBuilt();
    if (this.co?.guest) this.co.send({ t: 'slot', i: this.W.slots.indexOf(s) });
    this.raise(s);
  }
  raise(s) {
    s.lvl = 1;
    s.hp = 100;
    s.g.visible = true;
    this.a.play('hammer', V(s.x, 1, s.z));
  }
  checkBuilt() {
    this.S.built = (this.S.built || 0) + 1;
  }
  defences(dt) {
    const ours = !this.co?.guest,
      W = this.W,
      on = W.gen.on && W.gen.hp > 0 && !(this.director?.blackoutT > 0),
      P = this.P;
    for (const s of W.slots) {
      s.gh.visible = !s.lvl && dist2(P.p, s) < 14 && !this.S.night && !this.movie;
      if (!s.lvl) continue;
      s.cd -= dt;
      if (s.k === 'spikes') {
        if (ours) for (const e of this.foes)
          if (!e.dead && !e.air && e.k !== 'warlord') {
            const dx = Math.abs(s.ry ? e.p.z - s.z : e.p.x - s.x),
              dz = Math.abs(s.ry ? e.p.x - s.x : e.p.z - s.z);
            if (dx < 3.9 && dz < 0.9 && !(e.spk > this.t)) {
              e.spk = this.t + 1.1;
              e.slow = 1.2;
              e.hurt(24, { type: 'trap', poise: 12 });
              s.hp -= 3.4;
              if (s.hp <= 0) {
                s.lvl = 0;
                s.g.visible = false;
                this.a.play('break', V(s.x, 1, s.z));
                break;
              }
            }
          }
      } else if (s.k === 'uv') {
        s.L.on = on;
        s.em.material.color.set(on ? 0x8a4cff : 0x151018);
        if (on) s.em.material.color.multiplyScalar(4);
        if (on && ours)
          for (const e of this.foes)
            if (!e.dead && Math.abs(e.p.x - s.x) < 5.5 && e.p.z < s.z && e.p.z > s.z - 11)
              e.burn = Math.max(e.burn, 0.3);
      } else if (on) {
        let b = null,
          bd = 23;
        for (const e of this.foes)
          if (!e.dead && e.vis && (e.hunting || e.st === 'siege')) {
            const d = dist2(e.p, s);
            if (d < bd) {
              bd = d;
              b = e;
            }
          }
        if (b) {
          const a = Math.atan2(b.p.x - s.x, b.p.z - s.z) - s.ry;
          s.head.rotation.y = turnTo(s.head.rotation.y, a, 5 * dt);
          if (s.cd <= 0 && Math.abs(angDiff(s.head.rotation.y, a)) < 0.15) {
            s.cd = 0.3;
            const dir = V(b.p.x - s.x, 0, b.p.z - s.z).normalize(),
              m = V(s.x, 1.15, s.z).addScaledVector(dir, 0.9);
            this.a.play('pistol', m);
            this.g.puff(m, 4, { c: [6, 3, 0.8], a: 0, dir, sp: 12, s: 0.014, life: 0.12, g: 0, sprd: 0.3 });
            this.g.flash.position.copy(m);
            this.g.flash.intensity = 34;
            if (ours) b.hurt(7, { type: 'gun', dir, ally: 1, poise: 5 });
          }
        }
      }
    }
    for (const beacon of W.beacons) beacon.i = this.S.night ? 22 + 16 * Math.sin(this.t * 5) : 7;
    for (const s of W.segs) {
      if (s.shake > 0) s.shake -= dt;
      const t = s.broken ? -1.42 : s.open ? 0 : 0;
      s.g.rotation.order = 'YXZ';
      s.g.rotation.x = damp(
        s.g.rotation.x,
        t + (s.shake > 0 ? Math.sin(this.t * 50) * 0.03 : 0) - (1 - s.hp / s.max) * 0.12,
        7,
        dt
      );
      if (s.gate) s.g.position.x = damp(s.g.position.x, s.open ? s.x + 11 : s.x, 4, dt);
    }
    for (const T of W.towers) {
      T.L.on = on;
      T.e.color.setHex(on ? 0xffffff : 0x0a0303);
      if (on) T.e.color.multiplyScalar(3 + noise2(this.t * 6, T.x) * 0.8);
    }
    W.gen.led.material.color.set(on ? 0x20ff60 : 0xff2010).multiplyScalar(4);
    W.gen.light.c.set(on ? 0x30ff70 : 0xff2010);
    W.gen.light.i = on ? 6 : 14;
    if (on) W.gen.g.position.y = Math.sin(this.t * 70) * 0.006;
  }
  /* ---------- interaction ---------- */
  interact(dt) {
    const P = this.P,
      S = this.S,
      W = this.W,
      K = this.keys,
      pr = (this.prompts = []);
    this.use = null;
    this.fin = null;
    if (P.lamp) return this.lampPrompts(pr);
    if (this.busy()) {
      this.holdT = 0;
      return;
    }
    let build = null;
    const near = (o, r) => Math.hypot(o.x - P.p.x, o.z - P.p.z) < r && Math.abs((o.y || 0) - P.p.y) < 1.5;
    // finishers
    if (P.aim < 0.5) {
      let b = null,
        bd = 1e9,
        kd;
      const rp = S.sk.reaper ? 1.4 : 1;
      for (const e of this.foes) {
        if (e.dead || e.air || !e.vis || e.locked) continue;
        const d = dist2(P.p, e.p) - e.r,
          dy = P.p.y - e.p.y,
          an = Math.abs(angDiff(this.yaw, Math.atan2(e.p.x - P.p.x, e.p.z - P.p.z)));
        let k = null;
        if (dy > 2.2 && d < 5.2 * rp && an < 0.8 && e.st !== 'cling') k = 'leap';
        else if (Math.abs(dy) < 1 && e.st === 'stag' && d < 2.2) k = 'fin';
        else if (
          Math.abs(dy) < 1 &&
          !e.hunting &&
          e.st !== 'siege' &&
          d < 1.7 * rp &&
          Math.abs(angDiff(e.yaw, Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z))) > 1.5
        )
          k = 'silent';
        if (k && d + an < bd && this.W.canReach(P.p, e.p)) {
          bd = d + an;
          b = e;
          kd = k;
        }
      }
      if (b) {
        pr.push({ k: 'F', t: { leap: 'Leap kill', fin: 'Finish', silent: 'Silent kill' }[kd] });
        this.fin = () => this.execute(b, kd);
      }
    }
    for (const n of this.nests?.list || [])
      if (n.active && !n.dead && near(n, 2.8)) {
        pr.push({
          k: 'E',
          t: 'Burn brood nest',
          s: this.count('purge') ? '1 purge charge' : 'Requires a purge charge',
          no: !this.count('purge')
        });
        if (this.count('purge')) this.use = () => this.burnNest(n);
        break;
      }
    if (!this.use)
      for (const l of W.loot)
        if (!l.open && near(l, 1.55)) {
          pr.push({ k: 'E', t: 'Search' });
          this.use = () => this.openLoot(l);
          break;
        }
    if (!this.use)
      for (const n of W.notes)
        if (!n.got && S.nights >= (n.nights || 0) && near(n, 1.6)) {
          pr.push({ k: 'E', t: 'Read' });
          this.use = () => {
            n.got = true;
            S.notes.push(W.notes.indexOf(n));
            this.mode = 'note';
            this.free();
            $('#note div').innerHTML = `<h4>${n.t}</h4>${n.b}<small>Press any ${pad.on ? 'button' : 'key'} to put it down</small>`;
            this.ui.show('#note');
            this.xp(15, 'note');
            this.a.play('loot');
          };
          break;
        }
    if (!this.use)
      for (const l of W.climbs) {
        if (Math.hypot(l.x - P.p.x, l.z - P.p.z) < 1.3 && Math.abs(P.p.y - l.y0) < 1) {
          pr.push({ k: 'E', t: 'Climb' });
          this.use = () => {
            const x = l.x - Math.sin(l.ry) * LADDER,
              z = l.z - Math.cos(l.ry) * LADDER;
            P.yaw = l.ry;
            P.tw = {
              a: V(x, l.y0, z),
              b: V(x, l.y1, z),
              t: 0,
              d: (l.y1 - l.y0) / 1.8,
              lin: 1,
              climb: 1,
              done: () => {
                P.tw = { a: P.p.clone(), b: V(l.tx, l.y1 + 0.02, l.tz), t: 0, d: 0.75, lin: 1, walk: 1 };
              }
            };
          };
        }
      }
    if (S.map) this.harborPrompts(pr, near, dt);
    if (S.house) this.housePrompts(pr, near, dt);
    else this.storyPrompts(pr, near);
    const gift = this.gift();
    if (gift && !(P.giftT > 0)) pr.push({ k: 'N', t: GIFTS[gift[0]].name, s: `+${GIFTS[gift[0]].cost} hunger`, no: (S.hunger || 0) + GIFTS[gift[0]].cost > 100 });
    if (this.co?.prompts(pr, near, dt)) this.use = null;
    for (const a of this.allies) {
      if (a.show === false) continue;
      if (a.down && near(a.p, 1.9)) {
        pr.push({ k: 'E', t: 'Hold to help ' + a.mid + ' up' });
        if (this.held('KeyE', 'rev' + a.name, 1.5, dt)) {
          a.up();
          if (this.co?.guest) this.co.send({ t: 'rev', ally: this.allies.indexOf(a) });
          this.a.play('heal');
          this.ui.say(a.tag, 'I owe you one.');
          this.xp(20, 'revive');
        }
      } else if (!a.on && near(a.p, 2.6) && !this.use) {
        const foe = this.foes.some((e) => !e.dead && dist2(e.p, a.p) < 15 && (e.hunting || a.k === 'cole'));
        if (foe) pr.push({ k: 'E', t: 'Clear the vampires first', no: 1 });
        else {
          pr.push({ k: 'E', t: 'Talk to ' + a.mid });
          this.use = () => this.recruit(a);
        }
      }
    }
    if (this.inside(P.p) || (P.p.z > 55 && Math.abs(P.p.x) < 28)) {
      const G = W.gen;
      if (!G.on && near(G, 2.6)) {
        const c = { fuel: 2, parts: 2 },
          ok = this.can(c);
        pr.push({ k: 'E', t: 'Hold to start the generator', s: cost(c, (k) => this.have(k)), no: !ok });
        if (ok && this.held('KeyE', 'gen', 2.2, dt)) this.startGen();
      } else if (G.on && G.hp < G.max * 0.97 && near(G, 2.6)) {
        const c = { parts: 1 };
        pr.push({ k: 'B', t: 'Repair the generator', s: cost(c, (k) => this.have(k)), no: !this.can(c) });
        build = {
          id: 'g',
          f: () => {
            if (this.can(c)) {
              this.pay(c);
              G.hp = Math.min(G.max, G.hp + 160);
              if (this.co?.guest) this.co.send({ t: 'gen' });
              this.a.play('hammer');
            }
          }
        };
      }
      if (!this.use && near(W.stash, 2)) {
        pr.push({ k: 'E', t: 'Stash materials', s: 'keeps ammo, dressings and charges on you' });
        this.use = () => {
          let n = 0;
          for (const k in S.inv)
            if (!['shells', 'rounds', 'bolts', 'medkit', 'purge', 'bottle'].includes(k) && S.inv[k]) {
              S.stash[k] = (S.stash[k] || 0) + S.inv[k];
              n += S.inv[k];
              S.inv[k] = 0;
            }
          this.ui.toast(n ? `Stashed ${n} items` : 'Nothing to stash');
          this.a.play('loot');
        };
      }
      if (!this.use && this.nearBench()) {
        pr.push({ k: 'E', t: 'Workbench' });
        this.use = () => this.key('Tab');
      }
      if (!this.use && !S.night && near(W.bell, 1.8) && this.canNight()) {
        pr.push({ k: 'E', t: 'Ring the bell', s: 'brings the night on now' });
        this.use = () => {
          if (this.co?.guest) return this.co.send({ t: 'bell' });
          this.a.play('bell', P.p);
          this.nightfall();
        };
      }
      const g = W.segs[1];
      if (!this.use && !g.broken && Math.abs(P.p.x) < 6 && Math.abs(P.p.z - 62) < 2.4) {
        pr.push({ k: 'E', t: g.open ? 'Close the gate' : 'Open the gate' });
        this.use = () => {
          if (this.co?.guest) this.co.send({ t: 'gate', o: g.open ? 0 : 1 });
          this.setGate(!g.open);
        };
      }
      if (!build)
        for (const s of W.slots)
          if (!s.lvl && dist2(P.p, s) < (s.k === 'spikes' ? 4 : 2.2)) {
            const b = BUILD[s.k];
            pr.push({
              k: 'B',
              t: 'Hold to build: ' + b[0],
              s: cost(b[1], (k) => this.have(k)),
              no: !this.can(b[1])
            });
            build = { id: 's' + W.slots.indexOf(s), f: () => this.doSlot(s) };
            break;
          }
      if (!build)
        for (const s of W.segs) {
          const al = Math.abs(s.nx) > 0.5,
            a = al ? Math.abs(P.p.z - s.z) : Math.abs(P.p.x - s.x),
            b = al ? Math.abs(P.p.x - s.x) : Math.abs(P.p.z - s.z);
          if (a < s.L / 2 && b < 2.1) {
            const c = this.segCost(s);
            if (c) {
              pr.push({
                k: 'B',
                t: c[1],
                s: cost(c[0], (k) => this.have(k)) + ` &nbsp; ${Math.ceil(s.hp)}/${s.max}` + (s.wire ? ' · Live wire' : ''),
                no: !this.can(c[0])
              });
              build = { id: 'f' + s.n + s.lvl, f: () => this.doSeg(s), d: this.is('cole') && (s.broken || s.hp < s.max * 0.97) ? 0.525 : 0.7 };
            }
            break;
          }
        }
    }
    if (!this.use) districtUse(this);
    if (build && this.held('KeyB', build.id, build.d || 0.7, dt)) build.f();
    if (this.holdFrame !== this.t) {
      this.holdT = 0;
      this.holdI = null;
      this.holdDone = false;
    }
    if (this.holdT > 0) pr.push({ bar: clamp(this.holdT / this.holdD) });
  }
  held(k, id, d, dt) {
    if (!this.keys[k]) return false;
    this.holdFrame = this.t;
    if (this.holdI !== id) {
      this.holdI = id;
      this.holdT = 0;
    }
    if (this.holdDone && this.holdDone > this.t) return false;
    this.holdD = d;
    this.holdT += dt;
    if (this.holdT >= d) {
      this.holdT = 0;
      this.holdDone = this.t + 0.25;
      return true;
    }
    return false;
  }
  execute(e, k) {
    const P = this.P,
      S = this.S,
      big = e.D.boss;
    const fin = (sil) => {
      const dir = V(Math.sin(P.yaw), 0, Math.cos(P.yaw));
      const dm = big ? 260 * this.axeDmg() : e.D.armor || e.D.heavy ? (sil ? 260 : 330) * this.axeDmg() : 9999;
      e.locked = false;
      if (e.st === 'stag' && !big) e.stT = 0.1;
      e.poise = Math.max(e.poise, 1);
      const A = this.strike();
      this.award(this.is('hunter') ? 18 : 12, A);
      if (this.red()) {
        P.lunges = 3;
        P.lungeT = 1;
      }
      e.hurt(dm, { type: 'exec', silent: sil, big: 1, a: A.id, dir, poise: sil && (e.D.armor || e.D.heavy) ? 999 : 0 });
      this.link();
      if (S.sk.feast) P.hp = Math.min(P.max, P.hp + 25);
    };
    P.sw = P.next = null;
    P.reT = 0;
    if (k === 'leap') {
      const b = e.p.clone();
      P.yaw = Math.atan2(b.x - P.p.x, b.z - P.p.z);
      b.x -= Math.sin(P.yaw) * (e.r + 0.3);
      b.z -= Math.cos(P.yaw) * (e.r + 0.3);
      e.locked = true;
      this.slow = 0.3;
      this.a.play('swing', P.p);
      P.tw = {
        a: P.p.clone(),
        b,
        t: 0,
        d: 0.62,
        h: 1.1,
        kill: 1,
        lin: 1,
        done: () => {
          this.a.play('heavy', P.p);
          this.a.play('flesh', P.p);
          this.g.blood(e.c.world('chest'), V(Math.sin(P.yaw), 0, Math.cos(P.yaw)), 50);
          this.shake = 0.45;
          this.slow = 0.3;
          const sil = !e.hunting;
          P.c.play('heavy', { speed: 2.4 });
          fin(sil);
          this.noise(5);
        }
      };
      return;
    }
    P.yaw = Math.atan2(e.p.x - P.p.x, e.p.z - P.p.z);
    if (!big) {
      const gap = e.r + (k === 'silent' ? 0.42 : 0.62);
      e.p.x = P.p.x + Math.sin(P.yaw) * gap;
      e.p.z = P.p.z + Math.cos(P.yaw) * gap;
      this.W.resolve(e.p, 0.2);
      e.p.y = this.W.floor(e.p.x, e.p.z, e.p.y + 0.3);
    }
    e.locked = true;
    // room for a wide swing on both sides?
    const mid = _a.copy(P.p).setY(P.p.y + 1.2),
      tight = [1, -1].some((s) => this.W.ray(mid, _b.set(mid.x + Math.cos(P.yaw) * s * 1.1, mid.y, mid.z - Math.sin(P.yaw) * s * 1.1)) < 1);
    P.last = finisher({ silent: k === 'silent', heavy: big || e.D.armor || e.D.heavy, cleaver: this.bigBlade(), tight }, P.last);
    P.c.play(P.last, { speed: k === 'silent' ? 1.25 : 1.1 });
    P.ex = { e, t: 0, n: 0, back: k === 'silent' || big, kill: () => fin(k === 'silent') };
    if (big)
      P.ex.e = {
        c: e.c,
        set yaw(v) {},
        set locked(v) {
          e.locked = v;
        }
      };
    if (k !== 'silent') this.noise(6);
  }
  openLoot(l) {
    const S = this.S,
      i = this.W.loot.indexOf(l);
    if (l.left) {
      const rest = {};
      for (const k in l.left) {
        const q = this.give(k, l.left[k]);
        if (q > 0) rest[k] = q;
      }
      if (Object.keys(rest).length) {
        l.left = rest;
        this.ui.toast('Satchel full');
        return;
      }
      l.left = null;
      this.shut(l, i);
      return;
    }
    // a war store holds exactly what it was stocked with
    const got = { ...l.stock };
    const zi = this.W.loot.filter((q, j) => q.zone === l.zone && j < i).length,
      F = FORCED[l.zone];
    if (F && zi < F.length && !S.restock) Object.assign(got, F[zi]);
    const T = LOOT[l.zone] || {},
      pool = Object.entries(T).flatMap(([k, v]) => Array(v[2]).fill(k));
    const n = l.stock ? 0 : l.type === 'locker' || l.type === 'ammo' ? 3 : 2;
    for (let q = 0; q < n; q++) {
      const k = pick(pool),
        r = T[k];
      got[k] = (got[k] || 0) + Math.round(rand(r[0], r[1]));
    }
    if (l.type === 'crate' || l.type === 'locker')
      got[l.type === 'crate' ? 'wood' : 'scrap'] =
        (got[l.type === 'crate' ? 'wood' : 'scrap'] || 0) + 1 + ((Math.random() * 2) | 0);
    if ('rounds' in got && !S.carbine) {
      got.shells = (got.shells || 0) + 2;
      delete got.rounds;
    }
    if ('shells' in got && !this.owns('shotgun')) {
      got.rounds = (got.rounds || 0) + got.shells * 3;
      delete got.shells;
    }
    if (S.crossbow && (l.stock || ((l.type === 'crate' || l.type === 'ammo') && Math.random() < 0.45))) got.bolts = l.stock ? 6 : 3;
    if (l.type === 'shelf' && Math.random() < 0.3) got.bottle = 1;
    this.a.play('loot', this.P.p);
    this.P.c.play('use', { speed: 1.8 });
    this.P.useT = 0.45;
    this.P.useF = null;
    this.noise(3);
    l.left = got;
    this.openLoot(l);
  }
  shut(l, i) {
    l.open = true;
    l.mark.visible = false;
    for (const t of l.trim) t.visible = false;
    if (!this.S.opened.includes(i)) this.S.opened.push(i);
    if (l.type === 'locker') {
      l.lid.position.set(-0.28, 0.85, 0.42);
      l.lid.rotation.y = -1.9;
    } else {
      l.lid.userData.p ||= l.lid.position.clone();
      l.lid.rotation.x = -1.25;
      l.lid.position.set(0, l.lid.userData.p.y + 0.2, -0.3);
    }
  }
  unshut(l) {
    l.open = false;
    l.left = null;
    l.mark.visible = true;
    for (const t of l.trim) t.visible = true;
    if (l.type === 'locker') {
      l.lid.position.set(0, 0.85, 0.22);
      l.lid.rotation.y = 0;
    } else if (l.lid.userData.p) {
      l.lid.position.copy(l.lid.userData.p);
      l.lid.rotation.x = 0;
    }
  }
  recruit(a) {
    a.met = a.on = true;
    this.S[a.k] = true;
    this.a.play('quest');
    this.xp(80, a.name + ' joined');
    if (a.who === 'hunter') this.thanks(a);
    else if (a.k === 'mara') {
      this.S.carbine = true;
      this.give('rounds', 24);
      this.P.mag.carbine = 20;
      this.ui.say('MARA', 'Three days with that train for company. Take my spare carbine. You will want it.');
      this.ui.say('MARA', 'The tall ones in plate? Bullets slide off. Break their balance, then break them.');
      this.ui.hint('<kbd>1</kbd><kbd>2</kbd> switch guns. <kbd>Z</kbd> gives your allies orders.');
    } else {
      this.ui.say('COLE', 'They kept us in the yard like cattle. I stopped being polite about it.');
      this.ui.say(
        'COLE',
        'I know that cathedral. There are things growing on the pillars. Violet fire is all that hurts them.'
      );
    }
    this.checkpoint();
  }
  // the closest unsearched case that is certain to hold `k`, once you are near enough to pick one out
  supply(k, label, M) {
    const p = this.P.p,
      seen = {};
    let b = null,
      bd = 45;
    this.W.loot.forEach((l) => {
      const i = (seen[l.zone] = (seen[l.zone] ?? -1) + 1),
        d = dist2(l, p);
      if ((!l.open || l.left?.[k]) && FORCED[l.zone]?.[i]?.[k] && d < bd) ((bd = d), (b = l));
    });
    return b && M(b.x, b.z, label);
  }
  startGen() {
    const S = this.S;
    this.pay({ fuel: 2, parts: 2 });
    S.gen = this.W.gen.on = true;
    this.a.play('engine', V(0, 1, 80));
    this.a.play('quest');
    this.xp(60, 'power restored');
    this.ui.say('INES', 'Lights! Real lights. Every dead thing in the city can see us now.');
    this.ui.say('INES', 'Brace the fence before dark. Ring the bell when you are ready, or wait for them.');
    // one stretch is already hurt, so the first repair happens in daylight
    if (S.mode === 'story' && !S.nights && !this.W.segs.some((s) => s.hp < s.max * 0.97)) {
      const s = this.W.segs[0];
      s.hp = s.max * 0.62;
      S.stash.wood = (S.stash.wood || 0) + 2;
      this.ui.say('INES', `The ${s.n} took a beating last night. There is timber in the stash. Start there.`);
    }
    this.checkpoint();
  }
  canNight() {
    return Boolean(this.S.home && this.S.gen && !this.S.church && !this.S.done);
  }
  noClock() {
    return !this.canNight();
  }
  // `told`: a guest hears about the night from the host
  nightfall(told) {
    const S = this.S;
    if (this.co?.guest && !told) return;
    if (S.night || !this.canNight()) return;
    const go = () => {
      S.night = true;
      this.ui.hint(
        'Guard the generator. <kbd>B</kbd> repairs damaged fences. <kbd>Q</kbd> parries an incoming strike.',
        8
      );
      this.genW = 0;
      this.W.gen.hp = this.W.gen.max;
      this.clearFoes();
      const w = told ? {} : (S.map ? harborWave : nightWave)(S.nights),
        crowd = 1 + (this.co ? this.co.mates.length * 0.55 : 0),
        q = [];
      for (const k in w)
        for (let i = 0; i < Math.round(w[k] * crowd); i++)
          q.push([k, k === 'thrall' ? rand() * 0.92 : k === 'ripper' ? rand(0.2, 1) : k === 'ferryman' ? 0.55 : S.map && k !== 'brute' && k !== 'knight' ? rand(0.05, 1) : rand(0.4, 1)]);
      q.sort((a, b) => a[1] - b[1]);
      // in survival the whole field is coming, not only the ones at the front
      const field = S.mode === 'hold' && !told ? fieldCrowd(S.nights, this.co?.mates.length) : 0;
      this.siege = { q: q.map((e) => e[0]), n: told ? told[0] : q.length + field, k: 0, t: 5 };
      if (!told) this.co?.send({ t: 'night', n: q.length + field });
      if (S.mode === 'story' && S.nights === 2) {
        this.siege.confess = 1;
        this.director.trigger('blood_moon');
        if (S.world.event) S.world.eventT = 9999;
      }
      this.setGate(false, 1);
      this.a.play('quest');
      this.a.play('thunder');
      this.ui.news(
        S.nights === 0 ? 'Containment has failed' : 'Night ' + (S.nights + 1) + '. They are coming'
      );
      this.ui.say(
        'INES',
        S.nights === 0
          ? 'Every eye in that field just opened. Hold the fence. Protect the generator.'
          : pick(['More of them tonight. Bigger, too.', 'Same fence, worse company. Hold it.'])
      );
      if (!this.inside(this.P.p)) this.ui.say('INES', 'You are outside the wire! Get back here!');
      this.horde.show(true, field);
    };
    this.save(this.P.p.z > 40 && Math.abs(this.P.p.x) < 40 ? this.P.p : V(0, 0, 74));
    if (S.nights === 0 && S.mode === 'story')
      this.cine(
        'trailer_S08_00001_.mp4',
        [
          [0.3, 'The fuel holds. The fence might not.'],
          [4, 'Beyond the wire, the field opens its eyes.']
        ],
        go
      );
    else go();
  }
  nightLeft() {
    return this.siege ? this.siege.n - this.siege.k : 0;
  }
  siegeTick(dt) {
    const s = this.siege;
    if (!s || this.co?.guest) return;
    s.t -= dt;
    if (s.confess && s.k > s.n * 0.45) {
      s.confess = 0;
      if (!S_notes(this).includes(11)) this.ui.say('INES', 'If this goes badly, there is something you should know. The first night, one of them reached me. I have been sitting under the lamps ever since.');
      this.ui.say('MARA', 'We know, Ines. We have known for days. Watch the east wire.');
    }
    const al = this.foes.filter((e) => !e.dead && !e.wild).length,
      left = this.horde.waiting() + (this.horde.wave ? this.horde.wild() : 0);
    if (s.q.length && s.t <= 0 && !this.ebb(s, dt) && al < (this.g.q.lights > 8 ? 17 : 13) + (this.co ? this.co.mates.length * 3 : 0)) {
      s.t = (rand(0.5, 1.9) / (1 + (this.co ? this.co.mates.length * 0.5 : 0))) * ([2.3, 1.45, 1.1][this.S.nights] || 0.7);
      // the wave breathes: a lull after every sixth arrival
      if ((s.n - s.q.length) % 6 === 0) s.t += this.S.nights < 3 ? 7 : 4;
      if (s.sea) s.t *= 0.45;
      const k = s.q.shift(),
        r = Math.random();
      const [x, z] = this.W.mouth
        ? this.W.mouth(k)
        : r < 0.5
          ? [rand(-9, 9), rand(41, 46)]
          : r < 0.75
            ? [rand(-54, -46), rand(66, 92)]
            : [rand(46, 54), rand(66, 92)];
      const e = this.addFoe(k, x, z, { st: 'siege', side: 1, hpx: 1 + this.S.nights * 0.08 });
      e.yaw = Math.atan2(-x, 80 - z);
    }
    // stragglers give up on the wire and come for the player
    if (!s.q.length && s.t < -45 && !this.horde.waiting()) for (const e of this.foes) if (!e.dead && (!e.wild || this.horde.wave) && e.st === 'siege') e.st = 'hunt', (e.hunting = true), (e.last = 1);
    if (this.S.mode === 'hold') this.unstick(dt);
    if (s.k >= s.n || (!s.q.length && al === 0 && !left)) this.dawn();
  }
  // survival counts every one of them, so none may stand about: whoever gets nowhere hunts the player,
  // and if that does not free them either they come in again from the road
  unstick(dt) {
    for (const e of this.foes) {
      if (e.dead || e.air || e.locked) continue;
      if (!e.was || dist2(e.p, e.was) > 1.5 || e.atk || e.st === 'stag' || e.dist < 6 || e.spitT > 0 || e.callT > 0) {
        (e.was ||= V()).copy(e.p);
        e.idle = 0;
      } else if ((e.idle += dt) > 5) {
        e.idle = 0;
        if (!e.last) {
          e.last = 1;
          e.st = 'hunt';
          e.hunting = true;
        } else if (e.dist > 14) {
          const at = this.W.mouth ? this.W.mouth(e.k) : [rand(-9, 9), rand(41, 46)];
          e.p.set(at[0], 0, at[1]);
          e.st = 'siege';
          e.last = 0;
          e.seg = null;
        }
      }
    }
  }
  dawn() {
    const S = this.S,
      guest = this.co?.guest;
    if (!guest) this.co?.send({ t: 'dawn' });
    this.co?.up(0.6, true);
    this.siege = null;
    S.night = false;
    S.nights++;
    if (!guest) {
      this.nests.grow();
      this.props.reset();
      this.nests.onDawn();
    }
    this.director.onDawn();
    dawnDistrict(this);
    S.time = S.map ? DAY : S.mode === 'hold' ? 150 : 600;
    S.dead = [];
    this.horde.show(false);
    this.W.gen.hp = this.W.gen.max;
    this.a.play('bell', V(3.6, 2, 85));
    this.a.play('quest');
    this.ui.news('Dawn. ' + S.nights + (S.nights === 1 ? ' night' : ' nights') + ' survived');
    this.xp(120 + S.nights * 40, 'survived the night');
    for (const s of this.W.segs) if (!s.broken) s.hp = Math.min(s.max, s.hp + s.max * 0.25);
    S.restock = 1;
    S.opened = S.opened.filter((i) => {
      if (Math.random() < 0.55) {
        this.unshut(this.W.loot[i]);
        return false;
      }
      return true;
    });
    if (S.map) this.harborDawn();
    this.spawnDay();
    if (S.mode === 'story') {
      if (S.nights === 1) {
        this.voices();
        if (S.talk !== 'hunters') this.ui.say('INES', 'Come and see me by the radio before you go.');
      } else if (S.mara && S.cole && S.nights === 2) {
        this.ui.say('COLE', 'They come from the cathedral. All of them. We end it there.');
        this.ui.say('INES', 'You will not get through that door. Come and see me. I have been reading.');
      } else if (S.mara && S.cole && S.nights >= 3) {
        this.ui.say('INES', S.seals.length < 3 ? 'Three nights. Bring me the last of those seals and we can stop counting.' : 'Three nights, three seals. The door is open. Go and end him.');
      }
    } else if (guest) this.ui.toast('Supplies added to the stash');
    else {
      this.S.stash.wood = (this.S.stash.wood || 0) + 8;
      this.S.stash.scrap = (this.S.stash.scrap || 0) + 8;
      this.S.stash.powder = (this.S.stash.powder || 0) + 3;
      this.S.stash.shells = (this.S.stash.shells || 0) + 10;
      this.S.stash.parts = (this.S.stash.parts || 0) + 2;
      this.ui.toast('Supplies added to the stash');
      this.setGate(true, 1);
    }
    this.checkpoint(V(0, 0, 74));
  }
  bossIn(retry = false) {
    const go = () => {
      this.clearFoes();
      const b = (this.boss = this.addFoe('warlord', 0, -139, { hunt: 1 }));
      b.cd = 2.5;
      b.p.y = 14;
      b.yaw = 0;
      b.air = { a: V(0, 15, -138), b: V(0, 0, -136), t: 0, d: 0.7, h: 0 };
      this.S.boss = true;
      this.cue('boss_warlord', b.p);
      this.a.play('roar', b.p);
      this.P.p.set(0, 0, -122);
      this.P.v.set(0, 0, 0);
      this.yaw = PI;
      this.allies.forEach((a, i) => {
        if (a.on) {
          a.p.set(i ? 2.5 : -2.5, 0, -119);
          a.order = null;
          a.down = false;
          a.hp = a.max;
        }
      });
      const lines = () => {
        this.ui.say('COLE', 'Together. Now!');
        this.ui.hint(
          'Sweeps can be dodged through. When he raises both fists, get clear. Leave the red circles. Purge charges break his armour.',
          12
        );
      };
      if (retry) return lines();
      const head = () => b.c.world('head');
      this.film(
        [
          { dur: 2.2, from: V(3, 0.6, -126), to: V(2.4, 0.8, -127), look: V(0, 8, -138), look2: head, fov: 48, say: [['MARA', 'What in God’s name...', 2]] },
          {
            dur: 3.6, from: V(-1.6, 1.1, -129.5), to: V(-1, 2, -128), look: head, fov: 40, title: [b.D.name, b.D.title],
            fn: () => { b.air = null; b.p.set(0, 0, -136); b.yaw = 0; b.c.play('roar', { speed: 0.7 }); this.shake = 0.8; this.a.play('roar', b.p); }
          }
        ],
        lines,
        { hold: 1 }
      );
    };
    if (retry) return go();
    this.S.boss = true;
    this.checkpoint(V(0, 0, -112));
    this.cine(
      'trailer_S06_00001_.mp4',
      [
        [0.2, 'The last sac burns.'],
        [4.6, 'And what it was feeding wakes up.']
      ],
      go
    );
  }
  bossAdds(n) {
    for (let i = 0; i < 3 + n; i++) {
      const s = i % 2 ? 1 : -1;
      this.addFoe(i < n ? 'ripper' : 'thrall', s * rand(9.6, 13), rand(-146, -100), { hunt: 1 });
    }
    for (const s of [-1, 1])
      this.drop(V(s * 4, 0, -112 - n * 8), n === 1 ? 'shells' : 'purge', n === 1 ? 6 : 1);
  }
  win() {
    this.slow = 1.6;
    this.shake = 0.8;
    const S = this.S;
    this.boss = null;
    this.foes.forEach((e) => {
      if (!e.dead) e.die();
    });
    this.haz.clear();
    S.fallen = true;
    this.winTimer = setTimeout(() => {
      if (this.S !== S || this.P.dead) return;
      this.ui.news('The Warlord is dead');
      this.ui.say('INES', 'They stopped. All of them, all at once. They just... stopped.');
      this.ui.say('MARA', 'Then why is the altar still breathing?');
      this.checkpoint(V(0, 0, -132));
    }, 2500);
  }
  cine(f, caps, done, max) {
    this.mode = 'cine';
    this.a.music.set(null);
    this.free();
    this.ui.show('#hud', false);
    this.ui.cine(f, caps, (seen) => {
      this.play();
      done(seen);
    }, max);
  }
  /* ---------- story ---------- */
  story(dt) {
    const S = this.S,
      P = this.P,
      p = P.p,
      W = this.W,
      ui = this.ui,
      M = (x, z, l, y) => ({ x, z, l, y }),
      once = (k, f) => {
        if (!S.seen[k]) {
          S.seen[k] = 1;
          f();
        }
      };
    if (S.house) return void (this.obj = this.houseGoal(M, once));
    let o;
    const hv = (k) => this.count(k) + (S.stash[k] || 0);
    this.bossTriggers();
    if (S.map) o = this.harborGoal(M);
    else if (S.done) o = { t: '', d: '' };
    else if (S.fallen) o = { t: 'Go to the altar', d: 'Something under it is still awake', m: [M(0, -147, 'Altar')] };
    else if (this.boss && this.boss.k !== 'warlord') o = { t: 'Kill ' + this.boss.D.name.replace('The', 'the'), d: this.boss.k === 'hangman' ? 'Bait his charge into a wall' : 'Expect her behind you' };
    else if (S.night) {
      const br = W.segs.filter((s) => s.broken);
      o = {
        t: 'Hold the line until dawn',
        d: 'Protect the generator' + (br.length ? '\nBreach: ' + br.map((s) => s.n).join(', ') : ''),
        m: this.inside(p) ? br.map((s) => M(s.x, s.z, 'Breach')) : [M(0, 64, 'Safehouse')]
      };
      if (br.length && !S.map) once('breach', () => ui.hint(`The ${br[0].n} is down and they will use the gap. Follow the <b>Breach</b> marker, clear it, then hold <kbd>B</kbd> to rebuild. It takes timber and scrap from your satchel or the stash.`, 12));
    } else if (!S.crossed) {
      o = { t: 'Cross the quarantine bridge', d: 'Head east into the city', m: [M(-60, 0, 'City')] };
      if (p.x > -61) {
        S.crossed = true;
        ui.say(
          'INES',
          'Someone actually crossed. Follow the red flares south. There is a fence with my light on it.'
        );
        this.checkpoint();
      }
    } else if (!S.home) {
      o = { t: 'Reach the safehouse', d: 'Follow the main street south', m: [M(0, 64, 'Safehouse')] };
      if (this.inside(p)) {
        S.home = true;
        S.time = 660;
        this.a.play('quest');
        ui.say('INES', 'Welcome to what is left. The generator is dead, and at nightfall so are we.');
        ui.say(
          'INES',
          'Fuel yard is north-east. The army camp, north-west, has parts. Take what you can carry.'
        );
        ui.hint(
          '<kbd>E</kbd> at the stash stores materials. <kbd>Tab</kbd> opens your satchel, crafting and skills. Supplies are in teal cases with an amber badge.',
          14
        );
        this.checkpoint();
      }
    } else if (S.mode === 'hold')
      o = {
        t: 'Prepare for night ' + (S.nights + 1),
        d: 'Build, craft, then ring the bell',
        m: [M(3.6, 85.4, 'Bell')]
      };
    else if (!S.gen) {
      const f = hv('fuel'),
        q = hv('parts'),
        ok = f >= 2 && q >= 2;
      o = {
        t: 'Restore the power',
        d:
          `Fuel ${Math.min(f, 2)}/2\nMachine parts ${Math.min(q, 2)}/2` +
          (ok ? '\nReturn to the generator' : ''),
        m: ok
          ? [M(0, 80, 'Generator')]
          : [...(f < 2 ? [this.supply('fuel', 'Fuel', M) || M(38, 20, 'Fuel yard')] : []), ...(q < 2 ? [this.supply('parts', 'Parts', M) || M(-36, 14, 'Army camp')] : [])]
      };
      if (!ok && p.z < 45 && (p.x > 24 || p.x < -20)) once('supply', () => ui.hint('Fuel and machine parts are in the marked teal cases. Hold <kbd>E</kbd> to search one. You need two of each to start the generator.', 12));
    } else if (S.nights < 1)
      o = {
        t: 'Prepare for the night',
        d: (W.segs.some((s) => s.hp < s.max * 0.97) ? 'Repair the marked fence\n' : 'Brace the fence and build traps\n') + 'Ring the bell when ready',
        m: [...W.segs.filter((s) => s.hp < s.max * 0.97).map((s) => M(s.x, s.z, 'Repair')), M(3.6, 85.4, 'Bell')]
      };
    else if (!S.mara || !S.cole)
      o = {
        t: 'Find the other hunters',
        d: `${this.allies[0].name}: ${S.mara ? 'with you' : 'metro tunnel, east'}\n${this.allies[1].name}: ${S.cole ? 'with you' : 'courtyard, north-west'}` + this.nestLine(),
        m: [
          ...(S.mara ? [] : [M(p.x > 58 ? 128 : 58, p.x > 58 ? -3 : -1, this.allies[0].name)]),
          ...(S.cole ? [] : [p.x > -7 || (p.x > -16 && Math.abs(p.z + 43) > 6) ? M(-10, -43, this.allies[1].name) : M(-45.6, -24, this.allies[1].name)])
        ]
      };
    else if (S.nights < 2)
      o = { t: 'Survive one more night', d: 'Get ready, then ring the bell', m: [M(3.6, 85.4, 'Bell')] };
    else if (!S.church && S.seals.length < 3)
      o = {
        t: 'Recover the three seals',
        d: this.seals.map((q, i) => `${S.seals.includes(i) ? '✓' : '○'} ${q.zone[0].toUpperCase() + q.zone.slice(1)}`).join('\n') + this.nestLine(),
        m: this.seals.filter((q, i) => !S.seals.includes(i)).map((q) => M(q.x, q.z, 'Seal'))
      };
    else if (S.nights < 3)
      o = { t: 'Survive the last night', d: 'He knows the door is open\nGet ready, then ring the bell', m: [M(3.6, 85.4, 'Bell')] };
    else if (!S.church) {
      o = {
        t: 'End it at the cathedral',
        d: `Purge charges ${hv('purge')} (craft at least 3)`,
        m: [M(0, -94, 'Cathedral')]
      };
      if (p.z < -92 && Math.abs(p.x) < 16) {
        S.church = true;
        this.setVeil(false);
        this.clearFoes();
        this.a.play('quest');
        ui.say('MARA', 'Five sacs on the pillars. Violet fire, up close.');
        for (const [k, x, z] of [
          ['thrall', 3, -110],
          ['thrall', -4, -118],
          ['ripper', 1, -128],
          ['stalker', 9, -122],
          ['thrall', 4, -136],
          ['ripper', -3, -140],
          ['spitter', -10, -134],
          ['brute', 0, -132]
        ])
          this.addFoe(k, x, z, {});
        if (W.sacs.every((s) => s.dead)) this.bossIn();
        else this.checkpoint(V(0, 0, -94));
      }
    } else if (!S.boss) {
      const s = W.sacs.filter((q) => !q.dead);
      o = {
        t: 'Burn the brood sacs',
        d: `${5 - s.length}/5 destroyed\nThrow purge charges with G`,
        m: s.map((q) => M(q.x, q.z, '', q.y + 1.3))
      };
    } else o = { t: 'Kill the Warlord', d: 'Dodge, break his balance, finish him' };
    if (!S.map && S.home && !S.night && !S.church && !S.done && !S.distress && !S.district.relay && S.gen) {
      S.distress = true;
      ui.say('INES', 'Someone is transmitting from the metro. Try the aerial above Fuel. I marked it on your map.', 6);
    }
    if (!S.night && !S.done && !S.church && !this.boss) {
      const signal = this.districtRun.signal;
      if (signal > 0) o = {
        t: 'Hold platform 04 · ' + Math.ceil(signal) + 's',
        d: 'Keep one hunter within 9 m of the radio',
        m: [M(86, -4, 'Radio')]
      };
      if (inCrypt(p)) o = S.district.vault
        ? { t: 'The service tunnel is open', d: 'Return home through the seal', m: [M(24, -133, 'Saint 09')] }
        : { t: 'Silence the Precentor', d: 'Dodge the slam. Watch your back when the bell rings.', m: [M(24, -102, 'Exit')] };
    }
    this.obj = o;
    if (S.home && !S.night && !this.noClock() && !S.done && !this.co?.guest) {
      const pt = S.time;
      S.time -= dt;
      for (const [a, m] of [
        [120, 'Two minutes of light left. Start walking.'],
        [30, 'Thirty seconds. Get inside the wire!']
      ])
        if (pt > a && S.time <= a) ui.say('INES', m);
      if (S.time <= 0) this.nightfall();
    }
    if (S.mode === 'story') {
      if (p.x < -150)
        once('h1', () =>
          ui.hint(
            '<kbd>W A S D</kbd> move, <kbd>Shift</kbd> sprint, <kbd>Mouse</kbd> look.<br>Follow the gold diamond. <kbd>M</kbd> opens your map.'
          )
        );
      if (p.x > -150 && p.x < -120 && this.foes.some((e) => e.id === 0 && !e.dead && !e.hunting))
        once('h2', () =>
          ui.hint(
            'One of them is feeding with its back to you. <kbd>C</kbd> to crouch. Get close behind it and press <kbd>F</kbd>.',
            12
          )
        );
      if (p.x > -120 && p.x < -80)
        once('h3', () =>
          ui.hint(
            '<kbd>Left click</kbd> attacks. Hold for a heavy blow. <kbd>Space</kbd> dodges, <kbd>Q</kbd> parries. Staggered enemies can be finished with <kbd>F</kbd>.',
            13
          )
        );
      if (p.x > -86 && p.x < -62)
        once('h4', () =>
          ui.hint(
            '<kbd>Right click</kbd> to aim, <kbd>Left click</kbd> to fire, <kbd>R</kbd> to reload. Aim for the head. Gunshots carry.',
            12
          )
        );
      if (S.gen && !S.church && !S.night)
        once('h5', () =>
          ui.hint('Hold <kbd>B</kbd> at a fence to brace it, or at a red outline to build a trap.', 14)
        );
      if (p.x < -20 && p.z < -20 && p.z > -60)
        once('h6', () =>
          ui.hint(
            'A ladder in the north-east corner leads to the balcony. Drop on them from above with <kbd>F</kbd>.',
            12
          )
        );
      if (this.foes.some((e) => e.k === 'knight' && e.dist < 18))
        once('h7', () =>
          ui.hint(
            'Dread Knight. Plate turns bullets and light blows. Use heavy attacks, parries or purge charges.',
            12
          )
        );
    }
  }
  nestLine() {
    const S = this.S;
    return S.talk && S.talk !== 'start' && S.talk !== 'night' && !S.tonic ? `\nNests burned for Ines ${Math.min(S.nk, 3)}/3` : '';
  }
  /* ---------- save ---------- */
  save(pos) {
    const S = this.S,
      W = this.W;
    S.hp = Math.max(40, this.P.hp);
    S.mag = this.P.mag;
    S.segs = W.segs.map((s) => [s.hp, s.max, s.lvl, s.broken, s.wire ? 1 : 0]);
    S.slots = W.slots.map((s) => [s.lvl, s.hp]);
    if (!S.world) S.world = makeWorld();
    S.world.nests = this.nests.serialize();
    S.smashed = this.props?.state()[0] || [];
    S.partialLoot = {};
    W.loot.forEach((l, i) => {
      if (l.left && !l.open) S.partialLoot[i] = l.left;
    });
    // a power in use is spent, so it is not saved half full
    const saved = storeCheckpoint(this.slot(), { S: { ...S, night: false, fury: this.P.rage > 0 ? 0 : S.fury }, pos: pos.toArray(), yaw: this.yaw });
    if (!saved) this.ui.toast('Storage unavailable · checkpoint kept for this session');
    return saved;
  }
  checkpoint(p) {
    if (this.save(p || this.P.p)) this.ui.toast('Checkpoint saved');
  }
  clearSave() {
    storeCheckpoint(this.slot(), null);
  }
  // online games keep their own checkpoints, apart from the solo ones
  slot(mode = this.S.map || this.S.mode) {
    return !this.co ? mode : this.co.guest ? 'guest' : mode === 'harbor' ? 'coopHarbor' : 'coop';
  }
  load(mode = this.S.map || this.S.mode) {
    const d = checkpoint(this.slot(mode));
    if (!d) return this.start(mode);
    const state = structuredClone(d.S);
    // Give players a moment to prepare if the daylight timer expired on the save frame.
    if (state.gen && state.time <= 0) state.time = 30;
    state.who = whoIs(state.who);
    this.reset({ ...fresh(), ...state, mode: mode === 'harbor' ? 'hold' : mode, mag: { ...fresh().mag, ...state.mag } }, d.pos, d.yaw);
    this.play();
    this.co?.restarted();
    if (this.S.fallen) return;
    // Older saves could have five destroyed sacs but no active boss.
    if (this.S.boss || (this.S.church && this.W.sacs.every((s) => s.dead))) this.bossIn(true);
  }
  reset(S, pos, yaw) {
    this.clearInput();
    this.cues = {};
    this.quietT = 0;
    this.banterT = undefined;
    this.recoil = 0;
    changeMap(this, mapOf(S));
    this.staged?.();
    this.movie = this.autoW = this.outro = null;
    this.god = false;
    this.kneel = this.ashUp = 0;
    if (this.g.rainU) this.g.rainU.uAmt.value = 1;
    this.ui.film(false);
    this.foeHp = (DIFFICULTY[this.opt.diff] || DIFFICULTY.hunter)[2];
    clearTimeout(this.winTimer);
    this.holdDone = false;
    this.stop = this.hitT = this.slow = this.shake = this.senseC = this.senseT = 0;
    this.cd = this.cy = undefined;
    this.ts = 1;
    this.rk = this.exk = this.ft = 0;
    this.beamT = this.muT = 0;
    this.muz.visible = this.beam.visible = this.purL.on = false;
    this.ui.reset();
    this.S = S;
    this.S.world = normalizeWorld(S.world, S.world?.seed);
    this.nests.reset(this.S.world.nests, this.S.world.seed, S.nights || 0);
    this.director.reset();
    this.props.reset(S.smashed);
    this.chat.clear();
    const P = this.P,
      W = this.W;
    Object.assign(P, {
      dead: false,
      down: false,
      yv: 0,
      guard: 0,
      kick: 0,
      spread: 0,
      sp: 0,
      hid: false,
      useF: null,
      winded: false,
      torch: false,
      pd: 0,
      comboT: 0,
      linkT: 0,
      stD: 0,
      parT: -1,
      roll: 0,
      tw: null,
      ex: null,
      sw: null,
      useT: 0,
      reT: 0,
      thT: 0,
      aim: 0,
      wantC: false,
      crouch: 0,
      vy: 0,
      st: 100,
      gun: 'shotgun',
      rage: 0,
      train: 0,
      lunges: 0,
      lungeT: 0,
      counterT: 0,
      steadyT: 0,
      mag: S.mag,
      hurtT: 0,
      fcd: 0,
      next: null,
      lock: null
    });
    this.clearWards();
    this.harborReset();
    this.dress(S.who);
    this.cast(S.lead || S.who);
    P.gun = this.owns(this.who().gun) ? this.who().gun : 'shotgun';
    this.recalc();
    P.st = P.stMax;
    P.hp = Math.min(P.max, S.hp);
    P.p.set(...pos);
    P.v.set(0, 0, 0);
    P.yaw = this.yaw = yaw;
    this.pitch = -0.05;
    P.c.act = null;
    P.c.fall = 0;
    P.c.body.rotation.x = 0;
    this.siege = null;
    this.won = 0;
    this.endT = 0;
    this.camP = null;
    this.ui.clearSubs();
    this.picks.forEach((q) => this.g.scene.remove(q.m));
    this.picks = [];
    this.clearPowers();
    this.bombs.forEach((q) => this.g.scene.remove(q.m));
    this.bombs = [];
    W.loot.forEach((l, i) => (S.opened.includes(i) ? this.shut(l, i) : this.unshut(l)));
    for (const [index, left] of Object.entries(S.partialLoot || {})) {
      const item = W.loot[index];
      if (item && !item.open) item.left = left;
    }
    W.notes.forEach((n, i) => (n.got = S.notes.includes(i)));
    W.segs.forEach((s, i) => {
      const q = S.segs?.[i] || [260, 260, 0, false];
      s.wire = q[4] ? 1 : 0;
      s.hp = q[0];
      s.max = q[1];
      s.lvl = q[2];
      s.broken = q[3];
      s.open = false;
      W.restamp(s.col, !s.broken);
      this.boards(s);
    });
    this.setGate(!S.night, 1);
    W.slots.forEach((s, i) => {
      const q = S.slots?.[i] || [0, 0];
      s.lvl = q[0];
      s.hp = q[1];
      s.g.visible = !!s.lvl;
      if (s.L && !s.lvl) s.L.on = false;
    });
    W.gen.on = S.gen;
    W.gen.hp = W.gen.max;
    W.sacs.forEach((s, i) => {
      s.dead = S.sacs.includes(i);
      s.hp = 100;
      s.m.visible = !s.dead;
    });
    this.horde.show(false);
    const home = [
      [128.5, -3],
      [-45.6, -24]
    ];
    this.allies.forEach((a, i) => {
      a.on = a.met = !!S[a.k];
      a.down = false;
      a.hp = a.max;
      a.holdP = null;
      a.order = a.point = a.to = null;
      a.rest = a.pause = 0;
      a.show = true;
      a.v.set(0, 0, 0);
      if (a.on) a.p.set(pos[0] + (i ? 2 : -2), pos[1], pos[2] + 0.5);
      else a.p.set(home[i][0], 0, home[i][1]);
    });
    this.a.real(Boolean(S.house));
    if (S.house) this.houseSet();
    if (S.church) {
      this.clearFoes();
      if (!S.boss && !S.fallen)
        for (const [k, x, z] of [
          ['thrall', 3, -110],
          ['ripper', 1, -128],
          ['thrall', 4, -136]
        ])
          this.addFoe(k, x, z, {});
    } else this.spawnDay();
    resetDistrict(this);
    this.stageReset();
    this.applyLight(1);
    this.ui.show('#hud');
  }
  holdStart(who = whoIs(this.opt.who)) {
    const S = fresh(who);
    Object.assign(S, {
      mode: 'hold',
      home: true,
      crossed: true,
      gen: true,
      mara: true,
      cole: true,
      shotgun: true,
      axes: true,
      carbine: true,
      time: 150,
      nights: 0,
      lvl: 4,
      hp: HUNTERS[who].hp + 12,
      pts: 3,
      crossbow: true,
      cleaver: true,
      hangman: true,
      matron: true,
      mag: { shotgun: 6, carbine: 20, crossbow: 1 },
      inv: { shells: 12, rounds: 40, medkit: 2, purge: 2, bottle: 2, bolts: 10 },
      stash: { wood: 24, scrap: 24, cloth: 8, alcohol: 4, powder: 8, silver: 4, parts: 10 }
    });
    S.run = Math.random().toString(36).slice(2, 12);
    return S;
  }
  start(m) {
    this.a.start();
    if (m === 'harbor') return this.landfall();
    if (m === 'hold') {
      this.reset(this.holdStart(), [0, 0, 74], PI);
      this.play();
      this.save(this.P.p);
      this.co?.restarted();
      this.ui.hint(
        'Hold <kbd>B</kbd> to fortify. <kbd>Tab</kbd> opens facilities and blood choices. <kbd>M</kbd> tracks the rooftop signal. Ring the bell to start the siege.',
        12
      );
      return;
    }
    this.arrive(fresh(whoIs(this.opt.who)));
  }
  title() {
    this.mode = 'menu';
    this.free();
    this.ui.show('#hud', false);
    this.a.x?.suspend();
    this.a.music.set('menu', { duck: 1 });
    this.co?.close();
    this.returnToMenu();
  }
  online(room) {
    this.co?.close();
    this.co = new Coop(this, room);
  }
  /* ---------- frame ---------- */
  applyLight(k) {
    const S = this.S,
      P = this.P,
      W = this.W,
      g = this.g;
    let a =
      S.done || this.endT > 0
        ? LIGHT.dawn
        : S.night
          ? LIGHT.night
          : S.home && S.time < 150 && !S.church && S.mode !== 'hold'
            ? LIGHT.late
            : LIGHT.dusk;
    const z = W.indoors(P.p.x, P.p.z);
    this.inz = z;
    let rim;
    if (W.mood) ({ rim, ...a } = W.mood());
    else if (z >= 0 && !S.done) {
      const r = W.roofs[z];
      a = { ...a, ...(r[2] > 100 ? LIGHT.metro : r[1] < -100 ? LIGHT.church : LIGHT.shop) };
    }
    const c = (this.L ||= Object.fromEntries(
      Object.entries(a).map(([q, v]) => [q, typeof v === 'number' && v > 255 ? C3(v) : v])
    ));
    for (const q in a) {
      if (c[q].isColor) c[q].lerp(C3(a[q]), k);
      // thicker fog creeps in over the street instead of switching on
      else c[q] = lerp(c[q], a[q], q === 'den' && k < 1 && z < 0 && a.den > c.den ? k * 0.15 : k);
    }
    g.scene.fog.color.copy(c.fog);
    g.scene.fog.density = c.den;
    U.uFogC.value.copy(c.fog);
    g.skyU.uTop.value.copy(c.top);
    g.skyU.uHor.value.copy(c.hor);
    g.skyU.uGl.value = c.gl;
    g.skyU.uFire.value = c.fire;
    const eclipse = S.done || this.endT > 0 ? 0 : S.night || W.mood ? 1 : .69;
    g.skyU.uMoon.value = lerp(g.skyU.uMoon.value, eclipse, k);
    g.hemi.intensity = c.hemi;
    g.hemi.color.copy(c.hc);
    g.hemi.groundColor.copy(c.gc);
    g.sunBaseIntensity = c.sun;
    g.sunBaseColor.copy(c.sc);
    g.stormExposure = z < 0 ? 1 : 0.15;
    if (g.rim) g.rim.intensity = rim ?? 0.44 + c.sun * 0.27;
    g.grade.uniforms.uExp.value = c.exp * this.opt.br;
    g.scene.environmentIntensity = c.env;
    if (g.hdri) {
      const key = S.done || this.endT > 0 ? 'dawn' : S.night || W.mood ? 'night' : 'dusk';
      if (g.hdri[key] && g.scene.environment !== g.hdri[key]) g.scene.environment = g.hdri[key];
    }
    if (S.map) {
      // sea air: a little clearer than the city, except when the fog comes in
      const thick = (S.night && omen(S.nights) === 'fog' ? 1.35 : 0.8) * (this.P.lamp ? 0.5 : 1) * (1 + 0.35 * (W.swell || 0));
      this.air = lerp(this.air ?? thick, thick, k);
      g.scene.fog.density *= this.air;
    }
    if (this.director?.blackoutT > 0) {
      g.hemi.intensity *= 0.35;
      g.sunBaseIntensity = 0;
      g.scene.environmentIntensity *= 0.25;
      if (g.rim) g.rim.intensity *= 0.2;
    }
  }
  camera(dt) {
    if (this.movie) return this.filmCamera();
    if (this.P.lamp) return this.lampCamera(dt);
    const P = this.P,
      a = P.aim * (this.heavyK = damp(this.heavyK ?? 1, GUNS[P.gun].power ? 0.3 : 1, 9, dt)),
      cam = this.g.cam,
      W = this.W;
    if (P.dead) this.pitch = damp(this.pitch, -0.5, 1.5, dt);
    const ex = P.ex || (P.tw && P.tw.kill) ? 1 : 0;
    this.exk = damp(this.exk || 0, ex, 7, dt);
    const run = P.sp > 5 ? 1 : 0;
    this.rk = damp(this.rk || 0, run, 4, dt);
    const y = this.yaw,
      p = this.pitch,
      f = V(Math.sin(y) * Math.cos(p), Math.sin(p), Math.cos(y) * Math.cos(p)),
      r = V(-Math.cos(y), 0, Math.sin(y));
    const T = _a.copy(P.p);
    // the camera has a little weight: it trails a burst of speed and catches up
    const G2 = (this.trail ||= V());
    if (dt > 0) {
      const e = 1 - Math.exp(-7 * dt),
        loose = (1 - a) * 0.052;
      G2.x += (clamp(P.v.x, -9, 9) * loose - G2.x) * e;
      G2.z += (clamp(P.v.z, -9, 9) * loose - G2.z) * e;
    }
    T.x -= G2.x;
    T.z -= G2.z;
    this.cy = this.cy === undefined || Math.abs(this.cy - P.p.y) > 4 ? P.p.y : damp(this.cy, P.p.y, 14, dt);
    T.y = this.cy + lerp(1.56, 1.02, P.crouch) + (P.dead || P.down ? -0.7 : 0) + a * 0.04;
    const bo = this.boss && !this.boss.dead ? 1 : 0;
    // small rooms: nearer, and more over the shoulder than beside it
    const tight = (this.tight = damp(this.tight || 0, W.tight ? 1 : 0, 3, dt));
    const back = lerp((2.55 + this.rk * 0.45 + bo * 0.9) * (1 - tight * 0.3), 1.4 - tight * 0.15, a) - this.exk * 0.55,
      sd = lerp(0.56, 0.62, a) * (1 - tight * 0.15) + this.exk * 0.25;
    const side = _b.copy(T).addScaledVector(r, sd);
    let k = W.ray(T, _c.copy(T).addScaledVector(r, sd + 0.25));
    if (k < 1) side.copy(T).addScaledVector(r, Math.max(0, k * (sd + 0.25) - 0.25));
    const want = _c.copy(side).addScaledVector(f, -back - 0.25);
    k = W.ray(side, want);
    const d = Math.max(0.35, k * (back + 0.25) - 0.25);
    this.cd = this.cd === undefined ? d : d < this.cd ? d : damp(this.cd, d, 6, dt);
    cam.position.copy(side).addScaledVector(f, -this.cd);
    if (cam.position.y < this.cy * 0 + 0.22) cam.position.y = 0.22;
    this.shake = Math.max(0, this.shake - dt * 1.4);
    const s = this.opt.motion ? this.shake * this.shake * 0.28 + this.rk * 0.003 : 0;
    const t = this.t * 22;
    cam.rotation.set(0, 0, 0);
    cam.lookAt(_c.copy(cam.position).add(f));
    cam.rotateX((noise2(t, 3) - 0.5) * s);
    cam.rotateY((noise2(t, 9) - 0.5) * s);
    cam.rotateZ((noise2(t, 15) - 0.5) * s);
    const fov = lerp(60 + (this.opt.motion ? this.rk * 5 : 0), 43, a) - this.exk * 9;
    if (Math.abs(cam.fov - fov) > 0.02) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }
    P.c.root.visible = this.cd > 0.55 && !(P.mist > 0);
    const L = this.g.torch;
    L.intensity = damp(L.intensity, P.torch ? W.torch || 230 : 0, 14, dt);
    L.position
      .copy(cam.position)
      .addScaledVector(r, 0.15)
      .addScaledVector(f, 0.5 + this.cd * 0.8);
    L.target.position.copy(L.position).addScaledVector(f, 10);
  }
  step(rdt) {
    const S = this.S,
      P = this.P;
    rdt = Math.min(rdt, 0.05);
    this.t += rdt;
    // time cannot bend for one player alone
    if (this.co) this.slow = 0;
    this.slow = Math.max(0, this.slow - rdt);
    this.ts = damp(this.ts, this.slow > 0 ? 0.32 : 1, 16, rdt);
    let dt = rdt * this.ts,
      own = dt;
    if (this.stop > 0) {
      this.stop -= rdt;
      own *= 0.06;
      if (!this.co) dt = own;
    }
    S.t += rdt;
    this.filmTick(rdt);
    this.rageTick(dt);
    this.ascendTick(dt);
    this.wardTick(dt);
    this.keyLook(rdt);
    this.hitT -= rdt;
    this.senseT -= rdt;
    this.senseC -= rdt;
    this.ft -= dt;
    if (this.ft <= 0) {
      this.ft = 0.4;
      this.W.flow(P.p.x, P.p.z, undefined, undefined, P.p.y);
    }
    this.simDt = dt;
    this.co?.before(dt);
    this.player(own);
    this.co?.listen(true);
    if (this.movie?.hold)
      for (const e of this.foes) {
        if (e.dead) e.update(dt);
        else if (e === this.boss || e.dist < 30) {
          e.c.update(dt, { alert: 1 });
          e.sync();
        }
      }
    else for (const e of this.foes) e.prop ? (e.c.update(dt, { alert: 1 }), e.sync()) : e.update(dt);
    this.haz.update(dt);
    this.gore.update(dt);
    this.bladeTrails(dt);
    this.stageTick(dt);
    this.endingFx(dt);
    if (this.foes.some((e) => e.gone))
      this.foes = this.foes.filter((e) => {
        if (e.gone) e.dispose();
        return !e.gone;
      });
    for (const a of this.allies) a.update(dt);
    this.co?.listen(false);
    if (this.movie) this.prompts = [];
    else this.interact(dt);
    this.defences(dt);
    this.harborTick(dt);
    if (S.house) this.houseTick(dt);
    this.props.update(dt);
    if (!this.movie) {
      this.nests.update(dt, this);
      this.director.update(dt);
      trackerTick(this, dt);
      this.chatter(dt);
      districtTick(this, dt);
    }
    if (S.night) this.siegeTick(dt);
    this.horde.update(dt);
    if (!this.movie) this.powersTick(dt);
    this.ordersTick(dt);
    if (!this.movie) this.story(dt);
    for (const b of this.bombs) {
      b.t += dt;
      b.v.y -= 15 * dt;
      const n = _a.copy(b.m.position).addScaledVector(b.v, dt);
      const k = this.W.ray(b.m.position, n);
      const hitF = this.foes.some(
          (e) =>
            !e.dead && Math.hypot(e.p.x - n.x, e.p.z - n.z) < e.r + 0.2 && n.y < e.p.y + e.c.h && n.y > e.p.y
        ),
        sac = this.W.sacs.some((s) => !s.dead && Math.hypot(s.x - n.x, s.y - n.y, s.z - n.z) < 1.2);
      b.m.position.copy(n);
      this.g.puff(n, 1, { c: [1.2, 0.4, 3], a: 0, sp: 0.4, s: 0.03, life: 0.4, g: 0 });
      if (n.y < 0.1 || k < 1 || hitF || sac || b.t > 3) {
        b.x = 1;
        if (k < 1) b.m.position.addScaledVector(b.v, -dt);
        this.purge(b.m.position.clone().setY(Math.max(0.3, b.m.position.y)), b.by);
        this.g.scene.remove(b.m);
      }
    }
    this.bombs = this.bombs.filter((b) => !b.x);
    if (this.beamT > 0) {
      this.beamT -= dt * 1.7;
      const q = 1 - this.beamT;
      this.beam.scale.setScalar(0.6 + 6 * Math.pow(q, 0.4));
      this.beam.material.uniforms.opacity.value = Math.max(0, this.beamT);
      this.beam.material.uniforms.uT.value = this.t;
      this.purL.i = 260 * Math.max(0, this.beamT);
      if (this.beamT <= 0) {
        this.beam.visible = false;
        this.purL.on = false;
      }
    }
    this.co?.after(rdt);
    if (this.muT > 0 && (this.muT -= dt) <= 0) this.muz.visible = false;
    for (const q of this.picks) {
      q.t -= dt;
      q.m.position.y = q.y + 0.12 + Math.sin(this.t * 3) * 0.03;
      if (dist2(q.m.position, P.p) < 1.3 && !(S.house && Math.abs(q.y - P.p.y) > 1.5) && !P.dead && !P.down) {
        const l = this.give(q.k, q.n);
        if (l < q.n) this.a.play('reload');
        q.n = l;
      }
      if (q.n <= 0 || q.t <= 0) {
        this.g.scene.remove(q.m);
        q.x = 1;
      }
    }
    this.picks = this.picks.filter((q) => !q.x);
    for (const s of this.W.sacs)
      if (!s.dead) {
        s.t = Math.max(0, s.t - dt * 3);
        const b = 1 + Math.sin(this.t * 2.2 + s.z) * 0.04 + s.t * 0.08;
        s.m.scale.setScalar(b);
        s.m.material.emissiveIntensity = 1 + Math.sin(this.t * 2.2 + s.z) * 0.5 + s.t * 5;
      }
    if (this.opt.motion && this.inz < 0 && this.g.storm.age >= 4 && Math.random() < rdt * 0.055) {
      const delay = this.g.strike(P.p, this.yaw);
      setTimeout(() => this.a.play('thunder'), delay);
    }
    this.W.tick(this.t);
    direct(this.W, this.t, rdt, this);
    for (const b of this.W.bodies) b.visible = b.position.distanceTo(P.p) < 34;
    for (const l of this.W.loot) {
      l.g.visible = l.g.position.distanceTo(P.p) < 38;
      if (l.g.visible) l.mark.position.y = l.my + Math.sin(this.t * 2.2 + l.x) * 0.04;
    }
    this.applyLight(1 - Math.exp(-1.6 * rdt));
    if (this.recoil > 1e-4) {
      const q = this.recoil * (1 - Math.exp(-9 * rdt));
      this.recoil -= q;
      this.pitch -= q;
    }
    this.camera(rdt);
    const auto = this.md && this.aimClick && (this.rd || GUNS[P.gun].power) && GUNS[P.gun].auto;
    if ((auto || this.shotBuffer > 0) && P.aim >= 0.6 && !P.fcd && !this.busy()) {
      this.fire();
      this.shotBuffer = 0;
    }
    this.shotBuffer = Math.max(0, this.shotBuffer - rdt);
    const hu = this.g.grade.uniforms;
    hu.uRage.value = damp(hu.uRage.value, this.red() ? 1 : 0, 6, dt);
    hu.uHurt.value = P.hurtT * 0.8;
    hu.uLow.value = P.hp / P.max < 0.3 ? 0.55 * (1 - P.hp / P.max / 0.3) + 0.2 : 0;
    hu.uSense.value = damp(hu.uSense.value, this.senseT > 0 ? 1 : 0, 8, rdt);
    hu.uFade.value = damp(hu.uFade.value, 0, 3, rdt);
    hu.uWarm.value = Math.max(damp(hu.uWarm.value, S.done ? 1 : 0, S.done ? 0.6 : 2, rdt), this.sunT > 0 ? this.sunT : 0);
    hu.uBlood.value = damp(hu.uBlood.value, this.director?.eventKind() === 'blood_moon' ? 0.85 : 0, 2, rdt);
    this.g.uv = this.senseT > 0 || this.purL.on ? 1 : 0;
    const near = this.foes.filter((e) => !e.dead && (e.hunting || e.st === 'siege') && e.dist < 32 && !(e.tracker && !e.tracker.go)).length;
    // a fight keeps its music for a while after the last enemy drops, so it does not flicker on and off
    this.fightT = near ? 9 : Math.max(0, (this.fightT || 0) - rdt);
    this.a.tick(rdt, {
      cue: this.outro ? 'end' : S.house ? this.houseCue() : this.boss && !this.boss.dead ? (this.boss.k === 'warlord' ? 'warlord' : 'boss') : S.night ? 'siege' : this.fightT > 0 ? 'fight' : 'calm',
      night: S.nights,
      cam: this.g.cam,
      danger: this.boss && !this.boss.dead ? 1 : clamp(near / 5 + (near ? 0.3 : 0) + (S.night ? 0.25 : 0)),
      inside: this.inz >= 0,
      boss: Boolean(this.boss && !this.boss.dead),
      siege: Boolean(S.night),
      film: Boolean(this.movie),
      hush: Boolean(S.house && S.hs === 6),
      still: Boolean(S.house && this.bedT), // nothing plays while she is there
      gen: this.W.gen.on && dist2(P.p, this.W.gen) < 40 ? V(0, 1, 80) : null,
      hp: P.hp / P.max
    });
    this.ui.tick(rdt);
    this.g.tick(dt, this.t, this.movie ? (S.house ? _a.copy(this.g.cam.position) : _a.copy(this.g.cam.position).setY(0)) : P.p, rdt);
    this.throwShades();
  }
}
Object.assign(Game.prototype, blackwater, orders, powers, arsenal, film, story, arrival, hunters, keyboard, ascended, voice);
