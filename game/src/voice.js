// Who speaks when, and the recordings that go with it. Every line is a subtitle first: a recording is an extra that
// plays if one has been approved and loads. The full sheet for actors is docs/CUES.md.
import { V, dist2 } from './util.js';
import { stage } from './district.js';
import { RECORDED } from './recordings.js';

// the file name of a line: speaker, first words, and a short sum of the whole text so that an edited line needs a new take
export function lineId(who, text) {
  let h = 5381;
  for (const c of text) h = ((h * 33) ^ c.codePointAt(0)) >>> 0;
  const words = text.toLowerCase().replace(/[’']/g, '').match(/[a-z0-9]+/g) || [];
  return [(who || 'narrator').toLowerCase().replace(/[^a-z]+/g, '-'), ...words.slice(0, 5), h.toString(36).slice(-4)].join('-');
}

// every: seconds before it may be heard again. once: a single time in each run. low: only spoken into silence.
export const CUES = {
  fury_hunter: { who: 'HUNTER', when: 'The Hunter sets off Red Harvest', how: 'A roar held behind the teeth, not a battle cry', every: 60, say: ['Come on, then. All of you.', 'I am done being careful.', 'My turn.'] },
  fury_mara: { who: 'MARA', when: 'Mara sets off Last Train', how: 'Level, like a platform announcement', every: 60, say: ['Mind the gap.', 'Last train. Everybody off.', 'Six stops. No delays.'] },
  fury_cole: { who: 'COLE', when: 'Cole plants the Graveyard Shift marker', how: 'Low and tired, one hammer blow after the line', every: 60, say: ['Here will do. Dig in.', 'Plot is taken. Find your own.', 'Nobody crosses this one.'] },
  boss_matriarch: { who: 'MATRIARCH', when: 'The Matriarch appears in the metro', how: 'A station announcement in a dead woman’s calm, tunnel echo', once: 1, say: ['This train terminates here.'] },
  boss_hangman: { who: 'HANGMAN', when: 'The Hangman appears in the courtyard', how: 'Slow, from the bottom of the chest', once: 1, say: ['There is a rope for you as well.'] },
  boss_precentor: { who: 'PRECENTOR', when: 'The Precentor appears in the crypt', how: 'Half sung, close to a whisper', once: 1, say: ['You came in on the right note.'] },
  boss_warlord: { who: 'WARLORD', when: 'The last sac burns', how: 'Old, unhurried, larger than the room', once: 1, say: ['I have held this door for three hundred years. You will hold it next.'] },
  distress_triage: { who: 'BEHIND THE WALL', when: 'By day, close to the collapsed triage', how: 'Hoarse, trying not to be heard by anything else', once: 1, low: 1, at: [-15, 22], say: ['Is somebody there? No, do not dig. It comes down if you dig. Just tell them we were here.'] },
  distress_shelter: { who: 'BEHIND THE DOOR', when: 'By day, close to the sealed shelter', how: 'A frightened order through a thick door', once: 1, low: 1, at: [15, -50], say: ['Keep walking. We heard the last one ask nicely as well.'] },
  distress_plaza: { who: 'UPSTAIRS WINDOW', when: 'By day, on the east side of the plaza', how: 'A loud whisper from above, almost cheerful', once: 1, low: 1, at: [40, 24], say: ['You have the lights on over there? We can see them from here. Leave them on tonight. Please.'] },
  whisper: { who: 'A VOICE', when: 'Corruption at Half-blood or above, nobody hunting', how: 'Intimate, behind the ear, no breath in it', every: 170, low: 1, whisper: 1, say: ['You can hear them breathing. So can we.', 'They will ask you to stay human. They will not ask what it costs.', 'You are only cold because you are still fighting it.', 'Open the gate. It would be so quiet.'] },
  whisper_ascended: { who: 'A VOICE', when: 'Ascended, nobody hunting', how: 'The same voice, now respectful', every: 170, low: 1, whisper: 1, say: ['They step back when you come home. Have you noticed?', 'We do not call you any more. We listen.'] }
};
// talk on the road when both of the others are along and nothing is near. Each exchange is heard once in a run.
export const BANTER = {
  hunter: [
    [['MARA', 'How many of these did you do before you met us?'], ['COLE', 'He does not count them. I asked.']],
    [['COLE', 'When this is over I am never picking up a shovel again.'], ['MARA', 'You said that yesterday. You were holding a shovel.']],
    [['MARA', 'The timetable says the 23:40 is on time.'], ['COLE', 'Then somebody should tell the driver he is dead.']]
  ],
  mara: [
    [['HUNTER', 'You check every window.'], ['COLE', 'She checks the doors as well. You were asleep.']],
    [['COLE', 'Did you like it? Driving?'], ['HUNTER', 'Let it go, Cole. She will tell you when she wants to.']],
    [['HUNTER', 'Same number of us as this morning.'], ['COLE', 'Keep saying that. I like how it sounds.']]
  ],
  cole: [
    [['MARA', 'Were you really the gravedigger?'], ['HUNTER', 'Look at his hands. Of course he was.']],
    [['HUNTER', 'That fence will hold.'], ['MARA', 'He built it. It would not dare not to.']],
    [['MARA', 'I keep hearing the station bell.'], ['HUNTER', 'We all do. Walk a bit faster.']]
  ]
};

export const voice = {
  // one line from the sheet. Returns whether it was spoken.
  cue(id, at) {
    const C = CUES[id],
      seen = (this.cues ||= {}),
      last = seen[id];
    if (!C || this.mode === 'dead' || (C.once ? this.S.seen?.['cue_' + id] : last && this.t - last.t < C.every)) return false;
    if (C.low && (this.ui.subs.length || this.ui.cs)) return false;
    const n = last ? last.n + 1 : (Math.random() * C.say.length) | 0;
    seen[id] = { t: this.t, n };
    if (C.once) (this.S.seen ||= {})['cue_' + id] = 1;
    if (C.whisper) this.a.play('whisper', at);
    this.ui.say(C.who, C.say[n % C.say.length], undefined, at || (C.at && V(C.at[0], 1.6, C.at[1])));
    return true;
  },
  // quiet moments: called every frame, looks once a second
  chatter(dt) {
    if ((this.chatT = (this.chatT || 0) - dt) > 0) return;
    this.chatT = 1;
    const { P, S } = this;
    if (P.dead || P.down || this.movie || this.boss || S.night || S.mode !== 'story' || S.map || S.house || this.ui.subs.length || this.ui.cs) return;
    if (this.foes.some((e) => !e.dead && e.hunting && e.dist < 34)) return void (this.quietT = 0);
    this.quietT = (this.quietT || 0) + 1;
    if (this.quietT < 8) return;
    for (const id in CUES) if (CUES[id].at && dist2(P.p, { x: CUES[id].at[0], z: CUES[id].at[1] }) < 9 && this.cue(id)) return;
    const n = stage(S);
    if (n >= 2 && this.quietT > 25 && this.cue(n === 4 ? 'whisper_ascended' : 'whisper', V(P.p.x - Math.sin(this.yaw) * 1.5, P.p.y + 1.6, P.p.z - Math.cos(this.yaw) * 1.5))) return;
    const list = BANTER[S.who] || BANTER.hunter,
      k = S.banter || 0;
    if (k >= list.length || this.quietT < 40 || this.atHome() || this.t - (this.banterT ?? -999) < 240) return;
    if (!this.allies.every((a) => a.on && !a.down && dist2(a.p, P.p) < 14)) return;
    this.banterT = this.t;
    S.banter = k + 1;
    for (const [who, text] of list[k]) this.ui.say(who, text);
  }
};

const FOLDER = 'game/audio/voice/';
export class Speech {
  constructor(audio) {
    this.a = audio;
    this.vol = 1;
    this.pending = new Map();
    this.got = new Map(); // id: a sound buffer, or null when it could not be had
  }
  // fetched while the line waits its turn, so that nothing ever waits for the network
  fetch(who, text) {
    const id = lineId(who, text);
    if (!RECORDED.includes(id) || this.got.has(id) || !this.a.x) return;
    if (!this.pending.has(id)) this.pending.set(id, this.load(id));
    return this.pending.get(id);
  }
  async load(id) {
    try {
      const r = await fetch(FOLDER + id + '.m4a');
      if (!r.ok) throw new Error(r.status);
      this.got.set(id, await this.a.x.decodeAudioData(await r.arrayBuffer()));
    } catch (e) {
      this.got.set(id, null);
      console.warn('No recording for ' + id, e.message);
    } finally {
      this.pending.delete(id);
    }
  }
  // seconds of speech started, or 0 when there is only the subtitle
  start(who, text, at) {
    this.stop();
    const x = this.a.x,
      b = this.got.get(lineId(who, text));
    if (!x || !b || !(this.vol > 0)) return 0;
    const s = x.createBufferSource(),
      G = x.createGain();
    s.buffer = b;
    G.gain.value = this.vol;
    if (who === 'INES' && !at) {
      // a small speaker on the belt
      const f = x.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.value = 1700;
      f.Q.value = 0.7;
      s.connect(f).connect(G);
    } else s.connect(G);
    G.connect(at ? this.a.node(at, 0.25) : this.a.out);
    s.start();
    this.now = { s, gain: G.gain, end: x.currentTime + b.duration };
    return b.duration;
  }
  stop() {
    try {
      this.now?.s.stop();
    } catch {}
    this.now = null;
  }
  get vol() {
    return this.volume;
  }
  set vol(value) {
    this.volume = value;
    if (this.now) this.now.gain.value = value;
  }
  get talking() {
    return Boolean(this.vol > 0 && this.now && this.a.x.currentTime < this.now.end);
  }
}
