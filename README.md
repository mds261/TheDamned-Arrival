# The Damned - Arrival

Browser survival-horror game. Cross a quarantined city, scavenge by day, and hold a fenced compound until dawn.

[Play in your browser](https://mds261.github.io/TheDamned-Arrival/) on a desktop with WebGL 2, using keyboard and mouse or a controller. Reload the page after a new build has deployed. No installation is required.

Hold the Line has two maps. Saint 09 is the fenced yard in the city. Blackwater Light is a harbour under a lighthouse: earn silver marks from kills, open five districts, buy tonics, traps and tempered guns, aim the lamp, mend its lens, take the Ferryman's coin on a fifth night and call the last boat. Both work alone or online, and each keeps its own checkpoint.

Story and Hold the Line have separate checkpoints in your current browser. Use Continue for the story or choose Hold the Line to resume a siege. The game also reads older single-slot saves. Saves stay on the current site and browser profile.

## Night service

One optional mission runs through Story, Hold the Line and online Hold the Line. During daylight, open the field journal with **M** and select **Mark on compass**. Look for the violet diamond. Progress carries over at the next checkpoint.

1. Climb the north ladder at Fuel to power the rooftop relay. The pharmacy roof across the planks has a serum station you can use once each day.
2. Find the radio on the left platform in the flooded metro. Keep a hunter within nine metres for twelve seconds. The rescued crew sends scrap and cloth to the stash at dawn.
3. Enter the red seal east of the cathedral doors. Listen for the bell when the Precentor loses half his health. Defeat him to strengthen the crew's weapons and unlock the tunnel home at the far end. You can always leave through the entrance.

| Quarantine bridge | Platform 04 |
| --- | --- |
| ![Bridge under the eclipse](game/assets/intel/bridge.jpg) | ![Flooded metro](game/assets/intel/metro.jpg) |
| **Saint 09** | **The Ossuary** |
| ![Safehouse towers](game/assets/intel/gate.jpg) | ![The Precentor](game/assets/intel/boss.jpg) |

Open the satchel with **Tab**. Each hunter can spend one skill point on a specialization for the run. Build an infirmary, foundry or nursery at the powered safehouse by day. In online play the host manages construction, and any hunter can activate the relay or hold the radio.

Vampire wounds raise corruption. Drink four blood samples to gain 25 points or treat yourself with cloth and spirits to lose 30. At 25 your senses last longer and stamina recovers faster. At 50 you heal between fights and powered UV beams burn you. At 75 your axes hit harder, UV damage doubles and the crew keeps its distance. The final account reflects your blood and the rescue.

## The story

It starts outside the city, at the gate of Harrow House. The manor has stood empty for years, and something has nested in it. Nothing attacks you there, but you are not alone. Take a light, search the rooms, burn a way up the stairs and find out what sleeps under the roof.

![Harrow House](game/assets/intel/house.jpg)

Then cross the bridge, light the safehouse, and survive three nights. Two hunters are trapped in the city, each held by something worse than a thrall: the Matriarch in the metro and the Hangman in the courtyard. Between the nights, talk to Ines, collect the three seals that open the cathedral, and read the papers people left behind. The altar offers a choice at the end. There are three endings, and one of them only appears if you have read every paper.

## In the field

- Choose Story, Hunter or Damned difficulty in Settings.
- Light blows, parries, close dodges, gun kills and finishers fill the Fury bar. Press Y when it is full to trigger Red Harvest, Last Train or Graveyard Shift, depending on your hunter.
- Spitters lob acid that pools on the ground. Brutes charge in a straight line and will go through a fence. Dodge a charge near a wall and they stun themselves.
- Stalkers strike and run for the dark, and click before they come back. Some thralls only play dead: a real body turns to ash. Dread Knights go for your lamps and guns. From the second day something may track you, and a gun pointed at it keeps it back.
- Each hunter has two workbench refits and can use one at a time.
- Hunger starts at 75% corruption. Finishers reduce it. Staying human makes dressings and allies stronger. At 100%, with 8 samples and one night survived, you can choose to Ascend. Leap is available immediately. Feed three times while Ascended to unlock Mist and six times in total to unlock Climb.
- Fire bottles burn a patch of ground. The crossbow is quiet and its bolts can be picked up again. Both are made in the satchel.

- Open the map with M or J. Click an open street to mark it. The compass follows your waypoint until you reach it or clear it.
- During a siege the small map faces north. Red dots show enemies at the wire. Damaged fences turn amber, then red. A cross marks a breach. The gold square is your generator.
- Interrupt a Screamer by landing a hit while its call meter fills. At night a successful call speeds up nearby enemies for five seconds.
- Click inventory stacks in the safehouse to move them into storage. Click stored supplies to take them out. Crafting there draws from storage first.
- The soundtrack follows what you are doing: quiet pieces while you explore, full tracks for fights, sieges and bosses. It was made for this game by the project owner.
- Use the settings menu to adjust brightness, music, voices, camera motion and lightning. You can also turn severed limbs off there.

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

- Sculpted characters with cloth, cape and finger bones and four levels of detail, built from a CC0 human body by the scripts in `game/tools/actors`. The three hunters are detailed models made for the game, fitted to the same skeleton by `game/tools/scans`
- The Vampire Lord has his own skeleton with four wings that beat, fold and let light through, built by `game/tools/lord`
- An abandoned manor with two floors generated by code: peeling wallpaper, broken windows, moonbeams, and the nest growing through it
- The three hunters have photo-based faces with painted brows, stubble and scars, hair cut from strands, blinking eyes, and their own way of walking. `hunters.mjs` and `face.py` in the same folder build them
- A gothic city generated by code: shopfronts, tenements, slate roofs, vehicles, statues, banners, stained glass and a silhouetted skyline
- Fog that thins with height, visible light cones, candle flames and stained-glass light on the cathedral floor
- Three.js renderer with rain, wet-ground reflections, bloom, contact shading, and film grading
- Skin that lets a little red light through, wet highlights, worn metal edges, dirt in the creases, and a moonlit rim on every figure
- Muscle, pore, cloth-fold and beaten-metal relief drawn on the graphics card at load (Medium and High)
- Lamps throw soft figure shadows on the ground, with short screen-space shadows where bodies touch things
- Severed limbs, blood on walls, spreading pools, bullet marks, shell casings, blade trails and a screen ripple from blasts
- Letterboxed scenes with background blur
- A score generated in the browser that moves between wandering, unease, fighting and bosses at the end of a bar
- Poly Haven HDRIs for dusk, night, and dawn lighting
- Poly Haven CC0 PBR materials for brick, stone, plaster, concrete, asphalt, cobble, flagstone, wood, and metal
- Poly Haven CC0 1K props for barrels, crates, barriers, hydrants, and street clutter
- Procedural fallback materials if those files cannot be fetched

Quality can be changed in Settings. Changing quality reloads from the last checkpoint.

For optional performance diagnostics, open the game with `?perf=1`. See [Measuring the opening](docs/PERFORMANCE.md) for the frame counter, startup timings and baseline runs.

## Controls

| Action | Key |
| --- | --- |
| Move, sprint, crouch | W A S D, Shift, C |
| Look, aim, fire | Mouse, right click, left click while aiming |
| Axe attack, heavy attack | Left click, V or hold left click |
| Dodge, parry | Space, Q |
| Silent kill, leap kill, finisher | F |
| Reload, switch gun | R, 1 to 3 or mouse wheel |
| Axes or cleaver | 4 |
| Purge charge or fire bottle | 5 |
| Fury | Y or middle click |
| Search, talk, climb, revive | E |
| Build, brace or repair | Hold B |
| Throw, use a dressing | G, H |
| Satchel, crafting and skills | Tab or I |
| Map and field journal | M or J |
| Hunter sense, flashlight, ally orders | X, T, Z |
| Blood gift, once Ascended | N |
| Pause and settings | P or Esc |

Near enemies, or while aiming, dodging sideways or backward is a short quick step that keeps you facing them. Dodging forward, sprinting, or dodging with no danger near is a roll. Both cost the same stamina and protect you for the same time.

### Playing online

Choose **Play online** from the title screen to hold the safehouse with up to three friends, each on their own computer.

- **Host:** choose Host a game, then send friends the invite link or the six-character code. Press Start at any time. Friends can also join while you play, and the code is in the pause menu.
- **Join:** open the link, or choose Play online and enter the code.
- The stash, fences, generator and defences are shared. Loot, gear and skills belong to each hunter. More hunters bring more enemies.
- At zero health you go down instead of dying. A friend can hold **E** beside you to help you up. The night is lost when everyone is down or the generator fails.
- The game keeps running while a menu is open. It ends for everyone when the host leaves. The host can continue later from the last checkpoint, and returning friends keep their gear.

No account is needed. Players' computers connect directly to each other, so each can see the other's internet address: play with people you trust. Public services (Google and Cloudflare STUN, and the EMQX and HiveMQ message brokers) help the computers find each other, and the messages sent through the brokers are encrypted with the invite code. Some mobile, school and work networks block direct connections, and there is no relay server for those.

The story is for one player.

### Controller

Xbox, PlayStation, Switch Pro and other standard controllers work over USB or Bluetooth. Press any button to start using one: the on-screen hints and menus change to match. Moving the mouse or pressing a key changes them back.

| Action | Xbox | PlayStation |
| --- | --- | --- |
| Move, look | Left stick, right stick | Left stick, right stick |
| Sprint, crouch | L3, B | L3, Circle |
| Aim, fire while aiming | LT, RT | L2, R2 |
| Axe attack, heavy attack | RT, RB | R2, R1 |
| Dodge, parry | A, LB | Cross, L1 |
| Search, talk, climb, revive, or reload | X | Square |
| Silent kill, leap kill, finisher, or next gun | Y | Triangle |
| Fury, hunter sense | L3 + R3, R3 | L3 + R3, R3 |
| Blood gift, once Ascended | Hold R3 | Hold R3 |
| Use a dressing | D-pad up | D-pad up |
| Build, brace or repair (hold), or change blade | D-pad down | D-pad down |
| Throw, change what you throw (hold) | D-pad right | D-pad right |
| Flashlight, ally orders (hold) | D-pad left | D-pad left |
| Satchel, map and journal (hold) | View | Create |
| Pause and settings | Menu | Options |

Settings has controller sensitivity, aim help and vibration.

See `GAME_DESCRIPTION.md` for the story, art direction, and Nightfall systems. Third-party sources and licences are in `CREDITS.md`.
