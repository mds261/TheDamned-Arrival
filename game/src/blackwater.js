// What the harbour asks of the hunters: the lamp and the tide, marks and what they buy, traps, the
// Ferryman, and the last boat. Mixed into Game; every hook checks `S.map` first, so the city is untouched.
// Shared things live in S.hb and belong to the host. Marks, tonics and tempered guns are each hunter's own.
import * as THREE from 'three';
import { V, rand, clamp, lerp, damp, dist2, pick } from './util.js';
import { GUNS, POWERS } from './data.js';
import { HUNTERS, whoIs } from './hunters.js';
import { GATES } from './harbor.js';
import { claim } from './maps.js';

const PI = Math.PI,
  _p = V(),
  _q = V();
export const DAY = 210;
export const TONICS = {
  heart: { name: 'Keeper’s flask', cost: 1500, c: '#ff6a76', d: '40 more health', i: 'M12 21C5 15 2 12 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 13z' },
  gale: { name: 'Gale legs', cost: 1250, c: '#62d8ff', d: 'Run faster and tire half as fast', i: 'M2 5h4l7 7-7 7H2l7-7zM11 5h4l7 7-7 7h-4l7-7z' },
  salt: { name: 'Salt eyes', cost: 1750, c: '#ffcf5a', d: 'Guns hit harder and reload faster', i: 'M12 5C6 5 2 12 2 12s4 7 10 7 10-7 10-7-4-7-10-7zm0 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8z' },
  grave: { name: 'Second breath', cost: 2000, c: '#9dff7a', d: 'Once a night, death lets go of you', i: 'M10 2h4v6h6v4h-6v10h-4V12H4V8h6z' }
};
export const TEMPER = [
  { cost: 1500, k: 1.6, name: 'silvered' },
  { cost: 3500, k: 2.4, name: 'blessed' },
  { cost: 6500, k: 3.6, name: 'saint-struck' }
];
export const COST = { crane: 600, steam: 500, fire: 750, haul: 950 };
const WAIT = { crane: 32, steam: 40, fire: 45 };
// every fifth night belongs to someone
export function omen(n) {
  const k = n % 5;
  return k === 4 ? 'ferry' : k === 3 ? 'fog' : k === 2 ? 'tide' : null;
}
export const OMEN = {
  ferry: ['The Ferryman', 'He comes for the fare tonight'],
  fog: ['Sea fog', 'Snuffers walk in it. Kill them or lose the lamp'],
  tide: ['King tide', 'The sea comes higher, and more comes with it']
};
export function harborWave(n) {
  const k = Math.max(0, n - 1),
    o = omen(n),
    w = {
      thrall: 9 + n * 2, drowned: 7 + Math.round(n * 2.5), skitter: 4 + n * 2, ripper: 2 + n * 2,
      stalker: n ? 1 + n : 0, screamer: 1 + (n >> 1), spitter: n ? 1 + k : 0, brute: n > 1 ? k : 0, knight: n > 1 ? k : 0,
      snuffer: n ? 1 + (n >> 2) : 0
    };
  if (o === 'tide') w.drowned = Math.round(w.drowned * 1.8);
  if (o === 'fog') (w.snuffer += 2, w.stalker += 3);
  if (o === 'ferry') w.ferryman = 1;
  for (const q in w) w[q] = Math.min(w[q], { thrall: 34, drowned: 44, skitter: 26, ripper: 22 }[q] || 12);
  return w;
}
// the winch: r is 0..1
export function salvage(r) {
  const L = [['lance', 14], ['minigun', 11], ['flamer', 11], ['ammo', 20], ['medicine', 14], ['silver', 12], ['purse', 11], ['nothing', 7]];
  let q = r * L.reduce((n, a) => n + a[1], 0);
  for (const [k, w] of L) if ((q -= w) < 0) return k;
  return 'ammo';
}
export const worth = (D, o = {}) => Math.round((22 + Math.min(D.xp, 260) * 0.9 + (o.head ? 20 : 0) + (o.type === 'exec' ? 30 : 0) + (o.silent ? 20 : 0)) / 5) * 5;
// the areas that can be walked to with these gates open
export function reach(open) {
  const A = new Set(['']);
  for (let i = 0; i < GATES.length; i++)
    GATES.forEach((g, k) => {
      if (open[k] && g.to.some((a) => A.has(a))) g.to.forEach((a) => A.add(a));
    });
  return A;
}
const seg = () => new THREE.LineBasicMaterial({ color: new THREE.Color(1.6, 3.4, 6), transparent: true, blending: 2, depthWrite: false });

