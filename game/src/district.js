import { clamp, V, dist2 } from './util.js';
import { label } from './gamepad.js';
import { KITS, whoIs } from './hunters.js';

const stages = ['Human', 'Quickened', 'Half-blood', 'Turned', 'Ascended'];
const effects = [
  'Dressings heal 15 more. The crew trusts you and hits 15% harder. Vampire wounds spread corruption.',
  'Faster stamina recovery and longer senses. The crew no longer goes the extra mile.',
  'Regenerate outside combat. UV burns.',
  'Blades hit 35% harder and you heal fast. Hunger grows: feed with finishers. Dressings half work, UV sears, the crew keeps its distance.',
  'All of Turned, 30% less claw damage and healing from blade hits. Every gift costs hunger. UV burns worst of all.'
];
const effect = (n) => effects[n] + (n === 4 ? ` Use ${label('N')} to leap, climb or turn to mist.` : '');
// Hunger only belongs to the Turned and the Ascended: full in about six minutes, never deadly by itself.
export const HUNGER = { rate: 100 / 360, slow: 60, fed: 45 };
export const hungry = (S) => stage(S) >= 3 && (S.hunger || 0) >= HUNGER.slow;
export const dressing = (S) => Math.round((55 + (stage(S) ? 0 : 15) + (S.district?.clinic && stage(S) < 3 ? 20 : 0)) * (stage(S) >= 3 ? 0.5 : 1));
export const trust = (S) => (stage(S) >= 3 ? 0.85 : stage(S) ? 1 : 1.15);
const facilities = {
  clinic: ['Infirmary', 'Medkits heal 20 more. Cheaper suppression.', { cloth: 4, alcohol: 2 }],
  works: ['Foundry', 'Reload 8 shells and 16 rounds each dawn.', { scrap: 7, parts: 2 }],
  garden: ['Nursery', 'Grow medicine for one kit each dawn.', { wood: 6, cloth: 2 }]
};
const paths = {
  hunter: [
    ['executioner', 'Executioner', 'Recover 12 HP on axe kills.'],
    ['berserker', 'Berserker', 'Axes hit 40% harder below half health.'],
    ['slayer', 'Vampire hunter', 'Take half corruption from wounds.']
  ],
  mara: [
    ['sniper', 'Sniper', 'Firearm headshots deal 45% more damage.'],
    ['assassin', 'Assassin', 'Silent kills grant 20 extra Fury.'],
    ['scout', 'Scout', 'Sense recharges in 4 seconds.']
  ],
  cole: [
    ['engineer', 'Engineer', 'Repairs and rebuilds use one less timber.'],
    ['guardian', 'Guardian', 'Resist 25% damage inside the safehouse.'],
    ['demolition', 'Demolitionist', 'Craft two purge charges per recipe.']
  ]
};
const points = {
  relay: {
    x: 41,
    y: 4.8,
    z: 26,
    label: 'Power the rooftop relay',
    hint: 'Climb the north ladder at Fuel or cross from Triage.'
  },
  rescue: {
    x: 86,
    y: 0,
    z: -4,
    label: 'Guide the survivors out',
    hint: 'Follow the signal to the radio in the flooded metro.'
  },
  vault: { x: 28, y: 0, z: -90, label: 'Enter the Ossuary', hint: 'Find the red seal east of the cathedral doors.' },
  exit: { x: 24, y: 0, z: -101.6, label: 'Return to the plaza' }
};
// Reaching 100% is not enough to ascend. It takes a choice, so saves from before it existed stay Turned.
export const stage = (S) => (S.ascended && S.corruption >= 100 ? 4 : Math.min(3, Math.floor((S.corruption || 0) / 25)));
export const bloodLabel = (S) => stages[stage(S)] + ' · ' + Math.floor(S.corruption || 0) + '%';
export const bloodLine = (S) => (stage(S) >= 3 ? bloodLabel(S) + ' · Hunger ' + Math.floor(S.hunger || 0) + '%' : 'Corruption · ' + bloodLabel(S));
// what a dose would do, said before it is taken
export function foretell(S, amount) {
  const to = { ...S, corruption: clamp((S.corruption || 0) + amount, 0, 100) };
  return stage(to) === stage(S)
    ? `Stays ${stages[stage(S)]} at ${Math.floor(to.corruption)}%.`
    : `Becomes ${stages[stage(to)]} at ${Math.floor(to.corruption)}%: ${effect(stage(to))}`;
}
export const inCrypt = (p) => p.x > 17 && p.x < 31 && p.z < -100 && p.z > -135;
export const nextSite = (S) =>
  S.map ? null : !S.district?.relay ? 'relay' : !S.district.rescue ? 'rescue' : !S.district.vault ? 'vault' : null;
