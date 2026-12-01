// VOIDSLING — global tuning, palette, wave names, and the fixed save state
// shared by every screenshot. All numbers on the score sheet are authored here.

export const VIEW = {
  width: 1280,
  height: 720,
} as const;

/** The one save state every screenshot inherits (wave 7, 0:47 left). */
export const SAVE_STATE = {
  wave: 7,
  waveName: 'STARFALL',
  score: 14260,
  best: 14260,
  runs: 19,
  lives: 3,
  shards: 12,
  hull: 78,
  hullMax: 100,
  multiplier: 8,
  waveTimer: 47,
  waveDuration: 60,
  bossHp: 3,
  bossHpMax: 5,
  maxChain: 8,
} as const;

/** Six lines that add up, exactly, to 14,260. */
export const SCORE_BREAKDOWN = [
  { label: 'STAR SHARDS', value: 4480 },
  { label: 'SLINGSHOT CHAIN', value: 3920 },
  { label: 'WAVE CLEARS', value: 2250 },
  { label: 'ROCK BURSTS', value: 1610 },
  { label: 'ORBIT HARVESTS', value: 1200 },
  { label: 'BOSS DAMAGE', value: 800 },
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

export const FIXED_SEED = 0x5eed_1426;
