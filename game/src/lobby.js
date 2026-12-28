// The "Play online" screen: host a game and share its code, or join one.
import { Room, MAX_PLAYERS, cleanCode, cleanName, makeCode } from './link.js';
import { checkpoint, write } from './checkpoints.js';
import { HUNTERS, whoIs } from './hunters.js';
import { pickRow, mapRow } from './select.js';

const $ = (s) => document.querySelector(s);
const SITE = 'https://mds261.github.io/TheDamned-Arrival/';
const WHY = {
  nobody: 'No game was found with that code. Check the code, and that the host still has the game open.',
  blocked: 'The game was found, but your two networks would not connect to each other. Turn off any VPN on both computers, or try another network, such as home internet instead of a phone or school connection.',
  here: 'The game was found, but the network this computer is on is blocking the connection. Turn off any VPN, or try another network, such as home internet instead of a phone or school connection.',
  there: 'The game was found, but the network the host is on is blocking the connection. Ask the host to turn off any VPN, or to try another network. You can also try hosting instead.',
  offline: 'The matching service could not be reached. Check your connection and try again.',
  full: `That game is full. It holds ${MAX_PLAYERS} hunters.`,
  version: 'You and the host have different versions. Both of you should refresh the page.'
};
export function setupLobby({ opt, ui, launch, back }) {
  let room = null;
  const say = (t) => ($('#cMsg').textContent = t || '');
  const name = () => {
    const n = cleanName($('#cName').value);
    opt.name = n;
    write('damnedOpt', opt);
    return n;
  };
  const link = () => (/^https?:$/.test(location.protocol) && !/^(localhost|127\.)/.test(location.hostname) ? location.origin + location.pathname : SITE) + '?join=' + room.code;
  function drop() {
    room?.close();
    room = null;
  }
  function screen(which) {
    pickRow($('#cHunters'), opt);
    $('#cPick').hidden = which !== 'pick';
    $('#cRoom').hidden = which !== 'room';
  }
  function open(code) {
    drop();
    say();
    screen('pick');
    $('#cName').value = opt.name || '';
    $('#cCode').value = cleanCode(code);
    ui.show('#coop');
    (code ? $('#cJoin') : $('#cHost')).focus();
  }
  function close() {
    drop();
    ui.show('#coop', false);
    back();
  }
  function roster() {
    if (!room) return;
    const L = $('#cWho');
    L.replaceChildren();
    for (const n of [room.name + ' (you)', ...room.live.map((p) => p.name)]) {
      const p = document.createElement('p');
      p.textContent = n;
      L.append(p);
    }
    say(room.live.length ? 'Ready when you are.' : room.board.up ? 'Waiting for someone to join. You can also start now, and they can join while you play.' : 'Opening the room…');
  }
  const harbor = () => (opt.map || 'harbor') === 'harbor',
    saved = () => checkpoint(harbor() ? 'coopHarbor' : 'coop');
  $('#cHost').onclick = () => {
    drop();
    room = new Room('host', makeCode(), name());
    room.onstate = roster;
    $('#cShow').textContent = room.code;
    mapRow($('#cMaps'), opt, () => {
      const d = saved();
      $('#cGo').textContent = d ? `Continue from night ${d.S.nights + 1} as ${HUNTERS[whoIs(d.S.who)].mid}` : 'Start';
      $('#cNew').hidden = !d;
    });
    screen('room');
    roster();
    $('#cGo').focus();
  };
  const begin = (resume) => {
    const r = room;
    if (!r) return;
    room = null;
    r.onstate = null;
    ui.show('#coop', false);
    launch(harbor() ? 'harbor' : 'hold', resume, r);
  };
  $('#cGo').onclick = () => begin(Boolean(saved()));
  $('#cNew').onclick = () => begin(false);
  $('#cCopy').onclick = async () => {
    const t = link();
    try {
      await navigator.clipboard.writeText(t);
      say('Link copied. Send it to your friends.');
    } catch {
      say(t);
    }
  };
  function join(code, who) {
    drop();
    code = cleanCode(code);
    if (code.length !== 6) return say('A code has six letters and numbers.');
    screen('pick');
    say('Looking for the game…');
    $('#cJoin').disabled = true;
    room = new Room('guest', code, who || name());
    room.onstate = (why) => {
      if (!room) return;
      if (WHY[why]) {
        $('#cJoin').disabled = false;
        say(WHY[why]);
        drop();
      } else if (why === 'open') {
        $('#cJoin').disabled = false;
        const r = room;
        room = null;
        r.onstate = null;
        ui.show('#coop', false);
        launch('guest', false, r);
      } else if (room.tried) say(room.again ? 'That did not work. Trying once more…' : 'Found it. Connecting…');
    };
  }
  $('#cJoin').onclick = () => join($('#cCode').value);
  $('#cCode').oninput = (e) => (e.target.value = cleanCode(e.target.value));
  for (const id of ['#cName', '#cCode'])
    $(id).onkeydown = (e) => {
      if (e.key === 'Enter' && id === '#cCode') $('#cJoin').click();
    };
  $('#coop .back').onclick = () => {
    $('#cJoin').disabled = false;
    if (!$('#cRoom').hidden) return open();
    close();
  };
  addEventListener('keydown', (e) => {
    if (e.code === 'Escape' && $('#coop').classList.contains('on')) $('#coop .back').click();
  });
  $('#mCoop').onclick = () => open();
  const q = new URLSearchParams(location.search).get('join');
  if (q) {
    history.replaceState(null, '', location.pathname);
    open(q);
    say('You have been invited. Add your name and press Join.');
  }
  return {
    rejoin(code, who) {
      open(code);
      join(code, who);
    }
  };
}
