// Joins two or more browsers directly to each other (WebRTC). Public message brokers are used only to find the
// other player; what passes through them is encrypted with a key made from the invite code. Game data never goes there.
export const PROTOCOL = 5;
export const MAX_PLAYERS = 4;
const BROKERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
const ICE = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];
const LETTERS = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
const enc = new TextEncoder(),
  dec = new TextDecoder();
const uid = () => [...crypto.getRandomValues(new Uint8Array(8))].map((b) => b.toString(16).padStart(2, '0')).join('');

export const makeCode = () => [...crypto.getRandomValues(new Uint32Array(6))].map((n) => LETTERS[n % LETTERS.length]).join('');
export const cleanCode = (s) => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
export const cleanName = (s) => String(s ?? '').replace(/[^\p{L}\p{N} _.'-]/gu, '').trim().slice(0, 14) || 'Hunter';

/* ---------- just enough MQTT 3.1.1 ---------- */
const text = (s) => {
  const b = enc.encode(s);
  return [b.length >> 8, b.length & 255, ...b];
};
export function packet(head, body) {
  const len = [];
  let n = body.length;
  do {
    const d = n % 128;
    n = Math.floor(n / 128);
    len.push(n ? d | 128 : d);
  } while (n);
  const out = new Uint8Array(1 + len.length + body.length);
  out[0] = head;
  out.set(len, 1);
  out.set(body, 1 + len.length);
  return out;
}
// one websocket frame may hold several packets, or part of one
export function packets(buf) {
  const list = [];
  let i = 0;
  while (i + 1 < buf.length) {
    let n = 0,
      m = 1,
      j = i + 1,
      b;
    do {
      if (j >= buf.length) return { list, rest: buf.slice(i) };
      b = buf[j++];
      n += (b & 127) * m;
      m *= 128;
    } while (b & 128);
    if (j + n > buf.length) return { list, rest: buf.slice(i) };
    list.push({ type: buf[i] >> 4, body: buf.slice(j, j + n) });
    i = j + n;
  }
  return { list, rest: buf.slice(i) };
}

class Board {
  constructor(code, got, state) {
    Object.assign(this, { got, state, me: uid(), seen: new Set(), socks: new Map(), closed: false });
    this.ready = this.keys(code).then(() => {
      if (!this.closed) BROKERS.forEach((u) => this.dial(u));
    });
  }
  async keys(code) {
    const base = await crypto.subtle.importKey('raw', enc.encode(code), 'PBKDF2', false, ['deriveBits']),
      bits = new Uint8Array(
        await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('the-damned-arrival'), iterations: 200000 }, base, 384)
      );
    this.topic = 'tda/' + [...bits.slice(0, 16)].map((b) => b.toString(16).padStart(2, '0')).join('');
    this.key = await crypto.subtle.importKey('raw', bits.slice(16), 'AES-GCM', false, ['encrypt', 'decrypt']);
  }
  dial(url) {
    if (this.closed) return;
    let w,
      rest = new Uint8Array(0),
      beat;
    const again = () => {
      clearInterval(beat);
      if (this.socks.get(url) !== w) return;
      this.socks.delete(url);
      if (!this.closed) setTimeout(() => this.dial(url), 4000);
    };
    try {
      w = new WebSocket(url, 'mqtt');
    } catch {
      return;
    }
    this.socks.set(url, w);
    w.binaryType = 'arraybuffer';
    w.onopen = () => w.send(packet(0x10, [...text('MQTT'), 4, 2, 0, 60, ...text('tda' + uid())]));
    w.onclose = again;
    w.onerror = () => {};
    w.onmessage = (e) => {
      const more = new Uint8Array(e.data),
        all = new Uint8Array(rest.length + more.length);
      all.set(rest);
      all.set(more, rest.length);
      const r = packets(all);
      rest = r.rest;
      for (const { type, body } of r.list) {
        if (type === 2) {
          if (body[1]) return w.close();
          w.send(packet(0x82, [0, 1, ...text(this.topic), 0]));
          beat = setInterval(() => w.readyState === 1 && w.send(packet(0xc0, [])), 25000);
        }
        if (type === 9) {
          w.up = true;
          this.state?.();
        }
        if (type === 3) this.open(body.slice(2 + (body[0] << 8) + body[1]));
      }
    };
  }
  get up() {
    return [...this.socks.values()].some((w) => w.up && w.readyState === 1);
  }
  async send(msg) {
    await this.ready;
    const iv = crypto.getRandomValues(new Uint8Array(12)),
      box = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, this.key, enc.encode(JSON.stringify({ ...msg, from: this.me, n: uid() })))),
      p = packet(0x30, [...text(this.topic), ...iv, ...box]);
    for (const w of this.socks.values()) if (w.up && w.readyState === 1) w.send(p);
  }
  async open(b) {
    let m;
    try {
      m = JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, this.key, b.slice(12))));
    } catch {
      return;
    }
    // both brokers carry every message, so each arrives twice
    if (this.closed || m.from === this.me || this.seen.has(m.n)) return;
    this.seen.add(m.n);
    this.got(m);
  }
  close() {
    this.closed = true;
    for (const w of this.socks.values()) w.close();
    this.socks.clear();
  }
}

