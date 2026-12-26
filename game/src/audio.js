// Everything is synthesised; there are no audio files.
import { clamp, rand } from './util.js';
export class Audio {
  constructor() { this.vol = .8; this.x = null; this.tension = 0; this.beat = 0; }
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
  play(k, p) {
    if (!this.x) return; const N = o => this.noise(p, o), T = o => this.tone(p, o), r = rand(.9, 1.1);
    switch (k) {
      case 'shotgun': N({ f: 1800, f2: 180, q: .4, t: .55, g: 1.5, type: 'lowpass', wet: .9 }); T({ f: 130, f2: 32, t: .35, g: 1.2 }); N({ f: 1500, t: .05, g: .3, delay: .42 }); N({ f: 1100, t: .06, g: .3, delay: .56 }); break;
      case 'carbine': N({ f: 3200, f2: 400, q: .5, t: .28, g: 1, type: 'lowpass', wet: .8 }); T({ f: 180, f2: 45, t: .16, g: .7 }); break;
      case 'pistol': N({ f: 2600, f2: 500, q: .5, t: .2, g: .7, type: 'lowpass', wet: .7 }); T({ f: 210, f2: 60, t: .12, g: .5 }); break;
      case 'dry': N({ f: 3000, q: 6, t: .04, g: .35 }); break; case 'reload': N({ f: 1700, q: 5, t: .06, g: .35 }); N({ f: 2400, q: 6, t: .05, g: .3, delay: .16 }); break;
      case 'swing': N({ f: 500 * r, f2: 1700 * r, q: 1.6, t: .2, g: .35, a: .06 }); break; case 'flesh': N({ f: 700 * r, f2: 150, q: .7, t: .16, g: .95, type: 'lowpass' }); T({ f: 120 * r, f2: 48, t: .13, g: .7 }); N({ f: 2600, q: 1.5, t: .07, g: .3 }); break; case 'clang': T({ f: 1240 * r, t: .4, g: .2, type: 'triangle' }); T({ f: 2130 * r, t: .3, g: .14, type: 'square' }); N({ f: 4000, q: 2, t: .08, g: .5 }); break;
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
      case 'furyReady': T({ f: 110, t: .7, g: .25, type: 'sawtooth', a: .02, wet: .7 }); T({ f: 165, t: .8, g: .16, type: 'sawtooth', a: .1, delay: .1, wet: .7 }); break;
      case 'seal': for (const [f, g] of [[73, .5], [110, .3], [155, .2], [233, .14]]) T({ f, t: 3.4, g, type: 'triangle', a: .02, wet: 1 }); N({ f: 260, q: 2, t: 2, g: .4, a: .6, wet: 1 }); break;
      case 'choir': for (const f of [220, 277, 330, 440, 554, 660]) T({ f, t: 9, g: .09, type: 'triangle', a: 2.4, vib: 4.6, wet: 1 }); break;
      case 'voice': break;
      case 'page': N({ f: 3800, q: .8, t: .22, g: .1, a: .05 }); break;
      case 'step': N({ f: 420 * r, f2: 160, q: .8, t: .09, g: .16 }); N({ f: 2600 * r, q: 1, t: .07, g: .05, delay: .015 }); break; case 'heavy': T({ f: 70, f2: 30, t: .3, g: .7 }); N({ f: 260, q: .7, t: .16, g: .4 }); break;
      case 'growl': T({ f: 78 * r, f2: 55, t: .8, g: .28, type: 'sawtooth', vib: 26, a: .1 }); N({ f: 500, q: 2, t: .7, g: .16, a: .1 }); break; case 'alert': T({ f: 190 * r, f2: 95, t: .7, g: .4, type: 'sawtooth', vib: 34, a: .05 }); N({ f: 1300, f2: 500, q: 2, t: .6, g: .35, a: .04 }); break; case 'click': for (let i = 0; i < 6; i++) N({ f: 1900 * r, q: 9, t: .03, g: .4, delay: i * .055 }); break;
      case 'knight': T({ f: 52, f2: 40, t: 1.1, g: .5, type: 'sawtooth', vib: 14, a: .15 }); N({ f: 300, q: 3, t: 1, g: .4, a: .2 }); break; case 'roar': T({ f: 95, f2: 38, t: 2, g: .9, type: 'sawtooth', vib: 21, a: .12, wet: 1 }); N({ f: 700, f2: 200, q: .8, t: 1.9, g: .8, a: .1, wet: 1 }); break; case 'die': T({ f: 240 * r, f2: 45, t: .9, g: .3, type: 'sawtooth', vib: 30 }); N({ f: 3500, f2: 900, q: .6, t: 1.3, g: .22, a: .2 }); break;
      case 'hurt': T({ f: 150 * r, f2: 95, t: .22, g: .4, type: 'triangle' }); N({ f: 500, q: .8, t: .16, g: .5 }); break; case 'loot': N({ f: 900, q: 1.5, t: .14, g: .3 }); N({ f: 1600, q: 2, t: .1, g: .22, delay: .12 }); break; case 'craft': for (let i = 0; i < 3; i++) N({ f: 1300 + i * 300, q: 5, t: .07, g: .35, delay: i * .15 }); break; case 'hammer': N({ f: 900, q: 2, t: .1, g: .8 }); T({ f: 220, f2: 110, t: .08, g: .5 }); break;
      case 'heal': N({ f: 1200, f2: 2600, q: 1, t: .4, g: .16, a: .1 }); T({ f: 220, f2: 330, t: .6, g: .12, a: .1 }); break; case 'ui': T({ f: 420, t: .07, g: .1, type: 'triangle' }); break; case 'quest': T({ f: 98, t: 2, g: .35, type: 'triangle', a: .02, wet: .9 }); T({ f: 147, t: 1.8, g: .2, type: 'triangle', a: .05, wet: .9 }); break; case 'level': T({ f: 196, t: 1.3, g: .22, type: 'triangle', wet: .9 }); T({ f: 294, t: 1.5, g: .18, type: 'triangle', delay: .12, wet: .9 }); break;
      case 'purge': T({ f: 900, f2: 90, t: 1.1, g: .5, wet: 1 }); T({ f: 1810, f2: 1200, t: 1.4, g: .16, type: 'triangle', wet: 1 }); N({ f: 6000, f2: 700, q: .5, t: .8, g: 1, wet: .9 }); break; case 'fuse': N({ f: 5000, q: 1, t: 1, g: .2 }); break; case 'fence': for (let i = 0; i < 3; i++) N({ f: 2700 * r + i * 400, q: 7, t: .2, g: .4, delay: i * .03 }); break; case 'break': N({ f: 1400, f2: 180, q: .5, t: .7, g: 1.1, wet: .6 }); N({ f: 3000, q: 5, t: .5, g: .5 }); break;
      case 'engine': for (let i = 0; i < 3; i++) N({ f: 160, q: 2, t: .3, g: .8, delay: i * .45 }); break; case 'bell': for (const [f, g] of [[220, .5], [447, .3], [661, .18], [905, .1]]) T({ f, t: 4, g, wet: 1 }); break; case 'thunder': N({ f: 260, f2: 50, q: .4, t: 4, g: .9, type: 'lowpass', a: .08, wet: .8 }); break; case 'slam': T({ f: 80, f2: 22, t: .8, g: 1.3 }); N({ f: 500, f2: 70, q: .5, t: .9, g: 1.2, type: 'lowpass', wet: .8 }); break; case 'radio': N({ f: 2200, q: 2, t: .22, g: .13 }); T({ f: 1150, t: .05, g: .05, type: 'square', delay: .2 }); break; case 'sense': T({ f: 65, f2: 130, t: 1.1, g: .4, a: .25, wet: 1 }); N({ f: 300, f2: 2200, q: 2, t: .9, g: .13, a: .5 }); break; case 'heart': T({ f: 58, f2: 38, t: .13, g: .6, wet: 0 }); T({ f: 52, f2: 34, t: .13, g: .45, delay: .17, wet: 0 }); break; case 'spot': T({ f: 330, f2: 466, t: .45, g: .16, type: 'sawtooth' }); break; case 'flareup': N({ f: 3500, q: .5, t: 1.6, g: .45, a: .05 }); break;
    }
  }
  tick(dt, { cam, danger = 0, inside = false, gen = null, hp = 1 }) {
    if (!this.x) return;
    this.cam = cam; cam.updateMatrixWorld();
    const l = this.x.listener, e = cam.matrixWorld.elements, p = cam.position;
    if (l.positionX) { l.positionX.value = p.x; l.positionY.value = p.y; l.positionZ.value = p.z; } else l.setPosition(p.x, p.y, p.z);
    const fx = -e[8], fy = -e[9], fz = -e[10], ux = e[4], uy = e[5], uz = e[6];
    if (l.forwardX) { l.forwardX.value = fx; l.forwardY.value = fy; l.forwardZ.value = fz; l.upX.value = ux; l.upY.value = uy; l.upZ.value = uz; } else l.setOrientation(fx, fy, fz, ux, uy, uz);
    this.tension += (danger - this.tension) * (1 - Math.exp(-dt * .9)); const t = this.x.currentTime, T = this.tension, k = (p, v) => p.setTargetAtTime(v, t, .3); k(this.rain1.G.gain, inside ? .008 : .055); k(this.rain2.G.gain, inside ? .05 : .05); k(this.rvg.gain, inside ? .55 : .2); k(this.wind.b.frequency, 200 + Math.sin(t * .23) * 90 + Math.sin(t * .61) * 50); this.dr.forEach((d, i) => { k(d.b.frequency, 130 + T * 620); if (i > 2) k(d.G.gain, d.g + (i === 5 ? .028 : .022) * T); }); k(this.mus.gain, .4 + T * .35);
    this.beat -= dt; if (T > .25 && this.beat <= 0) { this.beat = 60 / (84 + T * 46) / (T > .7 ? 2 : 1); this.bn = (this.bn || 0) + 1; this.tone(null, { f: this.bn % 4 === 1 ? 62 : 49, f2: 30, t: .28, g: .28 + T * .4, wet: .3 }); if (T > .55 && this.bn % 2 === 0) this.noise(null, { f: 5200, q: .8, t: .05, g: .05 }); if (T > .6 && this.bn % 8 === 5) this.noise(null, { f: 900, q: 7, t: .4, g: .22, wet: .8 }); }
    if (gen) { this.gt = (this.gt || 0) - dt; if (this.gt <= 0) { this.gt = .09; this.tone(gen, { f: 74, f2: 58, t: .08, g: .09, type: 'square', wet: .05 }); } } if (hp < .3 && hp > 0) { this.ht = (this.ht || 0) - dt; if (this.ht <= 0) { this.ht = .85; this.play('heart'); } }
  }
}
