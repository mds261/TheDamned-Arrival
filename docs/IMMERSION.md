# The Damned — Arrival · Immersion Update

**Goal** — Make the opening 15–20 minutes a complete survival story. Cross the quarantine bridge, discover Saint 09, scavenge and power the generator, defend the fence and earn the first dawn. Use this route to judge each change. Treat timing as a playtest target. Let players explore at their own pace.

This is the shared execution checklist for Codex, Claude Code and Cursor. Each item describes a target. Check the current implementation before adding anything. An empty box means verification or work remains. Where a feature already exists, improve it only if the test reveals a gap.

## How to continue

Start with the first open task unless given a specific assignment. Check recent commits, active branches and the handoff below for overlap. Work through the requested scope in small testable changes. When blocked, record why and continue with independent work. Use the build and test instructions in [AGENTS.md](../AGENTS.md).

Mark a box complete only with evidence against the stated check. Record the task ID, changed behavior, tests or measurements, remaining gaps and next step in the handoff. Keep only the latest handoff for each active task. Git history holds older notes. Leave pending hardware, audio or multiplayer checks explicit. Keep the checklist and evidence in the same change as the work they describe.

## 1. Performance, loading and stability

- [x] **P1 — Instrument and measure the opening.** [Performance diagnostics and baseline](PERFORMANCE.md) cover menu downloads, HDR preparation, texture decoding, world construction, first render and first playable frame. Use `?perf=1` for FPS, median and p95 intervals, render resolution and draw calls. The panel is off by default.
- [x] **P1 hardware check — Done on Intel Iris Xe.** Repeat cold and cached Story, Continue, bridge traversal and a crowded Saint 09 siege on a hardware-accelerated browser. Record hardware, browser, preset, output and internal resolutions, frame intervals, FPS and draws using the [capture steps](PERFORMANCE.md). Determine whether the remote timeout or early stalls reproduce. Continue with P2 profiling when only software rendering is available.
- [x] **P2 — Reduce startup stalls.** Profile `actor-assets.js`, `assets.js`, `main.js` and `maps.js`. Prioritize the selected map and essential actors. Test deferring distant districts and optional scenery, background decoding, compressed textures and lighter meshes where measurements justify them. Check whether starting Blackwater builds an unused city. Keep progress accurate through initialization, make failures recoverable and preserve fallback assets. Compare startup and checkpoint times with P1 on the same machine.
- [ ] **P3 — Stabilize frame times.** Tune existing `Gfx.perf`, dynamic resolution, character detail levels, distant enemy updates and shadows. Add automatic preset selection while respecting manual choices. Target 60 FPS at 1080p output on a documented midrange PC and 30 FPS on a documented lower-end PC on Low. Report actual internal resolution, frame-time spikes and visual compromises. Verify that distant AI, inputs and collisions remain correct.

## 2. Combat, animation and movement

- [x] **C1 — Give attacks weight.** Review `motion.js`, `arsenal.js`, `hunters.js`, `entities.js` and `game.js`. Tune axe impact and brief local hit-stop, shotgun recoil and directional enemy reactions. Give heavy attacks a readable windup, follow-through and recovery. Check single hits, misses and groups. Never pause a shared simulation for one player's effect.
- [x] **C2 — Make defenses readable.** Blend rolls and quick steps into running, aiming and attacks. Make parry timing legible through sound, sparks and stagger. Verify buffered inputs, stamina cost, recovery, collision and invulnerability across 30 and 60 FPS, keyboard and controller. Preserve reduced-motion preferences.
- [x] **C3 — Show consequences.** Vary finishers by angle, space, weapon and target. Injured hunters should change posture and movement visibly. Check walls, stairs, interrupted actions, revival, camera clipping and remote-player animation. Keep combat cues readable with gore off.

## 3. Cinematic environments and the opening

- [ ] **E1 — Direct the first night.** Stage the bridge reveal with abandoned evacuation vehicles, broken barricades, fire, hanging cables and a distant landmark. Lead the player to Ines and the safehouse through lighting, sound and landmarks. Make the two fuel cans, two sets of parts, first repair and first breach understandable. Playtest without coaching and record time to first control, first fight, generator start and dawn, plus every point of confusion.
- [x] **E2 — Give each area a story.** Add meaningful accessible interiors, collapsed rooms and emergency lighting to the streets. Use flicker, reflections, distant silhouettes and restricted sightlines in the flooded metro. Frame the cathedral with stained glass, moon shafts, moving shadows and spreading infestation. At Blackwater, synchronize waves, storm, fog and the sweep of the lighthouse with the tide and threats. Preserve routes, objectives and enemy silhouettes on Low.
- [x] **E3 — Match presentation.** Carry the title's storm-grey and teal palette, orange fire, red threat cues and violet supernatural light into play. Match the light, color, depth and atmosphere of portrait and loading artwork to the scene. Keep animation rigs and licensed public CC0 Meshy art. Compare repeatable captures of the bridge, Saint 09, metro, cathedral and harbor across presets. Check readability with camera shake and lightning disabled. Repeat P1 after visual changes.

