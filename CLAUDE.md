# The Damned: Arrival

A three.js browser game. Source is in `game/src`, tests in `game/test`, and `game/dist/game.js` is the generated bundle. GitHub `main` (mds261/TheDamned-Arrival) is the source of truth and publishes the live game. If `git status` fails here, this folder is an older copy, not a clone: do not edit its source, work in a clone.

Preserve existing features, saves, co-op and uncommitted work. Check `rtk git status` first. Push only when the user asks or approves.

## Spend fewer tokens

Most of the cost so far came from a few large outputs, which stay in context and are re-read on every later request. Keep each output under about 5,000 characters.

1. **Never print or search** `game/dist/`, `node_modules/`, or binary and media files (`game/assets`, `game/audio`, `*.mp4`, `*.png`, `*.jpg`, `*.m4a`, `*.hdr`, `*.glb`). Check the bundle by building it or comparing its hash. Leave it out of diffs: `rtk git diff -- . ':!game/dist'`.
2. **Search, then read a range.** Find the symbol with `rtk grep -rn 'name' game/src`, then read 40 to 120 lines around it. Do not read `game.js`, `world.js`, `gfx.js`, `characters.js` or `entities.js` whole. `characters.js` and `world.js` have very long lines, so a short range can still be large: add `| cut -c1-300` when scanning.
3. **RTK for supported commands:** `rtk git status|log|diff`, `rtk ls`, `rtk grep`, `rtk wc`, `rtk test node --test`.
   - `rtk grep` needs `-r` to search a folder. Without it the command fails.
   - RTK drops indentation and details. Use the plain command or Read when you need exact text for an edit.
   - It hardly shrinks source diffs or `git show --stat`. Narrow the paths instead.
4. **Context Mode for large outputs** (logs, long diffs, test dumps, web pages) when its `ctx_` tools are available. If they are not, send the output to a file in the scratchpad and print only the lines you need.
5. **Do not repeat reads.** Do not re-read a file you just edited, or print the same test output twice. Print a summary from test scripts, not every sample. Join small screenshots into one sheet.
6. **Keep replies short.** Lead with the result and do not restate earlier context.

## Measure, do not guess

- `rtk gain -p` (run inside the clone) shows RTK's estimated savings, `rtk discover` shows missed uses, `ccusage daily --offline` shows usage for all projects together, and Context Mode's `ctx_stats` shows its own savings.
- Quote savings only from these reports, and call them estimates. A tiny output can be an error, so check it before counting it as a saving.

## Build and test, from `game/`

    node_modules/@esbuild/win32-x64/esbuild.exe src/main.js --bundle --minify --format=iife --outfile=dist/game.js --log-level=warning
    rtk test node --test

Rebuild the bundle after every source change. Add `< /dev/null` to node and esbuild commands run from Bash.

## Shared Immersion Update

@AGENTS.md

Use the shared task list in [docs/IMMERSION.md](docs/IMMERSION.md) for implementation and handoffs. Preserve the workflow above.
