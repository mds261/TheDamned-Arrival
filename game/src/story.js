import { epilogue } from './district.js';
// The story: who says what, what they ask for, and how it ends. Mixed into Game.
import * as THREE from 'three';
import { V, clamp, rand, dist2 } from './util.js';
import { U } from './gfx.js';
import { makeGun, makeCleaver } from './characters.js';
import { read, write } from './checkpoints.js';

export const SEALS = [
  {
    x: 34, z: -54, l: 'The gardener’s seal', zone: 'garden',
    text: 'A disc of black iron, warm as a hand. On the back, scratched with a pruning knife: AU.',
    say: [['INES', 'That is one. The gardener buried it under the roses. She said nothing would grow there after.']],
    guard: [['stalker', 30, -46], ['stalker', 42, -50], ['spitter', 40, -58]]
  },
  {
    x: -45, z: 34, l: 'The chaplain’s seal', zone: 'army camp',
    text: 'It is sewn into a stole with fishing line. Two letters cut into the rim: RE.',
    say: [['INES', 'The chaplain had his men sleep in a ring around it. It was not to protect them from outside.']],
    guard: [['brute', -40, 25], ['knight', -34, 36], ['thrall', -52, 28]]
  },
  {
    x: -112, z: 4.6, l: 'The pilot’s seal', zone: 'quarantine bridge',
    text: 'Bolted inside a flight case that survived the crash without a mark on it. The rim reads: LIAN.',
    say: [['INES', 'He tried to fly it out. Of course he did. Some things do not want to leave.']],
    guard: [['ripper', -104, 2], ['ripper', -121, -2], ['screamer', -128, 2], ['spitter', -98, -3]]
  }
];

// Appended to the six papers the first version shipped with, so old saves keep their order.
export const NOTES = [
  [-98.6, 4.6, 'Cockpit recorder, last page', 'He keeps asking what is in the case. I told him it is a paperweight. It is getting heavier. We are losing height and the engine is fine.'],
  [112, -4.9, 'Mara’s tally', 'Day one, forty on the platform. Day two, nineteen. Today I counted one, and she was wearing the station master’s coat. She curtsied to me.'],
  [-28.5, -57, 'Hangman’s ledger', 'Hanged eleven, cut down eleven, buried nine. Prisoner Cole swears he heard two of them walk home. Doubled the rope. Doubled the locks on his door.'],
  [45, 30.5, 'Tanker driver’s letter', 'Love, the road out is burning on both sides of the river. Whatever they tell you, it was not only here. Do not come to the bridge.'],
  [-50, 36.6, 'Chaplain’s order of service', 'There is a name for him, from when he was a boy. We broke it in three so that no one could call him by it. I have come to think that was the cruelty that made him.'],
  [-11.6, 85.6, 'Ines, unsent', 'Bitten the first night, left wrist, two small marks like a stapler. The violet lamps keep it slow. I have not told them. They look at me as if I am the one who is safe.', 2]
];

const TALK = {
  start: [
    ['INES', 'You look worse than you sounded. Sit if you like. No? Nobody ever sits.'],
    ['INES', 'I keep the radio and I keep the count. Fourteen of us on Monday. You make it two.'],
    ['INES', 'Take these. The generator wants two cans of fuel and two sets of parts. So do we.']
  ],
  night: [
    ['INES', 'They come when the light goes. Always the fence first, then the generator.'],
    ['INES', 'Spikes slow them. A violet lamp burns them. A closed gate only makes them cross.']
  ],
  hunters: [
    ['INES', 'Two voices left on the band. Mara drove the last train in. Something on that platform sings to her.'],
    ['INES', 'Cole dug graves for the prison. They locked him in the courtyard with the hangman. The hangman did not stay dead.'],
    ['INES', 'And there are nests. Red, wet, breathing. Burn three for me and I will make it worth the walk.']
  ],
  seals: [
    ['INES', 'I have been reading the Bishop’s papers. The curtain across the cathedral door is his blood, and it will not part for us.'],
    ['INES', 'Three seals held it shut. The gardener took one. The army chaplain took one. A pilot tried to fly the last one out.'],
    ['INES', 'Bring all three. And if you find any more writing out there, read it. All of it. I think it matters.']
  ],
  bitten: [
    ['INES', 'You read it on my face. Yes. The first night. I count hours now instead of people.'],
    ['INES', 'If I start to sing, do not let Mara be the one to do it.']
  ],
  end: [
    ['INES', 'The curtain is down. I can hear him breathing from here, and I am not using the radio.'],
    ['INES', 'Take fire. Take the violet kind. And come back, because I have run out of people to count.']
  ]
};
// what changes when someone else crosses the bridge
const BY = {
  mara: {
    hunters: [
      ['INES', 'Two voices left on the band. One is the Hunter, under your platform. Something down there is singing to him.'],
      ['MARA', 'He opened the last carriage so we could run. I am not leaving him in it.'],
      ['INES', 'The other is Cole. He dug graves for the prison. They locked him in the courtyard with the hangman, and the hangman did not stay dead.'],
      ['INES', 'And there are nests. Red, wet, breathing. Burn three for me and I will make it worth the walk.']
    ],
    bitten: [
      ['INES', 'You read it on my face. Yes. The first night. I count hours now instead of people.'],
      ['INES', 'If I start to sing, Mara, do not be the one to do it. Ask Cole.']
    ]
  },
  cole: {
    hunters: [
      ['INES', 'Two voices left on the band. Mara drove the last train in. Something on that platform sings to her.'],
      ['INES', 'The other keeps ringing the prison bell. Three times, then a rest.'],
      ['COLE', 'That is the Hunter. He led the Hangman off so I could cut myself loose. He is in my yard, in my place.'],
      ['INES', 'And there are nests. Red, wet, breathing. Burn three for me and I will make it worth the walk.']
    ]
  }
};
const IDLE = [
  'Static, static, a man reading football scores from last spring. Static.',
  'If you find coffee, I will forgive anything.',
  'The lamps hum in B flat. I have started to hate B flat.',
  'Sleep? I tried it on Tuesday.'
];

