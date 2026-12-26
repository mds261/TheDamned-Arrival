// Aiming and fighting from the keyboard alone, for trackpads and for anyone without a mouse. Mixed into Game.
import { clamp, angDiff } from './util.js';

// the enemy closest to the middle of the screen, if it can be seen
export function aimTarget(G) {
  const c = G.g.cam.position;
  let best = null;
  for (const e of G.foes) {
    if (e.dead || e.locked || e.dist > 45) continue;
    const q = e.c.world('chest'),
      dx = q.x - c.x,
      dz = q.z - c.z,
      flat = Math.hypot(dx, dz);
    const dy = angDiff(G.yaw, Math.atan2(dx, dz)),
      dp = Math.atan2(q.y - c.y, flat) - G.pitch,
      off = Math.hypot(dy, dp);
    if (off < 0.35 && (!best || off < best.off)) best = { q, dy, dp, off, d: flat };
  }
  return best && G.W.ray(c, best.q) >= 0.97 ? best : null;
}
export function pullAim(G, T, q) {
  q = Math.min(1, q);
  G.yaw += T.dy * q;
  G.pitch = clamp(G.pitch + T.dp * q, -1.15, 1);
}

export const keyboard = {
  // returns true when the key was used here
  keyDown(k) {
    if (!this.opt?.noMouse) return false;
    if (k === 'Attack') {
      this.fireKey = true;
      this.press();
      return true;
    }
    if (k === 'Aim') {
      // a tap keeps the gun up until the next tap; holding the key keeps it up only that long
      if (this.aimKey) this.dropAim();
      else {
        this.aimKey = k;
        this.aimAt = this.t;
        this.rd = true;
        this.snapT = 0.25;
      }
      return true;
    }
    if (this.aimKey && k === 'ShiftLeft') this.dropAim();
    return false;
  },
  keyUp(k) {
    if (k === 'Attack' && this.fireKey) {
      this.fireKey = false;
      this.letGo();
    }
    if (k === this.aimKey && this.t - this.aimAt > 0.3) this.dropAim();
  },
  dropAim() {
    this.aimKey = null;
    this.rd = false;
  },
  // the arrow keys turn the view: gently at first for aiming, then quickly for turning round
  keyLook(dt) {
    if (!this.opt?.noMouse || this.mode !== 'play' || this.movie || this.P.dead) return;
    const K = this.keys,
      x = (K.ArrowRight ? 1 : 0) - (K.ArrowLeft ? 1 : 0),
      y = (K.ArrowUp ? 1 : 0) - (K.ArrowDown ? 1 : 0),
      aimed = this.P.aim > 0.4;
    this.turnT = x || y ? Math.min(1, (this.turnT || 0) + dt * 3) : 0;
    this.snapT = Math.max(0, (this.snapT || 0) - dt);
    const s = this.opt.sens * (aimed ? 0.45 : 1) * (0.4 + 0.6 * this.turnT);
    if (aimed || this.snapT > 0) {
      const T = aimTarget(this);
      if (T && this.snapT > 0) pullAim(this, T, dt * 12);
      // with no arrow held, the gun follows the enemy it is pointing at
      else if (T && !x && !y && T.off < 0.22) pullAim(this, T, dt * 7);
    }
    this.yaw -= x * 2.7 * s * dt;
    this.pitch = clamp(this.pitch + y * 1.7 * s * dt * (this.opt.inv ? -1 : 1), -1.15, 1);
  }
};
