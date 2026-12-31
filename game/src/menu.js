import { checkpoint, write } from './checkpoints.js';
import { rng } from './util.js';
import { choose, chooseMap } from './select.js';
import { MAPS } from './maps.js';
import { HUNTERS, whoIs } from './hunters.js';

const $ = (selector) => document.querySelector(selector);
const icons = {
  mCont: 'M6 3l14 9L6 21z',
  mNew: 'M4 20 19 5m-2 0 4-2-2 4M5 4l15 16M4 7l3-3 4 2-5 5zM13 6l4-2 3 3-2 4zM3 18l3 3m12 0 3-3',
  mHold: 'M12 2 3.5 5v6c0 5 4.4 9 8.5 11 4.1-2 8.5-6 8.5-11V5zM12 6v11M8 10h8',
  mCoop: 'M8 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zm8.5 0a3 3 0 1 0 0-6M2 20c0-4 2.500-6 6-6s6 2 6 6zm14-6c3.500 0 6 2 6 6h-4',
  mKeys:
    'M2 6h20v13H2zM5 10h.2M8.5 10h.2M12 10h.2M15.5 10h.2M19 10h.2M5 13h.2M8.5 13h.2M12 13h.2M15.5 13h.2M19 13h.2M8 16h8',
  mSet: 'M10 2h4l.7 2.4 2 .9 2.3-1.1 2.6 3.8-1.7 2v3.7l1.7 2.2-2.6 3.8-2.3-1-2 .9L14 22h-4l-.7-2.4-2-.9-2.3 1-2.6-3.8 1.7-2.2V10L2.4 8 5 4.2l2.3 1.1 2-.9zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
  sound: 'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14',
  mute: 'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6',
  screen: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  exit: 'M9 3v6H3m18 0h-6V3M3 15h6v6m6 0v-6h6'
};
const icon = (key) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[key]}"/></svg>`;

function weather(menu) {
  const random = rng(51);
  const grit = document.createElement('canvas');
  grit.width = 500;
  grit.height = 160;
  const ink = grit.getContext('2d');
  ink.fillRect(0, 0, grit.width, grit.height);
  ink.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 8500; i++) {
    ink.globalAlpha = random() * 0.72;
    ink.fillRect(random() * 500, random() * 160, random() ** 5 * 2.5 + 0.4, random() * 1.7);
  }
  document.documentElement.style.setProperty('--grit', `url(${grit.toDataURL()})`);
  const canvas = $('#weather');
  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const rain = Array.from({ length: 220 }, () => [random(), random(), random()]);
  const sparks = Array.from({ length: 54 }, () => [random(), random(), random()]);
  let frame;
  function draw(now) {
    if (!menu.classList.contains('on')) return;
    const width = innerWidth,
      height = innerHeight;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const sec = now * 0.001;
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = '#d6ecff';
    for (const [u, v, s] of rain) {
      const y = ((v + sec * (0.48 + 0.84 * s)) % 1) * (height + 62);
      const x = u * (width + height * 0.26) - y * 0.26;
      ctx.globalAlpha = (0.025 + s * 0.115) * u;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + s * 12, y - s * 46);
      ctx.stroke();
    }
    ctx.fillStyle = '#ffa066';
    ctx.shadowColor = '#ff3a10';
    ctx.shadowBlur = 7;
    for (const [u, v, s] of sparks) {
      const age = (v + sec * (0.04 + s * 0.075)) % 1;
      const x = (0.28 + u * 0.8 - age * 0.13) * width + Math.sin(sec + u * 76) * 20;
      const y = (0.94 - age * 0.76) * height;
      ctx.globalAlpha = Math.sin(age * Math.PI) * 0.82;
      ctx.fillRect(x, y, 1 + s * 1.6, 1 + s * 2.6);
    }
    ctx.shadowBlur = 0;
    if (!reduced.matches) frame = requestAnimationFrame(draw);
  }
  const refresh = () => {
    cancelAnimationFrame(frame);
    draw(performance.now());
  };
  new MutationObserver(refresh).observe(menu, { attributes: true, attributeFilter: ['class'] });
  reduced.addEventListener('change', refresh);
  refresh();
}

