export const ITEMS = {
  wood: ['Timber', 8, 'M3 17l12-12 4 4L7 21z'], scrap: ['Scrap', 12, 'M4 8l8-4 8 4-2 9-6 4-7-4z'], cloth: ['Cloth', 8, 'M5 5h14l-2 5 2 4-3 5H7l-3-6 2-4z'], alcohol: ['Spirits', 4, 'M10 3h4v5l3 4v9H7v-9l3-4z'], powder: ['Powder', 8, 'M6 9h12l2 11H4zM9 4h6v4H9z'], silver: ['Silver', 4, 'M12 3l7 7-7 11-7-11z'],
  fuel: ['Fuel', 2, 'M5 6h9l5 4v11H5zM8 3h5v2H8z'], parts: ['Machine parts', 4, 'M12 3l2 3 4-1 0 4 3 3-3 2 0 4-4-1-2 4-2-4-4 1 0-4-3-2 3-3 0-4 4 1z'], shells: ['Shells', 12, 'M7 9h4v10H7zM13 9h4v10h-4zM7 5h4v3H7zM13 5h4v3h-4z'], rounds: ['Rifle rounds', 40, 'M6 10l2-5 2 5v10H6zM14 10l2-5 2 5v10h-4z'], medkit: ['Field dressing', 3, 'M9 4h6v5h5v6h-5v5H9v-5H4V9h5z'], purge: ['Purge charge', 3, 'M12 7a7 7 0 110 14 7 7 0 010-14zM11 2h2v4h-2z'],
  bolts: ['Bolts', 10, 'M4 20L17 7l-2-2 6-2-2 6-2-2L4 20zM4 20l1-5 4 4z'], bottle: ['Fire bottle', 3, 'M10 2h4v5l3 4v11H7V11l3-4zM11 0h2v2h-2z']
};
export const RECIPES = [['shells', 4, { scrap: 1, powder: 1 }], ['rounds', 12, { scrap: 1, powder: 1 }], ['medkit', 1, { cloth: 2, alcohol: 1 }], ['purge', 1, { alcohol: 1, powder: 2, silver: 1 }], ['bottle', 1, { alcohol: 1, cloth: 1 }], ['bolts', 4, { wood: 1, scrap: 1 }]];
export const UPGRADES = { axe1: ['Honed axes', 'Axe damage +25%', { scrap: 6, parts: 1 }], axe2: ['Weighted axes', 'Axe damage +25%, and heavy blows stagger faster', { scrap: 10, parts: 2, silver: 1 }, 'axe1'], choke: ['Shotgun choke', 'Tighter spread, damage +20%', { scrap: 5, parts: 2 }], coat: ['Plated coat', 'Damage taken -20%', { cloth: 6, scrap: 6 }], bag: ['Bigger satchel', 'Four more satchel slots', { cloth: 6, scrap: 2 }],
  barbs: ['Barbed bolts', 'Crossbow damage +50%, and bolts keep the wound open', { scrap: 6, parts: 1, silver: 1 }], flask: ['Thick glass', 'Fire bottles burn wider and longer', { cloth: 3, scrap: 4, parts: 1 }], axe3: ['Silvered edge', 'Blades sear vampires with violet fire', { silver: 4, parts: 2, scrap: 6 }, 'axe2'] };
