// Choosing a hunter: the full screen before a new run, and the short row on the online screen.
import { HUNTERS, WHO, whoIs } from './hunters.js';
import { write, checkpoint } from './checkpoints.js';
import { MAPS } from './maps.js';

const $ = (s) => document.querySelector(s);
const art = (k) => `game/assets/hunters/${k}.webp`;

// a row of picture cards: arrows move, Escape goes back
function panel(ui, title, kind, html, go, back) {
  $('#pickT').textContent = title;
  const L = $('#hunters');
  L.className = kind;
  L.innerHTML = html;
  const done = (f) => {
    removeEventListener('keydown', keys, true);
    ui.show('#pick', false);
    f();
  };
  const all = [...L.children];
  function keys(e) {
    const step = { ArrowLeft: -1, KeyA: -1, ArrowRight: 1, KeyD: 1 }[e.code];
    if (step) all[(Math.max(0, all.indexOf(document.activeElement)) + step + all.length) % all.length].focus();
    else if (e.code === 'Escape') done(back);
    else return;
    e.preventDefault();
    e.stopPropagation();
  }
  addEventListener('keydown', keys, true);
  for (const b of all)
    b.onclick = () => {
      done(() => go(b.dataset.k));
    };
  $('#pick .back').onclick = () => done(back);
  ui.show('#pick');
  L.querySelector('.primary').focus();
}

export function choose(opt, ui, title, go, back) {
  const html = WHO.map((k) => {
    const H = HUNTERS[k];
    return `<button class="hunter${k === whoIs(opt.who) ? ' primary' : ''}" data-k="${k}" style="--c:${H.color}">
      <img src="${art(k)}" alt="" width="360" height="450" /><span class="who"><b>${H.name}</b><em>${H.role} · ${H.hp} HP</em></span>
      <span class="about"><q>${H.quote}</q><span>${H.kit}</span><span class="good">${H.strong}</span><span class="bad">${H.weak}</span><span><strong>${H.fury}</strong> ${H.power}</span></span></button>`;
  }).join('');
  panel(ui, title, '', html, (k) => {
    opt.who = k;
    write('damnedOpt', opt);
    go();
  }, back);
}

// where to hold the line; a map with a run waiting says so
export function chooseMap(opt, ui, go, back) {
  const html = Object.entries(MAPS).map(([k, M]) => {
    const d = checkpoint(k === 'city' ? 'hold' : k);
    return `<button class="hunter${k === (opt.map || 'harbor') ? ' primary' : ''}" data-k="${k}" style="--c:${M.c}">
      <img src="game/assets/maps/${k}.jpg" alt="" width="720" height="405" /><span class="who"><b>${M.name}</b><em>${d ? `Night ${d.S.nights + 1}  ·  ${d.S.kills} kills` : M.tag}</em></span>
      <span class="about"><span>${M.line}</span><span class="good">${M.good}</span><span class="bad">${M.bad}</span></span></button>`;
  }).join('');
  panel(ui, 'Where do you hold the line?', 'maps', html, (k) => {
    opt.map = k;
    write('damnedOpt', opt);
    go(k);
  }, back);
}
export function mapRow(box, opt, changed) {
  box.innerHTML = Object.entries(MAPS).map(([k, M]) => `<button class="btn" data-k="${k}" style="--c:${M.c}"><img src="game/assets/maps/${k}.jpg" alt="" /><span>${M.name}<small>${M.tag}</small></span></button>`).join('');
  const show = () => {
    for (const b of box.children) b.setAttribute('aria-pressed', b.dataset.k === (opt.map || 'harbor'));
    changed();
  };
  for (const b of box.children)
    b.onclick = () => {
      opt.map = b.dataset.k;
      write('damnedOpt', opt);
      show();
    };
  show();
}

export function pickRow(box, opt) {
  box.innerHTML = WHO.map((k) => `<button class="btn" data-k="${k}" style="--c:${HUNTERS[k].color}"><i class="face"><img src="${art(k)}" alt="" /></i><span>${HUNTERS[k].name}<small>${HUNTERS[k].role}</small></span></button>`).join('');
  const show = () => {
    for (const b of box.children) b.setAttribute('aria-pressed', b.dataset.k === whoIs(opt.who));
  };
  for (const b of box.children)
    b.onclick = () => {
      opt.who = b.dataset.k;
      write('damnedOpt', opt);
      show();
    };
  show();
}
