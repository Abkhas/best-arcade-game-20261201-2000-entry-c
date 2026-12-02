// Frozen, deterministic save states for the four screenshots.
// Every shot shares WAVE 9 / DAWN / 24,760 / x16 / HEAT 58% / HULL 57% /
// SHARDS 34 / LIVES 5 / BOSS 1 HP, all read straight from SAVE_STATE so the
// dossier and the pixels can never drift apart.

import { FIXED_SEED, SAVE_STATE, VIEW } from './config';
import { createBoss } from './boss';
import { createPlanetsForWave } from './planets';
import { Rand } from './rng';
import {
  createLiveGame,
  syncSaveForScreenshot,
  type GameState,
  type Rock,
  type Shard,
} from './state';

export type ShotKind = 'cover' | 'pick' | 'gameover' | 'heat';

export function buildStagedState(kind: ShotKind, seed = FIXED_SEED): GameState {
  const state = createLiveGame(seed, SAVE_STATE.runs, SAVE_STATE.best);
  syncSaveForScreenshot(state);
  state.staged = true;
  state.mode = 'playing';
  state.planets = createPlanetsForWave(SAVE_STATE.wave, seed);
  state.rocks = [];
  state.shardsOnField = [];
  state.sparks = [];
  state.floats = [];
  state.toasts = [];
  state.bursts = [];
  state.invuln = 0;
  state.chainTimer = 3.8;
  state.time = 18.4;

  const rand = new Rand(seed ^ 0x1894);
  state.boss = createBoss(state, 'fight');
  if (state.boss) {
    state.boss.hostile = true;
    state.boss.visible = true;
    state.boss.hp = SAVE_STATE.bossHp;
    state.boss.maxHp = SAVE_STATE.bossHpMax;
    state.boss.state = 'PULL';
    state.boss.stateTime = 1.4;
    state.boss.stateDuration = 4.2;
    state.boss.ringAngle = 1.3;
    state.boss.pulse = 0;
  }

  state.flares = [
    {
      x: 1144,
      y: 526,
      angle: Math.PI / 2,
      countdown: 8,
      total: 8,
      phase: 'charging',
      radius: 0,
      seed: 8141,
      side: 'right',
    },
    {
      x: 702,
      y: 762,
      angle: 0,
      countdown: 14,
      total: 14,
      phase: 'charging',
      radius: 0,
      seed: 2210,
      side: 'bottom',
    },
  ];

  if (kind === 'cover') {
    configureCover(state, rand);
  } else if (kind === 'heat') {
    configureHeat(state, rand);
  } else if (kind === 'pick') {
    configureBetweenWaves(state, rand);
  } else {
    configureGameOver(state, rand);
  }
  return state;
}

function configureCover(state: GameState, rand: Rand): void {
  state.time = 14.2;
  const angle = -0.5;
  const head = { x: 900, y: 336 };
  state.comet.x = head.x;
  state.comet.y = head.y;
  state.comet.angle = angle;
  state.comet.vx = Math.cos(angle) * 520;
  state.comet.vy = Math.sin(angle) * 520;
  state.comet.trail = makeTrail(head, angle, 34, 8.6);

  if (state.boss) {
    state.boss.x = 640;
    state.boss.y = 112;
    state.boss.r = 46;
    state.boss.hostile = true;
    state.boss.state = 'PULL';
    state.boss.stateTime = 1.1;
    state.boss.stateDuration = 4.2;
  }

  state.shardsOnField = scatterShards(rand, 56, [
    { x: 760, y: 300, radius: 210 },
    { x: 520, y: 470, radius: 190 },
    { x: 1080, y: 400, radius: 190 },
  ]);
  addShardAt(state, 800, 390, 7.4);
  addShardAt(state, 838, 418, 6.2);
  addShardAt(state, 734, 340, 6.8);
  addShardAt(state, 894, 352, 7.6);

  state.rocks = [
    makeRock(rand, 1084, 186, 24),
    makeRock(rand, 1228, 420, 19),
    makeRock(rand, 792, 640, 21),
    makeRock(rand, 446, 612, 18),
    makeRock(rand, 168, 238, 22),
    makeRock(rand, 358, 112, 16),
    makeRock(rand, 612, 556, 14),
  ];

  state.sparks = Array.from({ length: 26 }, (_, i) => {
    const a = rand.range(0, Math.PI * 2);
    const r = rand.range(20, 110);
    return {
      x: 936 + Math.cos(a) * r,
      y: 292 + Math.sin(a) * r,
      vx: Math.cos(a) * rand.range(10, 60),
      vy: Math.sin(a) * rand.range(10, 60),
      age: rand.range(0, 0.4),
      life: rand.range(0.4, 0.9),
      size: rand.range(0.8, 2.4),
      hue: rand.pick([28, 40, 340, 16]),
    };
  });
}

