# The Damned — Arrival · Immersion Update

**Goal** — Make the opening 15–20 minutes a complete survival story. Cross the quarantine bridge, discover Saint 09, scavenge and power the generator, defend the fence and earn the first dawn. Use this route to judge each change. Treat timing as a playtest target. Let players explore at their own pace.

This is the shared execution checklist for Codex, Claude Code and Cursor. Each item describes a target. Check the current implementation before adding anything. An empty box means verification or work remains. Where a feature already exists, improve it only if the test reveals a gap.

## How to continue

Start with the first open task unless given a specific assignment. Check recent commits, active branches and the handoff below for overlap. Work through the requested scope in small testable changes. When blocked, record why and continue with independent work. Use the build and test instructions in [AGENTS.md](../AGENTS.md).

Mark a box complete only with evidence against the stated check. Record the task ID, changed behavior, tests or measurements, remaining gaps and next step in the handoff. Keep only the latest handoff for each active task. Git history holds older notes. Leave pending hardware, audio or multiplayer checks explicit. Keep the checklist and evidence in the same change as the work they describe.

## 1. Performance, loading and stability

- [x] **P1 — Instrument and measure the opening.** [Performance diagnostics and baseline](PERFORMANCE.md) cover menu downloads, HDR preparation, texture decoding, world construction, first render and first playable frame. Use `?perf=1` for FPS, median and p95 intervals, render resolution and draw calls. The panel is off by default.
- [ ] **P1 hardware check — Pending a physical GPU.** Repeat cold and cached Story, Continue, bridge traversal and a crowded Saint 09 siege on a hardware-accelerated browser. Record hardware, browser, preset, output and internal resolutions, frame intervals, FPS and draws using the [capture steps](PERFORMANCE.md). Determine whether the remote timeout or early stalls reproduce. Continue with P2 profiling when only software rendering is available.
- [ ] **P2 — Reduce startup stalls.** Profile `actor-assets.js`, `assets.js`, `main.js` and `maps.js`. Prioritize the selected map and essential actors. Test deferring distant districts and optional scenery, background decoding, compressed textures and lighter meshes where measurements justify them. Check whether starting Blackwater builds an unused city. Keep progress accurate through initialization, make failures recoverable and preserve fallback assets. Compare startup and checkpoint times with P1 on the same machine.
- [ ] **P3 — Stabilize frame times.** Tune existing `Gfx.perf`, dynamic resolution, character detail levels, distant enemy updates and shadows. Add automatic preset selection while respecting manual choices. Target 60 FPS at 1080p output on a documented midrange PC and 30 FPS on a documented lower-end PC on Low. Report actual internal resolution, frame-time spikes and visual compromises. Verify that distant AI, inputs and collisions remain correct.

## 2. Combat, animation and movement

- [ ] **C1 — Give attacks weight.** Review `motion.js`, `arsenal.js`, `hunters.js`, `entities.js` and `game.js`. Tune axe impact and brief local hit-stop, shotgun recoil and directional enemy reactions. Give heavy attacks a readable windup, follow-through and recovery. Check single hits, misses and groups. Never pause a shared simulation for one player's effect.
- [ ] **C2 — Make defenses readable.** Blend rolls and quick steps into running, aiming and attacks. Make parry timing legible through sound, sparks and stagger. Verify buffered inputs, stamina cost, recovery, collision and invulnerability across 30 and 60 FPS, keyboard and controller. Preserve reduced-motion preferences.
- [ ] **C3 — Show consequences.** Vary finishers by angle, space, weapon and target. Injured hunters should change posture and movement visibly. Check walls, stairs, interrupted actions, revival, camera clipping and remote-player animation. Keep combat cues readable with gore off.

## 3. Cinematic environments and the opening

- [ ] **E1 — Direct the first night.** Stage the bridge reveal with abandoned evacuation vehicles, broken barricades, fire, hanging cables and a distant landmark. Lead the player to Ines and the safehouse through lighting, sound and landmarks. Make the two fuel cans, two sets of parts, first repair and first breach understandable. Playtest without coaching and record time to first control, first fight, generator start and dawn, plus every point of confusion.
- [ ] **E2 — Give each area a story.** Add meaningful accessible interiors, collapsed rooms and emergency lighting to the streets. Use flicker, reflections, distant silhouettes and restricted sightlines in the flooded metro. Frame the cathedral with stained glass, moon shafts, moving shadows and spreading infestation. At Blackwater, synchronize waves, storm, fog and the sweep of the lighthouse with the tide and threats. Preserve routes, objectives and enemy silhouettes on Low.
- [ ] **E3 — Match presentation.** Carry the title's storm-grey and teal palette, orange fire, red threat cues and violet supernatural light into play. Match the light, color, depth and atmosphere of portrait and loading artwork to the scene. Keep animation rigs and licensed public CC0 Meshy art. Compare repeatable captures of the bridge, Saint 09, metro, cathedral and harbor across presets. Check readability with camera shake and lightning disabled. Repeat P1 after visual changes.