const BANTER = [
  ['b1', (p) => p.x < -80, [['MARA', 'I watched this bridge close from the last carriage. They waved.'], ['COLE', 'Who waved?'], ['MARA', 'Everyone. Both sides.']]],
  ['b2', (p) => p.x > 20 && p.z < -20 && p.z > -64, [['COLE', 'Good soil here. You could get a man down six feet in an hour.'], ['MARA', 'You need a different hobby.']]],
  ['b3', (p) => p.x < -24 && p.z > 14 && p.z < 42, [['MARA', 'Cots in a circle, boots pointing in. Who sleeps like that?'], ['COLE', 'People guarding something from themselves.']]],
  ['b4', (p) => Math.abs(p.x) < 14 && p.z < -60 && p.z > -88, [['COLE', 'I dug for the Bishop once. Small grave. He paid in silver and told me not to look.'], ['MARA', 'And?'], ['COLE', 'And I looked. It was full of keys.']]],
  ['b5', (p) => p.x > 62, [['MARA', 'I left the lights on in the cab. Stupid. As if I was coming back for a second shift.']]]
];

const ENDS = {
  lock: { title: 'The Lock', line: 'Someone has to hold the door.' },
  road: { title: 'The Long Road', line: 'You walked out. So did something else.' },
  name: { title: 'First Light', line: 'He had a name, and someone finally used it.' }
};
export const endingsFound = () => (Array.isArray(read('damnedEnds')) ? read('damnedEnds') : []);

