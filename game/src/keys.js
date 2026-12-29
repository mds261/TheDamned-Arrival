// Which key does what. The game itself only knows the standard names below (such as 'KeyR' for reload);
// what the player really pressed is translated on the way in, and key names are translated on the way out.
const COMMON = [
  ['KeyW', 'Move forward'], ['KeyS', 'Move back'], ['KeyA', 'Move left'], ['KeyD', 'Move right'],
  ['ArrowUp', 'Look up', 1], ['ArrowDown', 'Look down', 1], ['ArrowLeft', 'Look left', 1], ['ArrowRight', 'Look right', 1],
  ['ShiftLeft', 'Sprint'], ['KeyC', 'Crouch'], ['Space', 'Dodge, climb over'],
  ['Attack', 'Attack, fire while aiming', 1], ['Aim', 'Aim gun, tap or hold', 1], ['KeyV', 'Heavy attack'],
  ['KeyQ', 'Parry'], ['KeyR', 'Reload'], ['Digit1', 'Shotgun'], ['Digit2', 'Carbine'], ['Digit3', 'Crossbow'],
  ['Digit4', 'Axes or cleaver'], ['Digit5', 'Purge charge or fire bottle'], ['KeyY', 'Fury, when the bar is full'],
  ['KeyF', 'Finish, silent kill, leap'], ['KeyE', 'Use, loot, revive'], ['KeyB', 'Build or repair, hold'],
  ['KeyG', 'Throw'], ['KeyH', 'Use dressing'], ['KeyX', 'Hunter sense'], ['KeyN', 'Blood gift, once Ascended'], ['KeyT', 'Flashlight'],
  ['Tab', 'Satchel, craft, skills'], ['KeyZ', 'Orders for your allies'], ['KeyM', 'Map and journal'], ['Chat', 'Chat in online games'], ['KeyP', 'Pause']
];
// second keys for the same action, given up when the action or the key is changed
const SPARE = { ShiftRight: 'ShiftLeft', KeyI: 'Tab', KeyJ: 'KeyM' },
  SPARE_MOUSE = { ArrowUp: 'KeyW', ArrowDown: 'KeyS', ArrowLeft: 'KeyA', ArrowRight: 'KeyD' },
  SPARE_KEYS = { NumpadEnter: 'Attack', Slash: 'Aim' };
// the names used in hints and prompts
const SAID = {
  SHIFT: 'ShiftLeft', SPACE: 'Space', TAB: 'Tab', J: 'KeyM', 1: 'Digit1', 2: 'Digit2', 3: 'Digit3', 4: 'Digit4', 5: 'Digit5',
  ...Object.fromEntries([...'CEFRQVBHGTZXYMPN'].map((c) => [c, 'Key' + c]))
};
const NAMES = {
  ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', ShiftLeft: 'Shift', ShiftRight: 'Right Shift', AltLeft: 'Alt', AltRight: 'Right Alt',
  Space: 'Space', CapsLock: 'Caps Lock', NumpadEnter: 'Numpad Enter', PageUp: 'Page Up', PageDown: 'Page Down',
  Slash: '/', Backslash: '\\', Comma: ',', Period: '.', Semicolon: ';', Quote: "'", BracketLeft: '[', BracketRight: ']', Minus: '-', Equal: '=', Backquote: '`'
};
let opt = {},
  layout = null,
  made = null,
  stamp = '';

export function useKeys(options) {
  opt = options;
  made = null;
  // letters as printed on this keyboard, where the browser can tell
  globalThis.navigator?.keyboard?.getLayoutMap?.().then((m) => (layout = m), () => {});
}
export const actions = () => COMMON.filter((a) => !a[2] || opt.noMouse);
const saved = () => (opt.keys && typeof opt.keys === 'object' ? opt.keys : {});
const standard = (id) => (id === 'Chat' ? (opt.noMouse ? 'KeyU' : 'Enter') : id === 'Attack' ? 'Enter' : id === 'Aim' ? 'KeyV' : id === 'KeyV' && opt.noMouse ? '' : id);

// { of: action -> key, by: key -> action }
function table() {
  const s = JSON.stringify([!!opt.noMouse, saved()]);
  if (made && s === stamp) return made;
  stamp = s;
  const of = {},
    by = {},
    mine = saved(),
    list = actions().map((a) => a[0]),
    put = (id, code) => {
      if (code && by[code]) code = '';
      of[id] = code;
      if (code) by[code] = id;
    };
  // the player's own choices come first
  for (const id of list) if (typeof mine[id] === 'string') put(id, mine[id]);
  for (const id of list) if (!(id in of)) put(id, standard(id));
  for (const [code, id] of Object.entries({ ...SPARE, ...(opt.noMouse ? SPARE_KEYS : SPARE_MOUSE) }))
    if (!by[code] && of[id] === standard(id)) by[code] = id;
  return (made = { of, by });
}
export const keyFor = (id) => table().of[id] || '';
export const translate = (code) => (code === 'Escape' ? code : table().by[code] || (/^Digit[67]$/.test(code) ? code : ''));

export function keyName(code) {
  if (!code) return 'Not set';
  if (NAMES[code]) return NAMES[code];
  const own = layout?.get(code);
  if (own && own.trim()) return own.toUpperCase();
  return code.replace(/^Key|^Digit/, '').replace(/^Numpad/, 'Numpad ');
}
export const nameOf = (id) => keyName(keyFor(id));
const join = (ids) => {
  const n = ids.map(nameOf);
  return n.join() === '↑,←,↓,→' ? 'Arrow keys' : n.join(' ');
};
// what to print for a name used in a hint, or null to leave it as it is
export function said(name) {
  const k = name.toUpperCase();
  if (k === 'W A S D') return join(['KeyW', 'KeyA', 'KeyS', 'KeyD']);
  if (opt.noMouse) {
    if (k === 'MOUSE') return join(['ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight']);
    if (k === 'LEFT CLICK') return nameOf('Attack');
    if (k === 'RIGHT CLICK') return nameOf('Aim');
    if (k === 'V' && !keyFor('KeyV')) return 'Hold ' + nameOf('Attack');
  }
  return SAID[k] ? nameOf(SAID[k]) : null;
}
export const noMouse = () => Boolean(opt.noMouse);

// Escape always pauses, browsers keep F keys, and Ctrl+W would close the game
export const refused = (code) => !code || code === 'Unidentified' || /^(Escape|F\d+|Control|Meta|OS|ContextMenu|PrintScreen)/.test(code);
// gives an action a key. If another action had it, the two swap, so nothing is lost. Returns that other action.
export function assign(id, code) {
  if (refused(code)) return null;
  const t = table(),
    old = t.of[id],
    other = actions().map((a) => a[0]).find((a) => a !== id && t.of[a] === code) || null;
  const mine = { ...saved() };
  // a choice kept for the other mouse setting gives way
  for (const k in mine) if (mine[k] === code) delete mine[k];
  mine[id] = code;
  if (other) mine[other] = old === code ? '' : old;
  opt.keys = mine;
  return other;
}
export function resetKeys() {
  delete opt.keys;
}