## 4. Make corruption a meaningful choice

- [ ] **V1 — Audit the four existing stages.** Verify the following transitions in `district.js`, combat, HUD, journal, saves and co-op. Show what changes before drinking blood or suppressing corruption. Preserve healing, serum and existing story outcomes.

| Corruption | State | Player experience |
| --- | --- | --- |
| 0–24% | Human | Baseline hunter, vulnerable to corruption |
| 25–49% | Quickened | Longer senses and faster stamina recovery |
| 50–74% | Half-blood | Regeneration outside combat, UV burns |
| 75–99% | Turned | Stronger attacks and healing, harsher UV, hunger and survivor distrust |
| 100% | Ascended | Proposed full transformation with a separate progression path |

- [ ] **V2 — Prototype the trade-off.** Make Turned feel different through hunger, feeding, changed survivor dialogue, safehouse restrictions and ally trust. Preserve a viable recovery route and access to required objectives, revives and checkpoints. Make remaining human a rewarding option.
- [ ] **V3 — Test Ascended.** Prototype blood siphoning, supernatural lunges, wall climbing, sensing through walls, brief mist form and selective vampire resistance. Test abilities individually with costs, cooldowns, clear counters and a distinct progression path. Check boundaries at 24/25, 49/50, 74/75 and 99/100 in both directions. Current code caps the stage at Turned. Migrate old saves deliberately, review network stage encoding and prevent traversal from skipping story gates. Check all hunters and endings.

## 5. Enemy intelligence and horror

- [ ] **A1 — Different hunting styles.** Build on `roam.js`, `entities.js` and `director.js`. Let Stalkers retreat into shadows and ambush, Screamers shelter behind other enemies, and coordinated attackers flank. Prototype enemies feigning death, elites sabotaging defenses and a rare predator tracking players between districts. Give each behavior a recognizable warning and a way to counter it.
- [ ] **A2 — Pace the danger.** Use noise, injuries, available resources and recent fights to vary tension and recovery. Preserve quiet stretches, stealth escapes and clear siege rules. Test seeded runs, pathfinding, spawn visibility, solo and co-op difficulty, safehouse boundaries and repeat-event cooldowns.

## 6. Hunter identity, equipment and progression

- [ ] **H1 — Deepen the existing kits.** Keep each lead playable. Build on current strengths, drawbacks, specialization choices and Fury. Give each hunter a distinct equipment upgrade and a decision that changes how they play.

| Hunter | Combat role | Fury | Progression direction |
| --- | --- | --- | --- |
| The Hunter | Aggressive melee | Red Harvest | Specialized axes, execution chains and combos |
| Mara | Precision and stealth | Last Train | Modified rifles, weak points and silent approaches |
| Cole | Heavy combat and defense | Graveyard Shift | Heavy weapons, armor, traps and fortifications |

- [ ] **H2 — Compare complete runs.** Test the opening, first siege, rescue of the other two hunters and a boss with each lead. Check unique gear, attack feedback, Fury activation and expiry, downed states and save restoration. Compare resources used and survival outcomes. Keep every solo route viable and co-op roles complementary.

## 7. Multiplayer, voice and release checks

- [ ] **M1 — Make playing with friends reliable.** Test Saint 09 and Blackwater Light with two to four players. Cover hosting, invites, join in progress, disconnect, reconnect, host departure, shared defenses, personal builds, revives, checkpoint resume, synchronized corruption and stable frame times during a siege. Confirm helpful feedback for blocked connections. Protect the single-player story.
- [ ] **S1 — Bring the cast to life.** Prepare a cue sheet for Ines on the radio, hunter banter, boss entrances, individual Fury lines, distressed survivors and vampire whispers. Specify trigger, speaker, subtitle, delivery and repeat rules. Integrate approved recordings with positional sound, ambient layers, music ducking and volume controls. Test overlapping events, missing recordings, muted audio and subtitle readability.
- [ ] **R1 — Verify the opening as a whole.** Repeat E1 with fresh players, all three hunters and a returning save. Compare against P1. Check story checkpoints, Night Service, both siege maps and browser deployment paths. Record build and test results, outstanding risks and actual playtest findings. Update player-facing controls and credits when needed.

## Current handoff

**P1 — Local diagnostics and software baseline.** The rebuilt game passed 73 tests, including five diagnostics tests. A fresh Hunter launch and a cached Continue both reached gameplay in headless Chromium using CPU rendering. See [measurements and limitations](PERFORMANCE.md). No hardware FPS conclusion yet.

**Next up — P2.** Profile city construction and the stall after first render submission separately. Check which work can wait for the selected map or for the player to leave the bridge. Preserve the current fallback assets and compare the same route before and after. Keep the physical GPU check open until hardware results are available.