// a page in somebody's hand
function written() {
  const c = document.createElement('canvas'),
    x = c.getContext('2d');
  c.width = 128;
  c.height = 170;
  x.fillStyle = '#d8c9a4';
  x.fillRect(0, 0, 128, 170);
  for (let i = 0; i < 26; i++) {
    x.fillStyle = `rgba(96,66,30,${Math.random() * 0.1})`;
    x.beginPath();
    x.arc(Math.random() * 128, Math.random() * 170, 4 + Math.random() * 22, 0, 7);
    x.fill();
  }
  x.strokeStyle = 'rgba(38,24,14,.85)';
  for (let y = 15; y < 158; y += 9) {
    x.beginPath();
    for (let i = 11; i < (y > 145 ? 56 : 112 + (y % 7)); i += 1.7) x.lineTo(i, y + (Math.random() - 0.5) * 5 * (Math.sin(i * 0.55 + y) > -0.75));
    x.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export const story = {
  /* ---------- props the story needs ---------- */
  // nearest open floor to a point, so nothing lands inside a wall
  settle(x, z) {
    const W = this.W,
      free = (a, b) => {
        for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) if ((i === 0 || j === 0) && W.blk[Math.floor(a + i * 0.7 - W.nx0) + Math.floor(b + j * 0.7 - W.nz0) * W.nw]) return false;
        return true;
      };
    for (let r = 0; r < 7; r += 0.5)
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * 6.283,
          q = V(x + Math.sin(a) * r, 0, z + Math.cos(a) * r);
        if (free(q.x, q.z)) return q;
        if (!r) break;
      }
    return V(x, 0, z);
  },
  // loose pages lying about, for whichever map is being set
  pages(list) {
    const map = written(),
      house = this.W.id === 'house', // a torch at arm's length needs no help
      paper = new THREE.MeshStandardMaterial({ map, emissiveMap: map, emissive: house ? 0 : 0x7a6a48, roughness: 0.9, side: 2 });
    paper.color.setScalar(house ? 0.4 : 1);
    for (const n of list) {
      n.m = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.32).rotateX(-Math.PI / 2 + 0.12), paper);
      // a page with a height of its own lies on a table: it stays where it was put
      const p = n.y === undefined ? this.settle(n.x, n.z) : n;
      n.x = p.x;
      n.z = p.z;
      n.m.position.set(n.x, n.y ?? 0.07 + this.W.floor(n.x, n.z, 1), n.z);
      n.m.rotation.y = n.x * 3;
      n.m.receiveShadow = house;
      this.g.scene.add(n.m);
    }
  },
  // the props a new map needs; only the city has the story's
  setStage() {
    const s = this.g.scene,
      W = this.W;
    if (W.id !== 'city') return this.pages(W.notes);
    for (const [x, z, t, b, nights] of NOTES) W.notes.push({ x, z, t, b, nights: nights || 0, got: false });
    W.notes.push(...(W.fieldNotes || []));
    this.pages(W.notes);
    const iron = new THREE.MeshStandardMaterial({ color: 0x17181b, roughness: 0.35, metalness: 0.9 }),
      hot = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.25, 0.12) });
    this.seals = SEALS.map((d, i) => {
      const g = new THREE.Group(),
        p = this.settle(d.x, d.z);
      const add = (geo, m, y = 0) => {
        const q = new THREE.Mesh(geo, m);
        q.position.y = y;
        q.castShadow = true;
        g.add(q);
      };
      add(new THREE.CylinderGeometry(0.2, 0.2, 0.045, 32).rotateX(Math.PI / 2), iron);
      add(new THREE.TorusGeometry(0.2, 0.025, 8, 32), iron);
      add(new THREE.TorusGeometry(0.13, 0.008, 6, 32), hot);
      for (let k = 0; k < 3; k++) {
        const b = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.24, 0.056), hot);
        b.rotation.z = (k * Math.PI) / 3 + i * 0.4;
        g.add(b);
      }
      g.position.set(p.x, 1.1, p.z);
      s.add(g);
      const L = this.g.light(V(p.x, 1.3, p.z), 0xff3a1c, 14, 7, 0.2);
      return { ...d, x: p.x, z: p.z, g, L };
    });
    const c = makeGun('crossbow'),
      cp = this.settle(-30, 21),
      k = makeCleaver();
    c.position.set(cp.x, 0.16, cp.z);
    c.rotation.set(0, 0.7, 1.45);
    k.position.set(0, 0.12, 0);
    k.rotation.set(0.04, 0, 1.5);
    s.add(c, k);
    this.finds = [
      { k: 'crossbow', t: 'Take the crossbow', x: cp.x, z: cp.z, m: c, on: () => !this.S.crossbow },
      { k: 'cleaver', t: 'Take the cleaver', x: 0, z: 0, m: k, on: () => this.S.hangman && !this.S.cleaver }
    ];
    // the curtain of blood across the cathedral door
    this.veil = new THREE.Mesh(
      new THREE.PlaneGeometry(8.6, 8.2, 24, 24),
      new THREE.ShaderMaterial({
        transparent: true,
        side: 2,
        depthWrite: false,
        uniforms: { uT: U.uT, uNoise: U.uNoise, uA: { value: 1 } },
        vertexShader: 'varying vec2 u; uniform float uT; void main(){ u=uv; vec3 p=position; p.z+=sin(p.x*1.7+uT*1.3)*.12+sin(p.y*2.3-uT*1.9)*.08; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }',
        fragmentShader: 'varying vec2 u; uniform float uT,uA; uniform sampler2D uNoise; void main(){ float n=texture2D(uNoise,vec2(u.x*1.6,u.y*.28+uT*.045)).r, m=texture2D(uNoise,vec2(u.x*3.1+.4,u.y*.5+uT*.09)).g; float v=pow(smoothstep(.42,.72,n*.6+m*.45),2.); float hole=smoothstep(uA*1.3-.3,uA*1.3,n); float drip=smoothstep(.55,.8,texture2D(uNoise,vec2(u.x*7.,u.y*.16+uT*.13)).g); vec3 c=vec3(.03,.001,.002)+vec3(.42,.012,.01)*v+vec3(.5,.03,.02)*drip*v; gl_FragColor=vec4(c,(.9+.1*v)*(1.-hole)); }'
      })
    );
    this.veil.position.set(0, 4, -89.9);
    this.veil.renderOrder = 8;
    s.add(this.veil);
    this.veilCol = W.col(0, -89.9, 8.4, 0.5, 6.4);
    this.veilL = this.g.light(V(0, 3, -87), 0xff1a10, 60, 18, 0.25);
  },
  setVeil(on) {
    if (!this.veil) return;
    if (this.W.id !== 'city') return void (this.veilL.on = false);
    this.W.restamp(this.veilCol, on);
    this.veilL.on = on;
    this.veilA = on ? 1 : 0;
  },
  stageReset() {
    const S = this.S;
    this.guard = [];
    this.metBoss = 0;
    this.setVeil(!S.church && S.seals.length < 3);
    if (this.veil) this.veil.visible = this.veilCol.on && this.W.id === 'city';
    this.ines.hide = false;
    this.ines.kneel = 0;
    this.ines.p.set(-12.3, 0, 81.5);
    this.ines.y0 = this.ines.yaw = -Math.PI / 2;
    const f = this.finds[1];
    if (f && S.hangman && !S.cleaver) this.place_(f, S.cleaverAt || [-36, -44]);
  },
  place_(f, [x, z]) {
    const p = this.settle(x, z);
    f.x = p.x;
    f.z = p.z;
    f.m.position.set(p.x, 0.12, p.z);
  },
  stageTick(dt) {
    const S = this.S,
      P = this.P;
    this.ines.update(dt);
    if (this.veil) {
      const u = this.veil.material.uniforms.uA;
      u.value += (this.veilA - u.value) * Math.min(1, dt * 0.8);
      this.veil.visible = u.value > 0.03 && P.p.z < 10;
    }
    for (const f of this.finds) f.m.visible = f.on() && dist2(f, P.p) < 60;
    if (this.W.id !== 'city') {
      for (const n of this.W.notes) n.m.visible = !n.got && S.nights >= (n.nights || 0) && dist2(n, P.p) < 40;
      return;
    }
    for (const n of this.W.notes) n.m.visible = !n.got && S.nights >= (n.nights || 0) && dist2(n, P.p) < 40;
    this.seals.forEach((q, i) => {
      const on = this.sealTime() && !S.seals.includes(i);
      q.g.visible = q.L.on = on && dist2(q, P.p) < 70;
      if (!q.g.visible) return;
      q.g.rotation.y += dt * 0.8;
      q.g.position.y = 1.1 + Math.sin(this.t * 1.6 + i) * 0.08;
      if (!this.guard[i] && dist2(q, P.p) < 24 && !S.night) {
        this.guard[i] = 1;
        for (const [k, x, z] of q.guard) {
          const p = this.settle(x, z);
          if (dist2(p, P.p) > 6) this.addFoe(k, p.x, p.z, {});
        }
        this.a.play('growl', V(q.x, 1, q.z));
      }
    });
    if (S.mode === 'story' && S.mara && S.cole && !S.night && !this.movie && !this.ui.cs && !this.foes.some((e) => e.hunting && !e.dead))
      for (const [k, f, L] of BANTER)
        if (!S.seen[k] && f(P.p)) {
          S.seen[k] = 1;
          for (const [w, t] of L) this.ui.say(w, t);
        }
  },
  // after the first night, the radio brings each lead their own reason to go back
  voices() {
    const say = (w, t) => this.ui.say(w, t);
    if (this.is('mara')) {
      say('INES', 'You are alive. Good. The metro speakers just came on by themselves. Someone is reading out the stations.');
      say('MARA', 'That is my platform. The Hunter stayed behind to open the last carriage. He is still alive.');
      say('INES', 'East, then. And there is a man called Cole in the courtyard, north-west. We need them both.');
    } else if (this.is('cole')) {
      say('INES', 'You are alive. Good. Mara is on the radio from the metro, east. And under her, very faint, there is a bell.');
      this.a.play('bell');
      say('COLE', 'That is the prison bell. The Hunter drew the Hangman away and took my place. He is still ringing it.');
      say('INES', 'The courtyard is north-west. Bring them both home.');
    } else {
      say('INES', 'You are alive. Good. I have two voices on the radio, Mara and Cole.');
      say('INES', 'She is in the metro, east. He is in the courtyard, north-west. We need them both.');
    }
  },
  // the Hunter, found in place of whoever is out looking for them. He hands over what the lead does not have.
  thanks(a) {
    const S = this.S,
      say = (t) => this.ui.say('HUNTER', t);
    if (a.k === 'mara') {
      say('The carriage doors were stuck. Then she started reading out the stations, and I stopped wanting to leave.');
      if (!S.shotgun) {
        S.shotgun = true;
        this.give('shells', 10);
        this.P.mag.shotgun = 6;
        say('Take the pump gun. You will want something for when they get close.');
        this.ui.hint('<kbd>1</kbd><kbd>2</kbd> switch guns. <kbd>Z</kbd> gives your allies orders.');
      }
      say('The tall ones in plate? Bullets slide off. Break their balance, then break them.');
    } else {
      say('You were supposed to keep walking, Cole.');
      if (S.axes === false) {
        S.axes = true;
        say('Take my spare axes. They are quicker than that thing you carry.');
        this.ui.hint('<kbd>4</kbd> changes between the cleaver and the axes. <kbd>Z</kbd> gives your allies orders.');
      }
      say('I have been inside that cathedral. There are things growing on the pillars. Violet fire is all that hurts them.');
    }
  },
  sealTime() {
    const S = this.S;
    return S.mode === 'story' && S.mara && S.cole && S.nights >= 2 && !S.church;
  },
  storyPrompts(pr, near) {
    const S = this.S,
      P = this.P;
    if (!this.use)
      for (const f of this.finds)
        if (f.on() && near(f, 1.8)) {
          pr.push({ k: 'E', t: f.t });
          this.use = () => {
            this.pickup(f.k);
            this.checkpoint();
          };
        }
    if (!this.use && this.sealTime())
      this.seals.forEach((q, i) => {
        if (S.seals.includes(i) || !near(q, 2)) return;
        if (this.foes.some((e) => !e.dead && e.hunting && dist2(e.p, P.p) < 16)) return pr.push({ k: 'E', t: 'Clear the vampires first', no: 1 });
        pr.push({ k: 'E', t: 'Take the seal' });
        this.use = () => this.takeSeal(q, i);
      });
    if (!this.use && S.home && near(this.ines.p, 2.3) && !this.ines.hide) {
      const k = this.talkKey();
      pr.push({ k: 'E', t: 'Talk to Ines', s: S.talk !== k ? 'She has something to say' : '' });
      this.use = () => this.talk();
    }
    if (!this.use && S.fallen && !S.done && Math.hypot(P.p.x, P.p.z + 147) < 4.2) {
      pr.push({ k: 'E', t: 'Stand at the altar' });
      this.use = () => this.altar();
    }
  },
  /* ---------- Ines ---------- */
  talkKey() {
    const S = this.S;
    if (S.mode !== 'story') return 'idle';
    if (S.seals.length >= 3 && S.nights >= 3) return 'end';
    if (S.notes.includes(11)) return 'bitten';
    if (S.nights >= 2 && S.mara && S.cole) return 'seals';
    if (S.nights >= 1) return 'hunters';
    return S.gen ? 'night' : 'start';
  },
  talk() {
    const S = this.S,
      k = this.talkKey();
    const L = TALK[k] && ((S.mode === 'story' && BY[S.who]?.[k]) || TALK[k]);
    this.ui.clearSubs();
    if (S.nk >= 3 && !S.tonic) {
      S.tonic = 1;
      this.recalc();
      this.P.hp = this.P.max;
      this.a.play('heal');
      this.ui.say('INES', 'Three nests. I felt every one of them go. Drink this. Do not ask what is in it.');
      this.ui.toast('Ines’s tonic: +25 maximum health', 'xp');
      this.xp(120, 'nests burned');
      return this.checkpoint();
    }
    if (S.talk === k || !TALK[k]) return this.ui.say('INES', IDLE[(this.idle = ((this.idle ?? -1) + 1) % IDLE.length)]);
    S.talk = k;
    for (const [w, t] of L) this.ui.say(w, t);
    const gift = { start: { medkit: 1, shells: 4 }, night: { wood: 4, scrap: 3 }, hunters: { bottle: 2, medkit: 1 }, seals: { purge: 1, bottle: 1 }, bitten: { silver: 2 }, end: { purge: 2, medkit: 1 } }[k];
    for (const g in gift) {
      const [q, n] = this.ammo(g, gift[g]),
        left = this.give(q, n);
      if (left) S.stash[q] = (S.stash[q] || 0) + left;
    }
    this.a.play('loot');
  },
  takeSeal(q, i) {
    const S = this.S;
    S.seals.push(i);
    this.a.play('seal', V(q.x, 1, q.z));
    this.slow = 0.4;
    this.g.puff(V(q.x, 1.1, q.z), 40, { c: [2.6, 0.25, 0.1], a: 0, sp: 5, s: 0.03, life: 1, g: 1 });
    this.xp(110, 'seal recovered');
    this.ui.news(q.l);
    this.ui.say('', q.text, 5);
    for (const [w, t] of q.say) this.ui.say(w, t);
    if (S.seals.length === 3) {
      this.ui.say('COLE', S.nights < 3 ? 'That is all three. He knows it. Tonight will be bad.' : 'That is all three. The door is open.');
      this.setVeil(false);
    }
    this.checkpoint();
  },
  /* ---------- bosses ---------- */
  bossTriggers() {
    const S = this.S,
      p = this.P.p;
    if (S.mode !== 'story' || S.night || this.boss || this.movie || S.nights < 1 || S.church) return;
    if (!S.matron && !S.mara && p.x > 104 && Math.abs(p.z) < 8) this.matronIn();
    if (!S.hangman && !S.cole && p.x < -25 && p.x > -53 && p.z < -25 && p.z > -62 && p.y < 2) this.hangmanIn();
  },
  duel(k, x, z, yaw) {
    const b = (this.boss = this.addFoe(k, x, z, {}));
    b.yaw = yaw;
    b.hunting = true;
    b.aw = 1;
    b.st = 'hunt';
    b.cd = 1.2;
    this.cue('boss_' + k, b.p);
    return b;
  },
  matronIn() {
    const P = this.P;
    this.checkpoint(V(101, 0, -2));
    for (const e of this.foes) if (e.p.x > 100 && !e.dead) e.gone = true;
    const b = this.duel('matriarch', 120, -1.6, -Math.PI / 2);
    P.p.x = Math.min(P.p.x, 106);
    this.yaw = P.yaw = Math.PI / 2;
    const head = () => b.c.world('head').add(V(0, 0.05, 0));
    this.film(
      [
        { dur: 2.6, from: V(108, 0.5, -3.4), to: V(110.5, 0.7, -3), look: () => V(120, 1.5, -1.6), fov: 34, fn: () => this.a.play('whisper', b.p) },
        { dur: 3.4, from: V(117.4, 1.7, -0.7), to: V(116.4, 1.5, -1.2), look: head, fov: 30, fov2: 38, title: [b.D.name, b.D.title], fn: () => { b.c.play('roar', { speed: 0.75 }); setTimeout(() => this.a.play('shriek', b.p), 500); } }
      ],
      () => {
        this.ui.say(this.allies[0].tag, this.is('mara') ? 'Mara? You came back. Then shoot her! She goes to ash when you crowd her, so watch behind you!' : 'You are real? Then shoot her! She goes to ash when you crowd her, so watch behind you!');
        this.ui.hint('When the Matriarch comes apart she will reappear close by. Move, then punish the lunge.', 11);
      },
      { hold: 1 }
    );
  },
  hangmanIn() {
    const P = this.P;
    this.checkpoint(P.p.clone());
    for (const e of this.foes) if (!e.dead && Math.abs(e.p.x + 36) < 18 && Math.abs(e.p.z + 43) < 20 && e.k !== 'thrall') e.gone = true;
    const q = this.settle(P.p.z > -44 ? -38 : -34, P.p.z > -44 ? -54 : -31),
      b = this.duel('hangman', q.x, q.z, Math.atan2(P.p.x - q.x, P.p.z - q.z)),
      f = V(Math.sin(b.yaw), 0, Math.cos(b.yaw)),
      r = V(f.z, 0, -f.x);
    this.yaw = P.yaw = b.yaw + Math.PI;
    const chest = () => b.c.world('head').add(V(0, -0.1, 0));
    this.film(
      [
        { dur: 2.4, from: V(b.p.x + f.x * 5 + r.x, 0.35, b.p.z + f.z * 5 + r.z), to: V(b.p.x + f.x * 4.2 + r.x, 0.5, b.p.z + f.z * 4.2 + r.z), look: () => V(b.p.x, 1.2, b.p.z), look2: chest, fov: 40, fn: () => this.a.play('knight', b.p) },
        { dur: 3.2, from: V(b.p.x + f.x * 3.2 - r.x * 0.8, 1.7, b.p.z + f.z * 3.2 - r.z * 0.8), to: V(b.p.x + f.x * 4.4 - r.x * 1.2, 1.4, b.p.z + f.z * 4.4 - r.z * 1.2), look: chest, fov: 34, title: [b.D.name, b.D.title], fn: () => { b.c.play('roar', { speed: 0.8 }); setTimeout(() => this.a.play('bellow', b.p), 450); this.shake = 0.6; } }
      ],
      () => {
        this.ui.say(this.allies[1].tag, this.is('cole') ? 'Cole! Behind you! He charges in a straight line. Let him meet a wall!' : 'That is the Hangman! He charges in a straight line. Let him meet a wall!');
        this.ui.hint('Dodge his charge near a wall and he will stun himself.', 11);
      },
      { hold: 1 }
    );
  },
  bossDown(b) {
    const S = this.S;
    this.boss = null;
    this.slow = 1.2;
    for (const e of this.foes) if (!e.dead && e !== b && e.hunting && dist2(e.p, b.p) < 40) e.hurt(9999, { type: 'exec', dir: V(0, 0, 1) });
    this.ui.news(b.D.name + ' is dead');
    this.a.play('quest');
    for (let i = 0; i < 3; i++) this.drop(b.p, ['purge', 'medkit', 'shells'][i], [1, 1, 6][i]);
    if (b.k === 'matriarch') {
      S.matron = true;
      this.ui.say('MARA', this.is('mara') ? 'I worked with her nine years. She announced the stations. Every one of them, by heart.' : 'She used to announce the stations. Every one of them, by heart.');
    }
    if (b.k === 'hangman') {
      S.hangman = true;
      S.cleaverAt = [b.p.x, b.p.z];
      this.place_(this.finds[1], S.cleaverAt);
      if (this.is('cole')) this.ui.say('COLE', 'Third time I have buried him. I will take the blade. He will not be needing it, again.');
      else this.ui.say('COLE', 'Third time I have buried him. Take his blade. He will not be needing it, again.');
    }
    setTimeout(() => !this.P.dead && this.S === S && this.checkpoint(), 1500);
  },
  /* ---------- the end ---------- */
  altar() {
    this.mode = 'card';
    this.free();
    this.ui.show('#hud', false);
    const all = this.W.notes.length,
      n = this.S.notes.length;
    const opts = [
      ['Take his place. Be the lock.', () => this.finish('lock')],
      ['Burn the altar and walk out.', () => this.finish('road')]
    ];
    if (n >= all) opts.push(['Speak his name.', () => this.finish('name')]);
    this.ui.card(
      'The altar',
      `He is dead, and the stone is still breathing. Whatever slept under it was never him. He was only the last one asked to hold it shut.\n\n${n >= all ? 'Three seals, three pieces of a name. You have read every page. You know what he was called.' : `You have read ${n} of ${all} papers. There is something here you do not know.`}`,
      opts
    );
  },
  actor(a, x, z, yaw) {
    a.p.set(x, 0, z);
    a.v.set(0, 0, 0);
    a.down = false;
    a.yaw = yaw;
    a.holdP = V(x, 0, z);
  },
  finish(kind) {
    this.outro = kind;
    const S = this.S,
      P = this.P,
      E = ENDS[kind],
      [mara, cole] = this.allies,
      I = this.ines,
      put = (x, z, yaw) => {
        P.p.set(x, 0, z);
        P.v.set(0, 0, 0);
        P.yaw = this.yaw = yaw;
        this.cy = undefined;
      };
    S.done = true;
    this.clearSave();
    write('damnedDone', 1);
    write('damnedEnds', [...new Set([...endingsFound(), kind])]);
    this.clearFoes();
    this.haz.clear();
    this.ui.clearSubs();
    this.ui.show('#hud');
    this.mode = 'play';
    const last = () => this.endCard(E);
    const PI = Math.PI;
    if (kind === 'lock')
      this.film(
        [
          {
            dur: 8, from: V(1.6, 1.3, -142.4), to: V(0.4, 3.4, -136), look: V(0, 1.2, -146.6), fov: 38,
            fn: () => { put(0, -146.5, 0); this.kneel = 1; this.actor(mara, -3, -138, PI); this.actor(cole, 3, -138, PI); this.a.play('seal', P.p); },
            say: [['MARA', 'There has to be another way.'], ['COLE', 'There is. It is worse.']]
          },
          { dur: 9, from: V(0, 2.6, -139), to: V(0, 6.2, -126), look: V(0, 1.3, -147), look2: V(0, 5, -148), fov: 46, say: [['', 'The stone closes the way a hand closes. The breathing slows, and finds yours, and stops.', 6]] },
          {
            dur: 11, from: V(-3.5, 1.5, 58), to: V(-1, 2.6, 50), look: V(0, 1.4, 66), look2: V(0, 3, 74), fov: 40, noHero: 1,
            fn: () => { this.setGate(true, 1); I.p.set(0, 0, 64.6); I.y0 = I.yaw = PI; this.actor(mara, -1.5, 64, PI); this.actor(cole, 1.6, 64.2, PI); this.kneel = 0; put(0, 40, 0); },
            say: [['INES', 'Morning. An actual morning. I had forgotten it does the windows first.', 5], ['INES', 'Leave the radio on. Someone might still be listening, down there.', 5]]
          }
        ],
        last,
        { perShot: 1 }
      );
    else if (kind === 'road')
      this.film(
        [
          {
            dur: 7, from: V(3.4, 1.2, -138), to: V(1.2, 2.2, -134), look: V(0, 1.4, -147), fov: 42,
            fn: () => { put(0, -139, 0); this.actor(mara, -2.4, -136, 0); this.actor(cole, 2.4, -136, 0); this.haz.pool('fire', 0, -145.6, 3, 40); this.haz.pool('fire', -2.6, -147, 2.2, 40); this.haz.pool('fire', 2.6, -147, 2.2, 40); this.a.play('whoomp', P.p); },
            say: [['COLE', 'Stone does not burn.'], ['MARA', 'This does. Do not look back at it.']]
          },
          {
            dur: 10, lin: 1, from: V(-142.5, 1.5, 1.2), to: V(-154, 1.7, 1.6), look: () => P.p.clone().setY(1.35), fov: 36,
            fn: () => { put(-134, 0.4, -PI / 2); this.autoW = V(-1, 0, 0); this.actor(mara, -132.4, -1.4, -PI / 2); this.actor(cole, -131.8, 2, -PI / 2); mara.holdP = V(-168, 0, -1.4); cole.holdP = V(-168, 0, 2); I.hide = true; },
            say: [['INES', 'You go on. I will keep the lamps lit until you find somebody.', 5], ['INES', 'I can see you from the roof. You are all so small.', 4]]
          },
          {
            dur: 8, from: V(-150, 2.2, 0.4), to: V(-146, 2.6, 0.4), look: V(-176, 1.6, 0), fov: 34, noHero: 1,
            fn: () => { this.autoW = null; put(-140, 0, -PI / 2); for (let i = 0; i < 7; i++) { const e = this.addFoe('husk', -168 - (i % 3) * 2.6, -5 + i * 1.7, {}); e.yaw = PI / 2; e.prop = 1; } this.a.play('growl', V(-170, 1, 0)); },
            say: [['', 'The road out is burning on both sides of the river. It was never only here.', 6]]
          }
        ],
        last,
        { perShot: 1 }
      );
    else
      this.film(
        [
          {
            dur: 8, from: V(1.1, 1.95, -150.2), to: V(0.5, 1.9, -149.6), look: V(0, 1.78, -146), fov: 34,
            fn: () => { put(0, -146.2, PI * 0.96); this.g.rainU.uAmt.value = 0; this.actor(mara, -3, -138, PI); this.actor(cole, 3, -138, PI); this.a.play('seal', P.p); },
            say: [['', 'You say it quietly, the way you would wake a child. Aurelian.', 5]]
          },
          {
            dur: 9, from: V(0, 3, -124), to: V(0, 10, -120), look: V(0, 2, -147), look2: V(0, 14, -149), fov: 48,
            fn: () => { this.ashUp = 1; this.a.play('choir', P.p); },
            say: [['', 'Under the stone something very old remembers being small, and afraid of the dark, and lets go.', 6]]
          },
          {
            dur: 12, from: V(-3.2, 1.6, 57.5), to: V(-1.4, 1.9, 58.8), look: V(0.2, 1.45, 64.8), fov: 36, fov2: 30,
            fn: () => { this.ashUp = 0; this.setGate(true, 1); I.p.set(0, 0, 64.6); I.y0 = I.yaw = PI; put(1.1, 62.4, -0.4); this.actor(mara, -1.7, 64.4, PI); this.actor(cole, 2.6, 64.8, PI); },
            say: [['INES', 'My wrist. Look at it. Look, there is nothing there.', 5], ['INES', 'Five of us. Write that down. It is going up.', 5]]
          }
        ],
        last,
        { perShot: 1 }
      );
  },
  endCard(E) {
    const S = this.S;
    this.kneel = 0;
    this.ashUp = 0;
    this.autoW = null;
    this.mode = 'end';
    this.free();
    this.ui.show('#hud', false);
    const m = (S.t / 60) | 0,
      found = endingsFound().length;
    this.ui.card(
      E.title,
      `${E.line}\n${epilogue(S)}\n\n${S.kills} vampires destroyed, ${S.silent} without a sound\n${S.nights} nights survived, level ${S.lvl}, ${S.notes.length} of ${this.W.notes.length} papers read\n${m} ${m === 1 ? 'minute' : 'minutes'}   ·   Endings found ${found} of 3`,
      [
        ['Hold the line: endless nights', () => this.start('hold')],
        ['Title screen', () => this.title()]
      ]
    );
  },
  endingFx(dt) {
    if (!this.ashUp) return;
    for (let i = 0; i < 4; i++)
      if (Math.random() < dt * 40)
        this.g.puff(V(rand(-7, 7), rand(0, 2), rand(-148, -128)), 1, { c: [1.6, 1.05, 0.5], a: 0.1, sp: 0.6, up: 3, s: 0.03, life: 3, g: -1.4 });
  }
};
