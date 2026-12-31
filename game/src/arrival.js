// The first chapter: the abandoned house outside the city, what nests in it, and who wakes up there. Mixed into Game.
// S.hs says how far it has got: 0 outside, 1 shut in, 2 found the charge, 3 the stairs are clear, 4 at his door, 5 it is open, 6 he is awake.
import * as THREE from 'three';
import { V, clamp, lerp, rand, smooth } from './util.js';
import { MAT } from './gfx.js';
import { UP, HANG } from './house.js';
import { Lord } from './lord.js';
import { makeWorld } from './state.js';

const _e = V(),
  _f = V(),
  PI = Math.PI,
  CANDLES = ['yard', 'hall', 'parlour', 'library', 'dining', 'kitchen'], // where something burns when you arrive
  LETTERS = [[2, 'Nursery'], [3, 'Bedroom']], // what has to be read before his doors open, by its place in W.notes
  BED = V(9.6, UP + 1.2, 9.6),
  POSTS = [[8.43, 8.68], [8.43, 10.1], [8.43, 10.3], [8.43, 10.52], [10.57, 8.68], [10.57, 10.52]], // of the bed, and the ends of its curtains
  CUP = V(12.1, 1, 0.5);

// lists that count things by their place in one map mean nothing in the next
export function leaveHouse(S, hp) {
  for (const k of ['house', 'hs', 'short', 'hunt', 'waypoint']) delete S[k];
  return Object.assign(S, { opened: [], notes: [], dead: [], sacs: [], smashed: [], partialLoot: {}, segs: null, slots: null, world: makeWorld(), hp: Math.max(hp, 80) });
}

