// The nine named waves, their weather, and the spawning rules for shards,
// void rocks, and solar flares.

import { VIEW, WAVE_NAMES } from './config';
import type { Flare, GameState, Rock, Shard } from './state';
import { nearestPlanet } from './planets';

export interface WaveSpec {
  name: string;
  duration: number;
  rockRate: number; // seconds between rocks (smaller = denser)
  rockSize: [number, number];
  shardRate: number;
  flareRate: number; // 0 = none
  boss: 'none' | 'loom' | 'fight';
  wind: number;
  sky: number; // backdrop warmth 0..1
}

export const WAVES: WaveSpec[] = [
  { name: WAVE_NAMES[0], duration: 38, rockRate: 1.9, rockSize: [12, 20], shardRate: 0.55, flareRate: 0, boss: 'none', wind: 0, sky: 0.25 },
  { name: WAVE_NAMES[1], duration: 42, rockRate: 1.05, rockSize: [12, 22], shardRate: 0.7, flareRate: 0, boss: 'none', wind: 4, sky: 0.38 },
  { name: WAVE_NAMES[2], duration: 52, rockRate: 1.7, rockSize: [12, 20], shardRate: 0.8, flareRate: 0, boss: 'fight', wind: 0, sky: 0.5 },
  { name: WAVE_NAMES[3], duration: 44, rockRate: 0.95, rockSize: [12, 24], shardRate: 0.6, flareRate: 0, boss: 'none', wind: 26, sky: 0.42 },
  { name: WAVE_NAMES[4], duration: 46, rockRate: 0.52, rockSize: [10, 26], shardRate: 0.85, flareRate: 0, boss: 'none', wind: 0, sky: 0.55 },
  { name: WAVE_NAMES[5], duration: 44, rockRate: 1.1, rockSize: [12, 22], shardRate: 0.7, flareRate: 9.5, boss: 'none', wind: 8, sky: 0.7 },
  { name: WAVE_NAMES[6], duration: 60, rockRate: 1.4, rockSize: [12, 22], shardRate: 0.26, flareRate: 13, boss: 'loom', wind: 6, sky: 0.95 },
  { name: WAVE_NAMES[7], duration: 58, rockRate: 1.0, rockSize: [12, 24], shardRate: 0.6, flareRate: 11, boss: 'fight', wind: 10, sky: 0.82 },
  { name: WAVE_NAMES[8], duration: 60, rockRate: 1.3, rockSize: [12, 22], shardRate: 0.38, flareRate: 15, boss: 'none', wind: 0, sky: 1 },
];

export function waveSpec(wave: number): WaveSpec {
  return WAVES[Math.min(WAVES.length - 1, Math.max(0, wave - 1))];
}

function edgePoint(state: GameState, minCometDist = 210): { x: number; y: number } {
  const rand = state.rand;
  for (let attempt = 0; attempt < 12; attempt++) {
    const side = rand.int(0, 3);
    let x = 0;
    let y = 0;
    if (side === 0) {
      x = rand.range(40, VIEW.width - 40);
      y = -30;
    } else if (side === 1) {
      x = VIEW.width + 30;
      y = rand.range(50, VIEW.height - 50);
    } else if (side === 2) {
      x = rand.range(40, VIEW.width - 40);
      y = VIEW.height + 30;
    } else {
      x = -30;
      y = rand.range(50, VIEW.height - 50);
    }
    if (Math.hypot(x - state.comet.x, y - state.comet.y) > minCometDist) return { x, y };
  }
  return { x: 30, y: 60 };
}