/**
 * The HEAT moment: EMBER has just whipped around ORIN-4's gravity ring and the
 * tail is still bent along the planet's right side. One flare is charging, the
 * King is down to its last HP, and the HUD reads the authored 58% / x16.
 */
function configureHeat(state: GameState, rand: Rand): void {
  state.time = 18.4;
  const head = { x: 306, y: 218 };
  const angle = -2.3;
  state.comet.x = head.x;
  state.comet.y = head.y;
  state.comet.angle = angle;
  state.comet.vx = Math.cos(angle) * 610;
  state.comet.vy = Math.sin(angle) * 610;
  state.comet.trail = arcTrail(
    [
      { x: 306, y: 218 },
      { x: 340, y: 248 },
      { x: 370, y: 282 },
      { x: 378, y: 314 },
      { x: 380, y: 348 },
      { x: 372, y: 380 },
      { x: 352, y: 408 },
      { x: 322, y: 428 },
      { x: 286, y: 438 },
      { x: 246, y: 436 },
      { x: 208, y: 422 },
      { x: 176, y: 400 },
      { x: 150, y: 374 },
    ],
    40,
  );

  if (state.boss) {
    state.boss.x = 640;
    state.boss.y = 118;
    state.boss.r = 50;
    state.boss.hostile = true;
    state.boss.hp = SAVE_STATE.bossHp;
    state.boss.maxHp = SAVE_STATE.bossHpMax;
    state.boss.state = 'PULL';
    state.boss.stateTime = 1.6;
    state.boss.stateDuration = 4.2;
  }

  state.flares = [
    {
      x: 1186,
      y: 580,
      angle: Math.PI / 2,
      countdown: 4,
      total: 8,
      phase: 'charging',
      radius: 0,
      seed: 4417,
      side: 'right',
    },
  ];

  state.shardsOnField = scatterShards(rand, 28, [
    { x: 470, y: 292, radius: 110 },
    { x: 430, y: 470, radius: 100 },
    { x: 176, y: 246, radius: 70 },
  ]);
  addShardAt(state, 348, 272, 7.2);
  addShardAt(state, 416, 338, 8.1);
  addShardAt(state, 392, 396, 6.6);
  addShardAt(state, 206, 356, 7.8);

  state.rocks = [
    makeRock(rand, 1072, 216, 20),
    makeRock(rand, 1200, 508, 16),
    makeRock(rand, 862, 602, 15),
    makeRock(rand, 226, 596, 14),
  ];

  state.floats = [
    {
      x: 344,
      y: 190,
      vy: -18,
      text: '+17 HEAT',
      age: 0.12,
      life: 0.95,
      size: 18,
      color: '#ffcf9a',
      glow: 'rgba(255,80,60,0.95)',
    },
  ];

  state.sparks = Array.from({ length: 30 }, () => {
    const a = rand.range(0, Math.PI * 2);
    const r = rand.range(18, 96);
    return {
      x: 322 + Math.cos(a) * r,
      y: 246 + Math.sin(a) * r,
      vx: Math.cos(a) * rand.range(10, 70),
      vy: Math.sin(a) * rand.range(10, 70),
      age: rand.range(0, 0.4),
      life: rand.range(0.4, 0.9),
      size: rand.range(0.8, 2.5),
      hue: rand.pick([28, 40, 348, 16]),
    };
  });
}

function configureBetweenWaves(state: GameState, rand: Rand): void {
  state.mode = 'pick';
  state.time = 9.8;
  state.pickChoices = ['wider', 'burst', 'hull'];
  const angle = -0.2;
  state.comet.x = 690;
  state.comet.y = 330;
  state.comet.angle = angle;
  state.comet.vx = 180;
  state.comet.vy = -60;
  state.comet.trail = makeTrail({ x: 690, y: 330 }, angle, 18, 6);
  state.shardsOnField = scatterShards(rand, 26, [
    { x: 420, y: 520, radius: 180 },
    { x: 1000, y: 520, radius: 160 },
  ]);
  state.rocks = [
    makeRock(rand, 1100, 600, 18),
    makeRock(rand, 220, 180, 16),
  ];
  state.comet.alive = false;
  state.flares = [];
  if (state.boss) {
    state.boss.visible = false;
  }
}

