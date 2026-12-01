[![make.fun](https://make.fun/badge/best-arcade-game-20261201-2000.svg)](https://make.fun/competitions/best-arcade-game-20261201-2000)
[![rank](https://make.fun/badge/best-arcade-game-20261201-2000/Abkhas/best-arcade-game-20261201-2000-entry-c/rank.svg)](https://make.fun/competitions/best-arcade-game-20261201-2000)
[![reward](https://make.fun/badge/best-arcade-game-20261201-2000/Abkhas/best-arcade-game-20261201-2000-entry-c/reward.svg)](https://make.fun/competitions/best-arcade-game-20261201-2000)

# VOIDSLING

**SLINGSHOT THE PLANETS — THE CLOSER, THE FASTER. EAT THE SHARDS. DON'T TOUCH THE DARK.**

You pilot the comet **EMBER** through a collapsing star system. Skim a planet's gravity ring for speed and chain multiplier (up to **x16**). Touch the planet and you die.

- **Arrows / WASD** — thrust and steer
- **B** — BURST: spend 10 shards, clear void rocks in a radius, crack the Void King
- **O** — ORBIT LOCK: spend 5 shards, orbit a planet, bank 20 shards for the next wave
- **R** — instant restart
- **1 / 2 / 3** — choose an upgrade between waves

## Run it

```bash
npm install
npm run build
npm run serve   # http://127.0.0.1:4173
```

Open `index.html` through the server (or any static server) and fly immediately.

## Screenshots

Four live renders from the game code, 1280×720 JPEG q85, all under 256 KiB:

| file | moment |
| --- | --- |
| `shots/01-cover.jpg` | wave 7 live cover: slingshot x8, shards, Void King above, flare at the side, 0:47 wave clock |
| `shots/02-pick.jpg` | pick-1-of-3 between waves |
| `shots/03-gameover.jpg` | final score 14,260 with the six-line ledger, boss slain, instant restart |
| `shots/04-starfall.jpg` | STARFALL, wave 7 — the brightest moment |

Shared save state across the sheet: **WAVE 7 · SCORE 14,260 · BEST 14,260 · RUNS 19 · LIVES 3 · SHARDS 12 · HULL 78%**.

Regenerate deterministically:

```bash
npm run shots   # build + headless Chrome renders + dossier
node main.ts    # writes checks.json, prints 8/8 PASS
```

The cover is rendered twice from independent page loads with seed 14260; raw and packed bytes are compared and both hashes are recorded in `render-manifest.json`.

## Structure

- `main.ts` — authored entry: constants, `clamp`, browser boot, Node checks branch
- `src/config.ts` — tuning, palette, save state, nine wave names, score ledger
- `src/planets.ts` — planet layouts, gravity, slingshot band
- `src/waves.ts` — wave weather, rock/shard/flare spawning
- `src/boss.ts` — THE VOID KING state machine (PULL → SPIN → DEVOUR)
- `src/update.ts` — simulation, collisions, death reasons, wave flow
- `src/staged.ts` — deterministic save states for the four shots
- `src/render/*` — painted backdrop, planets, comet, effects, boss, HUD, screens

Nine waves: DRIFT, SHOWER, THE KING, CROSSWIND, ROCK STORM, FLARE RUN, STARFALL, THE KING RETURNS, DAWN.
