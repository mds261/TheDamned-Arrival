// The recorded soundtrack. Four tracks, cut into cues that follow what is happening.
// Plain <audio> elements are used because Web Audio cannot read local files when the game is opened by double-click.
const DIR = 'game/audio/';
// from: where a cue starts; loop: [from, to] in seconds, on matching beats; vol: level; back: carry on where it left off
export const CUES = {
  menu: { f: 'lurch-2', from: 0, loop: [43.87, 204.94], vol: 0.42 },
  calm1: { f: 'lurch-1', from: 0, to: 30.4, vol: 0.34 },
  calm2: { f: 'rust-2', from: 0, to: 30.2, vol: 0.34 },
  calm3: { f: 'rust-1', from: 94, to: 118.2, vol: 0.42 },
  calm4: { f: 'lurch-2', from: 0, to: 43.7, vol: 0.34 },
  calm5: { f: 'lurch-1', from: 131.5, to: 145, vol: 0.4 },
  siege: { f: 'lurch-2', from: 0, loop: [43.87, 204.94], vol: 0.46 },
  siege2: { f: 'lurch-1', from: 14.9, loop: [37.05, 189.06], vol: 0.46 },
  fight: { f: 'rust-1', from: 28.735, loop: [28.735, 154.924], vol: 0.44, back: 1 },
  boss: { f: 'rust-2', from: 22.75, loop: [30.43, 202.873], vol: 0.52 },
  warlord: { f: 'lurch-1', from: 145.5, loop: [37.05, 189.06], vol: 0.55 },
  end: { f: 'lurch-1', from: 190, to: 222.5, vol: 0.5 },
  // Harrow House: nothing but unease, until the one under the roof wakes and the band comes in on the beat
  house: { f: 'uneven-1', from: 0, loop: [0, 129], vol: 0.26, soft: 1 },
  upstairs: { f: 'uneven-2', from: 0, loop: [0, 150], vol: 0.28, soft: 1 },
  door: { f: 'door', from: 0, loop: [0, 106], vol: 0.26, soft: 1 },
  // a cut from lurch-2 that starts on the first blow, so it needs no seeking and loads quickly
  risen: { f: 'risen', from: 0, to: 50, vol: 0.62, hit: 1 }
};
const CALM = ['calm1', 'calm2', 'calm3', 'calm4', 'calm5'];

export class Music {
  constructor(a) {
    this.a = a;
    this.live = [];
    this.want = null;
    this.at = {};
    this.duck = 1;
    this.n = Math.floor(Math.random() * CALM.length);
    this.rest = 0;
    this.last = performance.now();
    this.timer = setInterval(() => this.tick(), 60);
    for (const k of ['pointerdown', 'keydown']) addEventListener(k, () => this.wake());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) for (const v of this.live) v.e.pause();
      else this.wake();
    });
  }
  get gain() {
    return Math.min(1, this.a.vol * Math.min(1.4, this.a.musv ?? 1) * 1.25);
  }
  get playing() {
    return this.live.some((v) => !v.out && v.g > 0.05);
  }
  // state: menu, calm, siege, fight, boss, warlord, end, one of the house, or null for silence
  set(state, o = {}) {
    if (o.duck !== undefined) this.duck = o.duck;
    if (state === this.want) return;
    const loud = state && state !== 'calm' && state !== 'menu' && !CUES[state]?.soft;
    this.want = state;
    for (const v of this.live) this.leave(v, loud ? 0.9 : 3.5);
    this.rest = state === 'calm' ? 6 : 0;
    if (!state || state === 'calm') return;
    this.begin(state === 'siege' && o.night % 2 ? 'siege2' : state, CUES[state]?.hit ? 0.04 : loud ? 0.25 : CUES[state]?.soft ? 5 : 1.5);
  }
  // fetches a piece ahead of time, for one that has to come in on the moment
  warm(name) {
    const e = new window.Audio();
    e.preload = 'auto';
    e.src = DIR + CUES[name].f + '.m4a';
    e.currentTime = CUES[name].from;
    this.hot = { name, e };
  }
  begin(name, fade, pos) {
    if (this.hot?.name !== name) this.warm(name);
    const C = CUES[name],
      { e } = this.hot;
    this.hot = null;
    e.volume = 0;
    const v = { e, C, name, g: 0, up: 1 / fade, out: 0 };
    e.currentTime = pos ?? ((C.back && this.at[name]) || C.from);
    this.live.push(v);
    this.go(v);
    return v;
  }
  go(v) {
    v.wait = 0;
    v.e.play()?.catch((err) => {
      // The browser holds sound back until the first click or key press.
      v.wait = err.name === 'NotAllowedError' ? 1 : 0;
      if (err.name === 'NotSupportedError') v.dead = 1;
    });
  }
  leave(v, fade) {
    if (v.out) return;
    if (v.C.back) this.at[v.name] = v.e.currentTime;
    v.out = 1 / fade;
  }
  wake() {
    for (const v of this.live) if (v.wait || (v.e.paused && !v.out && !v.next && !v.e.ended)) this.go(v);
  }
  tick() {
    const now = performance.now(),
      dt = Math.min(0.5, (now - this.last) / 1000);
    this.last = now;
    if (this.want === 'calm' && !this.live.some((v) => !v.out)) {
      // Quiet stretches between pieces leave room for the rain.
      if ((this.rest -= dt) <= 0) {
        this.begin(CALM[this.n++ % CALM.length], 3);
        this.rest = 25 + Math.random() * 30;
      }
    }
    this.soft = (this.soft ?? 1) + (this.duck - (this.soft ?? 1)) * Math.min(1, dt * 4);
    for (const v of [...this.live]) {
      const { e, C } = v,
        t = e.currentTime;
      v.g = v.out ? v.g - v.out * dt : Math.min(1, v.g + (e.paused ? 0 : v.up * dt));
      if (C.loop && !v.out) {
        if (!v.spare && t > C.loop[1] - 6) {
          v.spare = new window.Audio(e.src);
          v.spare.preload = 'auto';
          v.spare.volume = 0;
          v.spare.currentTime = C.loop[0];
        }
        if (v.spare && t >= C.loop[1] - 0.03) {
          const s = { e: v.spare, C, name: v.name, g: 0.3, up: 8, out: 0 };
          this.live.push(s);
          this.go(s);
          v.out = 5;
        }
      } else if (C.to && !v.out && t > C.to - 3) v.out = 1 / 2.8;
      if (v.dead || e.ended || (v.out && v.g <= 0)) {
        e.pause();
        e.removeAttribute('src');
        this.live.splice(this.live.indexOf(v), 1);
        continue;
      }
      e.volume = Math.max(0, Math.min(1, v.g * v.g * C.vol * this.gain * this.soft * 1.1));
    }
  }
}
