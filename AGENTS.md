# The Damned — Arrival

Shared working instructions for Codex, Claude Code and Cursor. The game is a Three.js survival RPG. GitHub `mds261/TheDamned-Arrival` on `main` is the published game.

## Immersion Update

Use [docs/IMMERSION.md](docs/IMMERSION.md) as the single task list. Start there when asked to continue, implement the next task or work on the Immersion Update. For a specific request, follow its scope and read the relevant section. A review or question alone does not start implementation.

The quality benchmark is the first 15–20 minutes, from the quarantine bridge through the first dawn at Saint 09. Prioritize measured performance, responsive combat and atmosphere, then corruption, enemy behavior, hunter progression, co-op and audio. Preserve the option to play as any of the three hunters.

1. Check the current branch, working tree and recent changes. Use a real clone for local edits. Preserve uncommitted work. Check for overlapping work by another agent before editing.
2. For “continue”, take the first unchecked, unblocked task in order. Confirm what already works in the current code and tests. Extend existing systems. If already satisfied, record evidence and move on. Respect explicit task or phase requests.
3. Implement and verify the selected change. Keep the game playable. Update the shared checklist with evidence, gaps and the next step. Avoid parallel edits to the same systems. Push, merge or publish only when the user asks or approves.

## Development

- Edit `game/src/`. Tests live in `game/test/`. Never hand-edit the generated `game/dist/game.js`. From `game/`, install missing dependencies with `npm install`, run `npm run build` after source edits, then `npm test`. Include the rebuilt bundle with source changes. Run `node serve.mjs` for WebGL 2 checks at `http://127.0.0.1:8137/`.
- Protect existing saves, story choices, Night Service, both Hold the Line maps, host and guest behavior, keyboard, mouse and controller support. Use an isolated browser profile for new-game and migration tests. Never overwrite a player's checkpoint for testing.
- Use RTK and Context Mode when available. Search for symbols in source and read short ranges. Exclude generated bundles, dependencies and media from searches and diffs. Keep logs and replies concise. Report what passed, what remains untested and any trade-offs.
- Use original or licensed assets. Keep source and license records in `CREDITS.md`. Keep credentials and local environment files out of the repository.
