export const WORLD_VERSION = 2;

export const EVENT_INFO = {
  blood_moon: { title: 'Blood moon', detail: 'The brood is faster and hits harder until the moon sets.', duration: 30 },
  blackout: { title: 'Blackout', detail: 'The safehouse lights are failing. Stay close to cover.', duration: 22 },
  cache: { title: 'Supply cache', detail: 'A survivor cache has been dropped nearby.', duration: 8 },
  nest: { title: 'Nest emergence', detail: 'A new brood nest is growing in the district.', duration: 8 }
};

export function makeWorld(seed = 1897) {
  return { version: WORLD_VERSION, seed, threat: 0, event: null, eventT: 0, cooldown: 35, log: [], nests: [] };
}

export function normalizeWorld(value, seed = 1897) {
  const base = makeWorld(seed);
  if (!value || typeof value !== 'object') return base;
  return {
    ...base,
    ...value,
    version: WORLD_VERSION,
    seed: Number.isFinite(value.seed) ? value.seed : base.seed,
    threat: Math.max(0, Math.min(1, Number(value.threat) || 0)),
    event: value.event && typeof value.event === 'object' ? value.event : null,
    eventT: Number.isFinite(value.eventT) ? value.eventT : 0,
    cooldown: Number.isFinite(value.cooldown) ? value.cooldown : base.cooldown,
    log: Array.isArray(value.log) ? value.log.slice(-30) : [],
    nests: Array.isArray(value.nests) ? value.nests : []
  };
}

export function logEvent(world, kind, title, detail) {
  const info = EVENT_INFO[kind] || { title: kind, detail: '' };
  const entry = { id: `${world.seed}-${world.log.length}`, kind, title: title || info.title, detail: detail || info.detail || '' };
  world.log.push(entry);
  if (world.log.length > 30) world.log.shift();
  return entry;
}