## 4. Make corruption a meaningful choice

- [x] **V1 — Audit the four existing stages.** Verify the following transitions in `district.js`, combat, HUD, journal, saves and co-op. Show what changes before drinking blood or suppressing corruption. Preserve healing, serum and existing story outcomes.

| Corruption | State | Player experience |
| --- | --- | --- |
| 0–24% | Human | Baseline hunter, vulnerable to corruption |
| 25–49% | Quickened | Longer senses and faster stamina recovery |
| 50–74% | Half-blood | Regeneration outside combat, UV burns |
| 75–100% until you Ascend | Turned | Stronger attacks and healing, harsher UV, hunger and survivor distrust |
| 100% | Ascended | Choose to Ascend with 8 samples after surviving one night. Leap unlocks immediately, Mist after 3 Ascended feeds and Climb after 6. |

- [x] **V2 — Prototype the trade-off.** Make Turned feel different through hunger, feeding, changed survivor dialogue, safehouse restrictions and ally trust. Preserve a viable recovery route and access to required objectives, revives and checkpoints. Make remaining human a rewarding option.
- [x] **V3 — Test Ascended.** Prototype blood siphoning, supernatural lunges, wall climbing, sensing through walls, brief mist form and selective vampire resistance. Test abilities individually with costs, cooldowns, clear counters and a distinct progression path. Check boundaries at 24/25, 49/50, 74/75 and 99/100 in both directions. Current code caps the stage at Turned. Migrate old saves deliberately, review network stage encoding and prevent traversal from skipping story gates. Check all hunters and endings.

## 5. Enemy intelligence and horror

- [x] **A1 — Different hunting styles.** Build on `roam.js`, `entities.js` and `director.js`. Let Stalkers retreat into shadows and ambush, Screamers shelter behind other enemies, and coordinated attackers flank. Prototype enemies feigning death, elites sabotaging defenses and a rare predator tracking players between districts. Give each behavior a recognizable warning and a way to counter it.
- [x] **A2 — Pace the danger.** Use noise, injuries, available resources and recent fights to vary tension and recovery. Preserve quiet stretches, stealth escapes and clear siege rules. Test seeded runs, pathfinding, spawn visibility, solo and co-op difficulty, safehouse boundaries and repeat-event cooldowns.

## 6. Hunter identity, equipment and progression

- [x] **H1 — Deepen the existing kits.** Keep each lead playable. Build on current strengths, drawbacks, specialization choices and Fury. Give each hunter a distinct equipment upgrade and a decision that changes how they play.

| Hunter | Combat role | Fury | Progression direction |
| --- | --- | --- | --- |
| The Hunter | Aggressive melee | Red Harvest | Specialized axes, execution chains and combos |
| Mara | Precision and stealth | Last Train | Modified rifles, weak points and silent approaches |
| Cole | Heavy combat and defense | Graveyard Shift | Heavy weapons, armor, traps and fortifications |

- [x] **H2 — Compare complete runs.** Test the opening, first siege, rescue of the other two hunters and a boss with each lead. Check unique gear, attack feedback, Fury activation and expiry, downed states and save restoration. Compare resources used and survival outcomes. Keep every solo route viable and co-op roles complementary.

## 7. Multiplayer, voice and release checks

- [ ] **M1 — Make playing with friends reliable.** Test Saint 09 and Blackwater Light with two to four players. Cover hosting, invites, join in progress, disconnect, reconnect, host departure, shared defenses, personal builds, revives, checkpoint resume, synchronized corruption and stable frame times during a siege. Confirm helpful feedback for blocked connections. Protect the single-player story.
- [ ] **S1 — Bring the cast to life.** Prepare a cue sheet for Ines on the radio, hunter banter, boss entrances, individual Fury lines, distressed survivors and vampire whispers. Specify trigger, speaker, subtitle, delivery and repeat rules. Integrate approved recordings with positional sound, ambient layers, music ducking and volume controls. Test overlapping events, missing recordings, muted audio and subtitle readability.
- [ ] **R1 — Verify the opening as a whole.** Repeat E1 with fresh players, all three hunters and a returning save. Compare against P1. Check story checkpoints, Night Service, both siege maps and browser deployment paths. Record build and test results, outstanding risks and actual playtest findings. Update player-facing controls and credits when needed.

## Current handoff

Measured on Windows 11, Core i5-1155G7, Intel Iris Xe, 12 GB, Chrome 159, output 1920 × 1080. "Automated" means scripted play in a headless browser with an isolated profile. Nobody has playtested this build yet.

