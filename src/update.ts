// The simulation. Fixed-step, seeded, and input-driven. Every rule that kills
// you names itself in state.deathReason so game over can explain the run.

import {
  BURST,
  COMET,
  HEAT,
  HULL,
  ORBIT,
  SLING,
  VIEW,
} from './config';
import {
  addScore,
  chainUp,
  createLiveGame,
  floatText,
  formatNum,
  freshComet,
  heatScoreFactor,
  sparkBurst,
  toast,
  type GameState,
  type Planet,
} from './state';
import { applyUpgrade, rollUpgrades } from './upgrades';
import { createPlanetsForWave, gravityAt, nearestPlanet, trySlingshot } from './planets';
import { spawnFlare, spawnShard, updateWaveSpawner, waveSpec } from './waves';
import { createBoss, damageBoss, devourRingPositions, updateBoss } from './boss';
import type { InputFrame } from './input';

let burstCooldown = 0;
let orbitCooldown = 0;
let ventCooldown = 0;

export function stepGame(state: GameState, dt: number, input: InputFrame): void {
  state.time += dt;
  burstCooldown = Math.max(0, burstCooldown - dt);
  orbitCooldown = Math.max(0, orbitCooldown - dt);
  ventCooldown = Math.max(0, ventCooldown - dt);
  state.shake = Math.max(0, state.shake - dt * 30);
  state.flash = Math.max(0, state.flash - dt * 2.4);
  state.hitFlash = Math.max(0, state.hitFlash - dt * 3.2);
  updateEffects(state, dt);

  for (const action of input.actions) {
    if (action === 'restart') {
      restartRun(state);
      return;
    }
    if (state.mode === 'pick') {
      if (action === 'pick1') chooseUpgrade(state, 0);
      if (action === 'pick2') chooseUpgrade(state, 1);
      if (action === 'pick3') chooseUpgrade(state, 2);
      continue;
    }
    if (state.mode !== 'playing') continue;
    if (action === 'burst') doBurst(state);
    if (action === 'orbit') doOrbitLock(state);
    if (action === 'vent') doVent(state);
  }

  if (state.mode !== 'playing') return;

  // The core sheds heat when EMBER is not skimming. Safe flying is free but
  // cold: no score bonus, no fast chain.
  state.heat = Math.max(0, state.heat - HEAT.cool * dt);

  simulateComet(state, dt, input);
  if (state.mode !== 'playing') return;

  updateOrbit(state, dt);
  updateShards(state, dt);
  updateRocks(state, dt);
  updateFlares(state, dt);
  updateBoss(state, dt);
  collide(state, dt);
  updateTimers(state, dt);
  updateWaveSpawner(state, dt);

  state.chainTimer = Math.max(0, state.chainTimer - dt);
  if (state.chainTimer <= 0 && state.multiplier > 1) {
    state.multiplier = 1;
  }

  if (state.waveTimer <= 0 && state.mode === 'playing') clearWave(state);
}

