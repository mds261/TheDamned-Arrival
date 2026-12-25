// Keep each mode independent and read the original single-slot format in place.
const slots = { story: 'damnedStory', hold: 'damnedHold' };
const memory = new Map();

export function read(key) {
  if (memory.has(key)) return memory.get(key);
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

export function write(key, value) {
  // The live inventory, skill tree and magazines keep changing after a save.
  memory.set(key, structuredClone(value));
  try {
    if (value == null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function checkpoint(mode) {
  const data = read(slots[mode]) || read('damnedSave');
  if (!data?.S || (data.S.mode || 'story') !== mode) return null;
  if (!Array.isArray(data.pos) || data.pos.length !== 3 || !data.pos.every(Number.isFinite)) return null;
  if (!Number.isFinite(data.yaw)) return null;
  return data;
}

export function storeCheckpoint(mode, data) {
  const saved = write(slots[mode], data);
  const legacy = read('damnedSave');
  if (saved && legacy?.S && (legacy.S.mode || 'story') === mode) write('damnedSave', null);
  return saved;
}
