// Short scenes played inside the running game: boss entrances and endings. Mixed into Game.
import { V, clamp, lerp, smooth } from './util.js';
const at = (p, o) => (typeof p === 'function' ? p() : p) || o;
export const film = {
  // shots: { from, to, look, look2, dur, fov, fov2, say:[who,text], title:[name,line], fn }
  film(shots, done, o = {}) {
    this.clearInput();
    this.movie = { shots, i: -1, t: 0, T: 0, done, ...o };
    this.god = true;
    this.P.aim = 0;
    this.ui.film(true);
    this.nextShot();
  },
  nextShot() {
    const m = this.movie;
    m.i++;
    m.t = 0;
    const s = m.shots[m.i];
    if (!s) return this.endFilm();
    if (s.cut !== false) this.g.grade.uniforms.uFade.value = 1;
    s.fn?.();
    if (s.say) for (const [who, text, t] of s.say) this.ui.say(who, text, t);
    this.ui.title(s.title);
  },
  endFilm() {
    const m = this.movie;
    if (!m) return;
    this.movie = null;
    this.god = false;
    this.g.ao.uniforms.uDof.value = 0;
    this.autoW = null;
    this.ui.title(null);
    this.ui.film(false);
    this.g.grade.uniforms.uFade.value = 1;
    this.camP = null;
    this.cd = undefined;
    m.done?.();
  },
  skipFilm() {
    const m = this.movie;
    if (!m || m.T < 0.6 || m.fixed) return;
    if (m.perShot) {
      this.ui.clearSubs();
      this.nextShot();
    } else this.endFilm();
  },
  filmTick(dt) {
    const m = this.movie;
    if (!m) return;
    m.t += dt;
    m.T += dt;
    // a shot marked `wait` stays until its recorded lines are spoken
    const s = m.shots[m.i];
    if (m.t >= s.dur && !(s.wait && (this.ui.cs || this.ui.subs.length))) this.nextShot();
  },
  filmCamera() {
    const m = this.movie,
      s = m.shots[m.i],
      cam = this.g.cam,
      k = s.lin ? clamp(m.t / s.dur) : smooth(0, 1, m.t / s.dur);
    const a = at(s.from),
      b = at(s.to, a),
      l = at(s.look),
      n = at(s.look2, l);
    cam.position.lerpVectors(a, b, k);
    cam.rotation.set(0, 0, 0);
    this.shake = Math.max(0, this.shake - 0.02);
    const q = V().lerpVectors(l, n, k);
    q.x += Math.sin(this.t * 0.7) * 0.03;
    q.y += Math.sin(this.t * 0.93) * 0.025 + Math.sin(this.t * 37) * this.shake * this.shake * 0.1;
    cam.lookAt(q);
    const f = lerp(s.fov || 42, s.fov2 || s.fov || 42, k);
    if (cam.fov !== f) {
      cam.fov = f;
      cam.updateProjectionMatrix();
    }
    this.P.c.root.visible = !s.noHero;
    const L = this.g.ao.uniforms;
    L.uFoc.value = s.focus || cam.position.distanceTo(q);
    L.uDof.value = s.dof ?? clamp(1.25 - L.uFoc.value * 0.035, 0.25, 1);
    this.g.torch.intensity = 0;
  }
};
