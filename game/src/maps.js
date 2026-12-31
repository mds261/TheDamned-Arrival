// More than one map can live in the game. Each owns its scenery, lights, props and nests; only one is on stage.
import * as THREE from 'three';
import { U } from './gfx.js';
import { NestField } from './nests.js';
import { Breakables } from './breakables.js';
import { World } from './world.js';
import { Harbor } from './harbor.js';
import { House } from './house.js';

export const MAPS = {
  city: { name: 'Saint 09', c: '#e0a03a', tag: 'The first line', place: 'the safehouse', line: 'A fenced yard in the middle of a dead city. Fortify it, search the streets by day and trace the rooftop signal.', good: 'Close to supplies and crafting', bad: 'Nights never end' },
  harbor: {
    name: 'Blackwater Light',
    c: '#5fd6c0',
    tag: 'New map',
    place: 'the lighthouse',
    line: 'A drowned harbour under a lighthouse. Earn silver marks, open five districts, buy tonics and traps, and turn the great lamp on them.',
    good: 'There is a way out: the last boat',
    bad: 'The tide, and the Ferryman every fifth night'
  }
};
// the house is where the story opens; it is not a map to choose for survival
export const mapOf = (S) => (S?.house ? 'house' : S?.map === 'harbor' ? 'harbor' : 'city');

export const raise = (g, id) => new ({ harbor: Harbor, house: House }[id] || World)(g);

// whatever `f` puts on stage belongs to this world from now on
export function claim(g, W, f) {
  const kids = new Set(g.scene.children),
    lamps = new Set(g.emit);
  W.kids ||= new Set();
  W.lamps ||= new Set();
  f();
  for (const o of g.scene.children) if (!kids.has(o)) W.kids.add(o);
  for (const e of g.emit) if (!lamps.has(e)) W.lamps.add(e);
}
const zero = new THREE.Matrix4().makeScale(0, 0, 0);
function wipe(g) {
  for (let i = 0; i < g.dn; i++) g.dm.setMatrixAt(i, zero);
  g.dm.instanceMatrix.needsUpdate = true;
  g.grown = [];
}
export function rain(g, W) {
  g.rainU.uZ.value.forEach((v, i) => (W.roofs[i] ? v.set(...W.roofs[i]) : v.set(9e3, 9e3, 9e3, 9e3)));
}
export function changeMap(G, id) {
  const g = G.g,
    old = G.W;
  if (old.id === id) return;
  old.leave?.();
  G.props.reset();
  for (const s of old.slots) if (s.L) s.L.on = false;
  old.kit = { nests: G.nests, props: G.props };
  old.stage = { detail: g.detail, contact: U.uContact.value, marks: g.dm.instanceMatrix.array.slice(), tints: g.dm.instanceColor.array.slice() };
  for (const o of old.kids) g.scene.remove(o);
  g.emit = g.emit.filter((e) => !old.lamps.has(e));
  // the few real lights let go of the lamps that left, or they would stay behind with them
  for (const p of g.pool) if (p.e && old.lamps.has(p.e)) p.e = null;
  wipe(g);
  let W = G.worlds[id];
  if (!W) {
    W = G.worlds[id] = raise(g, id);
    claim(g, W, () => W.build(G.models));
    G.W = W;
    claim(g, W, () => {
      G.nests = new NestField(g, W, W.nestSites);
      G.props = new Breakables(G, W.places);
      G.slotMeshes();
      G.setStage();
    });
  } else {
    G.W = W;
    for (const o of W.kids) g.scene.add(o);
    g.emit.push(...W.lamps);
    g.detail = W.stage.detail;
    U.uContact.value = W.stage.contact;
    g.dm.instanceMatrix.array.set(W.stage.marks);
    g.dm.instanceColor.array.set(W.stage.tints);
    g.dm.instanceMatrix.needsUpdate = g.dm.instanceColor.needsUpdate = true;
    G.nests = W.kit.nests;
    G.props = W.kit.props;
  }
  W.enter?.();
  rain(g, W);
}
