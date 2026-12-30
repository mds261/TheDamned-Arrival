// Controller support: standard-mapping gamepads (Xbox, PlayStation, Switch Pro and most others).
// Buttons drive the same actions as the keyboard; menus are moved through by direction.
import { clamp } from './util.js';
import { aimTarget, pullAim } from './keyboard.js';
import { said, noMouse } from './keys.js';

export const pad = { on: false, kind: 'xbox' };
const NAMES = {
  xbox: { A: 'A', B: 'B', X: 'X', Y: 'Y', LB: 'LB', RB: 'RB', LT: 'LT', RT: 'RT', L3: 'L3', R3: 'R3', VIEW: 'View', MENU: 'Menu' },
  ps: { A: '✕', B: '○', X: '□', Y: '△', LB: 'L1', RB: 'R1', LT: 'L2', RT: 'R2', L3: 'L3', R3: 'R3', VIEW: 'Create', MENU: 'Options' },
  nintendo: { A: 'B', B: 'A', X: 'Y', Y: 'X', LB: 'L', RB: 'R', LT: 'ZL', RT: 'ZR', L3: 'L3', R3: 'R3', VIEW: '−', MENU: '+' }
};
// keyboard name -> controller buttons
const MAP = {
  'W A S D': ['LS'], MOUSE: ['RS'], SHIFT: ['L3'], SPACE: ['A'], C: ['B'], E: ['X'], F: ['Y'], R: ['X'], Q: ['LB'], V: ['RB'],
  'LEFT CLICK': ['RT'], 'RIGHT CLICK': ['LT'], B: ['↓'], H: ['↑'], G: ['→'], T: ['←'], Z: ['Hold ←'], X: ['R3'], N: ['Hold R3'], Y: ['L3', 'R3'],
  1: ['Y'], 2: ['Y'], 3: ['Y'], 4: ['↓'], 5: ['Hold →'], TAB: ['VIEW'], M: ['Hold VIEW'], J: ['Hold VIEW'], ESC: ['B'], ENTER: ['A']
};
const name = (b) => b.replace(/\b(A|B|X|Y|LB|RB|LT|RT|L3|R3|VIEW|MENU)\b/, (k) => NAMES[pad.kind][k]);
const cap = (b) => `<kbd class="pad ${/^[ABXY]$/.test(b) ? pad.kind + ' ' + b : ''}">${name(b)}</kbd>`;
export const label = (key) => (pad.on && MAP[key.toUpperCase()] ? MAP[key.toUpperCase()].map(name).join(' + ') : (!pad.on && said(key)) || key);
export function glyphs(html) {
  if (!pad.on && html?.includes('<kbd>'))
    return html.replace(noMouse() ? ' or the middle mouse button' : '', '').replace(/<kbd>([^<]+)<\/kbd>/g, (all, k) => (said(k) ? `<kbd>${said(k).replace('<', '&lt;')}</kbd>` : all));
  if (!pad.on || !html || !html.includes('<kbd>')) return html;
  return html
    .replace('<kbd>1</kbd><kbd>2</kbd>', '<kbd>1</kbd>')
    .replace(' or the middle mouse button', '')
    .replace(/<kbd>([^<]+)<\/kbd>/g, (all, k) => (MAP[k.toUpperCase()] || []).map(cap).join('') || all);
}
export const padKeys = () =>
  [
    ['Move, look', 'LS, RS'], ['Sprint', 'L3'], ['Crouch', 'B'], ['Dodge, climb over', 'A'],
    ['Axe attack', 'RT'], ['Heavy axe attack', 'RB'], ['Parry', 'LB'], ['Aim gun', 'LT'], ['Fire while aiming', 'RT'],
    ['Use, loot, revive, or reload', 'X'], ['Finish, silent kill, leap, or next gun', 'Y'],
    ['Fury, when the bar is full', 'L3 + R3'], ['Hunter sense', 'R3'], ['Blood gift, once Ascended', 'Hold R3'],
    ['Use dressing', 'D-pad ↑'], ['Throw', 'D-pad →'], ['Purge charge or fire bottle', 'Hold D-pad →'],
    ['Flashlight', 'D-pad ←'], ['Orders for your allies', 'Hold D-pad ←'],
    ['Build or repair, or change blade', 'D-pad ↓'], ['Satchel, craft, skills', 'VIEW'], ['Map and journal', 'Hold VIEW'], ['Pause', 'MENU']
  ].map(([a, b]) => [a, b.replace(/\b(A|B|X|Y|LB|RB|LT|RT|L3|R3|VIEW|MENU)\b/g, (k) => NAMES[pad.kind][k])]);

