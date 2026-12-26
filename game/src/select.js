// Choosing a hunter: the full screen before a new run, and the short row on the online screen.
import { HUNTERS, WHO, whoIs } from './hunters.js';
import { write } from './checkpoints.js';

const $ = (s) => document.querySelector(s);
const art = (k) => `game/assets/hunters/${k}.webp`;

export function choose(opt, ui, title, go, back) {
  $('#pickT').textContent = title;
  const L = $('#hunters');
  L.innerHTML = WHO.map((k) => {
    const H = HUNTERS[k];
    return `<button class="hunter${k === whoIs(opt.who) ? ' primary' : ''}" data-k="${k}" style="--c:${H.color}">
      <img src="${art(k)}" alt="" width="360" height="450" /><span class="who"><b>${H.name}</b><em>${H.role} · ${H.hp} HP</em></span>
      <span class="about"><q>${H.quote}</q><span>${H.kit}</span><span class="good">${H.strong}</span><span class="bad">${H.weak}</span><span><strong>${H.fury}</strong> ${H.power}</span></span></button>`;
  }).join('');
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
      opt.who = b.dataset.k;
      write('damnedOpt', opt);
      done(go);
    };
  $('#pick .back').onclick = () => done(back);
  ui.show('#pick');
  L.querySelector('.primary').focus();
}

export function pickRow(box, opt) {
  box.innerHTML = WHO.map((k) => `<button class="btn" data-k="${k}" style="--c:${HUNTERS[k].color}"><img src="${art(k)}" alt="" /><span>${HUNTERS[k].name}<small>${HUNTERS[k].role}</small></span></button>`).join('');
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