function simulateComet(state: GameState, dt: number, input: InputFrame): void {
  const c = state.comet;
  c.thrusting = false;
  if (state.orbit) return;

  c.angle += input.turn * COMET.turnRate * dt;
  const thrust = Math.max(0, input.thrust) + Math.min(0, input.thrust) * 0.55;
  if (input.thrust !== 0) {
    c.vx += Math.cos(c.angle) * COMET.thrust * thrust * dt;
    c.vy += Math.sin(c.angle) * COMET.thrust * thrust * dt;
    c.thrusting = input.thrust > 0;
  }

  const g = gravityAt(c.x, c.y, state.planets, 1 + state.wave * 0.015);
  c.vx += g.ax * dt;
  c.vy += g.ay * dt;
  c.vx += state.wind * dt * 0.55;

  const drag = Math.pow(1 - COMET.drag, dt);
  c.vx *= drag;
  c.vy *= drag;

  const speed = Math.hypot(c.vx, c.vy);
  const limit = COMET.maxSpeed + state.multiplier * 12;
  if (speed > limit) {
    c.vx = (c.vx / speed) * limit;
    c.vy = (c.vy / speed) * limit;
  }

  c.x += c.vx * dt;
  c.y += c.vy * dt;

  // Soft containment: the collapsing system folds you back with a spark.
  const margin = 22;
  if (c.x < margin) {
    c.x = margin;
    c.vx = Math.abs(c.vx) * 0.55;
    sparkBurst(state, c.x, c.y, 8, 30, 90);
  } else if (c.x > VIEW.width - margin) {
    c.x = VIEW.width - margin;
    c.vx = -Math.abs(c.vx) * 0.55;
    sparkBurst(state, c.x, c.y, 8, 30, 90);
  }
  if (c.y < margin) {
    c.y = margin;
    c.vy = Math.abs(c.vy) * 0.55;
    sparkBurst(state, c.x, c.y, 8, 30, 90);
  } else if (c.y > VIEW.height - margin) {
    c.y = VIEW.height - margin;
    c.vy = -Math.abs(c.vy) * 0.55;
    sparkBurst(state, c.x, c.y, 8, 30, 90);
  }

  c.trail.unshift({ x: c.x, y: c.y, age: 0 });
  if (c.trail.length > 46) c.trail.length = 46;

  const sling = trySlingshot(state, c, state.planets, dt);
  if (sling) {
    chainUp(state, sling.closeness > 0.74 ? 2 : 1);
    // Hot core pays more on every pass. The price is paid at 100% heat.
    const gained =
      (SLING.baseScore + SLING.baseScore * sling.closeness) *
      state.multiplier *
      heatScoreFactor(state);
    addScore(state, gained);
    state.heat = Math.min(
      HEAT.max,
      state.heat + HEAT.slingGain * (0.55 + sling.closeness * (HEAT.closenessGain / HEAT.slingGain)),
    );
    if (state.heat >= HEAT.max) igniteCore(state);
    state.stats.sling += gained;
    state.slingFlash = { age: 0, x: c.x, y: c.y, multiplier: state.multiplier };
    sparkBurst(state, c.x, c.y, 26, 34, 190);
    state.shake = Math.max(state.shake, 3);
    floatText(
      state,
      c.x,
      c.y - 26,
      `+${formatNum(gained)}`,
      '#ffe6a8',
      'rgba(255,120,40,0.9)',
      17,
    );
  }

  if (state.invuln > 0) state.invuln = Math.max(0, state.invuln - dt);
}

function updateOrbit(state: GameState, dt: number): void {
  const lock = state.orbit;
  if (!lock) return;
  lock.timer -= dt;
  lock.angle += dt * 1.9;
  const c = state.comet;
  c.x = lock.planet.x + Math.cos(lock.angle) * lock.radius;
  c.y = lock.planet.y + Math.sin(lock.angle) * lock.radius * 0.92;
  c.angle = lock.angle + Math.PI / 2;
  c.vx = -Math.sin(lock.angle) * 150;
  c.vy = Math.cos(lock.angle) * 150;
  c.trail.unshift({ x: c.x, y: c.y, age: 0 });
  if (c.trail.length > 46) c.trail.length = 46;
  if (lock.timer <= 0) {
    state.pendingHarvest += ORBIT.harvest;
    state.orbit = null;
    state.invuln = Math.max(state.invuln, 0.7);
    toast(state, `ORBIT HARVEST BANKED · +${ORBIT.harvest} NEXT WAVE`, 'jade');
    sparkBurst(state, c.x, c.y, 24, 160, 160);
  }
}

function updateShards(state: GameState, dt: number): void {
  const c = state.comet;
  for (const shard of state.shardsOnField) {
    shard.age += dt;
    shard.phase += dt * 2.4;
    const dx = c.x - shard.x;
    const dy = c.y - shard.y;
    const dist = Math.hypot(dx, dy) || 1;
    if (dist < 110 && state.mode === 'playing') {
      shard.magnet = true;
    }
    if (shard.magnet) {
      const pull = 520 / Math.max(dist, 30);
      shard.vx += (dx / dist) * pull * dt;
      shard.vy += (dy / dist) * pull * dt;
    }
    shard.x += shard.vx * dt;
    shard.y += shard.vy * dt;
    if (shard.x < -40 || shard.x > VIEW.width + 40 || shard.y > VIEW.height + 60) {
      shard.age = 999;
    }
    if (dist < 20 + shard.size * 0.6) {
      collectShard(state, shard);
    }
  }
  state.shardsOnField = state.shardsOnField.filter((s) => s.age < 900);
}

