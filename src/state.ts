// The shape of a run: comet, planets, threats, score economy, staged save flags.

import { COMET, HEAT, HULL, SAVE_STATE, SLING, WAVE_NAMES } from './config';
import { createPlanetsForWave } from './planets';
import { Rand } from './rng';

export type GameMode = 'playing' | 'pick' | 'gameover' | 'victory';

export interface Vec {
  x: number;
  y: number;
}

export interface PlanetMoon {
  dist: number;
  size: number;
  angle: number;
  speed: number;
  hue: number;
}

export interface Planet {
  id: number;
  name: string;
  x: number;
  y: number;
  r: number;
  mass: number;
  hue: number;
  seed: number;
  ring: boolean;
  ringTilt: number;
  ringInner: number;
  ringOuter: number;
  ringHue: number;
  spin: number;
  moons: PlanetMoon[];
  lastSling: number;
}

export interface Comet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  alive: boolean;
  thrusting: boolean;
  trail: { x: number; y: number; age: number }[];
}

export interface Shard {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  size: number;
  value: number;
  magnet: boolean;
  age: number;
}

export type RockKind = 'void' | 'debris' | 'devour';

export interface Rock {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  rot: number;
  spin: number;
  seed: number;
  kind: RockKind;
  targetX?: number;
  targetY?: number;
  life?: number;
}

export interface Flare {
  x: number;
  y: number;
  angle: number;
  countdown: number;
  total: number;
  phase: 'charging' | 'firing' | 'spent';
  radius: number;
  seed: number;
  side: 'left' | 'right' | 'top' | 'bottom';
}

export type BossState = 'PULL' | 'SPIN' | 'DEVOUR' | 'LOOM';

export interface Boss {
  x: number;
  y: number;
  r: number;
  hp: number;
  maxHp: number;
  state: BossState;
  stateTime: number;
  stateDuration: number;
  hostile: boolean;
  visible: boolean;
  ringAngle: number;
  pulse: number;
  devourFired: boolean;
  defeated: boolean;
}

export interface BurstRing {
  x: number;
  y: number;
  age: number;
  life: number;
  radius: number;
  hue: number;
}

export interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number;
  hue: number;
}

export interface FloatText {
  x: number;
  y: number;
  vy: number;
  text: string;
  age: number;
  life: number;
  size: number;
  color: string;
  glow: string;
}

export interface Toast {
  text: string;
  age: number;
  life: number;
  tone: 'gold' | 'rose' | 'jade';
}

export interface OrbitLock {
  planet: Planet;
  angle: number;
  radius: number;
  timer: number;
  harvested: boolean;
}

export interface RunStats {
  shards: number;
  sling: number;
  waves: number;
  bursts: number;
  orbit: number;
  boss: number;
}

export interface GameState {
  mode: GameMode;
  time: number;
  seed: number;
  rand: Rand;
  wave: number;
  waveName: string;
  waveTimer: number;
  waveDuration: number;
  score: number;
  best: number;
  runs: number;
  lives: number;
  shards: number;
  hull: number;
  hullMax: number;
  /** EMBER core heat: 0–100, raises score and risks ignition. */
  heat: number;
  multiplier: number;
  maxChain: number;
  chainTimer: number;
  chainLife: number;
  slingBonus: number;
  shardValue: number;
  freeBursts: number;
  pendingHarvest: number;
  comet: Comet;
  planets: Planet[];
  shardsOnField: Shard[];
  rocks: Rock[];
  flares: Flare[];
  boss: Boss | null;
  bursts: BurstRing[];
  sparks: Spark[];
  floats: FloatText[];
  toasts: Toast[];
  orbit: OrbitLock | null;
  invuln: number;
  shake: number;
  flash: number;
  hitFlash: number;
  slingFlash: { age: number; x: number; y: number; multiplier: number } | null;
  deathReason: string;
  bossSlain: boolean;
  bossSlainName: string;
  upgrades: string[];
  staged: boolean;
  stats: RunStats;
  spawnClock: { rock: number; shard: number; flare: number };
  wind: number;
  kingLoom: number;
  pickChoices: string[];
  timeOfDay: number;
}

export function formatNum(value: number): string {
  const rounded = Math.max(0, Math.round(value));
  const digits = String(rounded);
  let out = '';
  for (let i = 0; i < digits.length; i++) {
    if (i > 0 && (digits.length - i) % 3 === 0) out += ',';
    out += digits[i];
  }
  return out;
}