export function setupMenu(opt, audio, ui, launch) {
  const menu = $('#menu');
  const buttons = [...menu.querySelectorAll('nav button')];
  const desc = {
    mNew: 'Enter the abandoned house, then cross the bridge and survive the outbreak.',
    mHold: 'Two maps, endless nights. Defend Saint 09, or keep the lamp burning at Blackwater Light.',
    mCoop: 'Hold either map against the night with up to three friends.',
    mKeys: 'Review movement, combat and survival controls.',
    mSet: 'Adjust visuals, sound and controls.'
  };
  weather(menu);
  function select(button) {
    buttons.forEach((b) => b.classList.toggle('selected', b === button));
    $('#description').textContent = desc[button.id];
  }
  for (const b of buttons) {
    b.insertAdjacentHTML('afterbegin', icon(b.id));
    b.onmouseenter = b.onfocus = () => select(b);
  }
  function refresh() {
    const data = checkpoint('story');
    $('#mCont').hidden = !data;
    if (data) desc.mCont = `${HUNTERS[whoIs(data.S.who)].name}  ·  Level ${data.S.lvl}  ·  Nights survived ${data.S.nights}`;
    select(data ? $('#mCont') : $('#mNew'));
    menu.classList.add('on');
    audio.musv = opt.mus ?? 1;
    audio.speech.vol = opt.vox ?? 1;
    audio.music.set('menu', { duck: 1 });
    updateAudio();
  }
  // every new run begins with a choice of hunter
  const pick = (mode) => choose(opt, ui, mode === 'story' ? 'Who goes into the house?' : mode === 'harbor' ? 'Who keeps the light?' : 'Who holds the line?', () => launch(mode), refresh);
  $('#mCont').onclick = () => launch('story', true);
  $('#mNew').onclick = () => {
    if (!checkpoint('story')) return pick('story');
    ui.card('New game', 'Replace your current story checkpoint?', [
      ['Cancel', refresh],
      ['Start over', () => pick('story')]
    ]);
  };
  $('#mHold').onclick = () => chooseMap(opt, ui, (map) => {
    const mode = map === 'city' ? 'hold' : map,
      data = checkpoint(mode);
    if (!data) return pick(mode);
    ui.card(
      MAPS[map].name,
      `${HUNTERS[whoIs(data.S.who)].name}  ·  Night ${data.S.nights + 1}  ·  ${data.S.kills} kills\nStarting over replaces your siege checkpoint.`,
      [
        ['Continue', () => launch(mode, true)],
        ['Start over', () => pick(mode)],
        ['Back', () => $('#mHold').onclick()]
      ]
    );
  }, refresh);
  function info(title, content) {
    $('#pT').textContent = title;
    $('#pBody').innerHTML = content;
    $('#pause .row').hidden = true;
    ui.show('#pause');
    if (title === 'Settings') ui.bindSettings();
    ui.bindKeys();
    if ($('#oK')) $('#oK').onclick = () => $('#mKeys').onclick();
    $('#pause .back').focus();
  }
  $('#mKeys').onclick = () => info('Controls', ui.keys());
  $('#mSet').onclick = () => info('Settings', ui.settings() + '<label class="set">Keyboard keys<button class="btn" id="oK">Change</button></label>');
  $('#pause .back').onclick = () => {
    if (!menu.classList.contains('on')) return $('#pRes').click();
    ui.show('#pause', false);
    $('#pause .row').hidden = false;
    updateAudio();
    menu.querySelector('.selected').focus();
  };
  function toggleIcon(id, key, label) {
    $(id).innerHTML = icon(key);
    $(id).title = label;
    $(id).setAttribute('aria-label', label);
  }
  function updateAudio() {
    toggleIcon('#sound', opt.vol ? 'sound' : 'mute', opt.vol ? 'Mute audio' : 'Unmute audio');
  }
  $('#sound').onclick = () => {
    if (opt.vol) {
      opt.previousVolume = opt.vol;
      opt.vol = 0;
    } else opt.vol = opt.previousVolume || 0.8;
    audio.setVol(opt.vol);
    audio.musv = opt.mus ?? 1;
    audio.speech.vol = opt.vox ?? 1;
    write('damnedOpt', opt);
    updateAudio();
  };
  $('#screen').hidden = !document.fullscreenEnabled;
  const updateScreen = () =>
    toggleIcon(
      '#screen',
      document.fullscreenElement ? 'exit' : 'screen',
      document.fullscreenElement ? 'Exit fullscreen' : 'Enter fullscreen'
    );
  $('#screen').onclick = async () => {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen().catch(() => {});
  };
  document.addEventListener('fullscreenchange', updateScreen);
  updateScreen();
  document.addEventListener('keydown', (e) => {
    if (!menu.classList.contains('on') || $('#coop').classList.contains('on') || $('#pick').classList.contains('on')) return;
    if ($('#card').classList.contains('on')) {
      if (e.code === 'Escape') ui.show('#card', false);
      return;
    }
    if ($('#pause').classList.contains('on')) {
      if (e.code === 'Escape') $('#pause .back').click();
      return;
    }
    const active = menu.querySelector('.selected');
    const choices = buttons.filter((b) => !b.hidden);
    const direction = { ArrowUp: -1, ArrowDown: 1, KeyW: -1, KeyS: 1 }[e.code];
    if (direction) {
      e.preventDefault();
      choices[(choices.indexOf(active) + direction + choices.length) % choices.length].focus();
    } else if (e.code === 'Enter' && !e.target.closest('footer')) {
      e.preventDefault();
      if (!e.repeat) active.click();
    }
  });
  refresh();
  return refresh;
}