function collectShard(state: GameState, shard: { x: number; y: number; value: number }): void {
  const value = state.shardValue * shard.value;
  const earned = Math.round(value * state.multiplier * heatScoreFactor(state));
  addScore(state, earned);
  state.shards += 1;
  state.stats.shards += earned;
  state.hull = Math.min(state.hullMax, state.hull + HULL.shardRepair);
  state.shardsOnField = state.shardsOnField.filter((s) => s !== shard);
  sparkBurst(state, shard.x, shard.y, 7, 46, 90);
  floatText(
    state,
    shard.x,
    shard.y - 8,
    `+${formatNum(earned)}`,
    '#ffe9b5',
    'rgba(255,170,60,0.8)',
    14,
  );
}

function updateRocks(state: GameState, dt: number): void {
  for (const rock of state.rocks) {
    rock.x += rock.vx * dt;
    rock.y += rock.vy * dt;
    rock.rot += rock.spin * dt;
    if (rock.life !== undefined) rock.life -= dt;
    if (
      rock.x < -160 ||
      rock.x > VIEW.width + 160 ||
      rock.y < -160 ||
      rock.y > VIEW.height + 160
    ) {
      rock.life = Math.min(rock.life ?? 0, 0);
    }
  }
  state.rocks = state.rocks.filter((r) => (r.life ?? 1) > 0);
}

function updateFlares(state: GameState, dt: number): void {
  for (const flare of state.flares) {
    if (flare.phase === 'charging') {
      flare.countdown -= dt;
      if (flare.countdown <= 0) {
        flare.phase = 'firing';
        flare.radius = 0;
        state.shake = Math.max(state.shake, 5);
      }
    } else if (flare.phase === 'firing') {
      flare.radius += 860 * dt;
      if (flare.radius > 980) flare.phase = 'spent';
    }
  }
  state.flares = state.flares.filter((f) => f.phase !== 'spent');
}

function collide(state: GameState, dt: number): void {
  const c = state.comet;
  const radius = COMET.radius;

  for (const planet of state.planets) {
    const dist = Math.hypot(c.x - planet.x, c.y - planet.y);
    if (dist < planet.r * SLING.bandStart - 3) {
      crashOnPlanet(state, planet);
      return;
    }
  }

  if (state.orbit) return;

  for (const rock of state.rocks) {
    if (Math.hypot(c.x - rock.x, c.y - rock.y) < rock.r + radius) {
      state.rocks = state.rocks.filter((r) => r !== rock);
      hurtComet(state, rock.kind === 'devour' ? HULL.rockDamage + 10 : HULL.rockDamage, 'VOID ROCK');
      return;
    }
  }

  for (const flare of state.flares) {
    if (flare.phase !== 'firing') continue;
    const dist = Math.hypot(c.x - flare.x, c.y - flare.y);
    if (Math.abs(dist - flare.radius) < 26) {
      hurtComet(state, HULL.flareDamage, 'SOLAR FLARE');
      return;
    }
  }

  const boss = state.boss;
  if (boss && boss.visible && !boss.defeated) {
    const dist = Math.hypot(c.x - boss.x, c.y - boss.y);
    if (boss.hostile && dist < boss.r * 0.94) {
      killComet(state, 'EVENT HORIZON — THE VOID KING');
      return;
    }
    if (boss.hostile && boss.state === 'SPIN') {
      for (const point of devourRingPositions(boss)) {
        if (Math.hypot(c.x - point.x, c.y - point.y) < point.r + radius) {
          hurtComet(state, HULL.bossScrape, "THE VOID KING'S DEBRIS RING");
          return;
        }
      }
    }
    if (Math.hypot(c.x - boss.x, c.y - boss.y) < boss.r + 9) {
      if (boss.hostile) {
        killComet(state, 'EVENT HORIZON — THE VOID KING');
      } else {
        // The looming King nudges you away; it is not the fight yet.
        const dx = c.x - boss.x;
        const dy = c.y - boss.y;
        const d = Math.hypot(dx, dy) || 1;
        c.vx += (dx / d) * 60 * dt * 40;
        c.vy += (dy / d) * 60 * dt * 40;
      }
      return;
    }
  }
}