export const arrival = {
  /* ---------- in ---------- */
  // a new story: matt's film of the walk up to the house (skipped while the file is missing), then the gate
  arrive(S) {
    Object.assign(S, { house: true, hs: 0 });
    this.reset(S, [-33, 0, 0], PI / 2);
    this.cine('intro_house.mp4', [], (seen) => {
      this.save(this.P.p);
      this.approach(seen);
    }, 180);
  },
  // the first look at the house, unless the film has just shown it
  approach(seen) {
    const first = [this.allies[0].tag, 'Eleven people walked up this path. Nobody has seen them walk back.', 4.4],
      then = [this.who().tag, 'Stay on the road. If I am not out by dawn, burn it.', 3.8],
      go = () => {
        this.S.seen.h1 = 1;
        this.ui.hint('<kbd>W A S D</kbd> move, <kbd>Mouse</kbd> look.<br>Follow the gold diamond. <kbd>M</kbd> opens your map.');
      };
    if (seen) {
      for (const l of [first, then]) this.ui.say(...l);
      return go();
    }
    this.film(
      [
        { from: V(-35.2, 6.4, -8.5), to: V(-34.6, 4.6, -5.6), look: V(-2, 7, -2.4), look2: V(-2, 5.6, -1.6), dur: 7.6, wait: 1, fov: 54, fov2: 49, dof: 0, title: ['Harrow House', 'Eleven miles from Saint 09'], say: [first] },
        { from: V(-35.7, 1.5, 0.9), to: V(-35.1, 1.62, 0.65), look: V(-20, 2.6, 0), look2: V(-20, 2.2, 0), dur: 5.2, wait: 1, fov: 50, dof: 0, say: [then] }
      ],
      go
    );
  },
  // puts the house in the state a checkpoint left it in
  houseSet() {
    const { S, W, g } = this,
      n = S.hs;
    this.turning = [];
    this.waiting = [];
    this.eyes = null;
    this.burnK = this.omenT = this.rockT = this.failT = this.bedT = 0;
    W.fail = 1;
    this.risen = false;
    this.flight = null;
    this.quiet = 12;
    W.force = null;
    W.burnU.value = 0;
    W.growth.visible = n < 3;
    W.restamp(W.growC, n < 3);
    this.P.torch = n > 0; // nobody should wake up blind
    W.gate(W.front, !n);
    W.gate(W.short, Boolean(S.short));
    W.gate(W.doors, n > 4);
    W.barred.visible = !S.short;
    W.omen.visible = !n;
    W.omen.material.opacity = 1;
    W.tracery.visible = W.thin.rose.visible = true;
    W.beamU.uK.value = 1;
    W.snuff(false);
    for (const q of CANDLES) W.snuff(Boolean(S.seen.in_gallery || (q === 'kitchen' && n > 1)), q);
    W.fireL.out = true;
    W.fireL.on = false;
    W.swing(W.cup, S.seen.cup ? 0 : 0.6, 0);
    for (const o of W.guest) o.visible = false;
    W.notes[3].nights = S.seen.bed ? 0 : 1; // no night passes here: it is out of reach until she has been
    W.satchel.stock = { purge: 1, medkit: 1 };
    g.skyU.uPale.value = 1;
    // he is in his place from the start, and seen only from the last two rooms
    if (!W.lord) {
      W.lord = new Lord();
      g.scene.add(W.lord.root);
      W.kids.add(W.lord.root);
      this.glaze();
    }
    if (!W.eyes) {
      W.eyes = new THREE.Group();
      for (const x of [-1, 1])
        for (const [r, c, z] of [[0.13, [0.16, 0.008, 0.003], 0], [0.03, [9, 0.35, 0.08], 0.01]]) {
          // a glow that fades to nothing, and the slanted eye in it
          const e = new THREE.CircleGeometry(r, 16),
            n = e.getAttribute('position').count;
          e.setAttribute('color', new THREE.Float32BufferAttribute(Array.from({ length: n * 3 }, (_, i) => (i > 2 && z === 0 ? 0 : c[i % 3])), 3));
          const o = new THREE.Mesh(e, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
          o.position.set(x * 0.075, 0, z);
          if (z) {
            o.scale.y = 0.5;
            o.rotation.z = x * 0.4;
          }
          W.eyes.add(o);
        }
      g.scene.add(W.eyes);
      W.kids.add(W.eyes);
    }
    W.eyes.visible = false;
    for (const [o] of W.shards) o.visible = false;
    const L = W.lord;
    L.set('hang');
    L.root.position.set(HANG.x, HANG.y - L.stand, HANG.z);
    L.root.rotation.set(0, -PI / 2, PI);
    L.sway.set(0, 1, 0.05);
    L.last = null;
    L.lid = 1;
    L.beat = L.jaw = L.lookK = 0;
    L.look = null;
    L.root.visible = n > 3;
    // the others are outside, out of sight
    for (const b of this.allies) b.p.set(-300, 0, 300);
  },
  /* ---------- nobody is here ---------- */
  after(t, f) {
    this.waiting.push([t, f]);
  },
  // something walks over the ceiling, from one place to another
  tread(from, to, n, gap) {
    for (let i = 0; i < n; i++)
      this.after(i * gap, () => {
        const at = from.clone().lerp(to, i / (n - 1));
        this.a.play('tread', at);
        this.dust(V(at.x, at.y - 0.3, at.z), 4, 0.4);
      });
  },
  // two eyes in the dark. They close once you have looked at them for `hold` seconds, or come near.
  stare(at, hold, done) {
    this.W.eyes.position.copy(at);
    this.eyes = { t: 0, seen: 0, hold, done };
  },
  // what each room does the first time you walk into it
  haunt(room) {
    const { S, W, P, a, ui } = this,
      behind = () => V(P.p.x - Math.sin(this.yaw) * 1.5, P.p.y + 1.6, P.p.z - Math.cos(this.yaw) * 1.5),
      does = {
        parlour: () => {
          for (const t of [3, 3.6, 4.2]) this.after(t, () => a.play('thunk', V(0.3, 1.4, 0)));
          this.after(6, () => ui.say(this.allies[0].tag, 'We heard knocking. That was not us.', 2.8));
        },
        dining: () => S.hs < 2 && this.after(2, () => this.tread(V(1.5, 3.9, 11), V(10, 3.9, 6.5), 7, 0.9)),
        library: () =>
          this.after(1.8, () => {
            W.snuff(true, 'library');
            a.play('whisper', behind());
          }),
        // the torch fails, and something is standing at the far end until it comes back
        passage: () =>
          this.after(0.7, () => {
            this.failT = 3.6;
            this.stare(P.p.z > 0 ? V(18.9, 2.15, -4.2) : V(14.9, 2.15, 4.2), 99);
            this.after(1.5, () => a.play('growl', W.eyes.position));
          }),
        kitchen: () => [2.5, 2.8, 3.4].forEach((t) => this.after(t, () => a.play('tink', V(14, 2.2, 8)))),
        // halfway up the stairs every flame in the house goes out, and from here on there is only the torch
        gallery: () => {
          for (const q of CANDLES) W.snuff(true, q);
          a.play('whisper', behind());
          this.weepT = 5;
        },
        bedroom: () => this.after(0.5, () => a.play('creak', BED)),
        // a rocking horse with nobody on it
        nursery: () => {
          this.rockT = 9;
          a.play('creak', W.horse.position);
        }
      };
    if (!does[room] || S.seen['in_' + room]) return;
    S.seen['in_' + room] = 1;
    does[room]();
  },
  sees(at, k = 0.95) {
    const cam = this.g.cam,
      to = _e.copy(at).sub(cam.position);
    return to.dot(cam.getWorldDirection(_f)) > to.length() * k && this.W.ray(cam.position, at) > 0.97;
  },
  // the place on the bed that is in plain view: not behind the hunter's own back, a post or a curtain
  clearest() {
    const p = this.P.p,
      c = this.g.cam.position;
    let best = null,
      most = 0.36; // metres to each side of her
    for (const x of [10, 9.7, 9.4, 9.1])
      for (const z of [9.3, 9.6, 9.9]) {
        const at = V(x, UP + 1.2, z),
          dx = x - c.x,
          dz = z - c.z,
          l = Math.hypot(dx, dz),
          room = Math.min(...[[p.x, p.z], ...POSTS].filter(([a, b]) => (a - c.x) * dx + (b - c.z) * dz < l * l).map(([a, b]) => Math.abs((a - c.x) * dz - (b - c.z) * dx) / l));
        if (room > most && this.sees(at, 0.93)) {
          most = room;
          best = at;
        }
      }
    return best;
  },
  // Somebody sits on the bed when the torch comes back, and the next time she is on her feet. Then it stays dark for a
  // while, and only a letter is left. Gives back how bright the torch is.
  visit(dt) {
    const { S, W, P, a } = this,
      was = this.bedT,
      t = (this.bedT += dt),
      at = (q, f) => was < q && t >= q && f(),
      [sits, stands] = W.guest;
    at(0.2, () => {
      P.torch = true;
      this.wail = a.play('weep', BED);
    });
    at(0.95, () => this.wail?.stop());
    at(1.2, () => {
      a.play('growl', BED);
      this.shake = 0.3;
    });
    at(2, () => {
      S.seen.bed = 1;
      W.notes[3].nights = 0;
      a.play('creak', BED);
    });
    at(2.6, () => a.play('whisper', V(P.p.x - Math.sin(this.yaw), P.p.y + 1.6, P.p.z - Math.cos(this.yaw))));
    sits.visible = t > 0.2 && t < 1.08;
    stands.visible = t >= 1.08 && t < 1.95;
    if (this.opt.motion) stands.rotation.z = Math.sin(t * 53) * 0.02;
    if (t > 3.4) this.bedT = 0;
    return t < 0.2 || (t > 0.9 && t < 1.2) || (t > 1.65 && t < 3) ? 0 : t < 3 ? 1 : 0.4;
  },
  hauntTick(dt) {
    const { S, W, P, g, a } = this,
      E = this.eyes,
      o = W.eyes;
    if (S.hs) this.haunt(W.room);
    const due = this.waiting.filter((q) => (q[0] -= dt) <= 0);
    this.waiting = this.waiting.filter((q) => q[0] > 0);
    for (const q of due) q[1]();
    // somebody is crying in the bedroom, until you go in
    if (S.hs === 3 && W.room === 'gallery' && !S.seen.in_bedroom && (this.weepT = (this.weepT || 0) - dt) < 0) {
      this.weepT = 4.5;
      this.sob = a.play('weep', V(5.6, UP + 1, 10));
    }
    if (this.sob && S.seen.in_bedroom) this.sob = this.sob.stop();
    this.failT = Math.max(0, this.failT - dt);
    const edge = this.failT > 3.1 || this.failT < 0.4;
    W.fail = this.bedT ? this.visit(dt) : !this.failT ? 1 : edge && this.opt.motion && Math.random() < 0.4 ? 0.6 : 0;
    this.inT = W.room === this.inR ? this.inT + dt : 0;
    this.inR = W.room;
    if (W.room === 'bedroom' && !S.seen.bed && this.inT > 1.4 && !this.bedT) {
      const at = this.clearest() || (this.inT > 15 && BED); // the letter has to come, even to somebody who never looks
      if (at) {
        for (const q of W.guest) {
          q.position.set(at.x, UP + 0.66, at.z);
          q.rotation.y = Math.atan2(g.cam.position.x - at.x, g.cam.position.z - at.z);
        }
        this.bedT = 0.001;
      }
    }
    // the cupboard under the stairs shuts itself when it is found open
    if (!S.seen.cup && W.room === 'hall' && P.p.y < 1 && P.p.x > 12.3 && this.sees(CUP, 0.85)) {
      S.seen.cup = 1;
      a.play('creak', CUP);
      this.turnTo(W.cup, 0, 0, 1.5, () => a.play('thunk', CUP));
    }
    o.visible = Boolean(E);
    if (!E) return;
    const d = o.position.distanceTo(g.cam.position);
    E.t += dt;
    if (this.sees(o.position)) E.seen += dt;
    o.quaternion.copy(g.cam.quaternion);
    const far = Math.max(1, d / 7); // still to be seen across the hall
    o.scale.set(far, E.t % 3.7 < 0.12 ? 0.1 : far, far);
    if (E.seen > E.hold || E.t > 45 || o.position.distanceTo(P.p) < 4 || (E.hold > 9 && !this.failT)) {
      this.eyes = null;
      o.visible = false;
      E.done?.();
    }
  },

  // rain alone in the yard, unease in the house, silence when he stirs, and the band when he lands
  houseCue() {
    const n = this.S.hs;
    return n === 6 ? (this.risen ? 'risen' : null) : !n ? null : n < 3 ? 'house' : n === 3 ? 'upstairs' : 'door';
  },

  /* ---------- through ---------- */
  unread() {
    return LETTERS.filter(([i]) => !this.S.notes.includes(i));
  },
  houseGoal(M, once) {
    const { S, P, W, ui, a } = this,
      p = P.p,
      room = W.roomAt(p.x, p.y, p.z),
      lead = this.who().tag,
      step = (n) => {
        S.hs = n;
        a.play('quest');
        this.checkpoint();
      };
    if (S.hs === 0) {
      if (p.x > 1.9 && room === 'hall') {
        this.turnTo(W.front, 0, 0, 0.24, () => {
          a.play('slam', V(0.2, 1.4, 0));
          this.shake = 0.55;
          this.dust(V(0.6, 1.5, 0), 26);
        });
        W.pass(W.front, false);
        P.torch = true;
        ui.say(this.allies[1].tag, 'The door just closed. Was that you?', 2.8);
        ui.say(lead, 'No.', 1.6);
        ui.hint('<kbd>T</kbd> switches the torch off and on.');
        // it watches from the gallery, and walks off when it is noticed
        this.after(3, () => {
          a.play('creak', V(12.9, UP + 1, 4.2));
          this.stare(V(12.9, UP + 2.2, 3.4), 1, () => this.tread(V(13, UP, 3), V(13, UP, -3), 5, 0.6));
        });
        step(1);
      }
      return { t: 'Go inside', d: 'The front door is open', m: [M(0.2, 0, 'Front door')] };
    }
    if (S.hs === 1) {
      if (Math.hypot(p.x - 6, p.z) < 2.9 && p.y < 1.5)
        once('grown', () => {
          ui.say(lead, 'Roots, right across the stairs. Something up there does not want visitors.');
          ui.hint('Growth like this burns. A <b>purge charge</b> would clear it. Search the rooms.', 11);
        });
      if (Math.hypot(p.x - 17.5, p.z - 12.4) < 4) once('fellow', () => ui.say(lead, 'A hunter. Somebody got here before us.'));
      if (this.count('purge')) {
        // it knows: the lantern goes out, and something runs for the stairs overhead
        W.snuff(true, 'kitchen');
        a.play('whisper', V(p.x, 1.8, p.z));
        this.after(1.6, () => this.tread(V(18, 3.9, 11), V(8, 3.9, 1), 10, 0.26));
        this.after(4.6, () => ui.say(lead, 'Something just ran over my head.'));
        step(2);
      } else {
        S.hunt = (S.hunt || 0) + this.simDt;
        return S.seen.grown
          ? { t: 'Clear the stairs', d: S.hunt > 70 ? 'A lantern is burning at the back of the house' : 'Search the house for a purge charge', m: S.hunt > 70 ? [M(16.6, 12.4, 'Lantern')] : [] }
          : { t: 'Find a way upstairs', d: 'Whatever nests here is above you', m: [M(5.4, 0, 'Stairs')] };
      }
    }
    if (S.hs === 2) {
      // a charge thrown away can be found again
      if (!this.count('purge') && !this.burnK && !this.bombs.length && W.satchel.open) {
        this.unshut(W.satchel);
        W.satchel.stock = { purge: 1 };
        S.opened = S.opened.filter((i) => i !== W.loot.indexOf(W.satchel));
      }
      return this.count('purge') || this.burnK ? { t: 'Burn the growth on the stairs', d: 'Whatever is up there will know', m: [M(5.4, 0, 'Stairs')] } : { t: 'Find another purge charge', d: 'Look in the satchel again', m: [M(W.satchel.x, W.satchel.z, 'Satchel')] };
    }
    if (S.hs === 3 || S.hs === 4) {
      const left = this.unread(),
        read = LETTERS.length - left.length;
      if (read > (S.seen.read || 0)) {
        S.seen.read = read;
        // the last of them is read: a long way off, something is drawn back
        if (!left.length) {
          this.after(1.2, () => a.play('slam', V(20, UP + 1.4, 0)));
          this.after(2.2, () => a.play('creak', V(lerp(p.x, 20, 0.6), UP + 1.4, p.z * 0.4)));
        }
        this.checkpoint();
      }
      if (left.length) {
        // it knows you are there
        if (room === 'ante' && p.x > 17) once('locked', () => [0.6, 1.7, 2.8].forEach((t) => this.after(t, () => a.play('thunk', V(20.2, UP + 1.5, 0)))));
        if (!S.seen.locked) return { t: 'Follow the roots', d: 'They all run to one door', m: [M(14.2, 0, 'Door', UP + 2.2)] };
        return {
          t: 'Find out what opens the doors',
          d: `Read what was left in the ${left.map(([, n]) => n.toLowerCase()).join(' and the ')}`,
          // the way to the rooms is shown; what is in them you find for yourself, or are shown after a while
          m: left.filter(([, n]) => room !== n.toLowerCase() || this.inT > 14).map(([i, n]) => M(W.notes[i].x, W.notes[i].z, n, UP + 1.4))
        };
      }
    }
    if (S.hs === 3) {
      if (p.y > 3.5 && room === 'ante') {
        step(4);
        W.lord.root.visible = true;
        a.play('whisper', V(20, 5.5, 0));
        ui.say('A VOICE', 'Come in out of the rain.', 3.4);
      }
      return { t: 'Go to the doors', d: 'Something has unlocked them', m: [M(19.9, 0, 'Doors', UP + 2.2)] };
    }
    if (S.hs === 4) return { t: 'Open the doors', d: '', m: [M(19.9, 0, 'Doors', UP + 2.2)] };
    if (S.hs === 5 && p.x > 23.2 && room === 'chamber') this.wake();
    return { t: '', d: '' };
  },
  housePrompts(pr, near, dt) {
    const { S, W, P } = this,
      y = P.p.y;
    if (S.hs < 3 && !this.burnK && near({ x: 6, z: 0, y }, 2.3) && y < 1.6) {
      const n = this.count('purge');
      pr.push({ k: 'E', t: 'Burn the growth', s: n ? '1 purge charge' : 'Requires a purge charge', no: !n });
      if (n)
        this.use = () => {
          this.pay({ purge: 1 });
          P.c.play('use', { speed: 1.4 });
          this.scorch();
        };
    }
    if (S.hs && y < 1 && near({ x: 0.6, z: 0, y }, 1.5)) pr.push({ k: 'E', t: 'It will not open', no: 1 });
    if (!S.short && y < 1 && near({ x: 14.6, z: 3, y }, 1.6)) {
      if (P.p.x < 14.1) pr.push({ k: 'E', t: 'Barred from the other side', no: 1 });
      else {
        pr.push({ k: 'E', t: 'Hold to lift the bar' });
        if (this.held('KeyE', 'bar', 0.9, dt)) {
          S.short = true;
          W.barred.visible = false;
          this.a.play('thunk', V(14.2, 1, 3));
          this.open(W.short, 1.3);
        }
      }
    }
    if (S.seen.cup && y < 1 && near({ x: 12.4, z: 0.5, y }, 1)) pr.push({ k: 'E', t: 'It will not open', no: 1 });
    const left = this.unread().length;
    if (left && S.hs > 2 && S.hs < 5 && near({ x: 19.5, z: 0, y: UP }, 1.8)) pr.push({ k: 'E', t: 'Locked', s: left > 1 ? 'Two letters still unread' : 'One letter still unread', no: 1 });
    if (!left && S.hs === 4 && near({ x: 19.5, z: 0, y: UP }, 1.8)) {
      pr.push({ k: 'E', t: 'Open the doors' });
      this.use = () => {
        S.hs = 5;
        this.open(W.doors, 3.4);
      };
    }
  },
  // turns both leaves of a door to new angles over `d` seconds
  turnTo(p, a, b, d, done) {
    this.turning.push({ p, from: [...p.now], to: [a, b], t: 0, d, done });
  },
  open(p, d) {
    this.a.play('creak', V(p.h.at, p.h.y + 1.4, (p.h.a + p.h.b) / 2));
    this.W.pass(p, true);
    this.turnTo(p, ...p.wide, d);
  },
  dust(p, n, w = 1) {
    for (let i = 0; i < n; i++) this.g.puff(V(p.x + rand(-w, w) * 0.2, p.y + rand(-1.2, 1.2) * w, p.z + rand(-w, w)), 1, { c: [0.2, 0.18, 0.15], a: 0.35, sp: 0.8, s: 0.14, life: 1.4, g: 0.4, grow: 0.7 });
  },
  // violet fire on the stairs, lit by hand or by a charge thrown close enough
  scorch(p) {
    const { W, S, a } = this,
      c = V(7.2, 2, 0);
    if (S.hs > 2 || this.burnK || (p && p.distanceTo(c) > 5)) return;
    this.burnK = 0.001;
    a.play('purge', c);
    a.play('whoomp', c);
    this.shake = 0.4;
    W.fireL.out = false;
    W.fireL.on = true;
    this.noise(26, c);
  },
  houseTick(dt) {
    const { S, W, P, g, a } = this,
      p = P.p,
      L = W.lord,
      inside = W.room !== 'yard';
    // what a hunter expects to be able to do, and cannot do here
    for (const [k, on, t] of [['slow', this.keys.ShiftLeft, 'Nobody runs at Harrow House.'], ['bare', this.rd, `You brought no gun, only the ${this.blade().name.toLowerCase()}.`]])
      if (on && !S.seen[k] && !(this.ui.ht > 0)) {
        S.seen[k] = 1;
        this.ui.hint(t);
      }
    // the candle over the porch goes out as you come near
    if (W.omen.visible && (p.x > -12 || S.hs)) {
      this.omenT += dt;
      W.omen.material.opacity = clamp(1 - this.omenT * 3) * (0.7 + 0.3 * Math.sin(this.omenT * 60));
      W.omen.visible = this.omenT < 0.34;
    }
    for (const q of this.turning) {
      q.t = Math.min(1, q.t + dt / q.d);
      const k = q.d < 0.5 ? q.t * q.t : smooth(0, 1, q.t);
      W.swing(q.p, lerp(q.from[0], q.to[0], k), lerp(q.from[1], q.to[1], k));
      if (q.t === 1) q.done?.();
    }
    this.turning = this.turning.filter((q) => q.t < 1);
    if (this.burnK) {
      const was = this.burnK,
        k = (this.burnK += dt / 4.2),
        at = V(rand(6.1, 8.4), 0, rand(-1.4, 1.4));
      at.y = rand(0.3, 1) * 3.6;
      W.burnU.value = Math.min(1.05, k * 1.05);
      W.fireL.i = 150 * Math.sin(Math.min(1, k) * PI) ** 0.6;
      g.puff(at, 3, { c: [2, 0.7, 4.6], a: 0, sp: 0.9, up: 1.6, s: 0.028, life: 0.9, g: -2.2 });
      if (Math.random() < 0.5) g.puff(at, 1, { c: [0.1, 0.08, 0.12], a: 0.4, sp: 0.5, up: 1, s: 0.3, life: 1.6, g: -1, grow: 0.8 });
      if (was < 0.45 && k >= 0.45) {
        W.restamp(W.growC, false);
        a.play('sizzle', at);
      }
      if (k >= 1) {
        this.burnK = 0;
        W.growth.visible = false;
        W.fireL.out = true;
        W.fireL.on = false;
        // it is answered from above
        a.play('boom', V(20, 8, 0));
        this.shake = 0.7;
        for (let i = 0; i < 40; i++) g.puff(V(rand(1, 13), rand(3, 7.3), rand(-4.8, 4.8)), 1, { c: [0.24, 0.21, 0.17], a: 0.4, sp: 0.3, s: 0.1, life: 2.2, g: 1.6, grow: 0.5 });
        S.hs = 3;
        this.stare(V(13.2, UP + 2, 0), 1.6, () => a.play('tread', V(14, UP, 0)));
        this.ui.say(this.who().tag, 'It felt that. Something heavy just moved upstairs.');
        this.checkpoint(V(4.3, 0, 0));
      }
    }
    if (this.rockT > 0) {
      this.rockT -= dt;
      W.horse.children.forEach((o) => (o.rotation.x = Math.sin(this.rockT * 3.1) * 0.15 * smooth(0, 5, this.rockT)));
    }
    if (inside && !this.movie) {
      this.hauntTick(dt);
      if (this.opt.motion && g.storm.age >= 4 && Math.random() < dt * 0.04) {
        const delay = g.strike(p, this.yaw);
        setTimeout(() => a.play('thunder'), delay);
      }
      this.quiet -= dt;
      if (this.quiet < 0) {
        this.quiet = rand(9, 24);
        a.play(Math.random() < 0.7 ? 'creak' : 'thud', V(p.x + rand(-7, 7), p.y + 3.6, p.z + rand(-7, 7)));
      }
      if (S.hs > 3 && (this.nearT = (this.nearT || 0) - dt) < 0) {
        this.nearT = lerp(1.5, 0.75, smooth(15, 24, p.x));
        a.play('heart');
      }
    }
    if (L.root.visible) {
      if (this.flight) this.flight(dt);
      else L.root.rotation.x = Math.sin(this.t * 0.7) * 0.03;
      L.update(dt);
    }
    if (W.shards[0][0].visible) this.shardTick(dt);
  },

  /* ---------- him ---------- */
  wake() {
    const { S, P, W, g, a } = this,
      L = W.lord,
      r = L.root,
      lead = this.who().tag,
      [one, two] = this.allies.map((q) => q.tag),
      at = V(28.4, UP, 0),
      out = 1.15;
    let t = 0,
      landed = false,
      gone = false;
    S.hs = 6;
    a.music.warm('risen');
    this.eyes = null;
    W.eyes.visible = false;
    W.fail = 1;
    this.waiting = [];
    P.p.set(23.5, UP, 0.5);
    P.v.set(0, 0, 0);
    P.yaw = this.yaw = PI / 2;
    P.torch = false;
    const act = (f) => () => {
      t = 0;
      this.flight = f;
    };
    // he lets go of the beam and turns over as he falls
    const drop = (dt) => {
      t += dt;
      const u = clamp((t - 0.45) / 0.8);
      r.position.set(lerp(HANG.x, at.x, u), lerp(HANG.y - L.stand, UP + L.stand, u * u), 0);
      r.rotation.set(-0.7 * Math.sin(u * PI), -PI / 2, PI * (1 - smooth(0.05, 0.85, u)));
      if (u === 1 && !landed) {
        landed = this.risen = true;
        a.play('slam', at);
        this.shake = 0.9;
        g.shockwave(V(at.x, UP + 0.1, 0), 0x9a7a66, 0.6);
        g.puff(V(at.x, UP + 0.15, 0), 70, { c: [0.2, 0.17, 0.14], a: 0.5, sp: 8, s: 0.2, life: 1.1, g: 1.5, up: 0.25, grow: 0.6 });
        L.go('loose', 0.5);
      }
    };
    const stand = (dt) => {
      t += dt;
      r.position.set(at.x, UP + L.stand, 0);
      r.rotation.set(0, -PI / 2, 0);
      L.jaw = smooth(0.3, 0.7, t) * (1 - smooth(2.7, 3.2, t));
    };
    // up, round, and out through the great window
    const leap = (dt) => {
      t += dt;
      const u = Math.max(0, t - 0.42) / out,
        k = Math.min(1, u),
        far = Math.max(0, u - 1) * out;
      L.beat = Math.min(1, t * 2.4);
      r.position.set(lerp(at.x, 37.3, k ** 1.7) + far * 15, UP + L.stand - 0.35 * Math.sin(clamp(t / 0.42) * PI) + 4.4 * smooth(0, 1, k) + far * 3.4, Math.sin(k * PI) * 0.7);
      r.rotation.set(0.95 * smooth(0.25, 1, k), lerp(-PI / 2, PI / 2, smooth(0.05, 0.6, t)), 0);
      if (!gone && r.position.x > 36.2) {
        gone = true;
        this.shatter();
      }
    };
    const away = (dt) => {
      t += dt;
      const x = 43 + 21 * t;
      r.position.set(x, 9.6 + (x - 43) * 0.255 + Math.sin(L.phase) * 0.25, 1.2 - t * 0.5);
      r.rotation.set(0.85, PI / 2, Math.sin(t * 1.3) * 0.12);
      g.skyU.uPale.value = 1 - smooth(1.6, 3.6, t);
      L.beat = 1;
    };
    this.film(
      [
        { from: V(20.8, 5.7, 1.5), to: V(22, 5.75, 1.35), look: V(29, 8.6, -0.1), look2: V(29, 10.2, 0), dur: 4, fov: 56, fov2: 38, dof: 0.3, fn: () => a.play('whisper', V(29, 9, 0)), say: [[lead, 'That one is not a cocoon.', 2.8]] },
        {
          from: V(26.9, 8.8, 0.5),
          to: V(27.3, 8.85, 0.35),
          look: () => L.head(),
          dur: 2.8,
          fov: 32,
          dof: 0.6,
          fn: () => {
            a.play('heart');
            L.look = V(23.5, UP + 1.6, 0.5);
            act((dt) => {
              t += dt;
              L.lid = 1 - smooth(0.9, 1.05, t);
              L.lookK = smooth(1, 1.8, t);
              L.jaw = smooth(1.7, 2.3, t) * 0.35;
            })();
            setTimeout(() => this.movie && a.play('growl', V(29, 9, 0)), 900);
          }
        },
        {
          from: V(24.8, 4.75, 2.7),
          to: V(24.6, 5, 2.5),
          look: V(28.8, 9, 0),
          look2: V(28.4, 5.7, 0),
          dur: 2.1,
          fov: 56,
          dof: 0.3,
          fn: () => {
            L.jaw = L.lookK = 0;
            L.go('loose', 0.8, 1);
            a.play('wing', V(29, 9, 0));
            act(drop)();
          }
        },
        {
          from: V(24.9, 4.5, -1.1),
          to: V(25.5, 4.62, -0.9),
          look: V(28.4, 6.1, 0),
          look2: V(28.4, 6.5, 0),
          dur: 3.6,
          fov: 58,
          fov2: 52,
          dof: 0.3,
          title: ['The Vampire Lord', 'First of the damned'],
          fn: () => {
            act(stand)();
            L.go('roar', 0.8, 1, 1);
            a.play('cry', V(28, 7, 0));
            this.shake = 1;
            for (let i = 0; i < 40; i++) g.puff(V(rand(22, 35), rand(11, 15), rand(-6, 6)), 1, { c: [0.24, 0.21, 0.17], a: 0.4, sp: 0.4, s: 0.12, life: 2.6, g: 2, grow: 0.5 });
          }
        },
        {
          from: V(21.4, 5.55, 1.9),
          to: V(22.4, 5.6, 1.6),
          look: () => V(clamp(r.position.x, 28, 38), clamp(r.position.y + 0.4, 5, 10), 0),
          dur: 2.5,
          fov: 58,
          dof: 0.2,
          fn: () => {
            L.go('fly', 0.45, 0, 0);
            L.rate = 2.1;
            a.play('wing', at);
            W.snuff(true);
            act(leap)();
          }
        },
        {
          from: V(34.2, 5.9, 0.9),
          to: V(36.4, 6.3, 0.4),
          look: V(80, 17.6, -0.4),
          look2: V(80, 18.2, -0.4),
          dur: 7.4,
          wait: 1,
          fov: 46,
          fov2: 40,
          dof: 0,
          fn: () => {
            P.p.set(35.6, UP, -1.9);
            W.force = 'sky';
            for (let i = 0; i < 60; i++) this.shardTick(1 / 30); // none left in the air before the lens
            L.rate = 1.35;
            act(away)();
            setTimeout(() => this.movie && a.play('cry', V(80, 18, 0)), 1500);
          },
          say: [
            [one, 'Something just went over the roof. What did you wake?', 3.3],
            [lead, 'He was awake. He was waiting for us.', 2.9]
          ]
        },
        {
          from: V(39.3, 5.75, -0.5),
          to: V(41.4, 6.2, 0.3),
          look: V(35.6, 5.42, -1.8),
          look2: V(35.6, 5.5, -1.6),
          dur: 9.4,
          wait: 1,
          fov: 34,
          dof: 0.3,
          fn: () => (W.beamU.uK.value = 0.3),
          say: [
            [two, 'He is heading east.', 1.4],
            ['HUNTER', 'There is nothing east but Saint 09.', 2.4],
            [lead, 'Then we go in by every road there is. I will take the bridge.', 3.6]
          ]
        }
      ],
      () => this.depart(),
      { hold: true }
    );
  },
  // the great window goes with him: glass, and the stone that held it. Both are made beforehand, out of sight
  glaze() {
    const { W, g } = this,
      m = new THREE.InstancedMesh(new THREE.CircleGeometry(0.12, 3), new THREE.MeshStandardMaterial({ color: 0x4a5a64, roughness: 0.12, metalness: 0.75, side: 2, emissive: 0x080d11 }), 260),
      s = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.1, 0), new THREE.MeshStandardMaterial({ color: 0x4c4841, roughness: 0.95 }), 90);
    for (const o of [m, s]) {
      o.frustumCulled = false;
      o.castShadow = true;
      g.scene.add(o);
      W.kids.add(o);
    }
    W.shards = [[m, []], [s, []]];
  },
  shatter() {
    const { W, g, a } = this,
      c = V(37, 9.5, 0);
    W.tracery.visible = W.thin.rose.visible = false;
    W.beamU.uK.value = 1.5;
    this.shake = 1;
    for (const [k, d] of [['glass', 0], ['break', 30], ['glass', 90], ['glass', 260], ['boom', 0]]) setTimeout(() => a.play(k, c), d);
    W.shards.forEach((q, j) => {
      const k = j ? 0.6 : 1;
      q[1] = Array.from({ length: q[0].count }, () => ({ p: V(37 + rand(-0.2, 0.2), rand(5.2, 13), rand(-2.9, 2.9)), v: V(rand(-9, 3) * k, rand(-1, 5) * k, rand(-3.5, 3.5) * k), q: new THREE.Euler(rand(6), rand(6), rand(6)), w: V(rand(-9, 9), rand(-9, 9), 0), s: rand(0.4, 1.5), n: rand(0.3, 0.9) }));
      q[0].visible = true;
    });
    this.shardTick(0);
    g.puff(c, 90, { c: [0.6, 0.72, 0.8], a: 0.2, sp: 10, s: 0.035, life: 1.4, g: 7 });
  },
  shardTick(dt) {
    const M = new THREE.Matrix4(),
      q = new THREE.Quaternion(),
      k = V();
    for (const [m, L] of this.W.shards) {
      L.forEach((o, i) => {
        o.v.y -= 11 * dt;
        o.p.addScaledVector(o.v, dt);
        const base = o.p.x < 37.3 ? UP + 0.03 : 0.03;
        if (o.p.y < base) {
          o.p.y = base;
          o.v.set(o.v.x * 0.35, Math.abs(o.v.y) > 2 ? -o.v.y * 0.22 : 0, o.v.z * 0.35);
          o.w.multiplyScalar(0.3);
          if (!o.v.y) o.q.set(-PI / 2, 0, o.q.z);
        }
        o.q.x += o.w.x * dt;
        o.q.y += o.w.y * dt;
        m.setMatrixAt(i, M.compose(o.p, q.setFromEuler(o.q), k.set(o.s, o.s * o.n, o.s)));
      });
      m.instanceMatrix.needsUpdate = true;
    }
  },

  /* ---------- out ---------- */
  // three days later: the old opening, with everything found in the house still in the satchel
  depart() {
    const S = this.S,
      go = () => {
        if (!S.house) return;
        leaveHouse(S, this.P.hp);
        this.reset(S, [-162, 0, 1.5], PI / 2);
        this.ui.show('#hud', this.mode !== 'cine');
        this.raze();
      },
      // the city is built while the film runs
      wait = setTimeout(go, 300);
    this.cine(
      'trailer_S01_00001_.mp4',
      [
        [0, 'Three days later.'],
        [1.7, 'The army held the bridge for nine hours.'],
        [4.2, 'Then the lights went out.']
      ],
      () => {
        clearTimeout(wait);
        go();
        this.crossing();
      }
    );
  },
  crossing() {
    this.save(this.P.p);
    this.ui.news('Containment has failed');
    this.ui.say('INES', 'If anyone can hear this, stay off the bridge.');
    this.ui.say('INES', 'If you are already on it, do not stop walking.');
    if (!this.is('hunter')) this.ui.say(this.who().tag, this.who().quote);
  },
  // the house is not seen again in this story, so it gives its memory back
  raze() {
    const W = this.worlds.house;
    if (!W || this.W === W) return;
    delete this.worlds.house;
    for (const o of W.kids)
      o.traverse((q) => {
        q.geometry?.dispose();
        if (q.isInstancedMesh) q.dispose();
        q.skeleton?.dispose();
      });
    for (const m of ['paper', 'boards', 'varnish', 'tile', 'lime', 'rug', 'art', 'cloth', 'pane', 'web', 'leaded', 'rose']) MAT[m].dispose();
    for (const m of ['paper', 'rug', 'art', 'web', 'leaded', 'rose']) MAT[m].map.dispose();
    W.lord.mat.dispose();
    W.stage.contact?.dispose();
  }
};
