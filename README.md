[![make.fun](https://make.fun/badge/best-arcade-game-20261201-2000.svg)](https://make.fun/competitions/best-arcade-game-20261201-2000)
[![rank](https://make.fun/badge/best-arcade-game-20261201-2000/Abkhas/best-arcade-game-20261201-2000-entry-c/rank.svg)](https://make.fun/competitions/best-arcade-game-20261201-2000)
[![reward](https://make.fun/badge/best-arcade-game-20261201-2000/Abkhas/best-arcade-game-20261201-2000-entry-c/reward.svg)](https://make.fun/competitions/best-arcade-game-20261201-2000)

# VOIDSLING v1.1

**SLINGSHOT THE PLANETS — THE CLOSER, THE FASTER. EAT THE SHARDS. DON'T TOUCH THE DARK.**

You pilot the comet **EMBER** through a collapsing star system. Skim a planet's gravity ring for speed and chain multiplier (up to **x16**). Touch the planet and you die.

## The second system: EMBER HEAT

Heat is the counterweight to the slingshot, not another upgrade:

- **Every sling pass adds heat.** A close pass adds more. Heat scales all sling and shard score from **+0% to +75%**.
- **At 100% the core IGNITES** — 22 hull burned and a ring of 8 void rocks dragged inward.
- **V vents 45 heat for 6 shards.** Those are the same shards **BURST** (10) and **ORBIT LOCK** (5) need.
- **Flying wide cools 7.5 heat/s for free** — but a cold core earns no bonus and the multiplier dies.

Safe play costs score. Greedy play costs hull and rocks. The shard decision is the whole game: spend them on safety, or bank them and keep the core hot.

## Controls

- **Arrows / WASD** — thrust and steer
- **B** — BURST: spend 10 shards, clear void rocks in a radius, crack the Void King
- **O** — ORBIT LOCK: spend 5 shards, orbit a planet, bank 20 shards for the next wave
- **V** — VENT: spend 6 shards, dump 45 heat before IGNITION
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
| `shots/01-cover.jpg` | wave 6 live cover: slingshot x8, heat 74%, Void King in its own top band, flare at the side |
| `shots/02-pick.jpg` | pick-1-of-3 between waves |
| `shots/03-gameover.jpg` | final score 18,940 with the six-line ledger, boss slain, instant restart |
| `shots/04-starfall.jpg` | STARFALL, wave 6 — the brightest moment |

Shared save state across the sheet: **WAVE 6 · SCORE 18,940 · BEST 21,480 · RUNS 23 · LIVES 4 · SHARDS 27 · HULL 64% · HEAT 74%**.

Regenerate deterministically:

```bash
npm run shots   # build + headless Chrome renders + dossier
node main.ts    # writes checks.json, prints 8/8 PASS
```

The cover is rendered twice from independent page loads with seed 18940; raw and packed bytes are compared and both hashes are recorded in `render-manifest.json`.

## Structure

- `main.ts` — authored entry: constants, `clamp`, browser boot, Node checks branch + dossier copy
- `src/config.ts` — tuning, palette, save state, nine wave names, score ledger, HEAT rules
- `src/planets.ts` — planet layouts, gravity, slingshot band
- `src/waves.ts` — wave weather, rock/shard/flare spawning
- `src/boss.ts` — THE VOID KING state machine (PULL → SPIN → DEVOUR)
- `src/update.ts` — simulation, heat/ignition/vent, collisions, death reasons, wave flow
- `src/staged.ts` — deterministic save states for the four shots
- `src/render/*` — painted backdrop, planets, comet, effects, boss, HUD, screens

Nine waves: DRIFT, SHOWER, THE KING, CROSSWIND, ROCK STORM, FLARE RUN, STARFALL, THE KING RETURNS, DAWN.