function crashOnPlanet(state: GameState, planet: Planet): void {
  sparkBurst(state, state.comet.x, state.comet.y, 40, 26, 230);
  killComet(state, `CRUSHED ON ${planet.name}`);
}

function hurtComet(state: GameState, amount: number, reason: string): void {
  if (state.invuln > 0) return;
  state.hull -= amount;
  state.hitFlash = 1;
  state.shake = Math.max(state.shake, 11);
  state.multiplier = 1;
  sparkBurst(state, state.comet.x, state.comet.y, 22, 8, 180);
  if (state.hull <= 0) {
    state.hull = 0;
    killComet(state, reason);
  } else {
    state.invuln = 1.0;
    toast(state, `${reason} · HULL ${Math.round(state.hull)}%`, 'rose');
  }
}

export function killComet(state: GameState, reason: string): void {
  state.deathReason = reason;
  sparkBurst(state, state.comet.x, state.comet.y, 64, 24, 280);
  state.shake = Math.max(state.shake, 18);
  state.comet.alive = false;
  state.orbit = null;
  state.lives = Math.max(0, state.lives - 1);
  if (state.lives <= 0) {
    state.mode = 'gameover';
    state.runs = Math.max(1, state.runs);
    state.comet.trail.length = 0;
    return;
  }
  respawn(state);
}

function respawn(state: GameState): void {
  const rand = state.rand;
  let x = 640;
  let y = 390;
  for (let attempt = 0; attempt < 20; attempt++) {
    x = rand.range(200, VIEW.width - 200);
    y = rand.range(180, VIEW.height - 180);
    const nearest = nearestPlanet(state.planets, x, y);
    const planetClear = !nearest || Math.hypot(nearest.x - x, nearest.y - y) > nearest.r * 2.9;
    const bossClear = !state.boss || Math.hypot(state.boss.x - x, state.boss.y - y) > 240;
    const rockClear = state.rocks.every((r) => Math.hypot(r.x - x, r.y - y) > 110);
    if (planetClear && bossClear && rockClear) break;
  }
  const comet = freshComet(x, y, rand.range(0, Math.PI * 2));
  state.comet = comet;
  state.hull = Math.min(state.hullMax, Math.max(state.hull, state.hullMax * 0.6));
  state.heat = Math.min(state.heat, 45);
  state.invuln = COMET.respawnInvuln;
  state.multiplier = 1;
  state.chainTimer = 0;
  toast(state, 'EMBER REFORGED — 2s GRACE', 'gold');
}

function doBurst(state: GameState): void {
  if (burstCooldown > 0 || state.mode !== 'playing') return;
  if (state.freeBursts <= 0 && state.shards < BURST.cost) {
    toast(state, `NEED ${BURST.cost} SHARDS FOR BURST`, 'rose');
    return;
  }
  if (state.freeBursts > 0) state.freeBursts -= 1;
  else state.shards -= BURST.cost;
  burstCooldown = 0.5;

  const c = state.comet;
  let destroyed = 0;
  const survivors = [];
  for (const rock of state.rocks) {
    if (Math.hypot(rock.x - c.x, rock.y - c.y) <= BURST.radius + rock.r) {
      destroyed++;
      sparkBurst(state, rock.x, rock.y, 10, 34, 130);
      addScore(state, BURST.rockScore * state.multiplier);
      state.stats.bursts += BURST.rockScore * state.multiplier;
    } else {
      survivors.push(rock);
    }
  }
  state.rocks = survivors;
  state.bursts.push({ x: c.x, y: c.y, age: 0, life: 0.7, radius: BURST.radius, hue: 34 });
  state.shake = Math.max(state.shake, 9);
  state.flash = Math.max(state.flash, 0.25);
  sparkBurst(state, c.x, c.y, 24, 42, 210);
  const boss = state.boss;
  if (boss && boss.visible && !boss.defeated) {
    if (Math.hypot(boss.x - c.x, boss.y - c.y) < BURST.radius + BURST.bossRange) {
      damageBoss(state, 1, boss.x, boss.y);
      toast(state, `VOID KING CRACKED · HP ${boss.hp}/${boss.maxHp}`, 'gold');
    }
  }
  if (destroyed > 0) {
    floatText(state, c.x, c.y - 34, `${destroyed} ROCKS CLEARED`, '#ffd477');
  }
}