export const sitePin = (S) => points[nextSite(S)];
export const contract = (S) =>
  S.map ? 'Watch the tide. Buy the gates. Make the light whole.' : sitePin(S)?.hint || 'The Precentor is dead. His seal grants the crew +15% weapon damage.';
export const epilogue = (S) =>
  [
    'At the gate, Ines counts one more human heartbeat.',
    'You hear the next convoy long before its lights reach the bridge.',
    'Your wounds close before Ines can bind them. She hides the bandages.',
    'The gate stays shut. From the roofs, you guard the people who fear you.',
    'No one opens the gate, and nothing that hunts dares come near it. You are why, on both counts.'
  ][stage(S)] + (S.district?.rescue ? ' Two survivors from the metro answer roll call.' : '');
const flags = ['clinic', 'works', 'garden', 'relay', 'rescue', 'vault'];
export const packDistrict = (S) => flags.map((k) => (S.district?.[k] ? 1 : 0));
export function applyDistrict(S, row) {
  if (!Array.isArray(row) || row.length !== flags.length || row.some((v) => v !== 1 && v !== 0)) return;
  S.district = Object.fromEntries(flags.map((k, i) => [k, !!row[i]]));
}
// The high bits of the existing pose flags carry the visible transformation.
export function bloodSkin(c, n) {
  if (!c?.u || c.bloodStage === n) return;
  c.bloodStage = n;
  c.u.uTaint.value = Math.min(1, n / 3);
  c.u.uEye.value = n >= 2 ? 1 : 0;
  c.u.uIris.value.set(n === 4 ? 0xb040ff : n >= 2 ? 0xff2308 : 0x4a6a78);
}
export function resetDistrict(G) {
  const S = G.S;
  applyDistrict(S, packDistrict(S));
  S.corruption = Number.isFinite(S.corruption) ? clamp(S.corruption, 0, 100) : 0;
  S.ascended = S.ascended === true;
  S.hunger = Number.isFinite(S.hunger) ? clamp(S.hunger, 0, 100) : 0;
  S.fed = Number.isInteger(S.fed) ? clamp(S.fed, 0, 999) : 0;
  G.P.mist = G.P.giftT = 0;
  S.samples = Number.isInteger(S.samples) ? clamp(S.samples, 0, 12) : 0;
  if (!paths[S.who]?.some(([k]) => k === S.path)) S.path = null;
  if (!Object.hasOwn(KITS[whoIs(S.who)], S.kit || '')) S.kit = null;
  G.districtRun = { delay: 0, wet: 0, uv: 0, pack: 0, ward: false, radio: false, signal: 0 };
  bloodSkin(G.P.c, stage(S));
  lights(G);
}
function lights({ W, S, director }) {
  for (const [key, { group, lamp }] of Object.entries(W.facilities)) {
    group.visible = S.district[key];
    lamp.on = group.visible && W.gen.on && !(director.blackoutT > 0);
  }
}
export function infect(G, amount) {
  const S = G.S,
    before = stage(S);
  S.corruption = clamp(S.corruption + amount, 0, 100);
  if (stage(S) < 3) S.hunger = 0;
  if (stage(S) !== before) {
    bloodSkin(G.P.c, stage(S));
    G.ui.news(bloodLabel(S));
    G.ui.toast(effect(stage(S)));
    G.a.play(amount > 0 ? 'growl' : 'heal', G.P.p);
    G.g.puff(G.P.p.clone().add(V(0, 1, 0)), 20, {
      c: amount > 0 ? [2, 0.08, 0.02] : [0.13, 0.82, 0.8],
      sp: 1.8,
      s: 0.04,
      life: 0.8,
      g: -1
    });
  }
}
export function wounded(G, d, e) {
  G.districtRun.delay = 7;
  if (e?.D && d > 0) infect(G, Math.ceil(clamp(d * 0.32, 2, 12) * (G.S.path === 'slayer' ? 0.5 : 1)));
}
function deposit(S, loot) {
  for (const [k, n] of Object.entries(loot)) S.stash[k] = (S.stash[k] || 0) + n;
}
export function dawnDistrict(G) {
  const S = G.S,
    D = S.district;
  G.districtRun.pack = G.districtRun.signal = 0;
  G.districtRun.radio = G.districtRun.ward = false;
  if (G.co?.guest) return;
  if (D.works) deposit(S, { shells: 8, rounds: 16 });
  if (D.garden) deposit(S, { medkit: 1 });
  if (D.rescue) deposit(S, { scrap: 3, cloth: 2 });
}
export function districtKill(G, e, o, mine) {
  const { S, P } = G;
  if (mine && !o.ally && ['gun', 'bolt', 'axe', 'heavy', 'exec'].includes(o.type)) {
    S.samples = Math.min(12, S.samples + 1);
    if (o.type === 'exec' && stage(S) >= 3) {
      S.hunger = Math.max(0, (S.hunger || 0) - HUNGER.fed);
      P.hp = Math.min(P.max, P.hp + 25);
      if (stage(S) === 4) S.fed = (S.fed || 0) + 1;
      G.ui.toast(stage(S) < 4 ? 'Fed' : S.fed === 3 ? 'Fed · you can turn to mist' : S.fed === 6 ? 'Fed · you can climb low roofs' : 'Fed');
    }
    if (S.path === 'executioner' && ['axe', 'heavy'].includes(o.type)) P.hp = Math.min(P.max, P.hp + 12);
  }
  if (mine && o.silent && S.path === 'assassin') G.award(20);
  if (e.k === 'precentor' && !G.co?.guest && !S.district.vault) {
    S.district.vault = true;
    deposit(S, { silver: 3, purge: 3 });
    G.ui.news('Ossuary cleared · weapons +15%');
    G.a.play('bell', e.p);
  }
}
const close = (p, q, r) => Math.abs(p.y - q.y) < 1.35 && dist2(p, q) < r;
export function takeSite(G, id, player = G.P) {
  const { S } = G;
  if (
    G.co?.guest ||
    !['relay', 'rescue'].includes(id) ||
    id !== nextSite(S) ||
    S.night ||
    S.church ||
    !S.home ||
    player.down ||
    player.dead ||
    !close(player.p, points[id], 3.2)
  )
    return false;
  if (id === 'rescue') {
    if (G.districtRun.signal > 0) return false;
    G.districtRun.signal = 12;
    G.a.play('alarm', player.p);
    G.ui.news('Hold the radio · 12 seconds');
    G.ui.say('INES', 'Keep someone close to that radio. I need twelve seconds to get the doors open.', 5);
    for (const x of [73, 98]) G.addFoe('chorister', x, -1, { hunt: 1 });
    return true;
  }
  S.district[id] = true;
  G.a.play('quest', player.p);
  G.ui.news('Signal found · Metro platform 04');
  G.ui.say('INES', 'Two people behind the flood doors. Get to the radio on the left platform.', 5);
  deposit(S, { parts: 2, shells: 8 });
  return true;
}
function rescue(G) {
  const S = G.S;
  S.district.rescue = true;
  G.a.play('quest', G.P.p);
  G.ui.news('Two survivors reached Saint 09');
  G.ui.say('INES', 'They brought a key from the cathedral. East of the doors, look for a burning seal.', 5);
  deposit(S, { medkit: 2, silver: 2 });
}
function passage(G, exit) {
  const P = G.P;
  P.p.set(...(exit ? [28, 0, -87.6] : [24, 0, -104]));
  P.v.set(0, 0, 0);
  P.yaw = G.yaw = exit ? 0 : Math.PI;
  P.vy = P.yv = 0;
  G.pitch = 0;
  G.ft = 0;
  G.a.play('bell', P.p);
  G.applyLight(1);
}
export function districtUse(G) {
  const { P, S, prompts } = G;
  const prompt = (t, fn, s) => {
    prompts.push({ k: 'E', t, s });
    G.use = fn;
  };
  if (S.map) return;
  // An escape always remains available, even if the siege starts underground.
  if (close(P.p, points.exit, 2.6)) return prompt(points.exit.label, () => passage(G, true));
  if (S.night || S.church || !S.home || S.done) return;
  // The freed crew runs a way home after the boss fight.
  if (S.district.vault && inCrypt(P.p) && P.p.z < -130 && Math.abs(P.p.x - 24) < 3) {
    return prompt('Take the service tunnel to Saint 09', () => {
      passage(G, true);
      P.p.set(0, 0, 74);
      G.yaw = P.yaw = Math.PI;
      G.applyLight(1);
    });
  }
  if (close(P.p, { x: 18, y: 4.7, z: 15 }, 2.15) && S.wardDay !== S.nights) {
    return prompt(
      'Take serum',
      () => {
        if (S.wardDay === S.nights) return;
        S.wardDay = S.nights;
        infect(G, -35);
        P.hp = Math.min(P.max, P.hp + 30);
        G.a.play('heal');
        G.ui.toast('Triage · −35 corruption');
      },
      'Once per day · −35 corruption / +30 HP'
    );
  }
  for (const [id, q] of Object.entries(points)) {
    if (id === 'exit' || S.district[id] || !close(P.p, q, 2.45)) continue;
    if (nextSite(S) !== id) {
      prompts.push({ k: 'M', t: contract(S) });
      return;
    }
    if (id === 'rescue' && G.districtRun.signal > 0) return;
    prompt(
      q.label,
      () => (id === 'vault' ? passage(G, false) : G.co?.guest ? G.co.send({ t: 'site', id }) : takeSite(G, id)),
      id === 'vault' ? 'Optional boss · bring silver' : 'Night service'
    );
    return;
  }
}
// The host owns encounters. Site progress and upgrades travel in world deltas.
// Corruption, serum use and specializations belong to the individual hunter.
function encounters(G, dt) {
  const { S, P, foes, districtRun: r } = G;
  if (S.map || G.co?.guest || !S.home || S.church || S.night || G.boss) return;
  const hunters = [P, ...(G.co?.mates || [])].filter((a) => !a.dead && !a.down);
  if (r.signal > 0 && !S.district.rescue && hunters.some((a) => close(a.p, points.rescue, 9))) {
    r.signal = Math.max(0, r.signal - dt);
    if (!r.signal) rescue(G);
  }
  if (!S.district.vault && S.district.rescue && hunters.some((a) => inCrypt(a.p))) {
    let b = foes.find((e) => e.k === 'precentor' && !e.dead);
    if (!b) {
      b = G.addFoe('precentor', 24, -129, { hunt: 1, hpx: 1 + 0.4 * (hunters.length - 1) });
      G.cue('boss_precentor', b.p);
      G.a.play('roar', b.p);
      G.ui.news('The Precentor');
    }
    if (!b.phase && b.hp < b.maxHp * 0.5) {
      G.g.shockwave(b.p, 0xff3520);
      b.phase = 1;
      G.a.play('bell', b.p);
      G.ui.news('The choir awakens');
      for (const x of [20, 28]) G.addFoe('chorister', x, -108, { hunt: 1 });
    }
  }
  if (!r.ward && hunters.some((a) => a.p.y > 4 && dist2(a.p, points.relay) < 16)) {
    r.ward = true;
    const e = G.addFoe('gargoyle', 43, 28, { hunt: 1 });
    e.p.y = e.home.y = 4.8;
    G.a.play('growl', e.p);
  }
  if (S.district.relay && !S.district.rescue && !r.radio && hunters.some((a) => dist2(a.p, points.rescue) < 15)) {
    r.radio = true;
    for (const z of [-3, 1]) G.addFoe('chorister', 94, z, { hunt: 1 });
  }
  r.pack = Math.max(0, r.pack - dt);
  if (
    !r.pack &&
    S.gen &&
    G.director.noiseLevel > 0.78 &&
    !G.atHome() &&
    !inCrypt(P.p) &&
    Math.abs(P.p.x) < 55 &&
    Math.abs(P.p.z) < 60 &&
    P.p.y < 1
  ) {
    // Pick an open approach on an intersecting street, away from all players.
    const route = [
      [0, 34],
      [0, -38],
      [43, 0],
      [-43, 0],
      [0, 0]
    ].find(([x, z]) => {
      const q = { x, z };
      return dist2(P.p, q) < 42 && hunters.every((a) => dist2(a.p, q) > 16);
    });
    if (route) {
      r.pack = 95;
      for (const dx of [-1, 1]) G.addFoe('chorister', route[0] + dx, route[1], { hunt: 1 });
      G.ui.toast('Gunfire drew a hunting pack');
      G.a.play('growl', V(route[0], 1, route[1]));
    }
  }
}
export function districtTick(G, dt) {
  if (G.S.house) return;
  const { P, S, W, districtRun: r } = G;
  lights(G);
  if (S.done) return;
  if (S.night) r.signal = 0;
  encounters(G, dt);
  if (P.dead || P.down) return;
  const p = P.p,
    n = stage(S);
  r.delay -= dt;
  const wet = S.map ? W.wet(p) : p.x > 60.5 && p.x < 134 && Math.abs(p.z) < 7.8 && p.y < 0.21;
  r.wet -= dt;
  if (wet && P.sp > 1 && r.wet <= 0) {
    r.wet = 0.38;
    W.flood.material.uniforms.foot.value.copy(p);
    G.a.play('wade', p);
    if (P.sp > 4) G.noise(5);
  } else if (!wet || r.wet < -0.8) W.flood.material.uniforms.foot.value.y = -5;
  const uv =
    n >= 2 &&
    W.slots.some((s) => s.k === 'uv' && s.lvl && s.L.on && Math.abs(p.x - s.x) < 5.5 && p.z < s.z && p.z > s.z - 11);
  if (uv) {
    r.delay = 3;
    r.uv -= dt;
    if (r.uv <= 0) {
      r.uv = 1;
      G.ui.toast('UV burn · leave the beam');
      G.hurtP(n === 4 ? 12 : n === 3 ? 8 : 4, null, true);
    }
  } else {
    r.uv = 0;
    if (n >= 2 && r.delay <= 0 && !hungry(S)) P.hp = Math.min(P.max, P.hp + dt * (n >= 3 ? 2.6 : 1.3));
  }
  if (n >= 3) {
    const was = S.hunger || 0;
    S.hunger = Math.min(100, was + HUNGER.rate * dt);
    if (was < HUNGER.slow && S.hunger >= HUNGER.slow) G.ui.toast('Hungry · healing and stamina slow until you feed');
    if (was < 100 && S.hunger >= 100) G.ui.toast('Starving · finish a vampire, or suppress the blood');
    // starving wears you down to a third, never to death
    if (S.hunger >= 100 && P.hp > P.max * 0.34) P.hp = Math.max(P.max * 0.34, P.hp - 1.2 * dt);
  }
  greet(G, n);
}
// Saint 09 looks at your eyes first. One greeting for each day and each change.
const GREET = [
  [['INES', 'Still warm. Good. Sit down, there is tea, and nobody here is going to count your teeth.'], ['INES', 'You could have taken the easy way. Everyone in here knows you did not.']],
  [['INES', 'Your eyes caught the lamp just now. Do not tell the others. Do not make it worse.']],
  [['INES', 'Stay on the left of the lights, please. I know what they do to you.'], ['INES', 'There is cloth and spirits in the stash. That is not a hint. Yes, it is.']],
  [['INES', 'That is close enough. Your bed is by the gate now. The infirmary stays locked.'], ['INES', 'They sleep in shifts when you are home. I told them it is for the horde.']],
  [['INES', 'I can hear every dead thing in the street go quiet when you come home. I will keep the lamps on. Forgive me.']]
];
function greet(G, n) {
  const { S } = G,
    key = (S.nights || 0) + ':' + n;
  if (S.map || S.night || !S.gen || S.greet === key || !G.atHome() || (!n && !S.nights)) return;
  // people notice a change at once, and good news only once
  const first = !S.greet || S.greet.split(':')[1] !== String(n);
  S.greet = key;
  const L = GREET[n];
  if (first || n >= 2) G.ui.say(...L[first ? 0 : L.length - 1]);
}

