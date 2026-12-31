import { clamp, damp, rng } from './util.js';
import { EVENT_INFO, logEvent } from './state.js';

// What the district does next, from how the last minutes went. Loud and healthy players draw trouble,
// hurt or empty-handed ones are more likely to find supplies, and nothing new starts on top of a fight
// or in the breath after it. `hp` and `supplies` run 0 to 1, `calm` is seconds since anyone was hunting.
export function pace({ noise = 0, hp = 1, supplies = 1, calm = 99, night = false, last = null }) {
  const worn = 1 - Math.min(hp, 0.4 + supplies * 0.6),
    weights = {
      blood_moon: hp < 0.45 ? 0 : 0.7 + noise,
      blackout: 0.9,
      cache: 0.6 + worn * 3,
      nest: (night ? 0.3 : 0.9) * (1 + noise) * (1 - worn * 0.7)
    };
  if (last in weights) weights[last] = 0;
  return { hold: !night && calm < 18, weights, wait: 1.35 - 0.6 * noise + worn * 0.4 };
}
export function choose(weights, roll) {
  const all = Object.entries(weights);
  let x = roll * all.reduce((n, [, w]) => n + w, 0);
  for (const [k, w] of all) if (w && (x -= w) <= 0) return k;
  return all.find(([, w]) => w)[0];
}

export class ThreatDirector {
  constructor(G) {
    this.G = G;
    this.reset();
  }

  reset() {
    const S = this.G.S, w = S.world;
    this.r = rng((w?.seed || 1897) + (S.nights || 0) * 97);
    this.noiseLevel = 0;
    this.blackoutT = 0;
    this.calm = 99;
    if (w) {
      w.event = null;
      w.eventT = 0;
      w.cooldown = 35;
    }
  }

  eventKind() {
    return this.G.S.world?.event?.kind || null;
  }

  enemyBuff() {
    return this.eventKind() === 'blood_moon' ? 1.22 : 1;
  }

  noise(r) {
    this.noiseLevel = clamp(this.noiseLevel + r / 35, 0, 1);
  }

  update(dt) {
    const G = this.G, S = G.S, w = S.world;
    if (!w || S.done || S.house) return;
    this.noiseLevel = Math.max(0, this.noiseLevel - dt * .07);
    if (this.blackoutT > 0) this.blackoutT = Math.max(0, this.blackoutT - dt);
    const near = G.foes.filter(e => !e.dead && (e.hunting || e.st === 'siege') && e.dist < 30 && !(e.tracker && !e.tracker.go)).length;
    const target = clamp((S.night ? .42 : .1) + near * .08 + this.noiseLevel * .3, 0, 1);
    w.threat = damp(w.threat || 0, target, 1.4, dt);
    this.calm = near ? 0 : (this.calm ?? 99) + dt;
    if (G.co?.guest) return;
    if (w.event) {
      w.eventT -= dt;
      if (w.eventT <= 0) {
        w.event = null;
        w.cooldown = this.r.range(32, 52) * this.mood().wait;
      }
      return;
    }
    w.cooldown = (w.cooldown ?? 35) - dt;
    if (w.cooldown <= 0 && S.home && !S.church && !this.mood().hold) this.trigger();
  }

  mood() {
    const { P, S } = this.G,
      n = (k) => (S.inv?.[k] || 0) + (S.stash?.[k] || 0) * 0.5;
    return pace({
      noise: this.noiseLevel,
      hp: P?.max ? P.hp / P.max : 1,
      supplies: clamp((n('shells') + n('rounds') / 3) / 14) * 0.6 + clamp(n('medkit') / 2) * 0.4,
      calm: this.calm,
      night: Boolean(S.night),
      last: S.world?.last
    });
  }

  trigger(force) {
    const G = this.G, S = G.S, w = S.world;
    if (!w || w.event) return null;
    let kind = force || choose(this.mood().weights, this.r());
    if (kind === 'nest' && !G.nests.emerge()) kind = 'cache';
    if (kind === 'cache') {
      const p = G.P.p.clone();
      p.x += 2;
      G.drop(p, 'medkit', 1);
      G.drop(p, 'purge', 1);
      G.drop(p, 'shells', 4);
    }
    if (kind === 'blackout') this.blackoutT = EVENT_INFO.blackout.duration;
    w.last = kind;
    w.event = { kind };
    w.eventT = EVENT_INFO[kind]?.duration || 8;
    w.cooldown = 999;
    logEvent(w, kind);
    G.ui.news(EVENT_INFO[kind]?.title || kind);
    G.ui.say('INES', EVENT_INFO[kind]?.detail || 'The district is changing.', 3);
    G.a.play(kind === 'blood_moon' ? 'thunder' : kind === 'blackout' ? 'break' : kind === 'cache' ? 'quest' : 'growl', G.P.p);
    return kind;
  }

  onDawn() {
    const w = this.G.S.world;
    this.blackoutT = 0;
    if (!w) return;
    w.event = null;
    w.eventT = 0;
    w.cooldown = 40;
    w.threat = Math.max(0, (w.threat || 0) * .5);
  }
}