export const SKILLS = { steady: ['Ranger', 'Steady hands', 'Firearm damage +20%'], deadeye: ['Ranger', 'Dead eye', 'Headshots break poise'], quick: ['Ranger', 'Quick loader', 'Reload 40% faster'], forage: ['Ranger', 'Scavenger', 'The dead drop ammunition twice as often'], edge: ['Berserker', 'Bloody edge', 'Axe damage +20%'], feast: ['Berserker', 'Grim resolve', 'Finishers restore 25 health'], lungs: ['Berserker', 'Iron lungs', 'Stamina +40%'], mist: ['Berserker', 'Red mist', 'Fury builds 50% faster'], soft: ['Shade', 'Soft step', 'You make half the noise'], ghost: ['Shade', 'Ghost', 'Enemies notice you 35% slower'], reaper: ['Shade', 'Reaper', 'Longer reach for leaping and silent kills'], hawk: ['Shade', 'Night eyes', 'Hunter sense lasts twice as long'] };
export const LOOT = { army: { shells: [2, 4, 3], rounds: [6, 14, 2], powder: [1, 3, 3], parts: [1, 1, 2], scrap: [2, 3, 2] }, street: { cloth: [1, 3, 3], alcohol: [1, 1, 2], scrap: [1, 3, 3], shells: [1, 2, 2], wood: [2, 3, 2] }, med: { medkit: [1, 1, 2], cloth: [2, 3, 3], alcohol: [1, 2, 3], silver: [1, 1, 2] }, fuel: { fuel: [1, 1, 2], parts: [1, 2, 3], scrap: [2, 4, 3] }, garden: { wood: [2, 4, 3], silver: [1, 2, 3], powder: [1, 2, 2], cloth: [1, 2, 1] }, yard: { wood: [2, 4, 3], shells: [1, 3, 2], parts: [1, 2, 2], scrap: [2, 3, 2] }, metro: { rounds: [10, 18, 3], parts: [1, 2, 2], silver: [1, 2, 2], powder: [2, 3, 2] }, church: { shells: [3, 5, 3], rounds: [10, 18, 3], medkit: [1, 1, 2], powder: [2, 3, 1] } };
export const FORCED = { fuel: [{ fuel: 1 }, { fuel: 1, parts: 1 }, { parts: 1 }], army: [{ shells: 2 }, { parts: 1 }, { powder: 2 }, { parts: 1 }, { parts: 1 }, {}, {}, { parts: 1 }], church: [{ purge: 2 }, { purge: 1, shells: 4 }, { purge: 2 }, { medkit: 1 }], garden: [{ silver: 2 }, { silver: 1 }], metro: [{ silver: 1 }, { rounds: 10 }] };
export const FOES = {
  thrall: { name: 'Thrall', hp: 62, sp: 2.7, dmg: 11, poise: 26, reach: 1.75, xp: 18, atk: ['clawR', 'clawL'], cd: 1.35, r: .36 }, ripper: { name: 'Ripper', hp: 135, sp: 5.1, dmg: 18, poise: 60, reach: 1.9, xp: 40, atk: ['clawR', 'lunge', 'clawL'], cd: 1.05, r: .46, scale: 1.06 }, stalker: { name: 'Stalker', hp: 92, sp: 5.7, dmg: 14, poise: 30, reach: 1.9, xp: 45, atk: ['clawL', 'clawR'], cd: 1, r: .38 }, screamer: { name: 'Screamer', hp: 80, sp: 3.4, dmg: 8, poise: 35, reach: 1.8, xp: 55, atk: ['clawR'], cd: 1.4, r: .38, scale: 1.08 }, knight: { name: 'Dread Knight', hp: 430, sp: 2.5, dmg: 31, poise: 130, reach: 2.7, xp: 130, atk: ['sweep', 'sweepL'], cd: 1.5, r: .6, scale: 1.2, armor: 1 }, warlord: { name: 'The Warlord', title: 'He was under the altar before there was an altar.', hp: 4600, sp: 3.4, dmg: 36, poise: 420, reach: 5.2, xp: 900, atk: ['sweep', 'sweepL', 'slam'], cd: 1.7, r: 1.4, scale: 2.35, armor: 1, boss: 1 },
  spitter: { name: 'Spitter', hp: 105, sp: 3, dmg: 15, poise: 34, reach: 1.8, xp: 60, atk: ['clawR'], cd: 2.4, r: .42 }, brute: { name: 'Brute', hp: 640, sp: 2.7, dmg: 34, poise: 180, reach: 2.4, xp: 160, atk: ['sweep', 'sweepL'], cd: 1.7, r: .72, heavy: 1 },
  husk: { name: 'Husk', hp: 42, sp: 2.3, dmg: 6, poise: 20, reach: 1.5, xp: 4, atk: ['clawR'], cd: 2, r: .35 },
  hangman: { name: 'The Hangman', model: 'brute', title: 'He was the jailer here. He still is.', hp: 3200, sp: 3.1, dmg: 32, poise: 260, reach: 3, xp: 500, atk: ['sweep', 'sweepL', 'slam'], cd: 1.6, r: .9, scale: 1.34, heavy: 1, boss: 1 },
  matriarch: { name: 'The Matriarch', model: 'matron', title: 'She kept the last train waiting.', hp: 2600, sp: 4.1, dmg: 24, poise: 230, reach: 2.5, xp: 500, atk: ['clawR', 'clawL', 'lunge'], cd: 1.3, r: .55, scale: 1.22, heavy: 1, boss: 1 },
  chorister: { name: 'Chorister', model: 'ripper', hp: 92, sp: 5.6, dmg: 12, poise: 31, reach: 1.85, xp: 28, atk: ['clawL', 'lunge'], cd: 1.25, r: .41 },
  gargoyle: { name: 'Roof hunter', model: 'stalker', hp: 210, sp: 5.1, dmg: 20, poise: 65, reach: 2, xp: 82, atk: ['clawR','clawL'], cd: 1.4, r: .47, scale: 1.24 },
  precentor: { name: 'The Precentor', model: 'warlord', hp: 2100, sp: 3.6, dmg: 27, poise: 235, reach: 3.5, xp: 540, atk: ['sweep','slam','sweepL'], cd: 1.65, r: .94, scale: 1.65, armor: 1, boss: 1 },
  // the harbour
  drowned: { name: 'Drowned', model: 'thrall', hp: 80, sp: 2.5, dmg: 13, poise: 34, reach: 1.8, xp: 22, atk: ['clawR', 'clawL'], cd: 1.5, r: .38, scale: 1.04, tint: 0x6f9a94, iris: 0x7dffd0 },
  skitter: { name: 'Skitter', model: 'stalker', hp: 34, sp: 5.9, dmg: 7, poise: 10, reach: 1.4, xp: 14, atk: ['clawR', 'clawL'], cd: 1, r: .28, scale: .64, tint: 0xb9a08c, iris: 0xffb020 },
  snuffer: { name: 'Snuffer', model: 'matron', hp: 330, sp: 2.9, dmg: 20, poise: 110, reach: 2.1, xp: 110, atk: ['clawR', 'clawL'], cd: 1.5, r: .44, scale: 1.08, tint: 0x3a3f4a, iris: 0xe8f4ff },
  ferryman: { name: 'The Ferryman', model: 'warlord', title: 'One fare. Nobody rides back.', hp: 3400, sp: 3.2, dmg: 30, poise: 270, reach: 3.4, xp: 600, atk: ['sweep', 'slam', 'sweepL'], cd: 1.6, r: .9, scale: 1.42, heavy: 1, boss: 1, tint: 0x5f8a78, iris: 0x8affc0, ember: 0x1fd08a }
};
export const BUILD = { spikes: ['Spike trap', { wood: 4, scrap: 3 }, 'Cuts and slows anything that crosses it'], sentry: ['Sentry gun', { parts: 3, scrap: 5 }, 'Fires on its own. Needs the generator'], uv: ['Violet lamp', { parts: 2, silver: 1, scrap: 2 }, 'Burns vampires in its beam. Needs the generator'] };
export const SPAWNS = [['thrall', -139, -2, 0, 1], ['thrall', -111, -.4, 0, 1], ['thrall', -93, 2, 0], ['thrall', -91, 0, 0, 1], ['thrall', -73, 3, 0], ['thrall', 2, -20, 0], ['thrall', -3, 3, 0, 1], ['thrall', 6, 22, 0], ['thrall', -34, 3, 0], ['thrall', 32, 0, 0], ['ripper', 2, -36, 0], ['thrall', -4, -60, 0], ['thrall', -30, 26, 0], ['thrall', -44, 21, 0, 1], ['thrall', -52, 36, 0], ['ripper', -38, 37, 0], ['thrall', 38, 21, 0], ['thrall', 45, 28, 0], ['thrall', 31, 27, 0], ['screamer', 50, 24, 1], ['thrall', 14, 23.7, 0], ['thrall', 20, 18.8, 0],
  ['thrall', -40, -31, 0, 1], ['thrall', -33, -35, 0, 1], ['thrall', -29, -45, 0, 1], ['thrall', -40, -39, 0, 1], ['thrall', -31, -28, 0, 1], ['thrall', -37, -52, 0], ['ripper', -34, -47, 0], ['stalker', 33, -30, 0], ['thrall', 28, -44, 0], ['thrall', 42, -36, 0], ['stalker', 46, -52, 1], ['stalker', 25, -58, 1], ['thrall', 71, -3, 0, 1], ['thrall', 85, -2, 0, 1], ['ripper', 95, -2, 0], ['thrall', 109, -2.4, 0, 1], ['thrall', 116, 0, 0, 1], ['stalker', 121, -3, 0], ['ripper', 112, .6, 1], ['knight', 0, -79, 1], ['thrall', -13, -84, 1], ['thrall', 12, -78, 1], ['ripper', 18, -84, 2], ['knight', -34, 4, 2], ['ripper', 6, 10, 2],
  ['spitter', 48, 20, 1], ['spitter', 38, -44, 1], ['spitter', -6, -70, 1], ['spitter', -40, 33, 1], ['brute', 24, 2, 2], ['spitter', 100, -2.6, 1], ['brute', 3, -48, 2], ['spitter', -20, -4, 2], ['brute', -98, 0, 2], ['spitter', -118, 3, 2], ['thrall', -84, 66, 0, 1], ['thrall', -96, 74, 0], ['ripper', -94, 90, 1], ['thrall', -88, 121, 0, 1], ['thrall', -76, 126, 0], ['thrall', 81, 66, 0], ['screamer', 91, 88, 1], ['thrall', 85, 124, 0, 1], ['ripper', 0, 127, 1], ['thrall', 45, 112, 0]];