/* ---------- one connection ---------- */
class Peer {
  constructor(id, on) {
    this.id = id;
    this.on = on;
    this.heard = performance.now();
    const pc = (this.pc = new RTCPeerConnection({ iceServers: ICE }));
    pc.ondatachannel = (e) => this.channel(e.channel);
    pc.onconnectionstatechange = () => {
      if (pc.connectionState === 'failed' || pc.connectionState === 'closed') this.close();
    };
  }
  channel(c) {
    c.binaryType = 'arraybuffer';
    if (c.label === 'sure') this.sure = c;
    else this.quick = c;
    c.onopen = () => {
      if (!this.live && this.sure?.readyState === 'open' && this.quick?.readyState === 'open') {
        this.live = true;
        this.heard = performance.now();
        this.on.open(this);
      }
    };
    c.onclose = () => this.close();
    c.onmessage = (e) => {
      this.heard = performance.now();
      if (typeof e.data !== 'string') return this.on.data(this, e.data);
      let m;
      try {
        m = JSON.parse(e.data);
      } catch {
        return;
      }
      if (m && typeof m === 'object') this.on.data(this, m);
    };
  }
  // the whole description goes in one message, so wait for the addresses to be found
  gathered() {
    return new Promise((done) => {
      const t = setTimeout(done, 2500);
      this.pc.onicegatheringstatechange = () => {
        if (this.pc.iceGatheringState === 'complete') {
          clearTimeout(t);
          done();
        }
      };
    });
  }
  async offer() {
    this.channel(this.pc.createDataChannel('sure'));
    this.channel(this.pc.createDataChannel('quick', { ordered: false, maxRetransmits: 0 }));
    await this.pc.setLocalDescription();
    await this.gathered();
    return this.pc.localDescription.sdp;
  }
  async answer(sdp) {
    await this.pc.setRemoteDescription({ type: 'offer', sdp });
    await this.pc.setLocalDescription();
    await this.gathered();
    return this.pc.localDescription.sdp;
  }
  // counts the updates of a running game, because loading can keep a page silent for a while
  playing = 0;
  send(m) {
    if (this.sure?.readyState === 'open') this.sure.send(JSON.stringify(m));
  }
  // newest state only: when the line is busy, skip instead of queueing
  fast(m) {
    if (this.quick?.readyState === 'open' && this.quick.bufferedAmount < 48000) this.quick.send(m instanceof ArrayBuffer ? m : JSON.stringify(m));
  }
  close() {
    if (this.gone) return;
    this.gone = true;
    this.on.close(this);
    setTimeout(() => this.pc.close(), 60);
  }
}

