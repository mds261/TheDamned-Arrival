import { bloodLabel, bloodLine, contract, inCrypt, nextSite, renderDistrict, sitePin } from './district.js';
import { logEvent } from './state.js';
import { TONICS, TEMPER, omen, OMEN } from './blackwater.js';
import { drawMap, drawPerimeter } from './district-map.js';
import { write } from './checkpoints.js';
import { clamp, angDiff, V } from './util.js';
import { ITEMS, RECIPES, UPGRADES, SKILLS, GUNS, POWERS, DIFFICULTY } from './data.js';
import { orderText } from './orders.js';
import { SEALS } from './story.js';
import { HUNTERS, KITS, whoIs } from './hunters.js';
import { pad, glyphs, label as btn, padKeys } from './gamepad.js';
import { actions, assign, keyFor, nameOf, noMouse, refused, resetKeys } from './keys.js';
const $ = (s) => document.querySelector(s);
const _v = V();
const cost = (c, has) =>
  Object.entries(c)
    .map(([k, n]) => {
      const h = has(k);
      const t = `${ITEMS[k][0]} ${Math.min(h, 999)}/${n}`;
      return h < n ? `<em>${t}</em>` : t;
    })
    .join(', ');
export { cost };
export class UI {
  constructor(G) {
    this.G = G;
    this.subs = [];
    this.last = {};
    const x = $('#x').children;
    [
      [-1, -14, 2, 8],
      [-1, 6, 2, 8],
      [-14, -1, 8, 2],
      [6, -1, 8, 2],
      [-1, -1, 2, 2]
    ].forEach(([l, t, w, h], i) =>
      Object.assign(x[i].style, { left: l + 'px', top: t + 'px', width: w + 'px', height: h + 'px' })
    );
    this.xs = x;
  }
  set(id, html) {
    if (this.last[id] !== html) {
      this.last[id] = html;
      $(id).innerHTML = glyphs(html);
    }
  }
  show(id, on = true) {
    $(id).classList.toggle('on', on);
  }
  load(p, t) {
    $('#load i b').style.width = p * 100 + '%';
    if (t) $('#load span').textContent = t;
  }
  toast(t, c = '') {
    const p = document.createElement('p');
    p.textContent = t;
    p.className = c;
    const T = $('#toast');
    T.append(p);
    while (T.children.length > 6) T.firstChild.remove();
    setTimeout(() => p.remove(), 3200);
  }
  say(who, text, t, at) {
    const ready = this.G.a.speech.fetch(who, text);
    this.subs.push({ who, text, t: t || 1.6 + text.length * 0.052, at, ready });
  }
  async speak(n) {
    // Keep subtitles immediate. A late download must never interrupt the next line.
    if (n.ready) await n.ready;
    if (this.cs !== n) return;
    const G = this.G, S = G.S;
    const close = n.who !== 'INES' || (S.home && G.atHome());
    const mate = G.allies.find((a) => a.on && a.tag === n.who),
      spoken = G.a.speech.start(n.who, n.text, n.at || (n.who !== 'INES' && mate ? mate.p.clone().setY(mate.p.y + 1.6) : close && G.ines && n.who === 'INES' ? V(G.ines.p?.x ?? 0, 1.6, G.ines.p?.z ?? 85) : null));
    // a recording may run longer than the subtitle was going to stay
    if (spoken) n.t = Math.max(n.t, spoken + 0.4);
    else if (n.who !== 'A VOICE') G.a.play(!n.who ? 'page' : close ? 'voice' : 'radio');
  }
  clearSubs() {
    this.G.a.speech.stop();
    this.subs = [];
    this.cs = null;
  }
  news(t) {
    const n = $('#news');
    n.textContent = t;
    n.classList.add('on');
    clearTimeout(this.nt);
    this.nt = setTimeout(() => n.classList.remove('on'), 5200);
  }
  hint(h, t = 9) {
    const e = $('#hint');
    this.hinted = h;
    e.innerHTML = glyphs(h);
    e.style.display = 'block';
    this.ht = t;
  }
  // the player picked up a controller, or went back to mouse and keyboard
  device() {
    this.last = {};
    if (this.hinted) $('#hint').innerHTML = glyphs(this.hinted);
    for (const k of document.querySelectorAll('footer kbd,.back kbd')) {
      k.dataset.k ||= k.textContent;
      k.outerHTML = glyphs(`<kbd>${k.closest('.back') ? 'Esc' : k.dataset.k}</kbd>`).replace('<kbd', `<kbd data-k="${k.dataset.k}"`);
      }
    if (!pad.on) for (const k of document.querySelectorAll('.back kbd')) k.textContent = k.dataset.k;
    $('#cine .skip').textContent = `Press any ${pad.on ? 'button' : 'key'} to skip`;
  }
  reset() {
    this.last = {};
    this.clearSubs();
    this.ht = 0;
    this.nextScan = null;
    clearTimeout(this.nt);
    $('#news').classList.remove('on');
    $('#toast').replaceChildren();
    $('#sub').textContent = '';
    $('#hint').style.display = 'none';
    $('#pause .row').hidden = false;
  }
  film(on) {
    $('#hud').classList.toggle('film', on);
    if (on) this.set('#pr', '');
  }
  title(t) {
    const e = $('#bossname');
    e.innerHTML = t ? `<b>${t[0]}</b><span>${t[1]}</span>` : '';
    e.classList.toggle('on', Boolean(t));
  }
  vitals() {
    const { P, S, allies } = this.G;
    $('#hpr').style.width = 100 * clamp(P.hp / P.max) + '%';
    $('#str').style.width = 100 * clamp(P.st / P.stMax) + '%';
    $('#fur').style.width = clamp(S.fury || 0, 0, 100) + '%';
    $('#vit').style.setProperty('--fury', this.G.who().color);
    $('#fur').classList.toggle('full', (S.fury || 0) >= 100 || P.rage > 0);
    this.txt('#hp', `${Math.max(0, Math.ceil(P.hp))} / ${P.max}`);
    this.txt('#state', P.hid ? 'Hidden' : P.crouch > 0.5 ? 'Crouched' : P.winded ? 'Winded' : '');
    this.txt('#lvl', S.lvl);
    this.txt('#bloodState', S.corruption ? bloodLine(S) : '');
    const threat = clamp(S.world.threat);
    $('#threatFill').style.width = 100 * threat + '%';
    this.txt(
      '#threatText',
      threat > 0.72 ? 'Severe' : threat > 0.42 ? 'Hunted' : threat > 0.18 ? 'Watchful' : 'Calm'
    );
    const team = allies
      .filter((a) => a.on)
      .map((a) => `<span>${a.name} <b>${a.down ? 'Down' : Math.ceil(a.hp)}</b>${orderText(a) ? ` <small>${orderText(a)}</small>` : ''}</span>`)
      .join('');
    const crew = (this.G.co?.mates || []).map((m) => `<span style="color:${m.color}">${m.label} <small>${HUNTERS[m.who].name}</small> <b>${m.down ? 'Down' : Math.max(0, Math.ceil(m.hp))}</b>${m.fury > 0 ? ` <small>${HUNTERS[m.who].fury} ${Math.ceil(m.fury)}s</small>` : ''}</span>`).join('');
    this.set('#team', crew + team + (S.pts ? `<span class="points">+${S.pts} SP <kbd>Tab</kbd></span>` : ''));
  }
  weapon() {
    const G = this.G,
      P = G.P;
    const I = GUNS[P.gun],
      train = P.gun === 'carbine' && P.train > 0,
      mag = I.power ? Math.ceil(P.power?.t || 0) : train ? P.train : P.mag[P.gun];
    const ammo = I.power ? 0 : G.count(I.ammo),
      thr = G.thrown(),
      owned = Object.keys(GUNS).filter((k) => G.owns(k));
    this.set(
      '#gun',
      `${G.S.house ? `<div>${G.blade().name}</div>` : `<div>${I.name}</div>
      <strong class="${mag ? '' : 'empty'}">${String(mag).padStart(2, '0')}</strong>
      <span>${I.power ? 'seconds' : '/ ' + String(ammo).padStart(2, '0')}</span>`}
      <div class="quick"><kbd>H</kbd> Dressing <b>${G.count('medkit')}</b> <kbd>G</kbd> ${thr === 'purge' ? 'Purge' : 'Fire bottle'} <b>${G.count(thr)}</b></div>
      <div class="belt">${owned.map((k, i) => `<i class="${k === P.gun ? 'on' : ''}">${GUNS[k].power ? GUNS[k].name : Object.keys(GUNS).indexOf(k) + 1}</i>`).join('')}${G.ownsBig() && !G.S.house ? `<i class="on">4 ${G.blade().name}</i>` : ''}</div>`
    );
    const H = G.who(),
      ward = G.wards.find((w) => w.by === (G.co ? G.co.id : 0)),
      pips = (n, of) => `<span class="pips">${Array.from({ length: of }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;
    this.set('#ticks', P.train > 0 ? pips(P.train, 6) : '');
    let action = '';
    if (P.down) action = 'You are down';
    else if (P.reT > 0) action = `Reloading <progress max="1" value="${1 - P.reT / P.reloadDuration}"></progress>`;
    else if (P.useT > 0 && P.useF)
      action = `Healing <progress max="1" value="${1 - P.useT / 1.15}"></progress>`;
    else if (P.rage > 0) action = `${H.fury} <progress max="1" value="${(P.rage / H.time).toFixed(2)}"></progress>${G.red() ? pips(P.lunges, 3) : ward ? pips(Math.floor((ward.used / 150) * 3 + 0.02), 3) : ''}`;
    else if (P.parT > 0) action = 'Parry';
    else if (P.aim > 0.5 && !mag) action = ammo ? '<kbd>R</kbd> Reload' : 'Out of ammo';
    else if (G.senseT > 0) action = 'Hunter sense';
    this.set('#action', action);
    const ord = G.ord;
    this.set(
      '#orders',
      ord
        ? `<b>${ord.who < 0 ? (G.crew().length > 1 ? 'Everyone' : G.crew()[0]?.name) : G.allies[ord.who].name}</b>${G.orderList()
            .map((o, i) => `<div class="${pad.on && i === ord.i ? 'on' : ''}">${pad.on ? '' : `<kbd>${i + 1}</kbd> `}${o.t}</div>`)
            .join('')}<small>${pad.on ? 'D-pad to choose, left or right for one at a time' : `<kbd>Z</kbd> ${G.crew().length > 1 ? 'one at a time, then close' : 'close'}`}</small>`
        : ''
    );
    this.set(
      '#powers',
      Object.keys(POWERS)
        .filter((k) => G.pow(k))
        .map((k) => `<div class="${P.pow[k] < 5 ? 'low' : ''}" style="color:#${POWERS[k].c.toString(16).padStart(6, '0')}"><svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="${POWERS[k].i}"/></svg><b>${POWERS[k].name}</b><i>${Math.ceil(P.pow[k])}</i></div>`)
        .join('')
    );
    this.set(
      '#purse',
      G.S.map
        ? `<b class="${G.markT > 0 ? 'up' : ''}">${G.S.marks}</b><span>marks</span>${Object.keys(TONICS)
            .filter((k) => G.S.tn[k])
            .map((k) => `<svg viewBox="0 0 24 24" style="color:${TONICS[k].c};opacity:${k === 'grave' && P.breath ? 0.3 : 1}"><path fill-rule="evenodd" d="${TONICS[k].i}"/></svg>`)
            .join('')}${G.S.fg[P.gun] ? `<em>${TEMPER[G.S.fg[P.gun] - 1].name}</em>` : ''}`
        : ''
    );
    $('#impact').className = G.hitT > 0 ? G.hitKind : '';
    const danger = $('#incoming');
    danger.style.opacity = G.damageAngle == null ? 0 : clamp(P.hurtT * 1.4);
    if (G.damageAngle != null)
      danger.style.transform = `translate(-50%,-50%) rotate(${-angDiff(G.yaw, G.damageAngle)}rad)`;
    $('#x').classList.toggle('on', P.aim > 0.5);
    const sp = I.x + P.spread * 42;
    this.xs[0].style.top = -8 - sp + 'px';
    this.xs[1].style.top = sp + 'px';
    this.xs[2].style.left = -8 - sp + 'px';
    this.xs[3].style.left = sp + 'px';
  }
  navigation() {
    const { P, S, obj, yaw, g, foes, W, nests, boss, senseT } = this.G;
    const distance = (m) => Math.hypot(m.x - P.p.x, m.z - P.p.z);
    if (S.waypoint?.site && S.waypoint.site !== nextSite(S)) delete S.waypoint;
    if (S.waypoint && distance(S.waypoint) < 3 && (!S.waypoint.site || Math.abs(P.p.y - S.waypoint.y) < 1.5)) {
      delete S.waypoint;
      this.toast('Waypoint reached');
    }
    const goals = [...(obj.m || [])].sort((a, b) => distance(a) - distance(b));
    const destination = S.waypoint || goals[0];
    let h = '';
    ['S', 'SE', 'E', 'NE', 'N', 'NW', 'W', 'SW'].forEach((name, i) => {
      const angle = -angDiff(yaw, (i * Math.PI) / 4);
      if (Math.abs(angle) < 1.36) h += `<span style="left:${(50 + angle * 34).toFixed(1)}%">${name}</span>`;
    });
    if (destination) {
      const angle = -angDiff(yaw, Math.atan2(destination.x - P.p.x, destination.z - P.p.z));
      const arrow = angle < -1.26 ? '◀' : angle > 1.26 ? '▶' : '◆';
      h += `<span class="bearing ${S.waypoint ? 'pin' : ''}" style="left:${50 + clamp(angle * 34, -39, 39)}%">${arrow} ${Math.round(distance(destination))} m</span>`;
    }
    this.set('#comp', h);
    g.cam.updateMatrixWorld();
    let marks = '';
    const marker = (x, y, z, style, label) => {
      _v.set(x, y, z).project(g.cam);
      if (Math.abs(_v.z) >= 1 || Math.abs(_v.x) >= 0.98 || Math.abs(_v.y) >= 0.9) return;
      const left = Math.round((_v.x * 0.5 + 0.5) * innerWidth),
        top = Math.round((0.5 - _v.y * 0.5) * innerHeight);
      marks += `<div class="mk ${style}" style="left:${left}px;top:${top}px">${label}</div>`;
    };
    for (const m of this.G.co?.mates || []) {
      const d = Math.round(distance(m.p));
      marker(m.p.x, m.p.y + (m.down ? 0.9 : 2.15), m.p.z, m.down ? 'mate warn' : 'mate', `<span style="color:${m.color}">${m.down ? 'Help ' : ''}${m.label}</span>${d > 14 ? ` ${d} m` : ''}`);
    }
    for (const m of goals) marker(m.x, m.y || 2.2, m.z, 'goal', m.l || '');
    if (S.waypoint) {
      const m = S.waypoint;
      marker(m.x, m.site ? m.y + 1.7 : 2, m.z, 'goal pin', m.site ? 'Night service' : 'Waypoint');
    }
    const prey = this.G.lungeAt();
    if (prey) marker(prey.p.x, prey.p.y + 1.1, prey.p.z, 'enemy warn', `Lunge [${pad.on ? btn('Left click') : noMouse() ? nameOf('Attack') : 'Click'}]`);
    for (const e of foes) {
      if (e.markT > 0 && !e.dead) marker(e.p.x, e.p.y + 2.35, e.p.z, 'enemy marked', '◎ Marked');
      if (e.dead || !e.vis || e.locked || e.dist > 42 || e === boss) continue;
      const warning = e.callT > 0 || (e.atk && !e.atk.h && !e.atk.T.structure && e.atk.T === P) || (e.chg && e.chg.t < 0.9) || e.spitT > 0;
      const tracking = e.aw > 0.05 && e.st !== 'siege' && !e.hunting;
      if (!warning && !tracking && e.st !== 'stag' && !(e.fl > 0 || e.healthT > 0 || senseT > 0)) continue;
      const head = e.c.world('head', _v);
      if (senseT <= 0 && W.ray(g.cam.position, head) < 1) continue;
      const label =
        e.callT > 0
          ? 'Interrupt'
          : warning
            ? e.chg || e.spitT > 0
              ? `Dodge [${btn('Space')}]`
              : `Parry [${btn('Q')}]`
            : e.st === 'stag'
              ? 'Staggered'
              : tracking
                ? 'Alert'
                : e.D.name;
      const value = e.callT > 0 ? 1 - e.callT / 1.6 : tracking ? e.aw : clamp(e.hp / e.maxHp);
      marker(
        head.x,
        head.y + 0.42,
        head.z,
        warning ? 'enemy warn' : 'enemy',
        `${label}<i><b style="width:${100 * value}%"></b></i>`
      );
    }
    if (senseT > 0)
      for (const l of W.loot) {
        if (!l.open && distance(l) < 32) marker(l.x, l.y + 0.8, l.z, 'loot', '◇');
      }
    for (const n of nests.list) {
      if (n.active && !n.dead && distance(n) < (senseT > 0 ? 36 : 12))
        marker(n.x, 1.8, n.z, 'nest', '◆ Nest');
    }
    this.set('#marks', marks);
  }
  tick(dt) {
    const G = this.G,
      P = G.P,
      S = G.S,
      c = G.g.cam;
    if (!this.cs || (this.cs.t -= dt) <= 0) {
      const n = (this.cs = this.subs.shift() || null);
      if (n) {
        this.speak(n);
        if (n.who && !n.at) logEvent(S.world, 'radio', n.who, n.text);
      }
      $('#sub').innerHTML = n ? (n.who ? `<b>${n.who}</b>` : '') + n.text : '';
      $('#sub').classList.toggle('narr', Boolean(n && !n.who));
    }
    if (this.ht > 0 && (this.ht -= dt) <= 0) $('#hint').style.display = 'none';
    this.vitals();
    this.weapon();
    this.navigation();
    const perimeter = $('#perimeter');
    perimeter.hidden = !S.night;
    if (S.night && (this.nextScan == null || G.t >= this.nextScan)) {
      drawPerimeter(G, perimeter);
      this.nextScan = G.t + 0.08;
    }
    const o = G.obj;
    this.set('#obj', `<b>${o.t}</b><small>${o.d || ''}</small>`);
    if (S.night)
      this.set(
        '#clock',
        `Night ${S.nights + 1}<b>${G.nightLeft()} left</b>Generator ${Math.ceil((G.W.gen.hp / G.W.gen.max) * 100)}%<i><b style="display:block;width:${(G.W.gen.hp / G.W.gen.max) * 100}%"></b></i>`
      );
    else if (S.home && !G.noClock()) {
      const s = Math.max(0, S.time | 0);
      this.set('#clock', `Nightfall in<b>${(s / 60) | 0}:${String(s % 60).padStart(2, '0')}</b>`);
    } else this.set('#clock', '');
    this.set(
      '#pr',
      G.prompts
        .map((p) =>
          p.bar !== undefined
            ? `<i><b style="width:${p.bar * 100}%"></b></i>`
            : `<p class="${p.no ? 'no' : ''}"><kbd>${p.k}</kbd>${p.t}${p.s ? `<small>${p.s}</small>` : ''}</p>`
        )
        .join('')
    );
    const b = G.boss || (inCrypt(G.P.p) && G.foes.find(e => e.k === 'precentor' && !e.dead));
    $('#boss').style.display = b && !b.dead && !G.movie ? 'block' : 'none';
    if (b) {
      const incoming = b.air || b.chg || b.spitT > 0 || (b.atk && !b.atk.h);
      const title = incoming ? `Dodge [${btn('Space')}]` : b.st === 'stag' ? `Staggered: finish with ${btn('F')}` : b.D.name;
      this.set('#boss', `<span>${title}</span><i><b style="width:${clamp(b.hp / b.maxHp) * 100}%"></b></i>`);
    }
  }
  txt(id, t) {
    if (this.last[id] !== t) {
      this.last[id] = t;
      $(id).textContent = t;
    }
  }
  bag() {
    const G = this.G,
      S = G.S,
      home = G.atHome();
    const slots = $('#slots'),
      storage = $('#storage');
    renderDistrict(G, () => this.bag());
    slots.replaceChildren();
    storage.replaceChildren();
    const transfer = (k, amount, deposit) => {
      if (deposit) {
        if (k === GUNS[G.P.gun].ammo) G.P.reT = 0;
        if (k === 'medkit' && G.P.useT && G.P.useF) {
          G.P.useT = 0;
          G.P.useF = null;
        }
        S.inv[k] -= amount;
        S.stash[k] = (S.stash[k] || 0) + amount;
      } else {
        S.stash[k] -= amount - G.give(k, amount, 1);
      }
      G.a.play('loot');
      this.bag();
    };
    for (const [k, [name, size, path]] of Object.entries(ITEMS)) {
      for (let remaining = G.count(k); remaining > 0; remaining -= size) {
        const count = Math.min(size, remaining);
        const cell = document.createElement(home ? 'button' : 'div');
        cell.className = 'cell full';
        cell.innerHTML = `<svg viewBox="0 0 24 24"><path d="${path}"/></svg>${name}<b>${count}</b>`;
        if (home) {
          cell.title = 'Stash ' + name;
          cell.onclick = () => transfer(k, count, true);
        }
        slots.append(cell);
      }
      if (home && S.stash[k] > 0) {
        const button = document.createElement('button');
        button.textContent = `${name} ×${S.stash[k]}`;
        button.disabled = G.room(k) < 1;
        button.title = 'Take ' + name;
        button.onclick = () => transfer(k, Math.min(size, S.stash[k]), false);
        storage.append(button);
      }
    }
    while (slots.childElementCount < G.cap()) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      slots.append(cell);
    }
    $('#bagT').textContent = `Satchel  ${G.used()}/${G.cap()}`;
    $('#stashL').textContent = home
      ? 'Select a stack above to store it, or take supplies from the stash below.'
      : 'Return to the safehouse to access your stash.';
    const has = (k) => G.have(k);
    const R = $('#recs');
    R.innerHTML = '';
    for (const [k, base, c] of RECIPES) {
      const n = k === 'purge' && S.path === 'demolition' ? base * 2 : base;
      const d = document.createElement('div');
      d.className = 'rec';
      const ok = G.canCraft(k, n, c);
      d.innerHTML = `<div>${ITEMS[k][0]} x${n}<small>${cost(c, has)}</small></div>`;
      const b = document.createElement('button');
      b.className = 'btn';
      b.textContent = 'Craft';
      b.disabled = !ok;
      b.onclick = () => {
        G.craft(k, n, c);
        this.bag();
      };
      d.append(b);
      R.append(d);
    }
    const bench = G.nearBench(),
      U = $('#ups');
    U.innerHTML = bench
      ? ''
      : '<p style="color:var(--dim);font-size:16px">Stand at the safehouse workbench to upgrade your gear.</p>';
    for (const k in UPGRADES) {
      const [n, t, c, need] = UPGRADES[k];
      if (need && !S.up[need]) continue;
      const d = document.createElement('div');
      d.className = 'rec';
      d.innerHTML = `<div>${n}<small>${t}</small><small>${S.up[k] ? '' : cost(c, has)}</small></div>`;
      const b = document.createElement('button');
      b.className = 'btn';
      b.textContent = S.up[k] ? 'Fitted' : 'Fit';
      b.disabled = S.up[k] || !bench || !G.can(c);
      b.onclick = () => {
        G.pay(c);
        S.up[k] = 1;
        G.a.play('hammer');
        G.recalc();
        this.bag();
      };
      d.append(b);
      U.append(d);
    }
    for (const [k, [n, t, c]] of Object.entries(KITS[whoIs(S.who)])) {
      const d = document.createElement('div'),
        on = S.kit === k;
      d.className = 'rec';
      d.innerHTML = `<div>${n} · ${G.who().tag}<small>${t}</small><small>${on ? '' : (S.kit ? 'Replaces the refit in use. ' : 'Choose one of two. ') + cost(c, has)}</small></div>`;
      const b = document.createElement('button');
      b.className = 'btn';
      b.textContent = on ? 'Fitted' : 'Fit';
      b.disabled = on || !bench || !G.can(c);
      b.onclick = () => {
        G.pay(c);
        S.kit = k;
        G.a.play('hammer');
        this.bag();
      };
      d.append(b);
      U.append(d);
    }
    $('#skT').textContent = `Skills: ${S.pts} point${S.pts === 1 ? '' : 's'} (${S.xp}/${G.need()} XP)`;
    const K = $('#sks');
    K.innerHTML = '';
    for (const cl of ['Ranger', 'Berserker', 'Shade']) {
      const col = document.createElement('div');
      col.innerHTML = `<h4>${cl}</h4>`;
      for (const k in SKILLS)
        if (SKILLS[k][0] === cl) {
          const b = document.createElement('button');
          b.className = S.sk[k] ? 'own' : '';
          b.disabled = !!S.sk[k] || S.pts < 1;
          b.innerHTML = `${SKILLS[k][1]}<small>${SKILLS[k][2]}</small>`;
          b.onclick = () => {
            S.sk[k] = 1;
            S.pts--;
            G.a.play('level');
            G.recalc();
            this.bag();
          };
          col.append(b);
        }
      K.append(col);
    }
  }
  journal() {
    const G = this.G,
      S = G.S,
      w = S.world || {},
      active = (G.nests?.list || []).filter((n) => n.active && !n.dead),
      events = (w.log || []).slice(-8).reverse();
    $('#journalBody').innerHTML =
      `<div class="quest"><b>${G.obj.t || 'Survive the night'}</b><p>${G.obj.d || ''}</p>
      ${S.house ? '' : `<small>Threat ${Math.round(w.threat * 100)}% · ${active.length} active nests</small>`}
      <small>${S.kills} kills · ${S.silent} silent · ${S.nights} nights survived</small>
      <small>Seals ${S.seals.map((i) => SEALS[i].text.match(/([A-Z]{2,})\.$/)?.[1]).join(' ') || 'none'} · Papers ${S.notes.length}/${G.W.notes.length}</small>
      <small>Corruption · ${bloodLabel(S)} · Open the satchel to manage your blood.</small></div>`;
    const site = nextSite(S);
    const field = S.house ? 'house' : !S.home ? 'bridge' : S.night || S.church || !site ? 'gate' : site;
    const [art, heading, detail] = {
      house: ['house', 'Harrow House', 'Eleven miles from Saint 09. A family lived here once.'],
      bridge: ['bridge', 'Quarantine bridge', 'Reach the safehouse to trace the radio signal.'],
      gate: ['gate', 'Saint 09', site ? 'Search for the signal in daylight.' : contract(S)],
      relay: ['roof', '01   /   Rooftop relay', contract(S)],
      rescue: ['metro', '02   /   Platform 04', contract(S)],
      vault: ['boss', '03   /   The Ossuary', contract(S)]
    }[field];
    const intel = $('#intel');
    intel.innerHTML = `<img src="game/assets/${S.map ? `maps/${S.map}` : `intel/${art}`}.jpg" alt=""><div><small>${S.map ? 'The harbour' : 'Night service'}</small><b>${S.map ? 'Blackwater Light' : heading}</b></div><p>${detail}</p>`;
    if (field === site && !inCrypt(G.P.p)) {
      const track = document.createElement('button');
      track.className = 'btn';
      track.textContent = 'Mark on compass';
      track.onclick = () => {
        const { x, y, z } = sitePin(S);
        S.waypoint = { x, y, z, site, l: 'Night service' };
        drawMap(G);
      };
      intel.append(track);
    }
    const docs = $('#papers');
    docs.replaceChildren();
    for (const i of S.notes) {
      const n = G.W.notes[i];
      if (!n) continue;
      const d = document.createElement('details'),
        t = document.createElement('summary');
      t.textContent = n.t;
      d.append(t, n.b);
      docs.append(d);
    }
    if (!S.notes.length) docs.textContent = 'Papers you read are kept here.';
    $('#events').replaceChildren();
    for (const event of events) {
      const row = document.createElement('div');
      row.className = 'entry';
      row.textContent = event.title;
      const detail = document.createElement('small');
      detail.textContent = event.detail;
      row.append(detail);
      $('#events').append(row);
    }
    if (!events.length) $('#events').textContent = 'No events recorded yet.';
    drawMap(G);
  }
  keys() {
    return `<label class="set">Weapons without a mouse<input class="noMouse" type="checkbox" ${noMouse() ? 'checked' : ''}></label><div id="kb">${this.board()}</div>`;
  }
  board() {
    const list = (title, rows, note = '') =>
      `<h3>${title}</h3>${note}<div class="keys">${rows.map(([a, b]) => `<p>${a}${b[0] === '<' ? b : `<span>${b}</span>`}</p>`).join('')}</div>`;
    const no = noMouse(),
      mouse = [['Look', 'Mouse'], ['Attack, fire while aiming', 'Left click'], ['Aim gun', 'Right click']],
      own = actions().map(([id, what]) => [what, `<button class="bind${keyFor(id) ? '' : ' none'}" data-id="${id}" aria-label="${what}: ${nameOf(id).replace(/"/g, '&quot;')}. Change key">${nameOf(id).replace('<', '&lt;')}</button>`]);
    const keys = list(no ? 'Keyboard only' : 'Keyboard and mouse', no ? own : [...mouse, ...own],
      `<div class="set bindBar"><p id="bindMsg" role="status">Choose a key to change it. ${no ? 'Hold the attack key for a heavy attack. The mouse still works too.' : 'Holding left click is also a heavy attack.'} Esc always pauses.</p><button class="btn" id="bindReset">Reset keys</button></div>`);
    const gamepad = list('Controller', padKeys());
    return pad.on ? gamepad + keys : keys + gamepad;
  }
  settings() {
    const s = this.G.opt;
    return `<label class="set">Quality<select id="oQ">${['auto', 'low', 'medium', 'high'].map((q) => `<option ${s.q === q ? 'selected' : ''}>${q}</option>`).join('')}</select></label><label class="set">Difficulty<select id="oD">${Object.entries(DIFFICULTY).map(([k, d]) => `<option value="${k}" ${(s.diff || 'hunter') === k ? 'selected' : ''}>${d[0]}</option>`).join('')}</select></label><label class="set">Show chat in online games<input id="oC" type="checkbox" ${s.chat === false ? '' : 'checked'}></label><label class="set">Weapons without a mouse<input class="noMouse" type="checkbox" ${s.noMouse ? 'checked' : ''}></label><label class="set">Mouse sensitivity<input id="oS" type="range" min=".3" max="2.5" step=".05" value="${s.sens}"></label><label class="set">Controller sensitivity<input id="oP" type="range" min=".3" max="2.5" step=".05" value="${s.padSens ?? 1}"></label><label class="set">Controller aim help<input id="oA" type="checkbox" ${s.aimHelp === false ? '' : 'checked'}></label><label class="set">Controller vibration<input id="oR" type="checkbox" ${s.rumble === false ? '' : 'checked'}></label><label class="set">Volume<input id="oV" type="range" min="0" max="1" step=".02" value="${s.vol}"></label><label class="set">Music<input id="oU" type="range" min="0" max="1.4" step=".02" value="${s.mus ?? 1}"></label>
<label class="set">Voices<input id="oW" type="range" min="0" max="1.4" step=".02" value="${s.vox ?? 1}"></label><label class="set">Severed limbs<input id="oG" type="checkbox" ${s.gore === false ? '' : 'checked'}></label><label class="set">Brightness<input id="oB" type="range" min=".7" max="1.8" step=".02" value="${s.br}"></label><label class="set">Invert vertical look<input id="oI" type="checkbox" ${s.inv ? 'checked' : ''}></label><label class="set">Camera shake and lightning<input id="oMotion" type="checkbox" ${s.motion ? 'checked' : ''}></label>${window.__game ? '<p>Changing quality reloads the game. Continue from your latest checkpoint.</p>' : ''}`;
  }
  // the settings, controls and pause pages share this switch and the list of keys
  bindKeys() {
    const { opt } = this.G,
      kb = $('#kb');
    const changed = (message, id) => {
      write('damnedOpt', opt);
      window.__game?.ui.device();
      if (!kb) return;
      kb.innerHTML = this.board();
      wire();
      if (message) $('#bindMsg').textContent = message;
      if (id) kb.querySelector(id)?.focus({ preventScroll: true });
    };
    const wire = () => {
      $('#bindReset').onclick = () => {
        resetKeys();
        changed('Every key is back to standard.', '#bindReset');
      };
      for (const b of kb.querySelectorAll('.bind')) b.onclick = () => this.listen(b, changed);
    };
    for (const box of document.querySelectorAll('#pBody .noMouse'))
      box.onchange = (e) => {
        opt.noMouse = e.target.checked;
        changed();
      };
    if (kb) wire();
  }
  // waits for the next key and gives it to this action
  listen(b, changed) {
    const id = b.dataset.id,
      what = actions().find((a) => a[0] === id)[1],
      was = b.textContent;
    b.textContent = 'Press a key';
    b.classList.add('wait');
    b.focus({ preventScroll: true });
    const stop = () => {
      removeEventListener('keydown', key, true);
      b.removeEventListener('blur', stop);
      b.classList.remove('wait');
      b.textContent = was;
    };
    const key = (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (e.repeat) return;
      if (e.code === 'Escape') return stop();
      if (refused(e.code)) {
        $('#bindMsg').textContent = 'That key belongs to the browser or computer. Choose another, or press Esc to cancel.';
        return;
      }
      stop();
      const other = assign(id, e.code);
      const swap = other && actions().find((a) => a[0] === other)[1];
      changed(`${what.split(",")[0]} is now ${nameOf(id)}.${swap ? ` ${swap.split(",")[0]} moved to ${nameOf(other)}.` : ''}`, `[data-id="${id}"]`);
    };
    addEventListener('keydown', key, true);
    b.addEventListener('blur', stop);
  }
  bindSettings() {
    const G = this.G,
      s = G.opt,
      sv = () => {
        write('damnedOpt', s);
      };
    $('#oQ').onchange = (e) => {
      s.q = e.target.value;
      sv();
      if (window.__game) location.reload();
    };
    $('#oC').onchange = (e) => {
      s.chat = e.target.checked;
      sv();
    };
    $('#oD').onchange = (e) => {
      s.diff = e.target.value;
      if (G.S) G.foeHp = DIFFICULTY[s.diff][2];
      sv();
    };
    $('#oS').oninput = (e) => {
      s.sens = +e.target.value;
      sv();
    };
    $('#oP').oninput = (e) => {
      s.padSens = +e.target.value;
      sv();
    };
    $('#oA').onchange = (e) => {
      s.aimHelp = e.target.checked;
      sv();
    };
    $('#oR').onchange = (e) => {
      s.rumble = e.target.checked;
      sv();
    };
    $('#oV').oninput = (e) => {
      s.vol = +e.target.value;
      G.a.setVol(s.vol);
      sv();
    };
    $('#oU').oninput = (e) => {
      s.mus = G.a.musv = +e.target.value;
      sv();
    };
    $('#oW').oninput = (e) => {
      s.vox = G.a.speech.vol = +e.target.value;
      sv();
    };
    $('#oG').onchange = (e) => {
      s.gore = e.target.checked;
      sv();
    };
    $('#oB').oninput = (e) => {
      s.br = +e.target.value;
      sv();
    };
    $('#oMotion').onchange = (e) => {
      s.motion = e.target.checked;
      sv();
    };
    $('#oI').onchange = (e) => {
      s.inv = e.target.checked;
      sv();
    };
  }
  card(h, p, btns) {
    const c = $('#card');
    c.querySelector('h1').textContent = h;
    c.querySelector('p').textContent = p;
    const r = c.querySelector('.row');
    r.innerHTML = '';
    for (const [t, f] of btns) {
      const b = document.createElement('button');
      b.className = 'btn';
      b.textContent = t;
      b.onclick = () => {
        this.show('#card', false);
        f();
      };
      r.append(b);
    }
    this.show('#card');
    r.firstElementChild?.focus();
  }
  // Concept clips double as cutscenes. Missing or blocked files are skipped.
  // `done` hears whether there was a film to see; one longer than `max` seconds is cut off
  cine(src, caps, done, max = 14) {
    const c = $('#cine'),
      v = c.querySelector('video'),
      cap = c.querySelector('.cap');
    let end = false,
      fx;
    const t0 = performance.now();
    const fin = (seen) => {
      if (end) return;
      end = true;
      v.pause();
      clearInterval(fx);
      removeEventListener('keydown', key, true);
      removeEventListener('mousedown', key, true);
      this.show('#cine', false);
      done(seen);
    };
    const key = (e) => {
      if (performance.now() - t0 > 350) {
        e.preventDefault();
        e.stopPropagation();
        fin(v.readyState > 0);
      }
    };
    this.show('#cine');
    cap.textContent = '';
    v.muted = false;
    v.src = src;
    v.volume = clamp(this.G.opt.vol);
    v.currentTime = 0;
    v.onended = () => fin(true);
    v.onerror = () => setTimeout(fin, 200);
    const p = v.play();
    if (p)
      p.catch(() => {
        v.muted = true;
        v.play().catch(() => fin());
      });
    fx = setInterval(() => {
      const t = (performance.now() - t0) / 1000;
      let s = '';
      for (const [a, x] of caps) if (t >= a) s = x;
      cap.textContent = s;
      if (t > max) fin(true);
    }, 80);
    addEventListener('keydown', key, true);
    addEventListener('mousedown', key, true);
  }
}
