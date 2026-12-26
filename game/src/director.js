import { clamp, damp, rng } from './util.js';
import { EVENT_INFO, logEvent } from './state.js';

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
    if (!w || S.done) return;
    this.noiseLevel = Math.max(0, this.noiseLevel - dt * .07);
    if (this.blackoutT > 0) this.blackoutT = Math.max(0, this.blackoutT - dt);
    const near = G.foes.filter(e => !e.dead && (e.hunting || e.st === 'siege') && e.dist < 30).length;
    const target = clamp((S.night ? .42 : .1) + near * .08 + this.noiseLevel * .3, 0, 1);
    w.threat = damp(w.threat || 0, target, 1.4, dt);
    if (G.co?.guest) return;
    if (w.event) {
      w.eventT -= dt;
      if (w.eventT <= 0) {
        w.event = null;
        w.cooldown = this.r.range(32, 52);
      }
      return;
    }
    w.cooldown = (w.cooldown ?? 35) - dt;
    if (w.cooldown <= 0 && S.home && !S.church) this.trigger();
  }

  trigger(force) {
    const G = this.G, S = G.S, w = S.world;
    if (!w || w.event) return null;
    let kind = force || ['blood_moon', 'blackout', 'cache', 'nest'][this.r() * 4 | 0];
    if (kind === 'nest' && !G.nests.emerge()) kind = 'cache';
    if (kind === 'cache') {
      const p = G.P.p.clone();
      p.x += 2;
      G.drop(p, 'medkit', 1);
      G.drop(p, 'purge', 1);
      G.drop(p, 'shells', 4);
    }
    if (kind === 'blackout') this.blackoutT = EVENT_INFO.blackout.duration;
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