const ID = { A: 0, B: 1, X: 2, Y: 3, LB: 4, RB: 5, LT: 6, RT: 7, VIEW: 8, MENU: 9, L3: 10, R3: 11, UP: 12, DOWN: 13, LEFT: 14, RIGHT: 15 };
const LAYERS = ['#cine', '#note', '#card', '#coop', '#pick', '#pause', '#journal', '#bag', '#menu', '#load'];
const FOCUS = 'button:not([disabled]),select,input,summary,#map';
const DEAD = 0.16;
// a setting is as wide as its whole row
const box = (e) => (e.closest('label') || e).getBoundingClientRect();
// round dead zone, then a curve that keeps small movements fine
export function stick(x, y, power = 1) {
  const m = Math.hypot(x, y);
  if (m < DEAD) return { x: 0, y: 0, m: 0 };
  const k = Math.pow(clamp((m - DEAD) / (0.96 - DEAD)), power);
  return { x: (x / m) * k, y: (y / m) * k, m: k };
}

export class Controller {
  constructor({ game, opt, audio, ui }) {
    Object.assign(this, { game, opt, audio, ui, was: {}, now: {}, time: {}, look: { x: 0, y: 0 } });
    this.last = 0;
    addEventListener('gamepadconnected', () => this.watch());
    addEventListener('gamepaddisconnected', () => {
      if (this.read()) return;
      const G = this.game();
      this.release(G);
      this.was = {};
      if (pad.on && G?.mode === 'play' && !G.P.dead && !G.movie) G.pause();
    });
    addEventListener('mousemove', (e) => e.isTrusted && Math.abs(e.movementX) + Math.abs(e.movementY) > 3 && this.use(false));
    for (const k of ['keydown', 'mousedown']) addEventListener(k, (e) => e.isTrusted && this.use(false), true);
    if (this.read()) this.watch();
  }
  read() {
    const L = [...(navigator.getGamepads?.() || [])].filter((p) => p?.connected && p.mapping === 'standard');
    // the one being used wins, so an idle second device never gets in the way
    return L.find((p) => p.index === this.index) && !L.some((p) => p.index !== this.index && p.buttons.some((b) => b.pressed))
      ? L.find((p) => p.index === this.index)
      : L.find((p) => p.buttons.some((b) => b.pressed)) || L[0];
  }
  watch() {
    if (this.running) return;
    this.running = true;
    const go = (t) => {
      requestAnimationFrame(go);
      this.poll(t);
    };
    requestAnimationFrame(go);
  }
  use(on) {
    if (pad.on === on) return;
    pad.on = on;
    document.body.classList.toggle('pad', on);
    const G = this.game();
    if (!on) this.release(G);
    this.ui.device();
    G?.ui.device();
  }
  release(G) {
    if (!G) return;
    G.stick = null;
    if (this.aiming) G.rd = false;
    if (this.firing) G.md = false;
    this.aiming = this.firing = false;
    if (this.sprint) G.keys.ShiftLeft = 0;
    this.sprint = false;
    G.keys.KeyE = G.keys.KeyB = 0;
  }
  poll(t) {
    const dt = clamp((t - this.last) / 1000, 0, 0.1);
    this.last = t;
    const p = this.read();
    // while another window is in front, its buttons are not ours
    if (!p || !document.hasFocus()) return;
    this.p = p;
    this.index = p.index;
    this.was = this.now;
    this.now = {};
    // triggers count as pressed from a third of the way down
    for (const k in ID) {
      const b = p.buttons[ID[k]];
      this.now[k] = Boolean(b && (k === 'LT' || k === 'RT' ? b.value > 0.33 || b.pressed : b.pressed));
    }
    const a = p.axes;
    this.L = stick(a[0] || 0, a[1] || 0);
    this.R = stick(a[2] || 0, a[3] || 0, 1.7);
    const any = Object.keys(ID).some((k) => this.hit(k));
    if (any || this.L.m > 0.3 || this.R.m > 0.2) {
      const id = p.id.toLowerCase();
      pad.kind = /054c|playstation|dualsense|dualshock|sony|^wireless controller/.test(id) ? 'ps' : /057e|nintendo|switch|joy-con/.test(id) ? 'nintendo' : 'xbox';
      this.use(true);
    }
    if (any) {
      this.audio.x?.resume?.();
      this.audio.music.wake();
    }
    if (!pad.on) return;
    const G = this.game(),
      layer = LAYERS.map((q) => document.querySelector(q)).find((e) => e.classList.contains('on'));
    if (layer) {
      if (this.layer !== layer) {
        this.layer = layer;
        this.time = {};
        this.release(G);
        this.focusFirst(layer);
      }
      return this.menu(layer, G, dt);
    }
    this.layer = null;
    if (this.cur) this.cur.hidden = true;
    if (G?.mode === 'play') this.play(G, dt);
  }
  hit(k) {
    return this.now[k] && !this.was[k];
  }
  up(k) {
    return !this.now[k] && this.was[k];
  }
  // fires `tap` on a short press and `long` once when held
  tapHold(k, dt, tap, long) {
    if (this.hit(k)) this.time[k] = 0;
    if (this.now[k] && this.time[k] != null && (this.time[k] += dt) > 0.38) {
      this.time[k] = null;
      long();
    }
    if (this.up(k) && this.time[k] != null) {
      this.time[k] = null;
      tap();
    }
  }
  /* ---------- playing ---------- */
  play(G, dt) {
    const { now, L, R } = this,
      P = G.P;
    if (G.movie) {
      if (['A', 'B', 'X', 'Y', 'MENU', 'RT'].some((k) => this.hit(k))) G.skipFilm();
      return;
    }
    G.stick = L.m ? L : null;
    this.feel(G);
    if (P.dead || P.down) return;
    // sprint: click the left stick once, and it lasts until you slow down or aim
    if (this.hit('L3') && !now.R3) this.sprint = !this.sprint;
    if (L.m < 0.55 || now.LT || P.winded || P.wantC) this.sprint = this.sprint && this.hit('L3') && L.m >= 0.55 && !now.LT;
    if (this.sprint) P.wantC = false;
    G.keys.ShiftLeft = this.sprint ? 1 : 0;
    // both sticks together let the fury out; the right one alone is hunter sense
    if ((this.hit('L3') && now.R3) || (this.hit('R3') && now.L3)) {
      this.both = true;
      this.sprint = false;
      G.rage();
    }
    // held a moment, the right stick is the blood gift instead
    this.r3 = now.R3 && !this.both ? (this.r3 || 0) + dt : 0;
    if (this.r3 > 0.32 && G.ascendedNow()) {
      this.both = true;
      G.key('KeyN');
    }
    if (this.up('R3') && !this.both) G.key('KeyX');
    if (!now.L3 && !now.R3) this.both = false;
    // aim and attack behave exactly like the two mouse buttons
    if (now.LT !== Boolean(this.aiming) || (now.LT && !G.rd)) {
      this.aiming = now.LT;
      G.rd = now.LT;
      if (now.LT) this.snap = 0.2;
    }
    if (this.hit('RT')) {
      this.firing = true;
      G.press();
    }
    if (this.up('RT') && this.firing) {
      this.firing = false;
      G.letGo();
    }
    this.aim(G, dt);
    if (G.ord) {
      // the orders menu borrows the pad's buttons, not the sticks or triggers
      for (const [b, k] of [['UP', 'OrdUp'], ['DOWN', 'OrdDown'], ['LEFT', 'OrdWho'], ['RIGHT', 'OrdWho'], ['A', 'OrdOk'], ['B', 'OrdBack']]) if (this.hit(b)) G.orderKey(k);
      G.keys.KeyE = G.keys.KeyB = 0;
      return;
    }
    if (this.hit('A')) G.key('Space');
    if (this.hit('B')) G.key('KeyC');
    if (this.hit('LB')) G.key('KeyQ');
    if (this.hit('RB')) G.key('KeyV');
    if (this.hit('Y')) G.fin ? G.key('KeyF') : G.cycleGun(1);
    const asks = (k) => G.prompts.some((q) => q.k === k);
    if (this.hit('X')) G.key(asks('E') ? 'KeyE' : 'KeyR');
    if (G.mode !== 'play') return;
    G.keys.KeyE = now.X ? 1 : 0;
    if (this.hit('UP')) G.key('KeyH');
    if (this.hit('DOWN') && !asks('B')) G.key('Digit4');
    G.keys.KeyB = now.DOWN ? 1 : 0;
    this.tapHold('RIGHT', dt, () => G.key('KeyG'), () => G.key('Digit5'));
    this.tapHold('LEFT', dt, () => G.key('KeyT'), () => G.key('KeyZ'));
    this.tapHold('VIEW', dt, () => G.key('Tab'), () => G.key('KeyM'));
    if (this.hit('MENU')) G.key('Escape');
  }
  aim(G, dt) {
    const { R, L, look } = this,
      aimed = G.P.aim > 0.4,
      s = (this.opt.padSens ?? 1) * (aimed ? 0.42 : 1);
    // a full push speeds up a little after a moment, for quick turns
    this.push = !aimed && R.m > 0.95 ? Math.min(1, (this.push || 0) + dt * 2.2) : 0;
    const ease = 1 - Math.exp(-dt * 24);
    look.x += (R.x - look.x) * ease;
    look.y += (R.y - look.y) * ease;
    let k = 1;
    this.snap = Math.max(0, (this.snap || 0) - dt);
    if (this.opt.aimHelp !== false && (aimed || this.snap > 0)) {
      const T = aimTarget(G);
      if (T) {
        const near = Math.atan(0.55 / T.d) + 0.03;
        if (this.snap > 0 && T.off < 0.2) pullAim(G, T, dt * 11);
        else if (T.off < near) {
          k = 0.55;
          if (R.m || L.m) pullAim(G, T, dt * 2.4);
        }
      }
    }
    G.yaw -= look.x * 2.9 * (1 + this.push * 0.5) * s * k * dt;
    G.pitch = clamp(G.pitch - look.y * 1.9 * s * k * dt * (this.opt.inv ? -1 : 1), -1.15, 1);
  }
  // vibration follows the same blows that shake the camera
  feel(G) {
    const s = G.shake || 0,
      h = G.P.hurtT || 0;
    if (h > (this.h0 || 0) + 0.05) this.rumble(260, 0.9, 0.5);
    else if (s > (this.s0 || 0) + 0.03) this.rumble(90 + s * 320, clamp(s * 1.5), clamp(0.25 + s));
    this.s0 = s;
    this.h0 = h;
  }
  rumble(duration, strongMagnitude, weakMagnitude) {
    if (this.opt.rumble === false) return;
    this.p.vibrationActuator?.playEffect?.('dual-rumble', { duration, strongMagnitude, weakMagnitude })?.catch?.(() => {});
  }
  /* ---------- menus ---------- */
  items(layer) {
    return [...layer.querySelectorAll(FOCUS)].filter((e) => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden');
  }
  focusFirst(layer) {
    const a = document.activeElement;
    if (a && layer.contains(a) && a.matches(FOCUS) && !a.matches('.back')) return;
    const L = this.items(layer);
    this.focus(L.find((e) => e.matches('.selected,.primary,#map')) || L.find((e) => !e.matches('.back')) || L[0]);
  }
  focus(e) {
    if (!e) return;
    this.commit();
    if (e.id === 'map') e.tabIndex = 0;
    e.focus({ preventScroll: true });
    e.scrollIntoView({ block: 'nearest' });
    this.rect = box(e);
  }
  // a changed list only takes effect when you stop on a choice, because some choices reload the game
  commit() {
    const e = this.pending;
    clearTimeout(this.wait);
    this.pending = null;
    e?.dispatchEvent(new Event('change', { bubbles: true }));
  }
  step(e, d) {
    if (e.matches('select')) {
      const i = clamp(e.selectedIndex + d, 0, e.options.length - 1);
      if (i === e.selectedIndex) return;
      e.selectedIndex = i;
      this.pending = e;
      clearTimeout(this.wait);
      this.wait = setTimeout(() => this.commit(), 1100);
    } else {
      const span = e.max - e.min;
      e.value = +e.value + d * Math.max(+e.step || 0, span / 20);
      e.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }
  move(layer, dx, dy) {
    const a = document.activeElement,
      L = this.items(layer),
      here = L.includes(a) ? box(a) : this.rect;
    if (dx && L.includes(a) && a.matches('select,input[type=range]')) return this.step(a, dx);
    if (!here) return this.focusFirst(layer);
    let best = null,
      cost = 1e9;
    for (const e of L) {
      if (e === a) continue;
      const r = box(e);
      const along = dx ? (dx > 0 ? r.left - here.right : here.left - r.right) : dy > 0 ? r.top - here.bottom : here.top - r.bottom;
      if (along < -6) continue;
      const side = dx
        ? Math.max(0, r.top - here.bottom, here.top - r.bottom) + Math.abs(r.top + r.height / 2 - here.top - here.height / 2) * 0.15
        : Math.max(0, r.left - here.right, here.left - r.right) + Math.abs(r.left - here.left) * 0.15;
      const c = Math.max(0, along) + side * 2.5;
      if (c < cost) {
        cost = c;
        best = e;
      }
    }
    if (best) this.focus(best);
    else if (dy) this.scroller(layer)?.scrollBy({ top: dy * 140, behavior: 'smooth' });
  }
  scroller(layer) {
    return layer.querySelector('.box');
  }
  menu(layer, G, dt) {
    const id = layer.id,
      any = ['A', 'B', 'X', 'Y', 'MENU'].some((k) => this.hit(k));
    if (id === 'cine') {
      if (any) dispatchEvent(new KeyboardEvent('keydown', { code: 'Enter', cancelable: true }));
      return;
    }
    if (id === 'note') {
      if (any) G.key('Escape');
      return;
    }
    const onMap = document.activeElement?.id === 'map';
    if (id === 'journal') this.cursor(onMap, dt);
    const L = this.L;
    const dx = this.now.RIGHT ? 1 : this.now.LEFT ? -1 : !onMap && Math.abs(L.x) > 0.55 && Math.abs(L.x) > Math.abs(L.y) ? Math.sign(L.x) : 0;
    const dy = dx ? 0 : this.now.DOWN ? 1 : this.now.UP ? -1 : !onMap && Math.abs(L.y) > 0.55 ? Math.sign(L.y) : 0;
    const dir = dx + dy * 3;
    if (dir !== this.dir) {
      this.dir = dir;
      this.rep = 0.38;
      if (dir) this.move(layer, dx, dy);
    } else if (dir && (this.rep -= dt) <= 0) {
      this.rep = 0.1;
      this.move(layer, dx, dy);
    }
    if (this.R.m) this.scroller(layer)?.scrollBy(0, this.R.y * 1100 * dt);
    if (this.hit('A')) {
      const e = document.activeElement;
      if (onMap) this.pin(e);
      else if (e && layer.contains(e) && e.matches(FOCUS)) {
        if (e.matches('select')) this.commit();
        else if (!e.matches('[type=range]')) {
          this.rect = box(e);
          e.click();
          // lists are rebuilt after crafting or stashing: stay near the same place
          if (!e.isConnected && layer.classList.contains('on')) this.refocus(layer);
        }
      } else this.focusFirst(layer);
    } else if (this.hit('B') || (id !== 'menu' && id !== 'card' && this.hit('MENU')) || (id === 'bag' && this.hit('VIEW')) || (id === 'journal' && this.hit('VIEW'))) {
      this.commit();
      if (id === 'card') [...layer.querySelectorAll('button')].find((b) => /^(back|cancel)$/i.test(b.textContent))?.click();
      else if (id !== 'load') layer.querySelector('.back')?.click();
    }
  }
  refocus(layer) {
    const r = this.rect,
      d = (e) => {
        const q = box(e);
        return Math.hypot(q.left - r.left, q.top - r.top);
      };
    this.focus(this.items(layer).sort((a, b) => d(a) - d(b))[0]);
  }
  // a pointer on the map, moved with the left stick
  cursor(on, dt) {
    if (!this.cur) {
      this.cur = document.createElement('div');
      this.cur.id = 'padcur';
      document.body.append(this.cur);
    }
    this.cur.hidden = !on;
    if (!on) return;
    const r = document.querySelector('#map').getBoundingClientRect(),
      m = (this.spot ||= { x: 0.5, y: 0.5 });
    m.x = clamp(m.x + (this.L.x * dt * 420) / r.width, 0, 0.999);
    m.y = clamp(m.y + (this.L.y * dt * 420) / r.height, 0, 0.999);
    this.cur.style.left = r.left + m.x * r.width + 'px';
    this.cur.style.top = r.top + m.y * r.height + 'px';
  }
  pin(map) {
    const r = map.getBoundingClientRect();
    map.dispatchEvent(
      new MouseEvent('click', { bubbles: true, clientX: r.left + this.spot.x * r.width, clientY: r.top + this.spot.y * r.height })
    );
  }
}
