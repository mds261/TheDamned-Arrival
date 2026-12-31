import { sitePin, inCrypt } from './district.js';
import { pad, label } from './gamepad.js';
import { dist2 } from './util.js';
import { ROOMS, UP } from './house.js';

const NAMES = { hall: 'Hall', parlour: 'Parlour', library: 'Library', dining: 'Dining room', kitchen: 'Kitchen', passage: 'Passage', gallery: 'Gallery', nursery: 'Nursery', bedroom: 'Bedroom' };
const labels = [
  [-122, -15, 'Quarantine bridge'],
  [96, -15, 'Metro'],
  [0, -127, 'Cathedral'],
  [-36, -52, 'Courtyard'],
  [36, -52, 'Gardens'],
  [-36, 35, 'Army camp'],
  [42, 35, 'Fuel yard'],
  [0, 58, 'Safehouse'],
  [-86, 72, 'Burial ground'],
  [-86, 126, 'Holding camp'],
  [84, 76, 'Rail yard'],
  [84, 128, 'Substation'],
  [0, 138, 'Farm'],
  [46, 120, 'Playground']
];

export function drawMap(game) {
  const map = document.querySelector('#map');
  const ctx = map.getContext('2d');
  const { W, P, obj, S } = game;
  // the house shows the floor the player is on, and the yard round it
  const house = W.id === 'house',
    level = house && P.p.y > 2 ? UP : 0;
  const view = !house ? W : P.p.x < 0.2 ? { nx0: -41, nz0: -40, nw: 80, nh: 80 } : { nx0: -3, nz0: -21, nw: 42, nh: 42 };
  const x = (n) => ((n - view.nx0) * map.width) / view.nw;
  const y = (n) => ((n - view.nz0) * map.height) / view.nh;
  const unit = map.width / view.nw;
  const box = (cx, cz, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x(cx - w / 2), y(cz - h / 2), w * unit, h * unit);
  };
  const diamond = (p, size, color) => {
    ctx.save();
    ctx.translate(x(p.x), y(p.z));
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = color;
    ctx.strokeStyle = '#061113';
    ctx.lineWidth = 4;
    ctx.strokeRect(-size, -size, 2 * size, 2 * size);
    ctx.fillRect(-size, -size, 2 * size, 2 * size);
    ctx.restore();
  };
  const text = (cx, cz, name) => {
    ctx.font = '600 26px Condensed, sans-serif';
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#0c171af0';
    ctx.lineWidth = 7;
    ctx.strokeText(name, x(cx), y(cz));
    ctx.fillStyle = '#e6e8dc';
    ctx.fillText(name, x(cx), y(cz));
  };

  ctx.fillStyle = '#0e1b1f';
  ctx.fillRect(0, 0, map.width, map.height);
  const city = W.id === 'city';
  if (house) {
    if (!level) box(-18, 0, 38, 42, '#1c2b2a');
    if (level) box(28.7, 0, 17.4, 16.9, '#2a2230');
    for (const m of ROOMS) if (m.y === level) box((m.r[0] + m.r[2]) / 2, (m.r[1] + m.r[3]) / 2, m.r[2] - m.r[0], m.r[3] - m.r[1], '#33443f');
    if (level) box(7.25, 0, 9.5, 6, '#0e1b1f');
    box(8.6, 0, 6.8, 3, '#5b6a66');
  } else if (!city) {
    box(0, 100, 168, 90, '#2b3734');
    box(0, -22, 168, 146, '#263638');
    box(0, -30, 24, 140, '#405052');
    box(0, 71, 54, 64, '#33443f');
    box(48, -50, 13, 64, '#5b6a66');
  } else {
  box(0, -25, 124, 146, '#263638');
  box(0, -126, 38, 56, '#263638');
  box(0, 96, 218, 106, '#233334');
  box(-24, 0, 314, 16, '#405052');
  box(0, -11, 16, 146, '#405052');
  }
  if (!house) box(0, 80, 40, 36, '#2e4a43');
  for (const c of W.cols) {
    if (!c.on || c.y0 > level + 1.7 || c.y1 < level + 0.5) continue;
    ctx.save();
    ctx.translate(x(c.x), y(c.z));
    ctx.rotate(-c.rot);
    ctx.fillStyle = c.thin ? '#ccd6c4' : c.y1 > (house ? level + 2.5 : 4) ? '#101b1e' : '#556360';
    ctx.fillRect(-c.hw * unit, -c.hd * unit, Math.max(2, 2 * c.hw * unit), Math.max(2, 2 * c.hd * unit));
    ctx.restore();
  }
  for (let i = -180; i < 160; i += 20) {
    box(i, 0, 0.3, 320, '#a5bfc71d');
    box(-20, i, 320, 0.3, '#a5bfc71d');
  }
  if (house) for (const m of ROOMS) m.y === level && NAMES[m.id] && text((m.r[0] + m.r[2]) / 2, (m.r[1] + m.r[3]) / 2 + (/hall|gallery/.test(m.id) ? 4 : 0), NAMES[m.id]);
  else (city ? labels : W.labels).forEach((args) => text(...args));
  text(house ? view.nx0 + view.nw * 0.93 : 111, house ? view.nz0 + view.nh * 0.05 : -125, '↑  N');
  for (const g of W.gates || []) if (!g.open) diamond(g, 7, '#e0813a');
  for (const t of W.tonics || []) diamond(t, 5, '#' + t.c.toString(16).padStart(6, '0'));
  if (S.home) {
    text(-30, 91, 'Bench');
    text(30, 91, 'Stash');
    for (const p of [W.stash, W.bench]) diamond(p, 6, '#b4ccc1');
  }
  for (const n of game.nests.list) {
    if (!n.active || n.dead) continue;
    ctx.beginPath();
    ctx.arc(x(n.x), y(n.z), 12, 0, 2 * Math.PI);
    ctx.strokeStyle = '#ff4d3e';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#df221a77';
    ctx.fill();
  }
  for (const p of obj.m || []) diamond(p, 9, '#f7be67');
  const station = sitePin(S);
  if (S.district?.rescue) box(24, -118, 14, 34, '#684a4c');
  if (S.home && station && !S.church && !S.night && !inCrypt(P.p)) {
    diamond(station, 9, '#cb9bfa');
    text(station.x + 4, station.z + 10, 'Signal');
  }
  const pin = S.waypoint;
  if (pin) diamond(pin, 9, '#66e3de');
  ctx.save();
  ctx.translate(x(P.p.x), y(P.p.z));
  ctx.rotate(Math.PI - game.yaw);
  ctx.beginPath();
  ctx.moveTo(0, -19);
  ctx.lineTo(13, 15);
  ctx.lineTo(0, 9);
  ctx.lineTo(-13, 15);
  ctx.closePath();
  ctx.strokeStyle = '#071314';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.fillStyle = 'white';
  ctx.fill();
  ctx.restore();

  const hint = document.querySelector('#mapHelp');
  const clear = document.querySelector('#clearPin');
  hint.textContent = pin
    ? `Waypoint · ${Math.round(dist2(pin, P.p))} m away`
    : pad.on
      ? 'Move the pointer with the left stick, then press ' + label('Space') + '.'
      : 'Click the map to set a waypoint.';
  if (house) hint.textContent = level ? 'Upper floor' : 'Ground floor';
  clear.hidden = !pin;
  clear.onclick = () => {
    delete S.waypoint;
    drawMap(game);
  };
  map.onclick = (event) => {
    if (house) return;
    const col = Math.floor((event.offsetX / map.clientWidth) * W.nw);
    const row = Math.floor((event.offsetY / map.clientHeight) * W.nh);
    const cx = W.nx0 + col + 0.5,
      cz = W.nz0 + row + 0.5;
    const inside =
      (!city && Math.abs(cx) < 83 && cz > -94 && cz < 145) ||
      (Math.abs(cz) < 8 && cx > -178 && cx < 133) ||
      (Math.abs(cx) < 61 && cz > -98 && cz < 44) ||
      (S.district?.rescue && inCrypt({ x: cx, z: cz })) ||
      (Math.abs(cx) < 18 && cz < -98 && cz > -150) ||
      (Math.abs(cx) < 108 && cz > 44 && cz < 149);
    if (!inside || W.blk[col + row * W.nw]) {
      hint.textContent = 'Choose an open spot in the district.';
      return;
    }
    S.waypoint = { x: cx, z: cz, l: 'Waypoint' };
    drawMap(game);
  };
}

