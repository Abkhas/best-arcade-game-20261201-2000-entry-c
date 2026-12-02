// Frozen, deterministic save states for the four screenshots.
// Every shot shares WAVE 6 / 18,940 / x8 / HEAT 74% / HULL 64% / SHARDS 27 / LIVES 4.

import { FIXED_SEED, VIEW } from './config';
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

export type ShotKind = 'cover' | 'pick' | 'gameover' | 'starfall';

export function buildStagedState(kind: ShotKind, seed = FIXED_SEED): GameState {
  const state = createLiveGame(seed, 23, 21480);
  syncSaveForScreenshot(state);
  state.staged = true;
  state.mode = 'playing';
  state.wave = 6;
  state.waveName = 'FLARE RUN';
  state.waveTimer = 38;
  state.waveDuration = 60;
  state.hull = 64;
  state.shards = 27;
  state.lives = 4;
  state.heat = 74;
  state.multiplier = 8;
  state.chainTimer = 3.4;
  state.maxChain = 8;
  state.planets = createPlanetsForWave(6, seed);
  state.rocks = [];
  state.shardsOnField = [];
  state.sparks = [];
  state.floats = [];
  state.toasts = [];
  state.bursts = [];
  state.invuln = 0;
  state.time = 14.2;

  const rand = new Rand(seed ^ 0x1894);
  state.boss = createBoss(state, 'loom');
  if (state.boss) {
    state.boss.hostile = false;
    state.boss.visible = true;
    state.boss.hp = 2;
    state.boss.maxHp = 5;
    state.boss.state = 'PULL';
    state.boss.stateTime = 1.7;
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
  } else if (kind === 'starfall') {
    configureStarfall(state, rand);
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
  state.multiplier = 8;
  state.heat = 74;

  if (state.boss) {
    state.boss.x = 640;
    state.boss.y = 112;
    state.boss.r = 46;
    state.boss.state = 'PULL';
    state.boss.stateTime = 1.7;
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

function configureStarfall(state: GameState, rand: Rand): void {
  state.time = 21.6;
  const angle = -0.42;
  const head = { x: 724, y: 404 };
  state.comet.x = head.x;
  state.comet.y = head.y;
  state.comet.angle = angle;
  state.comet.vx = Math.cos(angle) * 560;
  state.comet.vy = Math.sin(angle) * 560;
  state.comet.trail = makeTrail(head, angle, 30, 7.4);
  state.multiplier = 8;

  if (state.boss) {
    state.boss.visible = false;
  }

  state.shardsOnField = [];
  for (let i = 0; i < 92; i++) {
    const x = rand.range(40, VIEW.width - 40);
    const y = rand.range(-30, VIEW.height + 10);
    const near = Math.hypot(x - 700, y - 330);
    if (near < 120) continue;
    const shard: Shard = {
      x,
      y,
      vx: rand.range(-16, 12),
      vy: rand.range(60, 190),
      phase: rand.range(0, Math.PI * 2),
      size: rand.range(3.4, 8.4),
      value: 1,
      magnet: false,
      age: 0,
    };
    state.shardsOnField.push(shard);
  }
  for (let i = 0; i < 22; i++) {
    const x = 690 + rand.range(-160, 160);
    const y = 330 + rand.range(-120, 120);
    state.shardsOnField.push({
      x,
      y,
      vx: rand.range(-30, 30),
      vy: rand.range(20, 120),
      phase: rand.range(0, Math.PI * 2),
      size: rand.range(5, 9),
      value: 1,
      magnet: false,
      age: 0,
    });
  }

  state.rocks = [
    makeRock(rand, 1190, 620, 16),
    makeRock(rand, 180, 190, 18),
    makeRock(rand, 1150, 190, 13),
    makeRock(rand, 430, 620, 14),
  ];

  state.flares[0].countdown = 6;
  state.flares[0].total = 8;
  state.flares[0].x = 1146;
  state.flares[0].y = 566;

  state.sparks = Array.from({ length: 34 }, () => {
    const a = rand.range(0, Math.PI * 2);
    const r = rand.range(20, 160);
    return {
      x: 706 + Math.cos(a) * r,
      y: 388 + Math.sin(a) * r,
      vx: Math.cos(a) * rand.range(10, 80),
      vy: Math.sin(a) * rand.range(10, 80),
      age: rand.range(0, 0.4),
      life: rand.range(0.4, 0.9),
      size: rand.range(0.8, 2.6),
      hue: rand.pick([30, 44, 350, 20]),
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
  state.maxChain = 8;
  state.comet.trail = [];
  state.comet.alive = false;
  state.boss = null;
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