export function spawnRock(state: GameState, kind: Rock['kind'] = 'void', at?: { x: number; y: number }): Rock {
  const rand = state.rand;
  const spec = waveSpec(state.wave);
  const point = at ?? edgePoint(state);
  const sizeRoll = rand.range(spec.rockSize[0], spec.rockSize[1]);
  const aim = Math.atan2(VIEW.height * 0.5 - point.y, VIEW.width * 0.5 - point.x) + rand.range(-0.35, 0.35);
  const speed = rand.range(46, 96) + state.wave * 3;
  const rock: Rock = {
    x: point.x,
    y: point.y,
    vx: Math.cos(aim) * speed + state.wind,
    vy: Math.sin(aim) * speed,
    r: sizeRoll,
    rot: rand.range(0, Math.PI * 2),
    spin: rand.range(-1.2, 1.2),
    seed: rand.int(1, 0x7fffffff),
    kind,
    life: 18,
  };
  state.rocks.push(rock);
  return rock;
}

export function spawnShard(state: GameState, at?: { x: number; y: number }, value = 1): Shard {
  const rand = state.rand;
  let x = at?.x ?? 0;
  let y = at?.y ?? 0;
  if (!at) {
    const fromSky = rand.chance(0.55);
    if (fromSky) {
      x = rand.range(70, VIEW.width - 70);
      y = -18;
    } else {
      const planet = nearestPlanet(state.planets, rand.range(0, VIEW.width), rand.range(0, VIEW.height));
      if (planet && rand.chance(0.7)) {
        const angle = rand.range(0, Math.PI * 2);
        const dist = planet.r * rand.range(2.2, 3.6);
        x = planet.x + Math.cos(angle) * dist;
        y = planet.y + Math.sin(angle) * dist * 0.8;
      } else {
        x = rand.range(60, VIEW.width - 60);
        y = rand.range(80, VIEW.height - 80);
      }
    }
  }
  const shard: Shard = {
    x,
    y,
    vx: rand.range(-14, 14),
    vy: rand.range(8, 34),
    phase: rand.range(0, Math.PI * 2),
    size: rand.range(4.2, 6.4),
    value,
    magnet: false,
    age: 0,
  };
  state.shardsOnField.push(shard);
  return shard;
}

export function spawnFlare(state: GameState, countdown = 8): Flare {
  const rand = state.rand;
  const sideRoll = rand.pick(['left', 'right', 'top'] as const);
  let x = 0;
  let y = 0;
  let angle = 0;
  if (sideRoll === 'left') {
    x = 30;
    y = rand.range(180, VIEW.height - 140);
    angle = -Math.PI / 2;
  } else if (sideRoll === 'right') {
    x = VIEW.width - 30;
    y = rand.range(180, VIEW.height - 140);
    angle = Math.PI / 2;
  } else {
    x = rand.range(240, VIEW.width - 240);
    y = 26;
    angle = 0;
  }
  const flare: Flare = {
    x,
    y,
    angle,
    countdown,
    total: countdown,
    phase: 'charging',
    radius: 0,
    seed: rand.int(1, 0x7fffffff),
    side: sideRoll,
  };
  state.flares.push(flare);
  return flare;
}

/** Runs the wave's spawn clocks and threat weather. */
export function updateWaveSpawner(state: GameState, dt: number): void {
  const spec = waveSpec(state.wave);
  const clock = state.spawnClock;

  if (spec.rockRate > 0) {
    clock.rock -= dt;
    if (clock.rock <= 0) {
      clock.rock = spec.rockRate * state.rand.range(0.7, 1.3);
      spawnRock(state);
      if (state.wave >= 5 && state.rand.chance(0.28)) spawnRock(state);
    }
  }

  clock.shard -= dt;
  if (clock.shard <= 0) {
    clock.shard = spec.shardRate * state.rand.range(0.7, 1.3);
    spawnShard(state);
    if (state.wave === 7 && state.rand.chance(0.7)) {
      spawnShard(state);
      if (state.rand.chance(0.35)) spawnShard(state);
    }
  }

  if (spec.flareRate > 0) {
    clock.flare -= dt;
    const active = state.flares.filter((f) => f.phase === 'charging').length;
    if (clock.flare <= 0 && active < 2) {
      clock.flare = spec.flareRate * state.rand.range(0.85, 1.2);
      spawnFlare(state, 8);
    }
  }
}
