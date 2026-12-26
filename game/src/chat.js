// Text chat for online games. Messages travel over the same encrypted connection as the game,
// through the host, and are never stored.
import { nameOf } from './keys.js';
import { pad } from './gamepad.js';

const $ = (s) => document.querySelector(s);
export const QUICK = ['Help!', 'On my way', 'I need ammo', 'Behind you!', 'Repair the fence', 'Nice work'];
export const LONGEST = 160;
// plain text only: no control or invisible characters, and no more than a line or two
export const cleanText = (s) => (typeof s === 'string' ? s : '').slice(0, 600).replace(/\s+/g, ' ').replace(/\p{C}/gu, '').trim().slice(0, LONGEST);

// at most five messages in five seconds from each player
export class Pace {
  constructor(n = 5, span = 5000) {
    Object.assign(this, { n, span, at: [] });
  }
  ok(now = performance.now()) {
    this.at = this.at.filter((t) => now - t < this.span);
    if (this.at.length >= this.n) return false;
    this.at.push(now);
    return true;
  }
}

export class Chat {
  constructor(G) {
    this.G = G;
    this.lines = [];
    this.pace = new Pace();
    const input = $('#chatIn');
    $('#chatQuick').replaceChildren(...QUICK.map((q, i) => Object.assign(document.createElement('span'), { textContent: `${i + 1} ${q}` })));
    // while typing, no key reaches the game
    input.onkeydown = (e) => {
      e.stopPropagation();
      if (e.isComposing) return;
      const n = /^(Digit|Numpad)([1-6])$/.exec(e.code);
      if (n && !input.value) {
        e.preventDefault();
        this.say(QUICK[n[2] - 1]);
        this.shut();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        this.say(input.value);
        this.shut();
      } else if (e.key === 'Escape' || e.key === 'Tab') {
        e.preventDefault();
        this.shut();
      }
    };
    input.onkeyup = (e) => e.stopPropagation();
    input.onblur = () => this.shut();
  }
  get on() {
    return Boolean(this.G.co?.started);
  }
  open() {
    if (!this.on || this.typing) return;
    if (this.G.opt.chat === false) return this.G.ui.toast('Chat is off in Settings');
    this.typing = true;
    this.G.clearInput();
    $('#chat').classList.add('typing');
    $('#chatIn').value = '';
    $('#chatIn').focus();
  }
  shut() {
    if (!this.typing) return;
    this.typing = false;
    $('#chat').classList.remove('typing');
    $('#chatIn').blur();
  }
  clear() {
    this.shut();
    this.lines = [];
    $('#chatLog').replaceChildren();
  }
  // something this player wants to say
  say(s) {
    const co = this.G.co;
    s = cleanText(s);
    if (!s || !this.on) return false;
    if (!this.pace.ok()) {
      this.G.ui.toast('Slow down a little');
      return false;
    }
    co.send({ t: 'chat', id: co.id, s });
    this.show(co.id, co.room.name, s);
    return true;
  }
  show(id, name, s) {
    s = cleanText(s);
    if (!s || this.G.opt.chat === false) return;
    this.lines.push({ id, name, s });
    if (this.lines.length > 40) this.lines.shift();
    const row = this.row({ id, name, s }),
      log = $('#chatLog');
    log.append(row);
    while (log.children.length > 6) log.firstChild.remove();
    setTimeout(() => row.classList.add('old'), 11000);
    if (id !== this.G.co?.id) this.G.a.play('page');
    this.history();
  }
  row({ id, name, s }) {
    const p = document.createElement('p'),
      b = document.createElement('b');
    b.textContent = `${id + 1} ${name}`; // numbered like the team list, since names can repeat
    b.className = 'p' + id;
    p.append(b, document.createTextNode(s));
    return p;
  }
  // the pause menu has the last messages, a box to type in, and buttons for anyone on a controller
  panel() {
    return `<h3>Chat</h3><div id="pChat" role="log"></div><div class="say"><input id="pSay" maxlength="${LONGEST}" placeholder="Write to everyone" aria-label="Message"><button class="btn" id="pSend">Send</button></div><div class="quick">${QUICK.map((q, i) => `<button class="btn" data-q="${i}">${q}</button>`).join('')}</div>`;
  }
  history() {
    const box = $('#pChat');
    if (!box) return;
    box.replaceChildren(...this.lines.slice(-8).map((l) => this.row(l)));
    if (!this.lines.length) box.textContent = pad.on ? 'No messages yet.' : `No messages yet. In the game, press ${nameOf('Chat')} to chat.`;
  }
  bind() {
    const input = $('#pSay');
    if (!input) return;
    const send = () => this.say(input.value) && (input.value = '');
    $('#pSend').onclick = send;
    input.onkeydown = (e) => {
      if (e.key === 'Escape') return;
      e.stopPropagation();
      if (e.key === 'Enter' && !e.isComposing) send();
    };
    for (const b of document.querySelectorAll('#pBody [data-q]')) b.onclick = () => this.say(QUICK[b.dataset.q]);
    this.history();
  }
}