/* ---------- a room ---------- */
export class Room {
  constructor(role, code, name) {
    Object.assign(this, { role, code, name: cleanName(name), peers: [], early: [], handler: null, onstate: null, closed: false });
    this.board = new Board(code, (m) => this.found(m).catch((e) => console.warn('Connection attempt failed', e)), () => this.state());
    if (role === 'guest') {
      this.asked = performance.now();
      const ask = () => {
        if (this.closed || this.peers.length) return;
        if (performance.now() - this.asked > 25000) return this.fail(this.board.up ? (this.tried ? 'blocked' : 'nobody') : 'offline');
        this.board.send({ t: 'join', v: PROTOCOL, name: this.name });
      };
      this.asking = setInterval(ask, 2500);
      this.board.ready.then(() => setTimeout(ask, 900));
    }
    // a line that has gone silent is a line that has dropped
    let seen = performance.now();
    this.watch = setInterval(() => {
      const now = performance.now(),
        froze = now - seen > 5000;
      seen = now;
      for (const p of [...this.peers]) {
        if (!p.live) continue;
        // this page was the silent one: read what is waiting before judging the other side
        if (froze) p.heard = now;
        p.send({ t: 'ping' });
        if (performance.now() - p.heard > (p.playing > 60 ? 15000 : 90000)) p.close();
      }
    }, 2000);
  }
  state(why) {
    this.onstate?.(why);
  }
  fail(why) {
    this.failed = why;
    clearInterval(this.asking);
    this.state(why);
  }
  get live() {
    return this.peers.filter((p) => p.live);
  }
  peer(id) {
    const p = new Peer(id, {
      open: () => {
        if (this.role === 'guest') {
          clearInterval(this.asking);
          this.board.close();
        }
        this.state('open');
      },
      data: (q, m) => {
        if (m.t === 'ping') return;
        if (this.handler) this.handler(q, m);
        else if (this.early.length < 400 && !(m instanceof ArrayBuffer)) this.early.push([q, m]);
      },
      close: () => {
        this.peers = this.peers.filter((q) => q !== p);
        this.ondrop?.(p);
        this.state('closed');
      }
    });
    this.peers.push(p);
    return p;
  }
  // messages that came in while the game was still loading
  listen(fn) {
    this.handler = fn;
    for (const [p, m] of this.early.splice(0)) if (!p.gone) fn(p, m);
  }
  async found(m) {
    if (this.closed) return;
    if (this.role === 'host') {
      if (m.t === 'join') {
        const old = this.peers.find((p) => p.id === m.from);
        if (old) return old.sdp && !old.live && this.board.send({ t: 'offer', to: m.from, sdp: old.sdp });
        if (m.v !== PROTOCOL) return this.board.send({ t: 'no', to: m.from, why: 'version' });
        if (this.peers.length >= MAX_PLAYERS - 1) return this.board.send({ t: 'no', to: m.from, why: 'full' });
        const p = this.peer(m.from);
        p.name = cleanName(m.name);
        setTimeout(() => !p.live && p.close(), 30000);
        p.sdp = await p.offer();
        this.board.send({ t: 'offer', to: m.from, sdp: p.sdp });
      }
      if (m.t === 'answer' && m.to === this.board.me) {
        const p = this.peers.find((q) => q.id === m.from);
        if (p && p.pc.signalingState === 'have-local-offer') await p.pc.setRemoteDescription({ type: 'answer', sdp: m.sdp });
      }
    } else if (m.to === this.board.me) {
      if (m.t === 'no') return this.fail(m.why === 'full' ? 'full' : 'version');
      if (m.t === 'offer' && !this.peers.length) {
        this.tried = true;
        const p = this.peer(m.from);
        setTimeout(() => !p.live && p.close(), 20000);
        this.board.send({ t: 'answer', to: m.from, sdp: await p.answer(m.sdp) });
      }
    }
  }
  send(m, not) {
    for (const p of this.peers) if (p.live && p !== not) p.send(m);
  }
  fast(m, not) {
    for (const p of this.peers) if (p.live && p !== not) p.fast(m);
  }
  close() {
    if (this.closed) return;
    this.send({ t: 'bye' });
    this.closed = true;
    clearInterval(this.asking);
    clearInterval(this.watch);
    this.board.close();
    this.ondrop = this.onstate = this.handler = null;
    const all = [...this.peers];
    setTimeout(() => all.forEach((p) => p.close()), 150);
  }
}
