// VOIDSLING — global tuning, palette, wave names, and the fixed save state
// shared by every screenshot. All numbers on the score sheet are authored here.

export const VIEW = {
  width: 1280,
  height: 720,
} as const;

/** The one save state every screenshot inherits (wave 9, 0:52 left). */
export const SAVE_STATE = {
  wave: 9,
  waveName: 'DAWN',
  score: 24760,
  best: 28940,
  runs: 31,
  lives: 5,
  shards: 34,
  hull: 57,
  hullMax: 100,
  multiplier: 16,
  heat: 58,
  waveTimer: 52,
  waveDuration: 60,
  bossHp: 1,
  bossHpMax: 5,
  maxChain: 16,
} as const;

/** Six lines that add up, exactly, to 24,760. */
export const SCORE_BREAKDOWN = [
  { label: 'STAR SHARDS', value: 7940 },
  { label: 'SLINGSHOT CHAIN', value: 6180 },
  { label: 'WAVE CLEARS', value: 3960 },
  { label: 'ROCK BURSTS', value: 2760 },
  { label: 'ORBIT HARVESTS', value: 2380 },
  { label: 'BOSS DAMAGE', value: 1540 },
] as const;

export const WAVE_NAMES = [
  'DRIFT',
  'SHOWER',
  'THE KING',
  'CROSSWIND',
  'ROCK STORM',
  'FLARE RUN',
  'STARFALL',
  'THE KING RETURNS',
  'DAWN',
] as const;

export const PALETTE = {
  void: '#09050c',
  ink: '#170a14',
  plum: '#33122e',
  wine: '#5c1a35',
  rust: '#a63a22',
  ember: '#ff7832',
  amber: '#ffb345',
  gold: '#ffd477',
  cream: '#fff2dc',
  rose: '#ff5677',
  pink: '#ff9ab8',
  magenta: '#d64dff',
  jade: '#79f0c8',
  ice: '#a8e2ff',
  coal: '#1d0f18',
} as const;

export const FONTS = {
  display: 'Georgia, "Palatino Linotype", "Book Antiqua", serif',
  ui: '"Trebuchet MS", "Segoe UI", Tahoma, sans-serif',
  mono: '"Lucida Console", "Courier New", monospace',
} as const;

export const COMET = {
  radius: 9,
  turnRate: 3.55, // rad / s
  thrust: 332, // px / s^2
  drag: 0.36, // per second
  maxSpeed: 760,
  reverseThrust: 150,
  respawnInvuln: 2.4,
} as const;

export const SLING = {
  bandStart: 1.06, // × planet radius — touching below the band is fatal
  bandOuter: 1.78,
  speedGain: 430, // extra px/s at the razor edge of the ring
  baseScore: 90,
  chainLife: 5.4,
  maxMultiplier: 16,
} as const;

export const BURST = {
  cost: 10,
  radius: 210,
  rockScore: 60,
  bossRange: 300,
} as const;

export const ORBIT = {
  cost: 5,
  duration: 2.4,
  harvest: 20,
  range: 340,
} as const;

export const HULL = {
  rockDamage: 24,
  flareDamage: 40,
  bossScrape: 18,
  shardRepair: 0.7,
  max: 100,
} as const;

/**
 * DEEPER HEAT — the second system.
 *
 * Slingshot passes pour heat into the core: a grazing pass adds 17, a wide
 * one only 6. From wave 6 the field itself radiates 1.6 heat/s. The only vent
 * is eating shards — 4 heat each — and those are the same shards that bank
 * score, patch the hull (+0.7) and pay for BURST (10) / ORBIT LOCK (5), so
 * spending them cuts your cooling reserve. At 100 the core OVERHEATS: the
 * multiplier collapses to x1, the hull takes 15, and the core drops to 40.
 * The chain decays on its own unless you keep slinging, so safe play bleeds out.
 */
export const HEAT = {
  max: 100,
  start: 16,
  slingMin: 6,
  slingMax: 17,
  ambient: 1.6,
  ambientFromWave: 6,
  ventPerShard: 4,
  overheatHull: 15,
  overheatReset: 40,
  scoreBonus: 0.75,
  warnAt: 78,
} as const;

export const FIXED_SEED = 0x5eed_1894;
