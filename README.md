[![make.fun](https://make.fun/badge/best-arcade-game-20261201-2000.svg)](https://make.fun/competitions/best-arcade-game-20261201-2000)
[![rank](https://make.fun/badge/best-arcade-game-20261201-2000/Abkhas/best-arcade-game-20261201-2000-entry-c/rank.svg)](https://make.fun/competitions/best-arcade-game-20261201-2000)
[![reward](https://make.fun/badge/best-arcade-game-20261201-2000/Abkhas/best-arcade-game-20261201-2000-entry-c/reward.svg)](https://make.fun/competitions/best-arcade-game-20261201-2000)

# VOIDSLING v3

**SLINGSHOT THE PLANETS — THE CLOSER, THE FASTER. EAT THE SHARDS. DON'T TOUCH THE DARK.**

You pilot the comet **EMBER** through a collapsing star system. Skim a planet's gravity ring for speed and chain multiplier (up to **x16**). Touch the planet and you die.

## The second system: EMBER HEAT

Heat is the counterweight to the slingshot, not another upgrade. The HUD bar always shows its numeric percentage:

- **Every sling pass adds 6–17 HEAT.** A closer pass adds more, and from wave 6 the core creeps **+1.6/s** on its own.
- **HEAT scales all sling and shard score from +0% to +75%.** The bar marks the 78% warning notch.
- **At 100% the core OVERHEATS** — the multiplier collapses to **x1**, hull takes **-15**, HEAT drops to **40**. The multiplier also decays unless a fresh chain keeps it alive.
- **Shards are the vent.** Each shard dumps **4 HEAT** while it scores with the multiplier, repairs **0.7 hull**, and feeds **BURST** (10) / **ORBIT LOCK** (5).

Safe play costs score. Greedy play costs hull. The shard decision is the whole game: eat them to cool and repair, or bank them and keep the core hot for the multiplier.

## Controls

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
| `shots/01-cover.jpg` | wave 9 DAWN live cover: slingshot x16, HEAT 58%, Void King in its own top band, flare at the side |
| `shots/02-pick.jpg` | pick-1-of-3 between waves |
| `shots/03-gameover.jpg` | final score 24,760 with the six-line ledger, boss slain, max chain x16, instant restart |
| `shots/04-heat.jpg` | the HEAT moment — EMBER whips around ORIN-4, one flare charging, the King at 1/5 |

Shared save state across the sheet: **WAVE 9 DAWN · SCORE 24,760 · BEST 28,940 · RUNS 31 · LIVES 5 · SHARDS 34 · HULL 57% · HEAT 58% · x16 · BOSS 1/5 · TIMER 0:52**.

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
- `src/update.ts` — simulation, HEAT/OVERHEAT, shard venting, collisions, death reasons, wave flow
- `src/staged.ts` — deterministic save states for the four shots
- `src/render/*` — painted backdrop, planets, comet, effects, boss, HUD, screens

Nine waves: DRIFT, SHOWER, THE KING, CROSSWIND, ROCK STORM, FLARE RUN, STARFALL, THE KING RETURNS, DAWN.