function doOrbitLock(state: GameState): void {
  if (orbitCooldown > 0 || state.mode !== 'playing' || state.orbit) return;
  if (state.shards < ORBIT.cost) {
    toast(state, `NEED ${ORBIT.cost} SHARDS FOR ORBIT LOCK`, 'rose');
    return;
  }
  const planet = nearestPlanet(state.planets, state.comet.x, state.comet.y);
  if (!planet) return;
  const dist = Math.hypot(planet.x - state.comet.x, planet.y - state.comet.y);
  if (dist > ORBIT.range + planet.r) {
    toast(state, 'NO PLANET IN RANGE FOR ORBIT LOCK', 'rose');
    return;
  }
  state.shards -= ORBIT.cost;
  orbitCooldown = 0.4;
  state.orbit = {
    planet,
    angle: Math.atan2(state.comet.y - planet.y, state.comet.x - planet.x),
    radius: planet.r * 1.42,
    timer: ORBIT.duration,
    harvested: false,
  };
  state.multiplier = Math.max(1, state.multiplier);
  toast(state, `ORBIT LOCKED · ${ORBIT.harvest} SHARDS BANKED`, 'jade');
  sparkBurst(state, state.comet.x, state.comet.y, 18, 160, 120);
}

/**
 * Heat hit 100: the core fires on its own. EMBER takes hull damage and the
 * blast drags a ring of void rocks inward. This is the aggressive-run tax.
 */
function igniteCore(state: GameState): void {
  state.heat = HEAT.igniteReset;
  state.hull -= HEAT.igniteDamage;
  state.hitFlash = 1;
  state.flash = Math.max(state.flash, 0.42);
  state.shake = Math.max(state.shake, 15);
  sparkBurst(state, state.comet.x, state.comet.y, 54, 12, 250);
  toast(state, `CORE IGNITION · HULL -${HEAT.igniteDamage} · VOID ROCKS PULLED IN`, 'rose');
  for (let i = 0; i < HEAT.igniteRocks; i++) {
    const a = state.rand.range(0, Math.PI * 2);
    const dist = state.rand.range(150, 270);
    const speed = state.rand.range(55, 115);
    state.rocks.push({
      x: state.comet.x + Math.cos(a) * dist,
      y: state.comet.y + Math.sin(a) * dist,
      vx: -Math.cos(a) * speed,
      vy: -Math.sin(a) * speed,
      r: state.rand.range(12, 20),
      rot: state.rand.range(0, Math.PI * 2),
      spin: state.rand.range(-0.5, 0.5),
      seed: state.rand.int(1, 0x7fffffff),
      kind: 'void',
      life: 9,
    });
  }
  if (state.hull <= 0) {
    state.hull = 0;
    killComet(state, 'CORE IGNITION — EMBER BURNED OUT');
  }
}

/** VENT: pay shards to dump heat before ignition. Shards are also BURST and ORBIT fuel. */
function doVent(state: GameState): void {
  if (ventCooldown > 0 || state.mode !== 'playing') return;
  if (state.heat < 12) {
    toast(state, 'CORE ALREADY COOL', 'jade');
    return;
  }
  if (state.shards < HEAT.ventCost) {
    toast(state, `NEED ${HEAT.ventCost} SHARDS TO VENT — FLY WIDE TO COOL`, 'rose');
    return;
  }
  state.shards -= HEAT.ventCost;
  state.heat = Math.max(0, state.heat - HEAT.ventDrop);
  ventCooldown = 0.45;
  sparkBurst(state, state.comet.x, state.comet.y, 20, 180, 120);
  floatText(
    state,
    state.comet.x,
    state.comet.y - 30,
    'HEAT VENTED',
    '#a8e2ff',
    'rgba(80,170,255,0.85)',
    15,
  );
  toast(state, `HEAT VENTED · -${HEAT.ventCost} SHARDS · ${Math.round(state.heat)}%`, 'jade');
}