export function construction(G, key) {
  const plan = facilities[key];
  if (!plan || G.co?.guest || G.S.night || !G.atHome() || !G.S.gen || G.S.district[key] || !G.can(plan[2]))
    return false;
  G.pay(plan[2]);
  G.S.district[key] = true;
  lights(G);
  G.a.play('hammer', G.P.p);
  G.ui.toast(plan[0] + ' online');
  return true;
}
export function renderDistrict(G, refresh) {
  const { S } = G,
    D = S.district;
  const box = document.getElementById('district');
  box.replaceChildren();
  const title = (text, detail) => {
    const h = document.createElement('h3'),
      p = document.createElement('p');
    h.textContent = text;
    p.textContent = detail;
    box.append(h, p);
  };
  const option = (name, detail, label, ok, act) => {
    const row = document.createElement('div'),
      b = document.createElement('button'),
      body = document.createElement('div'),
      info = document.createElement('small');
    row.className = 'rec';
    b.className = 'btn';
    b.textContent = label;
    b.disabled = !ok;
    body.textContent = name;
    info.textContent = detail;
    body.append(info);
    b.onclick = () => {
      act();
      refresh();
    };
    row.append(body, b);
    box.append(row);
  };
  title(
    'Corruption · ' + bloodLabel(S),
    effect(stage(S)) + (stage(S) >= 3 ? ` Hunger ${Math.floor(S.hunger || 0)}%.` : '') + ' Stages change at 25, 50 and 75%.'
  );
  option(
    'Embrace · +25%',
    S.samples + ' / 4 blood samples from kills. ' + foretell(S, 25),
    'Drink',
    S.samples >= 4 && S.corruption < 100,
    () => {
      if (S.samples >= 4 && S.corruption < 100) {
        S.samples -= 4;
        infect(G, 25);
      }
    }
  );
  const cure = D.clinic ? { cloth: 1 } : { cloth: 1, alcohol: 1 };
  option(
    'Suppress · −30%',
    (D.clinic ? '1 cloth' : '1 cloth + 1 spirits') + '. ' + foretell(S, -30),
    'Treat',
    S.corruption > 0 && G.can(cure),
    () => {
      if (S.corruption > 0 && G.can(cure)) {
        G.pay(cure);
        infect(G, -30);
      }
    }
  );
  if (stage(S) === 3 && !S.ascended)
    option(
      'Ascend',
      `At 100%, with 8 samples and one night survived. ${S.samples} / 8. ${effect(4)} Suppress at any time to come back.`,
      'Ascend',
      S.corruption >= 100 && S.samples >= 8 && S.nights > 0,
      () => {
        if (S.corruption < 100 || S.samples < 8 || !S.nights || S.ascended) return;
        S.samples -= 8;
        S.ascended = true;
        S.hunger = 0;
        infect(G, 0);
        bloodSkin(G.P.c, 4);
        G.ui.news(bloodLabel(S));
        G.a.play('growl', G.P.p);
      }
    );
  title('Specialization', S.path ? 'Active for this run.' : 'Choose one for 1 skill point this run.');
  for (const [id, name, desc] of paths[S.who] || paths.hunter) {
    if (!S.path || S.path === id)
      option(name, desc, S.path ? 'Active' : '1 SP', !S.path && S.pts >= 1, () => {
        if (S.pts >= 1 && !S.path) {
          S.pts--;
          S.path = id;
          G.a.play('quest');
        }
      });
  }
  title(
    'Saint 09',
    G.co?.guest
      ? 'The host manages construction.'
      : !G.atHome() || !S.gen || S.night
        ? 'Build at the powered safehouse by day.'
        : 'New facilities serve the whole crew.'
  );
  for (const [key, [name, desc, c]] of Object.entries(facilities)) {
    const materials = Object.entries(c)
      .map(([k, n]) => G.have(k) + '/' + n + ' ' + (k === 'alcohol' ? 'spirits' : k === 'wood' ? 'timber' : k))
      .join(' · ');
    option(
      name,
      desc + (D[key] ? '' : ' ' + materials),
      D[key] ? 'Built' : 'Build',
      !D[key] && !G.co?.guest && G.atHome() && S.gen && !S.night && G.can(c),
      () => construction(G, key)
    );
  }
  title('Night service', contract(S) + (D.rescue ? ' Two new crew supply 3 scrap and 2 cloth per dawn.' : ''));
}
