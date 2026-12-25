# The Damned - Arrival

Browser survival-horror game. Cross a quarantined city, scavenge by day, and hold a fenced compound until dawn.

[Play in your browser](https://mds261.github.io/TheDamned-Arrival/) on a desktop with WebGL 2, keyboard and mouse. Reload the page after a new build has deployed. No installation is required.

Story and Hold the Line have separate checkpoints in your current browser. Use Continue for the story or choose Hold the Line to resume a siege. The game also reads older single-slot saves. Saves stay on the current site and browser profile.

## In the field

- Open the map with M or J. Click an open street to mark it. The compass follows your waypoint until you reach it or clear it.
- During a siege the small map faces north. Red dots show enemies at the wire. Damaged fences turn amber, then red. A cross marks a breach. The gold square is your generator.
- Interrupt a Screamer by landing a hit while its call meter fills. At night a successful call speeds up nearby enemies for five seconds.
- Click inventory stacks in the safehouse to move them into storage. Click stored supplies to take them out. Crafting there draws from storage first.
- Use the settings menu to adjust brightness, camera motion and lightning.

## Run locally

The playable bundle is already in `game/dist/game.js`. From the repository root:

```sh
cd game
node serve.mjs
```

Then open `http://127.0.0.1:8137/`. On Windows you can also double-click `Play.cmd` in the repository root.

Rebuild only after changing files in `game/src`:

```sh
cd game
npm install
npm run build
npm test
```

If `npm install` fails because npm itself is broken, fetch the build tools with Node and rebuild:

```sh
cd game
node get-deps.mjs
node node_modules/esbuild/bin/esbuild src/main.js --bundle --minify --format=iife --outfile=dist/game.js
node serve.mjs
```

The game can also be opened from `index.html`, but a local server is recommended so the HDRI lighting and photo-scanned materials can load.

## Visual pipeline

- Three.js renderer with rain, wet-ground reflections, bloom, contact shading, and film grading
- Poly Haven HDRIs for dusk, night, and dawn lighting
- Poly Haven CC0 PBR materials for brick, stone, plaster, concrete, asphalt, cobble, flagstone, wood, and metal
- Poly Haven CC0 1K props for barrels, crates, barriers, hydrants, and street clutter
- Procedural fallback materials if those files cannot be fetched

Quality can be changed in Settings. Changing quality reloads from the last checkpoint.

## Controls

| Action | Key |
| --- | --- |
| Move, sprint, crouch | W A S D, Shift, C |
| Look, aim, fire | Mouse, right click, left click while aiming |
| Axe attack, heavy attack | Left click, V or hold left click |
| Dodge, parry | Space, Q |
| Silent kill, leap kill, finisher | F |
| Reload, switch gun | R, 1 and 2 or mouse wheel |
| Search, talk, climb, revive | E |
| Build, brace or repair | Hold B |
| Throw a purge charge, use a dressing | G, H |
| Satchel, crafting and skills | Tab or I |
| Map and field journal | M or J |
| Hunter sense, flashlight, ally orders | X, T, Z |
| Pause and settings | P or Esc |

See `GAME_DESCRIPTION.md` for the story, art direction, and Nightfall systems.