function configureGameOver(state: GameState, rand: Rand): void {
  state.mode = 'gameover';
  state.time = 26.8;
  state.deathReason = 'SOLAR FLARE — THE CORONA CAUGHT EMBER';
  state.bossSlain = true;
  state.bossSlainName = 'THE VOID KING';
  state.maxChain = SAVE_STATE.maxChain;
  state.comet.trail = [];
  state.comet.alive = false;
  state.boss = null;
  state.floats = [];
  state.flares = [
    {
      x: 1120,
      y: 552,
      angle: Math.PI / 2,
      countdown: 3,
      total: 8,
      phase: 'charging',
      radius: 0,
      seed: 514,
      side: 'right',
    },
  ];
  state.shardsOnField = scatterShards(rand, 20, [
    { x: 420, y: 400, radius: 240 },
    { x: 900, y: 520, radius: 220 },
  ]);
  state.rocks = [
    makeRock(rand, 1040, 250, 17),
    makeRock(rand, 330, 590, 14),
  ];
}

function makeTrail(
  head: { x: number; y: number },
  angle: number,
  count: number,
  spacing: number,
): { x: number; y: number; age: number }[] {
  const trail: { x: number; y: number; age: number }[] = [];
  const nx = Math.cos(angle + Math.PI / 2);
  const ny = Math.sin(angle + Math.PI / 2);
  for (let i = 0; i < count; i++) {
    const d = i * spacing;
    const bend = Math.sin(i * 0.18) * i * 0.55;
    trail.push({
      x: head.x - Math.cos(angle) * d + nx * bend,
      y: head.y - Math.sin(angle) * d + ny * bend,
      age: i * 0.018,
    });
  }
  return trail;
}

/** Evenly resamples a hand-drawn spine so the comet tail keeps an unbroken arc. */
function arcTrail(
  spine: { x: number; y: number }[],
  count: number,
): { x: number; y: number; age: number }[] {
  const lengths: number[] = [0];
  let total = 0;
  for (let i = 1; i < spine.length; i++) {
    total += Math.hypot(spine[i].x - spine[i - 1].x, spine[i].y - spine[i - 1].y);
    lengths.push(total);
  }
  const trail: { x: number; y: number; age: number }[] = [];
  let seg = 0;
  for (let i = 0; i < count; i++) {
    const target = (i / (count - 1)) * total;
    while (seg < lengths.length - 2 && lengths[seg + 1] < target) seg += 1;
    const span = lengths[seg + 1] - lengths[seg] || 1;
    const t = Math.max(0, Math.min(1, (target - lengths[seg]) / span));
    trail.push({
      x: spine[seg].x + (spine[seg + 1].x - spine[seg].x) * t,
      y: spine[seg].y + (spine[seg + 1].y - spine[seg].y) * t,
      age: i * 0.014,
    });
  }
  return trail;
}

function scatterShards(
  rand: Rand,
  count: number,
  clusters: { x: number; y: number; radius: number }[],
): Shard[] {
  const shards: Shard[] = [];
  for (let i = 0; i < count; i++) {
    const cluster = clusters[i % clusters.length];
    const a = rand.range(0, Math.PI * 2);
    const r = Math.sqrt(rand.float()) * cluster.radius;
    const x = Math.min(VIEW.width - 50, Math.max(50, cluster.x + Math.cos(a) * r));
    const y = Math.min(VIEW.height - 70, Math.max(70, cluster.y + Math.sin(a) * r * 0.8));
    shards.push({
      x,
      y,
      vx: rand.range(-10, 10),
      vy: rand.range(6, 30),
      phase: rand.range(0, Math.PI * 2),
      size: rand.range(4.6, 8.4),
      value: 1,
      magnet: false,
      age: 0,
    });
  }
  return shards;
}

function addShardAt(state: GameState, x: number, y: number, size: number): void {
  state.shardsOnField.push({
    x,
    y,
    vx: 0,
    vy: 10,
    phase: 1.2,
    size,
    value: 1,
    magnet: false,
    age: 0,
  });
}

function makeRock(rand: Rand, x: number, y: number, r: number): Rock {
  return {
    x,
    y,
    vx: rand.range(-6, 6),
    vy: rand.range(4, 14),
    r,
    rot: rand.range(0, Math.PI * 2),
    spin: rand.range(-0.5, 0.5),
    seed: rand.int(1, 0x7fffffff),
    kind: 'void',
    life: 99,
  };
}