export function formatClock(seconds: number): string {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function addScore(state: GameState, amount: number): void {
  state.score += Math.max(0, Math.round(amount));
  if (state.score > state.best) state.best = state.score;
}

export function toast(state: GameState, text: string, tone: Toast['tone'] = 'gold'): void {
  state.toasts.unshift({ text, age: 0, life: 2.6, tone });
  if (state.toasts.length > 3) state.toasts.length = 3;
}

export function floatText(
  state: GameState,
  x: number,
  y: number,
  text: string,
  color = '#ffd477',
  glow = 'rgba(255,120,50,0.85)',
  size = 20,
): void {
  state.floats.push({
    x,
    y,
    vy: -30,
    text,
    age: 0,
    life: 1.15,
    size,
    color,
    glow,
  });
}

export function sparkBurst(
  state: GameState,
  x: number,
  y: number,
  count: number,
  hue: number,
  power = 130,
): void {
  const r = state.rand;
  for (let i = 0; i < count; i++) {
    const angle = r.range(0, Math.PI * 2);
    const speed = r.range(power * 0.2, power);
    state.sparks.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      age: 0,
      life: r.range(0.25, 0.8),
      size: r.range(0.8, 2.8),
      hue,
    });
  }
}

export function makePlanets(wave: number, seed: number): Planet[] {
  return createPlanetsForWave(wave, seed);
}

export function freshComet(x: number, y: number, angle = 0): Comet {
  return {
    x,
    y,
    vx: Math.cos(angle) * 90,
    vy: Math.sin(angle) * 90,
    angle,
    alive: true,
    thrusting: false,
    trail: [],
  };
}

export function createLiveGame(seed: number, runs = 19, best: number = SAVE_STATE.best): GameState {
  const rand = new Rand(seed);
  const state: GameState = {
    mode: 'playing',
    time: 0,
    seed,
    rand,
    wave: 1,
    waveName: WAVE_NAMES[0],
    waveTimer: 40,
    waveDuration: 40,
    score: 0,
    best,
    runs,
    lives: 3,
    shards: 6,
    hull: HULL.max,
    hullMax: HULL.max,
    heat: HEAT.start,
    multiplier: 1,
    maxChain: 1,
    chainTimer: 0,
    chainLife: SLING.chainLife,
    slingBonus: 0,
    shardValue: 20,
    freeBursts: 1,
    pendingHarvest: 0,
    comet: freshComet(VIEW_CENTER_X, VIEW_CENTER_Y, -Math.PI / 2),
    planets: makePlanets(1, seed),
    shardsOnField: [],
    rocks: [],
    flares: [],
    boss: null,
    bursts: [],
    sparks: [],
    floats: [],
    toasts: [],
    orbit: null,
    invuln: 1.8,
    shake: 0,
    flash: 0,
    hitFlash: 0,
    slingFlash: null,
    deathReason: '',
    bossSlain: false,
    bossSlainName: '',
    upgrades: [],
    staged: false,
    stats: { shards: 0, sling: 0, waves: 0, bursts: 0, orbit: 0, boss: 0 },
    spawnClock: { rock: 0.6, shard: 0.2, flare: 1.2 },
    wind: 0,
    kingLoom: 0,
    pickChoices: [],
    timeOfDay: 0,
  };
  return state;
}

// Mid-screen spawn point, kept as constants (the comet is not a screen edge).
const VIEW_CENTER_X = 640;
const VIEW_CENTER_Y = 390;

export function markBossSlain(state: GameState): void {
  state.bossSlain = true;
  state.bossSlainName = 'THE VOID KING';
}

export function chainUp(state: GameState, amount = 1): void {
  state.multiplier = Math.min(SLING.maxMultiplier, state.multiplier + amount);
  state.maxChain = Math.max(state.maxChain, state.multiplier);
  state.chainTimer = state.chainLife;
}

export function syncSaveForScreenshot(state: GameState): void {
  state.wave = SAVE_STATE.wave;
  state.waveName = SAVE_STATE.waveName;
  state.score = SAVE_STATE.score;
  state.best = SAVE_STATE.best;
  state.runs = SAVE_STATE.runs;
  state.lives = SAVE_STATE.lives;
  state.shards = SAVE_STATE.shards;
  state.hull = SAVE_STATE.hull;
  state.hullMax = SAVE_STATE.hullMax;
  state.heat = SAVE_STATE.heat;
  state.multiplier = SAVE_STATE.multiplier;
  state.maxChain = SAVE_STATE.maxChain;
  state.waveTimer = SAVE_STATE.waveTimer;
  state.waveDuration = SAVE_STATE.waveDuration;
}

/** Multiplier on sling and shard score from core heat (+0% cold → +75% hot). */
export function heatScoreFactor(state: GameState): number {
  return 1 + (state.heat / HEAT.max) * HEAT.scoreBonus;
}

export function newCometAt(x: number, y: number, angle: number): Comet {
  const c = freshComet(x, y, angle);
  c.trail = [];
  return c;
}

export const COMET_RADIUS = COMET.radius;