// Fixed north-up view. Reveal enemies only as they approach the wire.
export function drawPerimeter({ W, P, foes, allies, yaw, co }, canvas) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.translate(144, 128);
  ctx.scale(5, 5);
  ctx.translate(0, -80);
  ctx.fillStyle = '#85b4a322';
  ctx.fillRect(-20, 62, 40, 36);
  ctx.fillStyle = '#6b7b73';
  ctx.fillRect(-14, 90, 28, 8);
  ctx.font = '600 4px Condensed';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#efece2';
  ctx.fillText('N', 0, 60);
  for (const s of W.segs) {
    ctx.save();
    ctx.translate(s.x, s.z);
    ctx.rotate(-s.ry);
    const hp = s.hp / s.max;
    ctx.fillStyle = s.broken
      ? '#eb392c'
      : s.open
        ? '#64716c'
        : s.shake > 0
          ? 'white'
          : hp < 0.35
            ? '#ff724d'
            : hp < 0.7
              ? '#f5bb56'
              : '#96d1c0';
    ctx.fillRect(-s.L / 2 + 0.3, -0.47, s.L - 0.6, 0.94);
    if (s.broken) {
      ctx.fillStyle = '#ff705f';
      for (const sign of [-1, 1]) {
        ctx.save();
        ctx.rotate((sign * Math.PI) / 4);
        ctx.fillRect(-2, -0.39, 4, 0.78);
        ctx.restore();
      }
    }
    ctx.restore();
  }
  const dot = (p, r, color) => {
    ctx.beginPath();
    ctx.arc(p.x, p.z, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  };
  for (const slot of W.slots) if (slot.lvl) dot(slot, 0.65, '#7ab8ef');
  for (const e of foes) {
    if (!e.dead && Math.abs(e.p.x) < 27 && Math.abs(e.p.z - 80) < 24) dot(e.p, 1, '#ff5241');
  }
  for (const m of co?.mates || []) dot(m.p, 1.4, m.down ? '#ff7162' : m.color);
  for (const a of allies) if (a.on) dot(a.p, 1, a.down ? '#ffb747' : '#52dbd3');
  ctx.fillStyle = '#ffca72';
  ctx.fillRect(W.gen.x - 1.25, W.gen.z - 1.25, 2.5, 2.5);
  ctx.translate(P.p.x, P.p.z);
  ctx.rotate(Math.PI - yaw);
  ctx.beginPath();
  ctx.moveTo(0, -2.65);
  ctx.lineTo(1.76, 1.65);
  ctx.lineTo(0, 1);
  ctx.lineTo(-1.76, 1.65);
  ctx.closePath();
  ctx.lineWidth = 0.44;
  ctx.strokeStyle = '#000';
  ctx.stroke();
  ctx.fillStyle = 'white';
  ctx.fill();
  ctx.restore();
}