**P1 to P3.** Shaders and textures are prepared off the main thread, reflections and distant characters cost less, and Quality has an Auto setting that never overrides a manual choice. First New Game to control went from 24.9 s to 9.7 s, and its longest freeze from 13.9 s to about 1.2 s. A 36-foe siege went from 20 to 40 FPS on Auto (Low, 1100 × 618 internal). Full table in [PERFORMANCE.md](PERFORMANCE.md). *P3 stays open:* the 30 FPS target on a lower-end PC is met, the 60 FPS target on a midrange PC is untested. Next: run `?perf=1` on a PC with a dedicated card.

**C1 to C3.** Hit-stop is local to the player who lands the blow. Heavy attacks wind up and follow through, foes reel in the direction of the hit, and a glint and click come 0.42 s before a blow that can be parried. Finishers vary by angle, space, weapon and target; wounded hunters limp. Automated: rolls, parry windows and hit-stop agree at 30, 60 and 120 FPS; finishers end on the floor on raised ground; the camera stayed on the right side of walls in 864 samples; a simulated standard gamepad drives dodge, parry, attacks and aim. *Gap:* no physical controller was used.

**E1 to E3.** A convoy, flares and a beacon lead from the bridge to Saint 09. Two collapsed passages, a watcher in the metro, growths that spread through the cathedral each night, and a Blackwater swell that carries the drowned in with the lamp. The army camp now holds the generator parts it is marked for. Low, Medium and High were compared at the bridge, metro, cathedral, nave and Saint 09, and Low and High at the harbor, with shake and lightning off. *E1 stays open:* automated first nights reached dawn with all three hunters (first fight 3 s, home 49 to 56 s, first breach 36 to 39 s after nightfall), but only an uncoached person can show what confuses people. The script also got caught on furniture near the street east of the plaza, around (13, 26); walking there by hand-placed input was free in every direction.

**V1 to V3.** The old four stages are unchanged for old saves. Turned hunters grow hungry and feed with finishers. Staying human gives stronger dressings and harder hitting allies. Ascended is a choice at 100% with 8 samples and one night survived: leap, mist and climb (N, or hold R3), paid for in hunger, with UV as the counter. Automated: stage boundaries in both directions, saves, all three endings with all three hunters, climbing refused at the cathedral and the perimeter. Blood gift prompts now follow keyboard remaps and show Hold R3 on controller. Both hint formats have regression tests.

**A1 and A2.** See the table at the top of `tactics.js` for each behaviour with its sign and its answer. Events now wait 18 s after a fight, follow noise, and favour supplies when you are hurt or short. Automated: four seeded days with no spawn inside a wall, no foe inside the safehouse, 30 to 84 s of unbroken quiet, no event twice running; siege size on the second night 29 alone, 46 for two players and 76 for four; a pack lost sight of a hidden player.

**H1 and H2.** Two refits per hunter at the workbench, one in use at a time. Tests cover Cole adding Live wire on repairs and rebuilds only, keeping it through a brace, and shocking a charging brute. The same scripted fighter then played each hunter without god mode. It won the first siege with all three. Fights won out of four at level 3 and 7:

| Lead | Matriarch | Hangman | Warlord | Median damage taken, Warlord |
| --- | ---: | ---: | ---: | ---: |
| Hunter | 3 | 4 | 3 | 244 |
| Mara | 2 | 4 | 1 | 232 |
| Cole | 4 | 4 | 4 | 145 |

The script crowds its target, which suits Cole and costs Mara. These parts were played one by one, not as a single sitting. *Watch in playtests:* Mara against the Warlord.

**M1 — open, needs a real network.** Automated with two, three and four browser tabs joined by real WebRTC links on one PC, with local matchmaking: hosting, invite links, joining during play, traps and fences built by a guest, corruption, revives, dropping in a siege and coming back with the same gear, dawn, host leaving, resuming the checkpoint, a blocked network (told after 43 s) and a wrong code. The online version number is now 7, so both sides must refresh. With all four games in the memory of this one laptop the host ran at 39 ms a frame. Local tests now verify that Mist hides the remote hunter and held gun together and that guests receive Live wire status. Older fence snapshots still load. Confirm both effects across two homes on both maps.

**S1 — open, needs recordings.** [CUES.md](CUES.md) lists every line with trigger, speaker, delivery, repeat rule and file name. New lines for Fury, bosses, survivors behind walls, whispers and banter are in as subtitles. Playback, distance, radio effect, ducking and a Voices volume work with a test sound; missing files and muting leave the subtitle. A mock audio test covers late downloads, cleared subtitles and live volume changes. Record and approve the lines, add IDs to `recordings.js` and check the mix with real voices.

**R1 — open, needs fresh players.** Automated: story and Night Service saves made by the live version (2517a3e) load in this one with gear, fences, traps, notes and corruption intact, from a subfolder like the published address; both siege maps start and switch. The local cleanup build passed all 91 tests. In an isolated Chromium profile with software rendering, Hunter entered play, disappeared in Mist with aim at zero, reappeared when Mist cleared, and resumed through the title menu. A separate full-page reload reached the second launch but exceeded the 145-second test limit before control was confirmed. Recheck reload on hardware. The headless browser reported audio underruns, so verify sound on a real device.
