# The Damned - Arrival

> *Build for the night. Fight for the dawn.*

## The brief (Matt's description and rules, verbatim)

You are a veteran game trailer director and narrative designer. I need a cinematic video preview script for an upcoming open-world Vampire RPG called The Damned - Arrival. The game is fully 3D, blending gameplay styles from Resident Evil 4 (over-the-shoulder combat and resource management), Assassin's Creed Valhalla (stealth, exploration, and brutal melee), and Hunter: The Reckoning (cooperative survival and supernatural enemy variety). The story premise: a massive vampire breakout has plunged the world into chaos, and players must scavenge, craft, and build resources to overcome the undead threat and survive, similar to The Walking Dead.

Write a 60- to 90-second trailer script with three distinct beats: an atmospheric opening showing the breakout's aftermath, a mid-section highlighting each gameplay style in action, and a climactic moment showing resource-building and survival stakes. Include brief visual directions, sound design cues, and a tagline. Use a dark, urgent tone, and keep the script in a format that a video editor can follow directly.

The trailer script itself is in [TRAILER_SCRIPT.md](TRAILER_SCRIPT.md).

## How the brief maps to the playable build

| Rule from the brief | In the game |
|---|---|
| Fully 3D, open world | One continuous quarantined district: bridge, streets, army camp, pharmacy, fuel station, courtyard, garden, metro and cathedral |
| Resident Evil 4: over-the-shoulder combat | Shoulder camera, tight aim, headshots, staggered enemies open to a finisher |
| Resident Evil 4: resource management | A satchel with limited slots, scarce ammunition, a stash at the safehouse |
| Assassin's Creed Valhalla: stealth and exploration | Crouch, sight cones and noise, tall grass, ladders and ledges, kills from behind and from above, a sense pulse, a compass |
| Assassin's Creed Valhalla: brutal melee | Twin axes or a two-handed cleaver, light and heavy attacks, dodge, parry, finishers, and a fury meter |
| Hunter: The Reckoning: cooperative survival | Two rescued hunters, Mara and Cole, who fight beside you and can be revived |
| Hunter: The Reckoning: enemy variety | Thrall, Ripper, Stalker, Screamer, Spitter, Brute, Dread Knight, and three bosses: the Matriarch, the Hangman and the Warlord |
| Scavenge, craft and build, as in The Walking Dead | Loot by day, craft and fortify the compound, hold the fence until dawn |

## Look and feel, taken from the concept art and clips

- **Palette:** desaturated storm grey and teal. Red belongs to flares, eyes and alarms. Orange belongs to fire. Violet belongs only to purge charges.
- **Weather:** constant rain, wet asphalt, long reflections, low fog.
- **Hero:** hooded survivor in worn brown leather, steel shoulder plate, satchel, twin axes, pump shotgun.
- **Places:** quarantine bridge, terraced streets, blood-soaked courtyard, flooded metro tunnel, infested cathedral, fenced compound with a generator.
- **Lettering:** heavy condensed capitals, red braces around the title, red news banner reading "Containment has failed".

## Story outline

1. **Arrival.** You cross the quarantine bridge into the city and reach a fenced compound.
2. **First night.** You find fuel and parts, start the generator and hold the fence.
3. **The hunters.** The Matriarch holds Mara in the metro. The Hangman holds Cole in the courtyard. You kill both, then survive a harder night.
4. **The seals.** Ines knows how the cathedral was closed. You collect three seals from the garden, the army camp and the bridge, and hold the fence for a third night.
5. **The cathedral.** You burn out the brood sacs with purge charges and face the Warlord.
6. **The altar.** The Warlord was the lock, not the thing behind the door. You take his place, burn the altar and leave, or call him by his name if you have read every paper.

## Nightfall update

- A seeded threat director adds blood moons, blackouts, supply caches, and nest emergences. Noise and nearby hunters raise the threat meter.
- Destructible procedural brood nests spawn guards, react to UV/purge effects, and drop supplies when destroyed.
- The Screamer is a new support enemy: interrupt it or silence it before it calls nearby vampires.
- Press **J** for the field journal, including the current objective, active nests, threat, and recent world events.
- Spatial audio now uses Web Audio HRTF panners and a moving listener. Existing checkpoints migrate automatically to world-state version 2.

## Playing the browser game

Double-click `index.html` in this folder. It runs offline in Chrome or Edge, with a keyboard and mouse or a controller. Keep `index.html`, the `game` folder and the concept images and clips together, because the title screen and cutscenes use them.

| Action | Key |
| --- | --- |
| Move, sprint, crouch | W A S D, Shift, C |
| Look, aim, fire | Mouse, right click, left click while aiming |
| Axe attack, heavy attack | Left click, V or hold left click |
| Dodge, parry | Space, Q |
| Silent kill, leap kill, finisher | F |
| Reload, switch gun | R, 1 to 3 or mouse wheel |
| Axes or cleaver, purge charge or fire bottle | 4, 5 |
| Fury | Y or middle click |
| Search, talk, climb, revive | E |
| Build, brace or repair | Hold B |
| Throw, use a dressing | G, H |
| Satchel, crafting and skills | Tab |
| Field journal | J |
| Hunter sense, flashlight, ally orders | X, T, Z |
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
| Use a dressing | D-pad up | D-pad up |
| Build, brace or repair (hold), or change blade | D-pad down | D-pad down |
| Throw, change what you throw (hold) | D-pad right | D-pad right |
| Flashlight, ally orders (hold) | D-pad left | D-pad left |
| Satchel, map and journal (hold) | View | Create |
| Pause and settings | Menu | Options |

Settings has controller sensitivity, aim help and vibration.

**New game** is the story. **Hold the line** goes straight to night sieges, on a choice of two maps: Saint 09 or Blackwater Light. The game saves at checkpoints. If it runs slowly, set Quality to low in Settings.

The source is in `game/src`. After changing it, run this inside `game`:

```sh
npm install
npm run build
```