function updateTimers(state: GameState, dt: number): void {
  state.waveTimer = Math.max(0, state.waveTimer - dt);
  const sling = state.slingFlash;
  if (sling) {
    sling.age += dt;
    if (sling.age > 1.0) state.slingFlash = null;
  }
}

function clearWave(state: GameState): void {
  const bonus = 320 + state.wave * 120;
  addScore(state, bonus);
  state.stats.waves += bonus;
  state.mode = 'pick';
  state.pickChoices = rollUpgrades(state.rand, 3);
  state.shardsOnField = [];
  state.rocks = [];
  state.flares = [];
  state.orbit = null;
  state.comet.vx = 0;
  state.comet.vy = 0;
  if (state.wave >= 9) {
    state.mode = 'victory';
    addScore(state, 2400);
    state.stats.waves += 2400;
  }
}

export function chooseUpgrade(state: GameState, index: number): void {
  if (state.mode !== 'pick') return;
  const id = state.pickChoices[index];
  if (!id) return;
  applyUpgrade(state, id);
  state.mode = 'playing';
  state.wave += 1;
  beginWave(state, state.wave);
}

export function beginWave(state: GameState, wave: number): void {
  const spec = waveSpec(wave);
  state.wave = wave;
  state.waveName = spec.name;
  state.waveTimer = spec.duration;
  state.waveDuration = spec.duration;
  state.rocks = [];
  state.flares = [];
  state.shardsOnField = [];
  state.boss = null;
  state.wind = spec.wind;
  state.spawnClock = { rock: 1.1, shard: 0.35, flare: 2.4 };
  state.kingLoom = spec.boss === 'loom' ? 1 : spec.boss === 'fight' ? 0.55 : 0;
  state.planets = createPlanetsForWave(wave, state.seed + state.runs * 13);
  if (spec.boss !== 'none') {
    createBoss(state, spec.boss);
  }
  if (state.pendingHarvest > 0) {
    state.shards += state.pendingHarvest;
    toast(state, `ORBIT HARVEST +${state.pendingHarvest} SHARDS`, 'jade');
    state.pendingHarvest = 0;
  }
  const comet = freshComet(640, 410, -Math.PI / 2);
  state.comet = comet;
  state.invuln = 1.6;
  state.heat = Math.max(HEAT.start, state.heat * 0.55);
  state.multiplier = 1;
  state.chainTimer = 0;
  state.mode = 'playing';
  toast(state, `WAVE ${wave} · ${spec.name}`, 'gold');
  for (let i = 0; i < 7; i++) spawnShard(state);
  if (spec.flareRate > 0) spawnFlare(state, 8);
}

function updateEffects(state: GameState, dt: number): void {
  for (const burst of state.bursts) burst.age += dt;
  state.bursts = state.bursts.filter((b) => b.age < b.life);
  for (const spark of state.sparks) {
    spark.age += dt;
    spark.x += spark.vx * dt;
    spark.y += spark.vy * dt;
    spark.vx *= 0.96;
    spark.vy *= 0.96;
  }
  state.sparks = state.sparks.filter((s) => s.age < s.life);
  for (const f of state.floats) {
    f.age += dt;
    f.y += f.vy * dt;
    f.vy *= 0.97;
  }
  state.floats = state.floats.filter((f) => f.age < f.life);
  for (const t of state.toasts) t.age += dt;
  state.toasts = state.toasts.filter((t) => t.age < t.life);
  if (state.comet.trail.length) {
    for (const point of state.comet.trail) {
      point.age += dt;
    }
    state.comet.trail = state.comet.trail.filter((p) => p.age < 0.9);
  }
}

export function restartRun(state: GameState): void {
  const fresh = createLiveGame((state.seed + 0x9e37) >>> 0, state.runs, state.best);
  fresh.time = 0;
  Object.assign(state, fresh);
  burstCooldown = 0;
  orbitCooldown = 0;
  ventCooldown = 0;
  beginWave(state, 1);
}

export function debugOrbitAround(state: GameState, planet: Planet): void {
  state.orbit = {
    planet,
    angle: 0,
    radius: planet.r * 1.42,
    timer: 99,
    harvested: false,
  };
}

export const __updateInternals = { burstCooldown, orbitCooldown, ventCooldown };