export const blackwater = {
  landfall() {
    this.reset({ ...this.holdStart(), map: 'harbor', time: 240, marks: 500, tn: {}, fg: {}, hb: { open: GATES.map(() => 0), parts: [0, 0, 0], coin: 0, call: 0 } }, [0, 0, 74], PI);
    this.play();
    this.save(this.P.p);
    this.co?.restarted();
    this.ui.news('Blackwater Light');
    this.ui.say('INES', 'You made it to the light. The lamp still turns, but its glass is broken. Three pieces are out there in the harbour.');
    this.ui.hint('Kills earn <b>silver marks</b>. Spend them on gates, tonics, traps, the forge and the winch. Climb the lighthouse to aim the lamp yourself. <kbd>M</kbd> opens the map.', 14);
  },
  /* ---------- setting the stage ---------- */
  harborReset() {
    const S = this.S,
      W = this.W,
      P = this.P;
    P.lamp = false;
    P.breath = 0;
    this.lampBy = null;
    if (!S.map) return;
    S.marks ??= 500;
    S.tn ||= {};
    S.fg ||= {};
    S.hb = { open: GATES.map(() => 0), parts: [0, 0, 0], coin: 0, call: 0, ...S.hb };
    this.trap = { crane: 0, steam: 0, fire: 0 };
    this.craneT = this.haulT = -1;
    this.steamT = 0;
    this.lampK = 0;
    this.lampA = 0;
    W.crane.g.position.y = W.crane.y;
    W.haul.position.y = -4;
    W.tide = 0;
    W.gates.forEach((g, i) => {
      g.open = Boolean(S.hb.open[i]);
      g.y = g.open ? 4.6 : 0;
      g.g.position.y = g.y;
      g.g.visible = !g.open;
      if (g.col.on === g.open) W.restamp(g.col, !g.open);
    });
    this.ferryX = S.hb.call === 2 ? 1 : 0;
    W.ferry.visible = S.hb.call > 0;
    if (!W.lantern) claim(this.g, W, () => (W.lantern = this.g.light(V(), 0x8affc0, 20, 14, 0.12)));
    W.lantern.on = false;
    this.temperLook();
    this.lensLook();
  },
  lensLook() {
    const n = this.glass();
    this.W.shards.forEach((s, i) => (s.g.visible = s.L.on = !this.S.hb.parts[i]));
    this.W.lens.scale.setScalar(0.86 + n * 0.06);
  },
  glass() {
    return this.S.hb.parts.filter((p) => p === 2).length;
  },
  harborState() {
    const h = this.S.hb;
    return [...h.open, ...h.parts, h.coin, h.call];
  },
  // guests: the host's word on what is open, found and called
  harborSync(a, quiet) {
    if (!Array.isArray(a) || !this.S.map || a.length !== GATES.length + 5) return;
    const h = this.S.hb,
      n = GATES.length,
      was = [...h.parts],
      call = h.call;
    a = a.map((v) => clamp(v | 0, 0, 2));
    this.W.gates.forEach((g, i) => a[i] && !g.open && this.liftGate(i, quiet));
    h.parts = a.slice(n, n + 3);
    h.coin = a[n + 3];
    h.call = a[n + 4];
    if (quiet) {
      this.ferryX = h.call === 2 ? 1 : 0;
      this.W.ferry.visible = h.call > 0;
    } else {
      h.parts.forEach((p, i) => p !== was[i] && this.glassNews(i, p));
      if (h.call === 1 && !call) this.boatNews();
    }
    this.lensLook();
  },
  /* ---------- marks ---------- */
  earn(e, o, mine) {
    const S = this.S;
    if (!mine && !this.co) return;
    let n = worth(e.D, o);
    if (o.ally) n = Math.round(n / 10) * 5;
    if (!mine) n = 10;
    this.payIn(n);
  },
  payIn(n) {
    this.S.marks += n;
    this.markT = 0.5;
  },
  buy(n) {
    if (this.S.marks < n) return false;
    this.S.marks -= n;
    this.a.play('craft');
    return true;
  },
  /* ---------- what a hunter asks for; the host decides ---------- */
  ask(a, i = 0) {
    if (this.co?.guest) return this.co.send({ t: 'hb', a, i });
    this.grant(a, i, this.co?.id || 0);
  },
  grant(a, i, by) {
    const h = this.S.hb,
      W = this.W;
    if (!h) return;
    if (a === 'gate') {
      if (!GATES[i] || h.open[i]) return;
      this.liftGate(i);
    } else if (a === 'glass') {
      if (h.parts[i] !== 0) return;
      h.parts[i] = 1;
      this.glassNews(i, 1);
      this.lensLook();
    } else if (a === 'fit') {
      h.parts.forEach((p, k) => {
        if (p !== 1) return;
        h.parts[k] = 2;
        this.glassNews(k, 2);
      });
      this.lensLook();
    } else if (a === 'call') {
      if (h.call || !h.coin || this.glass() < 3) return;
      h.call = 1;
      this.boatNews();
      this.checkpoint(V(0, 0, 74));
    } else if (a === 'leave') {
      if (h.call !== 2) return;
      this.co?.send({ t: 'hb', a: 'leave' });
      this.castOff();
    } else if (WAIT[a]) {
      if (this.trap[a] > 0) return;
      this.trapBy = by;
      this.co?.send({ t: 'hb', a });
      this.spring(a);
    } else if (a === 'haul') {
      this.co?.send({ t: 'hb', a });
      this.spring(a);
    }
  },
  liftGate(i, quiet) {
    const g = this.W.gates[i],
      S = this.S,
      before = reach(S.hb.open);
    S.hb.open[i] = 1;
    g.open = true;
    this.W.restamp(g.col, false);
    if (quiet) {
      g.y = 4.6;
      g.g.visible = false;
      return;
    }
    this.a.play('chime', V(g.x, 2, g.z));
    this.a.play('break', V(g.x, 1, g.z));
    this.ui.news(g.name[0].toUpperCase() + g.name.slice(1) + ' is open');
    // whatever was shut in there is still in there
    if (!this.co?.guest && !S.night) {
      const now = reach(S.hb.open);
      this.W.spawns.forEach((s, k) => now.has(s[5]) && !before.has(s[5]) && this.dayFoe(s, k));
    }
  },
  dayFoe([k, x, z, day, feed], i) {
    const S = this.S;
    if (S.dead.includes(i) || day > S.nights) return;
    this.addFoe(k, x, z, { id: i, feed, hpx: 1 + S.nights * 0.08 });
  },
  glassNews(i, p) {
    const n = this.S.hb.parts.filter(Boolean).length;
    if (p === 1) {
      this.a.play('seal');
      this.ui.news('Lens glass ' + n + ' of 3');
      this.ui.say('INES', ['That is it. Carry it up the tower and set it in the frame.', 'Another one. The beam will run wider with that in it.', 'That is all of it. Make the light whole.'][n - 1]);
    } else if (p === 2) {
      this.a.play('quest');
      this.ui.news(this.glass() === 3 ? 'The light is whole' : 'The lamp burns brighter');
      this.xp(80, 'lens repaired');
      if (this.glass() === 3) this.ui.say('INES', 'He will have seen that. The Ferryman always answers a whole light. Take his coin.');
    }
  },
  boatNews() {
    this.a.play('horn');
    this.W.ferry.visible = true;
    this.ferryX = 0;
    this.ui.news('The last boat has answered');
    this.ui.say('INES', 'I see her lamps! She cannot come in until first light. Hold one more night.');
  },
  /* ---------- traps ---------- */
  spring(a) {
    const W = this.W;
    if (a === 'haul') {
      this.haulT = 0;
      return this.a.play('track', V(W.winch.x, 1, W.winch.z));
    }
    this.trap[a] = WAIT[a];
    if (a === 'crane') {
      this.craneT = 0;
      this.a.play('alarm', V(W.crane.x, 3, W.crane.z));
    } else if (a === 'steam') {
      this.steamT = 11;
      this.a.play('whoomp', V(W.steam.x, 1, W.steam.z));
    } else {
      for (let i = 0; i < 7; i++) this.haz.pool('fire', -11.4 + i * 3.8, 52.4, 2.3, 14 + i * 0.1);
      this.a.play('whoomp', V(0, 1, 52));
    }
  },
  trapTick(dt) {
    const W = this.W,
      ours = !this.co?.guest,
      c = W.crane;
    for (const k in this.trap) this.trap[k] = Math.max(0, this.trap[k] - dt);
    if (this.craneT >= 0) {
      const was = this.craneT,
        t = (this.craneT += dt);
      c.g.position.y = t < 0.7 ? c.y : t < 1.2 ? lerp(c.y, 0, Math.pow((t - 0.7) / 0.5, 2)) : t < 5 ? 0 : Math.min(c.y, (t - 5) * 0.75);
      if (was < 1.2 && t >= 1.2) {
        const at = V(c.x, 0.2, c.z),
          d = dist2(this.P.p, at);
        this.a.play('slam', at);
        this.a.play('boom', at);
        this.shake = Math.max(this.shake, clamp(1.1 - d / 45));
        this.g.puff(at, 90, { c: [0.24, 0.22, 0.19], a: 0.55, sp: 11, s: 0.24, life: 1.2, g: 3, up: 0.25, grow: 0.8 });
        this.g.sparks(at, 60);
        if (d < 3.4) this.hurtP(70, null, true);
        if (ours)
          for (const e of [...this.foes])
            if (!e.dead && Math.abs(e.p.x - c.x) < 4.6 && Math.abs(e.p.z - c.z) < 3.4) e.hurt(e.D.boss ? 420 : 1200, { type: 'gun', big: 1, poise: 400, by: this.trapBy, dir: V(e.p.x - c.x, 0, e.p.z - c.z).normalize() });
      }
      if (t > 5 && c.g.position.y >= c.y) this.craneT = -1;
    }
    if (this.steamT > 0) {
      const s = W.steam;
      this.steamT -= dt;
      const near = dist2(this.P.p, s) < 50;
      if (near) for (let i = 0; i < 5; i++) if (Math.random() < dt * 40) {
        const z = Math.random() < 0.5 ? s.z0 : s.z1;
        this.g.puff(_p.set(rand(s.x0, s.x1), 0.4, z), 2, { c: [0.42, 0.45, 0.46], a: 0.34, dir: V(0, 0.45, z < s.z ? 1 : -1).normalize(), sp: 6, sprd: 0.3, s: 0.35, life: 1.1, g: -1.4, grow: 1.4 });
      }
      if ((this.steamK = (this.steamK || 0) - dt) <= 0) {
        this.steamK = 0.3;
        if (near) this.a.play('sizzle', V(clamp(this.P.p.x, s.x0, s.x1), 0.5, s.z));
        const hot = (p) => p.x > s.x0 && p.x < s.x1 && p.z > s.z0 - 1 && p.z < s.z1 + 1 && p.y < 2;
        if (hot(this.P.p)) this.hurtP(6, null, true);
        if (ours) for (const e of [...this.foes]) if (!e.dead && hot(e.p)) ((e.slow = 0.8), e.hurt(30, { type: 'burn', by: this.trapBy }));
      }
    }
    if (this.haulT >= 0) {
      const t = (this.haulT += dt);
      W.haul.position.y = t < 3.2 ? lerp(-4, 3.2, t / 3.2) : t < 6 ? 3.2 : lerp(3.2, -4, (t - 6) / 2);
      W.haul.rotation.y = t * 0.6;
      if (t < 3.6 && Math.random() < dt * 30) this.g.puff(W.haul.position, 2, { c: [0.3, 0.36, 0.36], a: 0.4, sp: 1, s: 0.05, life: 0.9, g: 9 });
      if (t > 8) this.haulT = -1;
    }
    if (this.netT > 0 && (this.netT -= dt) <= 0) this.landed();
  },
  // what came up in the net is yours alone
  landed() {
    const S = this.S,
      k = salvage(Math.random()),
      me = this.co?.id || 0;
    this.a.play('loot');
    if (POWERS[k]) return this.tookPower(-1, k, me);
    if (k === 'ammo') {
      this.resupply();
      this.ui.news('Dry powder');
    } else if (k === 'medicine') {
      this.give('medkit', 2);
      this.give('purge', 2);
      this.P.hp = this.P.max;
      this.ui.news('A surgeon’s chest');
    } else if (k === 'silver') {
      for (const [q, n] of [['silver', 3], ['parts', 5], ['powder', 5], ['wood', 8], ['scrap', 8]]) S.stash[q] = (S.stash[q] || 0) + n;
      this.ui.news('Salvage for the stash');
    } else if (k === 'purse') {
      this.payIn(2000);
      this.ui.news('A dead man’s purse: 2000 marks');
    } else this.ui.news('Weed, and a boot');
  },
  /* ---------- prompts ---------- */
  harborPrompts(pr, near, dt) {
    const S = this.S,
      W = this.W,
      P = this.P,
      h = S.hb,
      add = (t, cost, f, s) => {
        const no = cost > S.marks;
        pr.push({ k: 'E', t, s: cost ? `${cost} marks${s ? ' &nbsp; ' + s : ''}` : s, no });
        this.use = () => (no ? this.a.play('dry') : f());
      };
    if (this.use) return;
    // up the tower
    if (P.p.y > W.top - 1) {
      if (h.parts.includes(1)) return add('Set the glass in the lens', 0, () => this.ask('fit'), `${h.parts.filter((p) => p === 1).length} to fit`);
      if (P.p.z < 92.7 && Math.abs(P.p.x) < 1.1) {
        add('Climb down', 0, () => {
          P.yaw = 0;
          P.tw = { a: V(0, W.top, 91.15), b: V(0, 0, 91.15), t: 0, d: 3.2, lin: 1, climb: 1 };
        });
        return;
      }
      if (!S.night && h.coin && !h.call && this.glass() === 3) {
        pr.push({ k: 'E', t: 'Hold to signal the last boat', s: 'She comes at the end of the next night' });
        if (this.held('KeyE', 'boat', 2.4, dt)) this.ask('call');
        return;
      }
      const taken = this.lampBy && this.lampBy.id !== (this.co?.id || 0) && this.lampBy.t > this.t;
      if (taken) return void pr.push({ k: 'E', t: 'Someone has the lamp', no: 1 });
      return add('Take the lamp', 0, () => this.manLamp(true), 'Burns whatever it touches');
    }
    if (Math.abs(P.p.y) > 1) return;
    for (const [i, g] of W.gates.entries()) {
      if (g.open) continue;
      const side = Math.abs(Math.sin(g.ry)) > 0.5,
        a = side ? P.p.z - g.z : P.p.x - g.x,
        b = side ? P.p.x - g.x : P.p.z - g.z;
      if (Math.abs(a) < g.w / 2 && Math.abs(b) < 2.2) return add('Open ' + g.name, g.cost, () => this.buy(g.cost) && this.ask('gate', i));
    }
    for (const t of W.tonics)
      if (near(t, 1.3)) {
        const T = TONICS[t.id];
        if (S.tn[t.id]) return void pr.push({ k: 'E', t: T.name, s: 'Already in your blood', no: 1 });
        return add('Drink ' + T.name, T.cost, () => {
          if (!this.buy(T.cost)) return;
          S.tn[t.id] = 1;
          this.recalc();
          if (t.id === 'heart') P.hp = P.max;
          P.c.play('use');
          this.a.play('power');
          this.ui.news(T.name);
          this.ui.toast(T.d);
        }, T.d);
      }
    for (const [i, s] of W.shards.entries())
      if (!h.parts[i] && Math.hypot(s.x - P.p.x, s.z - P.p.z) < 2.1) {
        if (s.low && W.tide > 0.35) return void pr.push({ k: 'E', t: 'The tide has it', s: 'Come back at low water', no: 1 });
        return add('Take the lens glass', 0, () => this.ask('glass', i));
      }
    if (near(W.forge, 2.2)) {
      const g = GUNS[P.gun],
        l = S.fg[P.gun] || 0,
        T = TEMPER[l];
      if (g.power) return;
      if (!T) return void pr.push({ k: 'E', t: g.name + ' is ' + TEMPER[2].name, s: 'It can take no more', no: 1 });
      return add(`Temper the ${g.name.toLowerCase()}`, T.cost, () => {
        if (!this.buy(T.cost)) return;
        S.fg[P.gun] = l + 1;
        this.a.play('hammer', P.p);
        this.a.play('sizzle', P.p);
        this.g.sparks(V(W.forge.x, 0.9, W.forge.z + 1), 60);
        P.c.play('use');
        this.temperLook();
        this.ui.news(`${g.name}, ${T.name}`);
      }, `Hits ${Math.round((T.k / (TEMPER[l - 1]?.k || 1) - 1) * 100)}% harder`);
    }
    if (Math.hypot(W.winch.x - P.p.x, W.winch.z - P.p.z) < 2.2) {
      if (this.haulT >= 0) return void pr.push({ k: 'E', t: 'The net is out', no: 1 });
      return add('Haul the net', COST.haul, () => {
        if (!this.buy(COST.haul)) return;
        this.netT = 3.4;
        this.ask('haul');
      }, 'Whatever the sea gives');
    }
    for (const [k, x, z, t, s] of [['crane', W.crane.px, W.crane.pz, 'Drop the container', 'Crushes what stands on the yellow marks'], ['steam', -26.4, 26, 'Open the steam main', 'Scalds the market aisle'], ['fire', W.pump.x, W.pump.z, 'Light the fuel line', 'A wall of fire before the gate']])
      if (Math.hypot(x - P.p.x, z - P.p.z) < 2) {
        if (this.trap[k] > 0) return void pr.push({ k: 'E', t, s: 'Ready in ' + Math.ceil(this.trap[k]) + ' s', no: 1 });
        return add(t, COST[k], () => this.buy(COST[k]) && this.ask(k), s);
      }
    if (h.call === 2 && !S.night && Math.hypot(W.dock.x - P.p.x, W.dock.z - P.p.z) < 3.4) {
      pr.push({ k: 'E', t: 'Hold to board the last boat', s: this.co ? 'Takes everyone' : 'Leaves Blackwater behind' });
      if (this.held('KeyE', 'leave', 2.2, dt)) this.ask('leave');
    }
  },
  temperLook() {
    const c = [0, 0x4f7f9a, 0x9a8a3a, 0xb04a9a];
    for (const k in this.guns) {
      const l = this.S.map ? this.S.fg?.[k] || 0 : 0;
      this.guns[k].traverse((m) => {
        if (!m.isMesh || !m.material.emissive) return;
        if (!m.userData.own) ((m.material = m.material.clone()), (m.userData.own = m.material.emissive.clone()));
        l ? m.material.emissive.set(c[l]).multiplyScalar(0.16) : m.material.emissive.copy(m.userData.own);
      });
    }
  },
  /* ---------- the lamp ---------- */
  manLamp(on) {
    const P = this.P;
    P.lamp = on;
    P.sw = P.next = null;
    P.v.set(0, 0, 0);
    this.md = this.rd = false;
    if (on) {
      this.pitch = -0.34;
      this.a.play('chime', P.p);
      this.ui.hint('You have the lamp. Look where it should burn. <kbd>E</kbd> lets go.', 5);
    } else this.pitch = -0.05;
  },
  lampPrompts(pr) {
    pr.push({ k: 'E', t: 'Let go of the lamp' });
    this.use = () => this.manLamp(false);
  },
  lampCamera(dt) {
    const c = this.g.cam,
      W = this.W;
    this.pitch = clamp(this.pitch, -1.05, -0.27);
    const f = V(Math.sin(this.yaw) * Math.cos(this.pitch), Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));
    c.position.set(f.x * 4.3, W.top + 2.9, 95 + f.z * 4.3);
    c.lookAt(_p.copy(c.position).add(f));
    c.fov = damp(c.fov, 52, 6, dt);
    c.updateProjectionMatrix();
    this.P.c.root.visible = false;
  },
  lampAim(o) {
    const f = Math.tan(-clamp(this.pitch, -1.05, -0.27)),
      d = clamp((this.W.top + 2.9) / f + 4.3, 13, 96);
    return o.set(Math.sin(this.yaw) * d, 0, 95 + Math.cos(this.yaw) * d);
  },
  lampTick(dt) {
    const { S, W, P } = this,
      s = W.spot,
      me = this.co?.id || 0,
      guest = this.co?.guest,
      n = this.glass(),
      live = W.gen.on && W.gen.hp > 0 && !(this.director?.blackoutT > 0),
      foul = this.foes.some((e) => e.k === 'snuffer' && !e.dead && dist2(e.p, W.gen) < 52);
    if (P.lamp && (P.dead || P.down || this.movie || P.p.y < W.top - 1)) this.manLamp(false);
    if (P.lamp) {
      this.lampAim(_q);
      if (guest && (this.lampT = (this.lampT || 0) - dt) <= 0) {
        this.lampT = 0.08;
        this.co.send({ t: 'hb', a: 'lamp', x: Math.round(_q.x * 10) / 10, z: Math.round(_q.z * 10) / 10 });
      }
      this.lampBy = { id: me, t: this.t + 0.4, x: _q.x, z: _q.z };
    }
    const hand = this.lampBy && this.lampBy.t > this.t ? this.lampBy : null,
      on = live && (S.night || hand),
      r = 3 + n * 0.75 + (hand ? 0.4 : 0);
    this.lampK = damp(this.lampK, on ? (foul ? (hand ? 0.5 : 0.22) : 1) : 0, 3, dt);
    s.r = r;
    let x, z, v;
    // one round of the lamp is one set of waves: the swell breaks as the light passes over the flats
    this.lampA += dt * 0.24;
    W.swell = Math.pow(Math.max(0, -Math.sin(this.lampA)), 3) * (0.3 + 0.7 * clamp(W.tide));
    if (hand) (({ x, z } = hand), (v = 60));
    else if (guest && this.lampAt) (([x, z] = this.lampAt), (v = 60));
    else {
      // left alone it walks its round, and leans toward whatever is closest to the light
      let b = null,
        bd = 17;
      for (const e of this.foes)
        if (!e.dead && e.st === 'siege' && !this.inside(e.p)) {
          const d = Math.hypot(e.p.x - s.x, e.p.z - s.z);
          if (d < bd) ((bd = d), (b = e));
        }
      if (b) (({ x, z } = b.p), (v = 6.5));
      else {
        x = Math.cos(this.lampA) * 38;
        z = 76 - Math.sin(this.lampA) * 31;
        v = 12;
      }
    }
    const dx = x - s.x,
      dz = z - s.z,
      l = Math.hypot(dx, dz),
      m = hand || guest ? 1 - Math.exp(-14 * dt) : Math.min(1, (v * dt) / (l || 1));
    s.x += dx * m;
    s.z += dz * m;
    // the light itself
    const from = _p.set(0, W.top + 1.95, 95),
      flick = 1 - (foul ? Math.random() * 0.5 : 0),
      k = this.lampK * flick;
    W.beam.visible = k > 0.02;
    W.beam.position.copy(from);
    W.beam.lookAt(s.x, 0, s.z);
    W.beam.scale.set(r, r, from.distanceTo(_q.set(s.x, 0, s.z)));
    W.beam.material.uniforms.uK.value = k * (0.24 + n * 0.06);
    W.spotL.p.set(s.x, 2.4, s.z);
    W.spotL.i = k * (60 + n * 34) * (P.lamp ? 3 : 1);
    W.spotL.r = (11 + r * 1.6) * (P.lamp ? 1.5 : 1);
    W.gulls.visible = !P.lamp;
    W.water.material.uniforms.uSpot.value.set(s.x, 0, s.z);
    W.water.material.uniforms.uSpotK.value = k * 1.5;
    W.lens.rotation.y = Math.atan2(s.x, s.z - 95);
    if (guest || k < 0.1 || (this.burnT = (this.burnT || 0) - dt) > 0) return;
    this.burnT = 0.25;
    if (hand) this.horde.near(_q.set(s.x, 0, s.z), r * 0.8);
    const hit = [26, 46, 72, 108][n] * (hand ? 1.7 : 1) * 0.25 * this.lampK;
    for (const e of [...this.foes]) {
      if (e.dead || Math.hypot(e.p.x - s.x, e.p.z - s.z) > r + e.r) continue;
      const D = Math.hypot(e.p.x, e.p.z - 95) || 1,
        g = Math.min(1, 5 / D);
      if (W.ray(V(e.p.x * g, lerp(from.y, 1.2, g), lerp(95, e.p.z, g)), V(e.p.x, e.p.y + 1.2, e.p.z), true) < 0.97) continue;
      e.slow = Math.max(e.slow || 0, 0.3);
      e.seared = this.t + 0.4;
      e.hurt(hit * (e.k === 'snuffer' ? 0.3 : e.D.boss ? 0.5 : 1), { type: 'burn', by: hand ? hand.id : me, lamp: 1 });
    }
  },
  /* ---------- the Ferryman ---------- */
  ferrymanMind(e, dt, T, d) {
    const f = e.hp / e.maxHp;
    if (e.phase < 2 && f < [0.66, 0.33][e.phase]) {
      e.phase++;
      e.D = { ...e.D, cd: e.D.cd * 0.78, sp: e.D.sp + 0.5 };
      e.c.play('roar');
      e.atk = { n: 'roar', tr: { hit: [9] }, h: 1, T };
      this.a.play('horn', e.p);
      this.shake = 0.6;
      this.ui.say('INES', e.phase === 1 ? 'He is calling his passengers. Watch the water!' : 'His lantern is guttering. Put it out!');
      for (let i = 0; i < 3 + e.phase * 2; i++) {
        const [x, z] = this.W.mouth('drowned');
        this.addFoe(i % 3 === 2 ? 'skitter' : 'drowned', x, z, { hunt: 1 });
      }
      return true;
    }
    if (d < 26 && (e.toll = (e.toll ?? 5) - dt) <= 0) {
      e.toll = 9 - e.phase * 2;
      this.a.play('bell', e.p);
      for (let i = 0; i < 3 + e.phase * 2; i++) {
        const a = rand(6.28),
          r = i ? rand(1.6, 5) : 0;
        this.haz.spikes(T.p.x + Math.sin(a) * r, T.p.z + Math.cos(a) * r, 22, e, 1 + i * 0.13);
      }
    }
    if (e.cd <= 0 && d > 9 && d < 20 && e.clear && !this.inside(e.p) && Math.random() < dt * 0.9) {
      e.leap(T.p, false, 3.6);
      return true;
    }
    return false;
  },
  tollPaid(e) {
    this.boss = null;
    this.slow = 1.2;
    this.shake = 0.7;
    if (this.S.hb.coin) return void this.ui.news('The Ferryman sinks again');
    this.S.hb.coin = 1;
    this.a.play('quest');
    this.ui.news('The Ferryman’s coin');
    this.ui.say('INES', this.glass() === 3 ? 'That buys passage. When it is light, climb up and signal the last boat.' : 'That buys passage. Mend the lens, and the last boat will see us.');
  },
  // death lets go once a night
  breathe() {
    const P = this.P;
    if (!this.S.map || !this.S.tn.grave || P.breath) return false;
    P.breath = 1;
    P.hp = P.max * 0.45;
    P.inv = 2.5;
    this.slow = 0.8;
    this.a.play('power');
    this.g.shockwave(P.p, 0x9dff7a, 1.2);
    this.ui.news('Second breath');
    for (const e of [...this.foes]) if (!e.dead && dist2(e.p, P.p) < 6) e.hurt(60, { type: 'sun', poise: 400, by: this.co?.id || 0, dir: V(e.p.x - P.p.x, 0, e.p.z - P.p.z).normalize() });
    return true;
  },
  /* ---------- the storm lance ---------- */
  lance(o, d) {
    const S = V(0, 0.035, this.guns.lance.userData.muzzle).applyMatrix4(this.guns.lance.matrixWorld),
      seen = new Set(),
      P = this.P,
      A = this.strike(),
      back = o.distanceTo(P.p) - 0.8;
    this.co?.send({ t: 'shot', id: this.co.id, g: Object.keys(GUNS).indexOf('lance'), d: d.toArray(), s: 1 });
    this.horde.aimed(o, d, 1.2);
    P.kick = 1;
    this.shake = Math.max(this.shake, 0.18);
    this.noise(GUNS.lance.noise);
    this.g.flash.position.copy(S);
    this.g.flash.color?.set?.(0x9ad8ff);
    this.g.flash.intensity = 70;
    this.muT = 0.09;
    let b = null,
      bt = this.W.ray(o.clone().addScaledVector(d, Math.max(0, back)), o.clone().addScaledVector(d, 46)) * (46 - back) + back;
    for (const e of this.foes) {
      if (e.dead || !e.vis) continue;
      const x = e.p.x - o.x,
        y = e.p.y + e.c.h * 0.6 - o.y,
        z = e.p.z - o.z,
        t = x * d.x + y * d.y + z * d.z;
      if (t > back && t < bt && Math.sqrt(Math.max(0, x * x + y * y + z * z - t * t)) < 0.7 + e.r + t * 0.02) ((bt = t), (b = e));
    }
    let from = S,
      hit = 190 * this.gunDmg();
    if (!b) return this.arc(S, o.clone().addScaledVector(d, bt));
    for (let i = 0; i < 7 && b; i++) {
      seen.add(b);
      const at = V(b.p.x, b.p.y + b.c.h * 0.62, b.p.z);
      this.arc(from, at);
      this.g.sparks(at, 14);
      b.hurt(hit, { type: 'gun', big: 1, poise: 90, a: A.id, dir: V(at.x - from.x, 0, at.z - from.z).normalize() });
      this.hitT = 0.16;
      this.hitKind = b.dead ? 'kill' : 'hit';
      hit *= 0.84;
      from = at;
      b = null;
      let bd = 7.5;
      for (const e of this.foes) {
        const q = dist2(e.p, from);
        if (!e.dead && !seen.has(e) && q < bd && this.W.ray(from, V(e.p.x, e.p.y + 1.1, e.p.z), true) > 0.95) ((bd = q), (b = e));
      }
    }
  },
  arc(a, b) {
    let l = this.arcs?.find((q) => q.t <= 0);
    if (!this.arcs) {
      this.arcs = [...Array(8)].map(() => {
        const q = new THREE.Line(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(30), 3)), seg());
        q.frustumCulled = q.visible = false;
        q.t = 0;
        this.g.scene.add(q);
        return q;
      });
      l = this.arcs[0];
    }
    l ||= this.arcs[0];
    const p = l.geometry.attributes.position,
      w = Math.min(0.5, a.distanceTo(b) * 0.05);
    for (let i = 0; i < 10; i++) {
      const t = i / 9,
        j = i && i < 9 ? w : 0;
      p.setXYZ(i, lerp(a.x, b.x, t) + rand(-j, j), lerp(a.y, b.y, t) + rand(-j, j), lerp(a.z, b.z, t) + rand(-j, j));
      if (i % 2) this.g.puff(_p.set(p.getX(i), p.getY(i), p.getZ(i)), 2, { c: [1.2, 2.6, 4.6], a: 0, sp: 0.5, s: 0.05, life: 0.22, g: 0 });
    }
    p.needsUpdate = true;
    l.t = 0.2;
    l.visible = true;
  },
  /* ---------- each frame ---------- */
  // what comes out of the sea comes in with the swell, or after nine seconds without one
  ebb(s, dt) {
    const sea = this.S.map && ['drowned', 'skitter'].includes(s.q[0]);
    s.sea = sea && this.W.swell > 0.3;
    if (!sea || s.sea || (s.ebb = (s.ebb || 0) + dt) > 9) return void (s.ebb = 0);
    return true;
  },
  surf(dt) {
    const W = this.W,
      up = W.swell > 0.3;
    if (up && !this.crest) {
      this.a.play('surf', V(this.P.p.x * 0.6, 0, 108));
      if (this.S.night && this.opt.motion && this.g.storm.age >= 4 && Math.random() < 0.5) {
        const delay = this.g.strike(this.P.p, Math.atan2(-this.P.p.x, 150 - this.P.p.z));
        setTimeout(() => this.a.play('thunder'), delay);
      }
    }
    this.crest = up;
    // spray over the edge of the quay on the seaward sides
    if (up && Math.random() < dt * 34 * W.swell) {
      const side = Math.random(),
        at = side < 0.5 ? _p.set((Math.random() - 0.5) * 54, 0.35, 103.6) : _p.set(side < 0.75 ? -27.6 : 27.6, 0.35, 62 + Math.random() * 41);
      if (dist2(at, this.P.p) < 45) this.g.puff(at, 5, { c: [0.42, 0.5, 0.5], a: 0.45, sp: 1.6, up: 4.2, s: 0.05, life: 0.8, g: 9 });
    }
  },
  harborTick(dt) {
    for (const l of this.arcs || []) if (l.t > 0) ((l.t -= dt), (l.material.opacity = clamp(l.t * 6)), (l.visible = l.t > 0));
    const S = this.S,
      W = this.W;
    if (!S.map) return;
    this.markT = Math.max(0, (this.markT || 0) - dt);
    const o = omen(S.nights),
      full = o === 'tide' ? 1 : 0.8,
      sea = S.night ? full : S.time < 30 ? lerp(0.5, 0, S.time / 30) : 0;
    W.tide = damp(W.tide, sea, S.night ? 0.12 : 0.22, dt);
    for (const g of W.gates)
      if (g.open && g.y < 4.6) {
        g.y = Math.min(4.6, g.y + dt * 1.7);
        g.g.position.y = g.y;
        if (g.y >= 4.6) g.g.visible = false;
      }
    this.trapTick(dt);
    this.lampTick(dt);
    this.surf(dt);
    // his lantern, and the black breath of the ones who drown the light
    let L = null;
    for (const e of this.foes) {
      if (e.dead) continue;
      if (e.k === 'ferryman') L = e;
      else if (e.k === 'snuffer' && e.dist < 60 && Math.random() < dt * 26) this.g.puff(e.c.world(pick(['chest', 'head', 'hips'])), 1, { c: [0.012, 0.014, 0.018], a: 0.75, sp: 0.8, up: 1.4, s: 0.3, life: 1.5, g: -0.8, grow: 0.7, j: 0.3 });
      else if (e.k === 'drowned' && e.dist < 26 && Math.random() < dt * 3) this.g.puff(e.c.world('chest'), 1, { c: [0.24, 0.32, 0.32], a: 0.5, sp: 0.5, s: 0.02, life: 0.6, g: 9 });
      if (e.sp > 1 && e.dist < 30 && W.wet(e.p) && Math.random() < dt * 9) this.g.puff(_p.set(e.p.x, 0.25, e.p.z), 3, { c: [0.32, 0.38, 0.38], a: 0.5, sp: 1.7, up: 2, s: 0.035, life: 0.5, g: 9 });
      if (e.seared > this.t && Math.random() < dt * 24) this.g.puff(e.c.world('chest'), 1, { c: [3, 2.1, 0.8], a: 0, sp: 0.8, up: 2, s: 0.04, life: 0.6, g: -2, j: 0.3 });
    }
    if (L || this.boss?.k === 'ferryman') this.boss = L;
    W.lantern.on = Boolean(L);
    if (L) L.c.kit[2].localToWorld(W.lantern.p.set(0, -0.38, 0));
    // the boat: lights far out while she waits, then in along the west cut
    if (S.hb.call) {
      const x = (this.ferryX = damp(this.ferryX, S.hb.call === 2 ? 1 : 0, 0.28, dt)),
        t = x * x * (3 - 2 * x);
      W.ferry.visible = true;
      W.ferry.position.set(lerp(-176, -41.5, t), 0.1 + Math.sin(this.t * 0.8) * 0.06, lerp(118, 55.6, Math.min(1, t * 1.6)));
      W.ferry.rotation.set(Math.sin(this.t * 0.6) * 0.012, PI / 2 + (1 - Math.min(1, t * 1.6)) * 0.4, Math.sin(this.t * 0.7) * 0.02);
      W.ferryL.on = true;
      W.ferryL.p.copy(W.ferry.position).setY(5);
    } else W.ferry.visible = W.ferryL.on = false;
  },
  harborDawn() {
    const S = this.S,
      n = 250 + S.nights * 50;
    this.P.breath = 0;
    this.payIn(n);
    this.ui.toast(`${n} marks for the night`);
    if (S.hb.call === 1) {
      S.hb.call = 2;
      this.a.play('horn');
      this.ui.say('INES', 'There she is. The last boat, coming in on the west side. You can leave with her, or stay and keep the light.');
    } else {
      const o = omen(S.nights);
      if (o) this.ui.say('INES', { ferry: 'The bell buoy is ringing and there is no wind. The Ferryman is coming tonight.', fog: 'Fog on the water. Things walk in it that put lights out. Find them fast tonight.', tide: 'King tide tonight. The sand will be gone, and so will the space between you and them.' }[o]);
    }
  },
  castOff() {
    const S = this.S,
      m = (S.t / 60) | 0;
    this.P.lamp = false;
    this.mode = 'end';
    this.free();
    this.a.play('horn');
    this.ui.show('#hud', false);
    const stay = () => {
      S.hb.call = S.hb.coin = 0;
      this.play();
      this.checkpoint(V(0, 0, 74));
    };
    this.ui.card(
      'The last boat',
      `The light goes on turning behind you until the horizon takes it.\n${HUNTERS[whoIs(S.who)].name} left Blackwater alive.\n\n${S.nights} nights held\n${S.kills} vampires destroyed\n${m} minutes on the quay`,
      this.co?.guest ? [['Leave the game', () => this.title()]] : [['Stay and keep the light', stay], ['Title screen', () => this.title()]]
    );
  },
  // the line under the objective
  harborGoal(M) {
    const S = this.S,
      h = S.hb,
      W = this.W,
      P = this.P,
      o = omen(S.nights),
      loose = W.shards.filter((s, i) => !h.parts[i]),
      open = reach(h.open);
    if (this.boss) return { t: 'Kill the Ferryman', d: 'Aim for the head. Keep out of his ring' };
    if (S.night) {
      const br = W.segs.filter((s) => s.broken),
        sn = this.foes.filter((e) => e.k === 'snuffer' && !e.dead);
      return {
        t: h.call === 1 ? 'Hold until the boat comes in' : 'Hold the light until dawn',
        d: (o ? OMEN[o][0] + '. ' : '') + (sn.length ? 'A snuffer is choking the lamp' : 'Protect the generator') + (br.length ? '\nBreach: ' + br.map((s) => s.n).join(', ') : ''),
        m: [...sn.slice(0, 3).map((e) => M(e.p.x, e.p.z, 'Snuffer', 2.3)), ...(this.inside(P.p) ? br.map((s) => M(s.x, s.z, 'Breach')) : [M(0, 64, 'Lighthouse')])]
      };
    }
    const tonight = `\nTonight: ${o ? OMEN[o][0].toLowerCase() : 'night ' + (S.nights + 1)}. Ring the bell when ready`;
    if (h.call === 2) return { t: 'The last boat is in', d: 'Board her, or stay and hold the light' + tonight, m: [M(W.dock.x, W.dock.z, 'Last boat'), M(3.6, 85.4, 'Bell')] };
    if (h.call === 1) return { t: 'Hold one more night', d: 'The last boat comes in at dawn' + tonight, m: [M(3.6, 85.4, 'Bell')] };
    if (h.parts.includes(1)) return { t: 'Mend the great lens', d: 'Climb the lighthouse and set the glass' + tonight, m: [M(0, 91.4, 'Ladder')] };
    if (loose.length) {
      const need = { 'the cold store': 'market', 'the surgery': 'ship', 'the wreck': '' };
      return {
        t: 'Mend the great lens',
        d: W.shards.map((s, i) => `${h.parts[i] ? '✓' : '○'} ${{ 'the cold store': 'Cold store, fish market', 'the surgery': 'Surgery, hospital ship', 'the wreck': 'Wreck on the sands, by day' }[s.name]}`).join('\n') + tonight,
        m: [...loose.filter((s) => open.has(need[s.name])).map((s) => M(s.x, s.z, 'Lens glass')), M(3.6, 85.4, 'Bell')]
      };
    }
    if (!h.coin) return { t: 'Take the Ferryman’s coin', d: `He comes on night ${S.nights - (S.nights % 5) + 5}` + tonight, m: [M(3.6, 85.4, 'Bell')] };
    return { t: 'Signal the last boat', d: 'Climb to the lamp while it is light' + tonight, m: [M(0, 91.4, 'Ladder')] };
  }
};
