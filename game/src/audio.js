// Effects, weather and a quiet bed are synthesised. The soundtrack itself is in music.js.
import { clamp, rand } from './util.js';
import { Music } from './music.js';
import { Speech } from './voice.js';
// recordings that replace the made-up sounds inside Harrow House: how many takes there are, and how loud they play
export const TAKES = { tread: [4, 0.8], weep: [4, 0.6], whisper: [3, 0.9], growl: [1, 1.2], cry: [1, 3], creak: [2, 0.5], wing: [1, 1.3] };
export class Audio {
  constructor() { this.vol = .8; this.x = null; this.tension = 0; this.beat = 0; this.music = new Music(this); this.speech = new Speech(this); }
  start() {
    if (this.x) { this.x.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const x = this.x = new C(); this.out = x.createGain(); this.out.gain.value = this.vol; const cp = x.createDynamicsCompressor(); cp.threshold.value = -16; cp.ratio.value = 5; this.out.connect(cp).connect(x.destination);
    const n = x.createBuffer(1, x.sampleRate * 3, x.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; this.nb = n; const ir = x.createBuffer(2, x.sampleRate * 2.6, x.sampleRate); for (let c = 0; c < 2; c++) { const q = ir.getChannelData(c); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / q.length, 3.2); } this.rv = x.createConvolver(); this.rv.buffer = ir; this.rvg = x.createGain(); this.rvg.gain.value = .22; this.rv.connect(this.rvg).connect(this.out);
    const loop = (f, q, g, type = 'bandpass') => { const s = x.createBufferSource(); s.buffer = n; s.loop = true; const b = x.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; const G = x.createGain(); G.gain.value = g; s.connect(b).connect(G).connect(this.out); s.start(0, Math.random() * 2); return { b, G }; };
    this.rain1 = loop(3800, .4, .055); this.rain2 = loop(700, .5, .05); this.wind = loop(240, 1.6, .09);
    // score: two detuned low strings, a pad and a pulse that rises with danger
    this.mus = x.createGain(); this.mus.gain.value = .5; this.mus.connect(this.out); this.mus.connect(this.rv); this.dr = []; for (const [f, g, t] of [[36.7, .1, 'sawtooth'], [37.0, .1, 'sawtooth'], [55, .05, 'triangle'], [73.6, .03, 'sawtooth'], [110.4, .012, 'sawtooth'], [116.8, .0, 'sawtooth']]) { const o = x.createOscillator(), G = x.createGain(), b = x.createBiquadFilter(); o.type = t; o.frequency.value = f; b.type = 'lowpass'; b.frequency.value = 180; G.gain.value = g; o.connect(b).connect(G).connect(this.mus); o.start(); this.dr.push({ o, G, b, g }); }
  }
  setVol(v) { this.vol = v; if (this.out) this.out.gain.value = v; }
  at(p, cam) { if (!p || !cam) return [1, 0]; const dx = p.x - cam.position.x, dz = p.z - cam.position.z, d = Math.hypot(dx, dz), e = cam.matrixWorld.elements; return [clamp(1.15 / (1 + d * d * .012)), clamp((dx * e[0] + dz * e[2]) / (d + 2), -1, 1) * .75]; }
  node(p, wet = .3) {
    const x = this.x, G = x.createGain();
    if (p && this.cam) {
      const P = x.createPanner();
      P.panningModel = 'HRTF'; P.distanceModel = 'inverse'; P.refDistance = 2; P.maxDistance = 90; P.rolloffFactor = 1.25;
      if (P.positionX) { P.positionX.value = p.x; P.positionY.value = p.y || 1; P.positionZ.value = p.z; } else P.setPosition(p.x, p.y || 1, p.z);
      G.connect(P); P.connect(this.out);
      const W = x.createGain(); W.gain.value = wet; P.connect(W).connect(this.rv);
      return G;
    }
    const [g, pan] = this.at(p, this.cam), P = x.createStereoPanner(); G.gain.value = g; P.pan.value = pan; G.connect(P); P.connect(this.out);
    const W = x.createGain(); W.gain.value = wet; P.connect(W).connect(this.rv); return G;
  }
  noise(p, { f = 1000, f2, q = 1, t = .2, g = .5, type = 'bandpass', a = .003, wet = .3, delay = 0 } = {}) { if (!this.x) return; const x = this.x, n = x.currentTime + delay, s = x.createBufferSource(), b = x.createBiquadFilter(), G = x.createGain(); s.buffer = this.nb; b.type = type; b.frequency.setValueAtTime(f, n); if (f2) b.frequency.exponentialRampToValueAtTime(f2, n + t); b.Q.value = q; G.gain.setValueAtTime(.0001, n); G.gain.linearRampToValueAtTime(g, n + a); G.gain.exponentialRampToValueAtTime(.0008, n + t); s.connect(b).connect(G).connect(this.node(p, wet)); s.start(n, Math.random() * 2, t + .05); }
  tone(p, { f = 100, f2, t = .3, g = .4, type = 'sine', a = .004, wet = .3, delay = 0, vib = 0 } = {}) { if (!this.x) return; const x = this.x, n = x.currentTime + delay, o = x.createOscillator(), G = x.createGain(); o.type = type; o.frequency.setValueAtTime(f, n); if (f2) o.frequency.exponentialRampToValueAtTime(Math.max(1, f2), n + t); if (vib) { const l = x.createOscillator(), lg = x.createGain(); l.frequency.value = vib; lg.gain.value = f * .25; l.connect(lg).connect(o.frequency); l.start(n); l.stop(n + t); } G.gain.setValueAtTime(.0001, n); G.gain.linearRampToValueAtTime(g, n + a); G.gain.exponentialRampToValueAtTime(.0008, n + t); o.connect(G).connect(this.node(p, wet)); o.start(n); o.stop(n + t + .05); }
  // the recordings are fetched on the way to the house. Until one is there, its made-up twin plays
  real(on) {
    this.inHouse = on;
    if (!on || this.takes || !this.x) return;
    this.takes = {};
    for (const [k, [n]] of Object.entries(TAKES))
      for (let i = 1; i <= n; i++)
        fetch(`game/audio/house/${k}-${i}.m4a`)
          .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(r.status))))
          .then((b) => this.x.decodeAudioData(b))
          .then((b) => (this.takes[k] ||= []).push(b))
          .catch((e) => console.warn(`No recording for ${k}`, e.message));
  }
  take(k, p) {
    const L = this.inHouse && this.takes?.[k];
    if (!L) return null;
    const s = this.x.createBufferSource(),
      G = this.x.createGain();
    s.buffer = L[Math.floor(Math.random() * L.length)];
    G.gain.value = TAKES[k][1];
    s.connect(G).connect(this.node(p, 0.45));
    s.start();
    return s;
  }
  play(k, p) {
    this.tap?.(k, p);
    if (!this.x) return;
    const real = this.take(k, p);
    if (real) return real;
    if (k === 'tread') k = 'heavy';
    const N = o => this.noise(p, o), T = o => this.tone(p, o), r = rand(.9, 1.1);
    switch (k) {
      case 'shotgun': N({ f: 1800, f2: 180, q: .4, t: .55, g: 1.5, type: 'lowpass', wet: .9 }); T({ f: 130, f2: 32, t: .35, g: 1.2 }); N({ f: 1500, t: .05, g: .3, delay: .42 }); N({ f: 1100, t: .06, g: .3, delay: .56 }); break;
      case 'carbine': N({ f: 3200, f2: 400, q: .5, t: .28, g: 1, type: 'lowpass', wet: .8 }); T({ f: 180, f2: 45, t: .16, g: .7 }); break;
      case 'minigun': N({ f: 3000 * r, f2: 420, q: .5, t: .11, g: .75, type: 'lowpass', wet: .45 }); T({ f: 170, f2: 60, t: .08, g: .55 }); break;
      case 'lance': N({ f: 5200 * r, f2: 260, q: .8, t: .26, g: .8 }); N({ f: 7400, q: 2, t: .4, g: .14, delay: .05 }); T({ f: 1500 * r, f2: 70, t: .2, g: .3 }); break;
      case 'horn': for (const [f, g] of [[82, .5], [123, .3], [165.5, .14]]) T({ f, f2: f * .97, t: 3.2, g }); N({ f: 190, q: .7, t: 2.8, g: .3, type: 'lowpass', a: .3 }); break;
      case 'flamer': N({ f: 620 * r, f2: 260, q: .4, t: .3, g: .7, type: 'lowpass', a: .05 }); N({ f: 2400 * r, q: .5, t: .22, g: .16, a: .05 }); break;
      case 'power': [294, 440, 587, 880].forEach((f, i) => T({ f, t: .7, g: .2, type: 'triangle', a: .01, delay: i * .07, wet: .7 })); T({ f: 73, f2: 147, t: .8, g: .5, type: 'sawtooth', a: .04, wet: .6 }); break;
      case 'powerDrop': T({ f: 880, t: .6, g: .16, type: 'triangle', wet: .7 }); T({ f: 1318, t: .9, g: .14, type: 'triangle', delay: .1, wet: .7 }); break;
      case 'powerEnd': T({ f: 440, f2: 196, t: .5, g: .2, type: 'triangle', wet: .5 }); break;
      case 'pistol': N({ f: 2600, f2: 500, q: .5, t: .2, g: .7, type: 'lowpass', wet: .7 }); T({ f: 210, f2: 60, t: .12, g: .5 }); break;
      case 'dry': N({ f: 3000, q: 6, t: .04, g: .35 }); break; case 'reload': N({ f: 1700, q: 5, t: .06, g: .35 }); N({ f: 2400, q: 6, t: .05, g: .3, delay: .16 }); break;
      case 'swing': N({ f: 500 * r, f2: 1700 * r, q: 1.6, t: .2, g: .35, a: .06 }); break; case 'flesh': N({ f: 700 * r, f2: 150, q: .7, t: .16, g: .95, type: 'lowpass' }); T({ f: 120 * r, f2: 48, t: .13, g: .7 }); N({ f: 2600, q: 1.5, t: .07, g: .3 }); break; case 'tell': T({ f: 2300, f2: 3100, t: .09, g: .16, type: 'triangle', a: .002 }); N({ f: 5200, q: 3, t: .05, g: .12 }); break; case 'clang': T({ f: 1240 * r, t: .4, g: .2, type: 'triangle' }); T({ f: 2130 * r, t: .3, g: .14, type: 'square' }); N({ f: 4000, q: 2, t: .08, g: .5 }); break;
      case 'spit': N({ f: 900, f2: 2400, q: 1.4, t: .3, g: .6, a: .02 }); T({ f: 160, f2: 70, t: .25, g: .4, type: 'sawtooth' }); break;
      case 'gurgle': for (let i = 0; i < 7; i++) T({ f: rand(90, 210), f2: rand(50, 90), t: .09, g: .22, type: 'triangle', delay: i * .085 + rand(.03) }); N({ f: 420, q: 4, t: .7, g: .25, a: .1 }); break;
      case 'splat': N({ f: 1200, f2: 240, q: .6, t: .28, g: .8, type: 'lowpass' }); N({ f: 5200, q: .7, t: 1.1, g: .16, a: .06 }); break;
      case 'sizzle': N({ f: 5600, q: .8, t: .4, g: .22, a: .02 }); break;
      case 'glass': for (let i = 0; i < 6; i++) T({ f: rand(2200, 6400), t: rand(.05, .2), g: .1, type: 'triangle', delay: i * .018 }); N({ f: 6500, q: .7, t: .16, g: .6 }); break;
      case 'whoomp': N({ f: 240, f2: 900, q: .5, t: .9, g: 1.2, type: 'lowpass', a: .05, wet: .6 }); T({ f: 90, f2: 34, t: .5, g: .9 }); N({ f: 1800, q: .5, t: 2.4, g: .2, a: .3 }); break;
      case 'crossbow': T({ f: 210, f2: 90, t: .09, g: .8, type: 'triangle' }); N({ f: 2400, f2: 500, q: 1.2, t: .14, g: .5 }); T({ f: 640, f2: 610, t: .3, g: .06, vib: 60 }); break;
      case 'crank': for (let i = 0; i < 7; i++) N({ f: 2300, q: 8, t: .03, g: .24, delay: i * .11 }); break;
      case 'thunk': N({ f: 500, f2: 180, q: 1, t: .1, g: .7, type: 'lowpass' }); T({ f: 190, f2: 120, t: .16, g: .3, vib: 40 }); break;
      case 'draw': N({ f: 3200, f2: 5200, q: 3, t: .35, g: .28, a: .05 }); T({ f: 2700, t: .5, g: .05, type: 'triangle', delay: .1 }); break;
      case 'bellow': T({ f: 72 * r, f2: 41, t: 1.4, g: .8, type: 'sawtooth', vib: 13, a: .08, wet: .8 }); T({ f: 109 * r, f2: 60, t: 1.2, g: .35, type: 'square', vib: 17, a: .1 }); N({ f: 420, f2: 180, q: 1.2, t: 1.3, g: .7, a: .08, wet: .7 }); break;
      case 'shriek': for (const f of [880, 1318, 1770]) T({ f: f * r, f2: f * .72, t: 1.3, g: .16, type: 'sawtooth', vib: 27, a: .04, wet: 1 }); N({ f: 3400, f2: 1500, q: 1.6, t: 1.2, g: .5, a: .04, wet: 1 }); break;
      case 'weep': for (let i = 0; i < 3; i++) T({ f: 520 * r - i * 30, f2: 430, t: .32, g: .07, vib: 6, a: .08, delay: i * .4, wet: 1 }); break;
      case 'whisper': for (let i = 0; i < 5; i++) N({ f: rand(1800, 4200), q: 3, t: .28, g: .2, a: .1, delay: i * .13, wet: 1 }); T({ f: 62, f2: 88, t: 1, g: .25, a: .4, wet: 1 }); break;
      case 'spike': N({ f: 340, f2: 1700, q: .8, t: .22, g: .9, a: .01 }); N({ f: 700, f2: 120, q: .6, t: .5, g: .9, type: 'lowpass', delay: .06 }); T({ f: 66, f2: 30, t: .5, g: .9 }); break;
      case 'stagger': T({ f: 96, f2: 38, t: .5, g: .6, type: 'triangle' }); N({ f: 800, q: 1, t: .3, g: .35 }); break;
      case 'fury': T({ f: 55, f2: 110, t: .9, g: .7, type: 'sawtooth', a: .05, wet: .8 }); T({ f: 82, f2: 165, t: .9, g: .4, type: 'sawtooth', a: .05, wet: .8 }); N({ f: 400, f2: 2600, q: .8, t: .7, g: .6, a: .04, wet: .8 }); break;
      case 'track': for (const d of [0, .17]) { N({ f: 1900, q: 3, t: .05, g: .7, delay: d }); T({ f: 210, f2: 120, t: .09, g: .45, type: 'triangle', delay: d }); } break;
      case 'chime': T({ f: 784, t: .5, g: .2, a: .01, wet: .6 }); T({ f: 587, t: .8, g: .2, a: .01, delay: .24, wet: .6 }); break;
      case 'shovel': N({ f: 2600, f2: 900, q: 2, t: .22, g: .8, a: .004, wet: .4 }); T({ f: 640, f2: 520, t: .3, g: .16, type: 'triangle', wet: .6 }); N({ f: 260, q: .8, t: .35, g: .7, type: 'lowpass', delay: .05 }); break;
      case 'boom': N({ f: 420, f2: 40, q: .4, t: 1.5, g: 2.4, type: 'lowpass', a: .002, wet: .9 }); T({ f: 96, f2: 24, t: .9, g: 1.5 }); N({ f: 2600, f2: 500, q: .5, t: .35, g: 1 }); N({ f: 900, q: .6, t: 2.6, g: .22, a: .2, wet: 1 }); break;
      case 'alarm': T({ f: 940, t: .3, g: .28, type: 'square' }); T({ f: 720, t: .3, g: .28, type: 'square', delay: .32 }); break;
      case 'crack': for (const d of [0, .09, .15]) N({ f: 1500 + d * 6000, q: 2.4, t: .07, g: .6, delay: d }); break;
      case 'burst': T({ f: 90, f2: 30, t: .8, g: .9, a: .005, wet: .7 }); N({ f: 900, f2: 160, q: .6, t: .7, g: .9, a: .01, wet: .8 }); break;
      case 'furyReady': T({ f: 110, t: .7, g: .25, type: 'sawtooth', a: .02, wet: .7 }); T({ f: 165, t: .8, g: .16, type: 'sawtooth', a: .1, delay: .1, wet: .7 }); break;
      case 'seal': for (const [f, g] of [[73, .5], [110, .3], [155, .2], [233, .14]]) T({ f, t: 3.4, g, type: 'triangle', a: .02, wet: 1 }); N({ f: 260, q: 2, t: 2, g: .4, a: .6, wet: 1 }); break;
      case 'choir': for (const f of [220, 277, 330, 440, 554, 660]) T({ f, t: 9, g: .09, type: 'triangle', a: 2.4, vib: 4.6, wet: 1 }); break;
      case 'voice': break;
      case 'sever': N({ f: 1500, f2: 300, q: .7, t: .2, g: 1 }); N({ f: 420, f2: 160, q: 1.6, t: .34, g: .8, delay: .03 }); T({ f: 130, f2: 52, t: .16, g: .6, type: 'triangle' }); N({ f: 3200, q: 6, t: .05, g: .4, delay: .01 }); break;
      case 'thud': N({ f: 300, f2: 110, q: .8, t: .13, g: .5, type: 'lowpass' }); N({ f: 1100, q: .8, t: .08, g: .14, delay: .01 }); break;
      case 'tink': T({ f: 4100 * r, t: .07, g: .035, type: 'triangle', wet: .5 }); T({ f: 5700 * r, t: .05, g: .02, type: 'sine', delay: .06 }); break;
      case 'crow': for (let i = 0; i < 2 + (r > 1 ? 1 : 0); i++) { T({ f: 720 * r, f2: 520 * r, t: .19, g: .09, type: 'sawtooth', vib: 62, a: .02, delay: i * .27, wet: .8 }); N({ f: 1700, q: 2.4, t: .18, g: .09, a: .02, delay: i * .27, wet: .7 }); } break;
      case 'creak': T({ f: 170 * r, f2: 300 * r, t: 1, g: .07, type: 'sawtooth', vib: 17, a: .25, wet: .8 }); N({ f: 620 * r, f2: 1250 * r, q: 8, t: .9, g: .3, a: .2, wet: .8 }); break;
      case 'wing': for (const d of [0, .44]) { N({ f: 150, f2: 560, q: .6, t: .36, g: 1.3, type: 'lowpass', a: .13, delay: d, wet: .5 }); T({ f: 60, f2: 34, t: .3, g: .7, a: .07, delay: d }); } break;
      case 'cry': for (const [f, g] of [[56, .8], [84, .5], [127, .3]]) T({ f, f2: f * .6, t: 3, g, type: 'sawtooth', vib: 17, a: .18, wet: 1 }); for (const f of [740, 1108]) T({ f, f2: f * .58, t: 2.5, g: .12, type: 'sawtooth', vib: 31, a: .3, wet: 1 }); N({ f: 950, f2: 260, q: .7, t: 2.9, g: .9, a: .15, wet: 1 }); break;
      case 'page': N({ f: 3800, q: .8, t: .22, g: .1, a: .05 }); break;
      case 'step': N({ f: 420 * r, f2: 160, q: .8, t: .09, g: .16 }); N({ f: 2600 * r, q: 1, t: .07, g: .05, delay: .015 }); break; case 'heavy': T({ f: 70, f2: 30, t: .3, g: .7 }); N({ f: 260, q: .7, t: .16, g: .4 }); break;
      case 'surf': N({ f: 240, f2: 900, q: .4, t: 3.4, g: .5, type: 'lowpass', a: 1.1 }); N({ f: 2600, f2: 1200, q: .5, t: 2.6, g: .1, a: .9, delay: .9 }); break;
      case 'wade': N({ f: 560, q: .46, t: .25, g: .11 }); N({ f: 3100, q: .76, t: .19, g: .044, delay: .056 }); break;
      case 'growl': T({ f: 78 * r, f2: 55, t: .8, g: .28, type: 'sawtooth', vib: 26, a: .1 }); N({ f: 500, q: 2, t: .7, g: .16, a: .1 }); break; case 'alert': T({ f: 190 * r, f2: 95, t: .7, g: .4, type: 'sawtooth', vib: 34, a: .05 }); N({ f: 1300, f2: 500, q: 2, t: .6, g: .35, a: .04 }); break; case 'click': for (let i = 0; i < 6; i++) N({ f: 1900 * r, q: 9, t: .03, g: .4, delay: i * .055 }); break;
      case 'knight': T({ f: 52, f2: 40, t: 1.1, g: .5, type: 'sawtooth', vib: 14, a: .15 }); N({ f: 300, q: 3, t: 1, g: .4, a: .2 }); break; case 'roar': T({ f: 95, f2: 38, t: 2, g: .9, type: 'sawtooth', vib: 21, a: .12, wet: 1 }); N({ f: 700, f2: 200, q: .8, t: 1.9, g: .8, a: .1, wet: 1 }); break; case 'die': T({ f: 240 * r, f2: 45, t: .9, g: .3, type: 'sawtooth', vib: 30 }); N({ f: 3500, f2: 900, q: .6, t: 1.3, g: .22, a: .2 }); break;
      case 'hurt': T({ f: 150 * r, f2: 95, t: .22, g: .4, type: 'triangle' }); N({ f: 500, q: .8, t: .16, g: .5 }); break; case 'loot': N({ f: 900, q: 1.5, t: .14, g: .3 }); N({ f: 1600, q: 2, t: .1, g: .22, delay: .12 }); break; case 'craft': for (let i = 0; i < 3; i++) N({ f: 1300 + i * 300, q: 5, t: .07, g: .35, delay: i * .15 }); break; case 'hammer': N({ f: 900, q: 2, t: .1, g: .8 }); T({ f: 220, f2: 110, t: .08, g: .5 }); break;
      case 'heal': N({ f: 1200, f2: 2600, q: 1, t: .4, g: .16, a: .1 }); T({ f: 220, f2: 330, t: .6, g: .12, a: .1 }); break; case 'ui': T({ f: 420, t: .07, g: .1, type: 'triangle' }); break; case 'quest': T({ f: 98, t: 2, g: .35, type: 'triangle', a: .02, wet: .9 }); T({ f: 147, t: 1.8, g: .2, type: 'triangle', a: .05, wet: .9 }); break; case 'level': T({ f: 196, t: 1.3, g: .22, type: 'triangle', wet: .9 }); T({ f: 294, t: 1.5, g: .18, type: 'triangle', delay: .12, wet: .9 }); break;
      case 'purge': T({ f: 900, f2: 90, t: 1.1, g: .5, wet: 1 }); T({ f: 1810, f2: 1200, t: 1.4, g: .16, type: 'triangle', wet: 1 }); N({ f: 6000, f2: 700, q: .5, t: .8, g: 1, wet: .9 }); break; case 'fuse': N({ f: 5000, q: 1, t: 1, g: .2 }); break; case 'fence': for (let i = 0; i < 3; i++) N({ f: 2700 * r + i * 400, q: 7, t: .2, g: .4, delay: i * .03 }); break; case 'break': N({ f: 1400, f2: 180, q: .5, t: .7, g: 1.1, wet: .6 }); N({ f: 3000, q: 5, t: .5, g: .5 }); break;
      case 'engine': for (let i = 0; i < 3; i++) N({ f: 160, q: 2, t: .3, g: .8, delay: i * .45 }); break; case 'bell': for (const [f, g] of [[220, .5], [447, .3], [661, .18], [905, .1]]) T({ f, t: 4, g, wet: 1 }); break; case 'thunder': N({ f: 260, f2: 50, q: .4, t: 4, g: .9, type: 'lowpass', a: .08, wet: .8 }); break; case 'slam': T({ f: 80, f2: 22, t: .8, g: 1.3 }); N({ f: 500, f2: 70, q: .5, t: .9, g: 1.2, type: 'lowpass', wet: .8 }); break; case 'radio': N({ f: 2200, q: 2, t: .22, g: .13 }); T({ f: 1150, t: .05, g: .05, type: 'square', delay: .2 }); break; case 'sense': T({ f: 65, f2: 130, t: 1.1, g: .4, a: .25, wet: 1 }); N({ f: 300, f2: 2200, q: 2, t: .9, g: .13, a: .5 }); break; case 'heart': T({ f: 58, f2: 38, t: .13, g: .6, wet: 0 }); T({ f: 52, f2: 34, t: .13, g: .45, delay: .17, wet: 0 }); break; case 'spot': T({ f: 330, f2: 466, t: .45, g: .16, type: 'sawtooth' }); break; case 'flareup': N({ f: 3500, q: .5, t: 1.6, g: .45, a: .05 }); break;
    }
  }
  /* ---------- score ---------- */
  // one filtered, slightly detuned voice: bowed, plucked or sung depending on its envelope
  voice(f, at, len, g, { a = .3, cut = 700, q = .7, type = 'sawtooth', shape = 'lowpass', det = 5, rel = .5 } = {}) {
    const x = this.x, G = x.createGain(), b = x.createBiquadFilter(); b.type = shape; b.frequency.value = cut; b.Q.value = q; b.connect(G).connect(this.mus);
    G.gain.setValueAtTime(.0001, at); G.gain.linearRampToValueAtTime(g, at + a); G.gain.setValueAtTime(g, at + Math.max(a, len - rel)); G.gain.exponentialRampToValueAtTime(.0004, at + len + rel);
    for (const d of det ? [-det, det] : [0]) { const o = x.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = d; o.connect(b); o.start(at); o.stop(at + len + rel + .05); }
  }
  drum(at, f, g, snap = .3) { const x = this.x, o = x.createOscillator(), G = x.createGain(); o.frequency.setValueAtTime(f * 1.9, at); o.frequency.exponentialRampToValueAtTime(f, at + .05); o.frequency.exponentialRampToValueAtTime(f * .6, at + .5); G.gain.setValueAtTime(g, at); G.gain.exponentialRampToValueAtTime(.0005, at + .55); o.connect(G).connect(this.mus); o.start(at); o.stop(at + .6);
    if (snap) { const s = x.createBufferSource(), b = x.createBiquadFilter(), K = x.createGain(); s.buffer = this.nb; b.type = 'lowpass'; b.frequency.value = 900 + snap * 2600; K.gain.setValueAtTime(g * snap, at); K.gain.exponentialRampToValueAtTime(.0005, at + .16); s.connect(b).connect(K).connect(this.mus); s.start(at, Math.random() * 2, .2); } }
  // 0 wandering, 1 uneasy, 2 fighting, 3 a boss. Changes wait for the next bar so the music never trips.
  score(want, T, film) {
    const x = this.x, now = x.currentTime; if (!this.sc || now - this.sc.next > .6) this.sc = { next: now + .1, n: 0, lvl: want, bar: 0 };
    const S = this.sc, N = (m) => 440 * Math.pow(2, (m - 69) / 12);
    while (S.next < now + .14) {
      const L = S.lvl, st = S.n % 16, at = S.next, beat = 60 / [50, 66, 104, 118][L] / 4, bar = S.bar;
      // D minor, leaning on the flat second for the bosses
      const prog = L === 3 ? [[38, 41, 45], [39, 43, 46], [38, 41, 45], [36, 39, 43]] : [[38, 41, 45], [34, 38, 41], [31, 34, 38], [33, 37, 40]], ch = prog[(L > 1 ? bar >> 1 : bar) % 4];
      if (L < 2) {
        if (st === 0) { const len = beat * 15; ch.forEach((m, i) => this.voice(N(m + 12), at, len, .022 + L * .01, { a: len * .35, rel: len * .4, cut: 420 + i * 120 + L * 220 })); if (bar % 2 === 0) this.voice(N(ch[0]), at, len, .06, { a: 1, rel: 2, cut: 210 }); }
        // a few bell-like notes, never quite a tune
        const motif = [74, 77, 76, 69, 70, 69, 65, 64]; if (st % 4 === 0 && ((bar * 7 + st * 3) % 5 < (L ? 1 : 2))) { const m = motif[(bar * 3 + st / 4) % 8] - (film ? 12 : 0), g = .05 + Math.random() * .02; this.voice(N(m), at, .06, g, { a: .006, rel: 2.6, type: 'triangle', cut: 2600, det: 2 }); this.voice(N(m + 12), at, .04, g * .28, { a: .004, rel: 1.4, type: 'sine', cut: 5000, det: 0 }); }
        if (L === 1) { if (st === 0 || st === 3) this.drum(at, 46, .3, .08); if (bar % 4 === 3 && st === 12) this.voice(N(63), at, beat * 4, .03, { a: beat * 3, rel: .2, cut: 1500, det: 14 }); }
      } else {
        const B = L === 3, root = ch[0], ost = B ? [0, 0, 12, 0, 1, 0, 12, 0, 0, 0, 12, 0, 3, 1, 0, 1] : [0, 0, 7, 0, 0, 8, 7, 0, 0, 0, 7, 0, 3, 0, 2, 0];
        if (st % (T > .6 || B ? 1 : 2) === 0) this.voice(N(root + 12 + ost[st]), at, beat * .55, (st % 4 === 0 ? .1 : .062) * (B ? 1.1 : 1), { a: .008, rel: .07, cut: 620 + T * 900 + (st % 4 === 0 ? 500 : 0), q: 2.2, det: 8 });
        const kick = B ? [0, 3, 6, 8, 11, 14] : [0, 6, 8, 14]; if (kick.includes(st)) this.drum(at, 52, st % 8 === 0 ? .85 : .55, .35); if (st === 4 || st === 12) this.drum(at, 96, .42, .95); if (st === 15 && bar % 2) for (let i = 0; i < 3; i++) this.drum(at + i * beat / 3, 120 + i * 20, .3, .8);
        if (st === 0 && bar % 2 === 0) { const len = beat * 31; ch.forEach((m) => this.voice(N(m + 12), at, len, .035, { a: .25, rel: .5, cut: 700 + T * 700 })); if (B) ch.forEach((m) => { for (const [c, k] of [[620, .06], [1050, .035]]) this.voice(N(m + 24), at, len, k, { a: .7, rel: .8, cut: c, q: 5, shape: 'bandpass', det: 11 }); }); }
        // horns answer every fourth bar
        if (bar % 4 === 3 && st === 8) [root + 12, root + 19, root + (B ? 25 : 24)].forEach((m) => this.voice(N(m), at, beat * 7, .055, { a: .05, rel: .3, cut: 1100 + T * 500, q: 1.4, det: 7 }));
        if (st === 0 && bar % 8 === 0) { const s = x.createBufferSource(), b = x.createBiquadFilter(), G = x.createGain(); s.buffer = this.nb; b.type = 'highpass'; b.frequency.value = 3800; G.gain.setValueAtTime(.16, at); G.gain.exponentialRampToValueAtTime(.0005, at + 2.2); s.connect(b).connect(G).connect(this.mus); s.start(at, 0, 2.3); }
      }
      S.next += beat; S.n++; if (S.n % 16 === 0) { S.bar++; if (want !== S.lvl) { S.bar = 0; S.lvl = want > S.lvl ? want : Math.max(want, S.lvl - 1); } } else if (want > S.lvl && S.n % 4 === 0) { S.lvl = want; S.n = 0; S.bar = 0; }
    }
  }
  tick(dt, { cam, danger = 0, inside = false, gen = null, hp = 1, boss = false, siege = false, film = false, cue = null, night = 0, hush = false, still = false }) {
    this.music.set(cue, { night, duck: still ? 0 : hp <= 0 ? .25 : this.speech.talking ? (cue === 'risen' ? .2 : .45) : film && cue !== 'end' ? .8 : 1 });
    if (!this.x) return;
    this.cam = cam; cam.updateMatrixWorld();
    const l = this.x.listener, e = cam.matrixWorld.elements, p = cam.position;
    if (l.positionX) { l.positionX.value = p.x; l.positionY.value = p.y; l.positionZ.value = p.z; } else l.setPosition(p.x, p.y, p.z);
    const fx = -e[8], fy = -e[9], fz = -e[10], ux = e[4], uy = e[5], uz = e[6];
    if (l.forwardX) { l.forwardX.value = fx; l.forwardY.value = fy; l.forwardZ.value = fz; l.upX.value = ux; l.upY.value = uy; l.upZ.value = uz; } else l.setOrientation(fx, fy, fz, ux, uy, uz);
    this.tension += (danger - this.tension) * (1 - Math.exp(-dt * .9)); const t = this.x.currentTime, T = this.tension, k = (p, v) => p.setTargetAtTime(v, t, .3); k(this.rain1.G.gain, inside ? .008 : .055); k(this.rain2.G.gain, inside ? .05 : .05); k(this.rvg.gain, inside ? .55 : .2); k(this.wind.b.frequency, 200 + Math.sin(t * .23) * 90 + Math.sin(t * .61) * 50); this.dr.forEach((d, i) => { k(d.b.frequency, 130 + T * 620); if (i > 2) k(d.G.gain, d.g + (i === 5 ? .028 : .022) * T); }); 
    const rec = this.music.playing; k(this.mus.gain, rec || hush || still ? 0 : (.36 + T * .2) * (this.musv ?? 1)); if (!rec) this.score(0, T, film);
    if (gen) { this.gt = (this.gt || 0) - dt; if (this.gt <= 0) { this.gt = .09; this.tone(gen, { f: 74, f2: 58, t: .08, g: .09, type: 'square', wet: .05 }); } } if (hp < .3 && hp > 0) { this.ht = (this.ht || 0) - dt; if (this.ht <= 0) { this.ht = .85; this.play('heart'); } }
  }
}