export const NIGHTS = [
  { thrall: 15, ripper: 2, screamer: 1 },
  { thrall: 16, ripper: 5, stalker: 3, screamer: 2, spitter: 2, knight: 1 },
  { thrall: 17, ripper: 7, stalker: 4, screamer: 2, spitter: 3, brute: 2, knight: 2 }
];
export const nightWave = n => { if (n < 3) return NIGHTS[n]; const k = n - 2; return { thrall: 18 + k * 3, ripper: 8 + k * 2, stalker: 4 + k * 2, screamer: 2 + k, spitter: 3 + k, brute: 2 + k, knight: 2 + k }; };
// Firearms. `hold` is where each one rides on the hero's back.
export const GUNS = {
  shotgun: { name: 'Pump shotgun', ammo: 'shells', mag: 6, rate: .82, load: .42, one: 1, noise: 34, x: 9, hold: { u: .11, v: -.17, lift: .052, a: -.44 } },
  carbine: { name: 'Carbine', ammo: 'rounds', mag: 20, rate: .15, load: 1.4, noise: 28, x: 3, auto: 1, hold: { u: -.035, v: -.24, lift: .056, a: -.44 } },
  crossbow: { name: 'Crossbow', ammo: 'bolts', mag: 1, rate: .25, load: 1.05, noise: 3, x: 1, hold: { u: .0, v: -.6, lift: .104, a: 3.0, flat: 1, tip: .1 } },
  // power-up weapons: no ammunition, only time
  minigun: { name: 'Minigun', rate: .062, noise: 34, x: 13, auto: 1, power: 1 },
  flamer: { name: 'Flamethrower', rate: .08, noise: 16, x: 18, auto: 1, power: 1 },
  lance: { name: 'Storm lance', rate: .46, noise: 30, x: 4, auto: 1, power: 1 }
};
// What the vampires of survival drop. `t` seconds, `w` how often, `gun` only for whoever takes it; the rest is shared.
export const POWERS = {
  minigun: { name: 'Minigun', t: 20, w: 3, c: 0xffa23a, gun: 1, d: 'Hold fire. It never runs dry', i: 'M2 9h11v2H2zM2 13h11v2H2zM13 7h4v10h-4zM18 10h4v8h-4z' },
  flamer: { name: 'Flamethrower', t: 20, w: 3, c: 0xff5a26, gun: 1, d: 'Get close and hold fire', i: 'M12 1c1 6 7 7 7 13a7 7 0 0 1-14 0c0-3 2-4 2-8 2 1 3 3 3 5 2-3 3-6 2-10z' },
  speed: { name: 'Quicksilver', t: 25, w: 3, c: 0x5ad8ff, d: 'Everyone moves and reloads faster', i: 'M2 5h4l7 7-7 7H2l7-7zM11 5h4l7 7-7 7h-4l7-7z' },
  might: { name: 'Silver edge', t: 25, w: 3, c: 0xe8eef6, d: 'Everyone deals double damage', i: 'M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3z' },
  supplies: { name: 'Supply drop', t: 0, w: 4, c: 0x7be08a, d: 'Ammunition, a dressing and something to throw', i: 'M3 9h18v12H3zM2 4h20v4H2zM10 11h4v4h-4z' },
  heart: { name: 'Second heart', t: 15, w: 2, c: 0xff5a78, d: 'Everyone healed and half as easy to hurt', i: 'M12 21C5 15 2 12 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 13z' },
  mend: { name: 'Mended wire', t: 0, w: 3, c: 0xc9a06a, d: 'Every fence and the generator repaired', i: 'M4 3h11l4 4-4 3h-2v12H9V10H4z' },
  // only ever comes up in the harbour's net
  lance: { name: 'Storm lance', t: 28, w: 0, c: 0x8ad4ff, gun: 1, d: 'Lightning that jumps from one to the next', i: 'M13 1 4 14h6l-2 9 10-13h-6z' },
  daybreak: { name: 'Daybreak', t: 0, w: 2, c: 0xffd45a, d: 'Sunlight burns every vampire around you', i: 'M12 7a5 5 0 1 0 .01 0zM11 1h2v4h-2zM11 19h2v4h-2zM1 11h4v2H1zM19 11h4v2h-4z' }
};
// never the same one twice running, and no repairs when nothing is broken
export function pickPower(r, last, hurt) {
  const L = Object.keys(POWERS).filter((k) => k !== last && (k !== 'mend' || hurt)),
    all = L.reduce((n, k) => n + POWERS[k].w, 0);
  let q = r * all;
  for (const k of L) if ((q -= POWERS[k].w) < 0) return k;
  return L[L.length - 1];
}
// survival: how many of the field walk in with the wave
export const fieldCrowd = (nights, mates = 0) => Math.min(240, Math.round(Math.min(150, 30 + nights * 12) * (1 + mates * .55)));
export const DIFFICULTY = { story: ['Story', .55, .8], hunter: ['Hunter', 1, 1], damned: ['Damned', 1.4, 1.2] };
