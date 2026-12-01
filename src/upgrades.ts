// The pick-1-of-3 upgrades offered between waves.

import type { GameState } from './state';
import type { Rand } from './rng';

export interface UpgradeDef {
  id: string;
  title: string;
  kicker: string;
  detail: string;
  glyph: 'sling' | 'burst' | 'hull' | 'life' | 'chain' | 'shard';
  tone: string;
  apply: (state: GameState) => void;
}

export const UPGRADES: UpgradeDef[] = [
  {
    id: 'wider',
    title: 'WIDER SLINGSHOT',
    kicker: 'GRAVITY RING +45%',
    detail: 'The catch band grows. More room to thread the needle, same razor payoff.',
    glyph: 'sling',
    tone: '#ffd477',
    apply: (state) => {
      state.slingBonus += 0.45;
    },
  },
  {
    id: 'burst',
    title: '+1 BURST',
    kicker: 'FREE DETONATION',
    detail: 'One burst on the house. Clears void rock, cracks the event horizon.',
    glyph: 'burst',
    tone: '#ff8a63',
    apply: (state) => {
      state.freeBursts += 1;
    },
  },
  {
    id: 'hull',
    title: 'STRONGER HULL',
    kicker: `HULL MAX +20`,
    detail: 'Weld another plate to EMBER. Repairs 28 hull the moment you take it.',
    glyph: 'hull',
    tone: '#79f0c8',
    apply: (state) => {
      state.hullMax += 20;
      state.hull = Math.min(state.hullMax, state.hull + 28);
    },
  },
  {
    id: 'life',
    title: '+1 LIFE',
    kicker: 'ANOTHER EMBER',
    detail: 'The system can burn one more of you. It usually does.',
    glyph: 'life',
    tone: '#ff9ab8',
    apply: (state) => {
      state.lives += 1;
    },
  },
  {
    id: 'chain',
    title: 'LONGER CHAIN',
    kicker: 'CHAIN +1.6s',
    detail: 'Your multiplier cools slower between passes. Stay hot, stay close.',
    glyph: 'chain',
    tone: '#ffb345',
    apply: (state) => {
      state.chainLife += 1.6;
      state.chainTimer = state.chainLife;
    },
  },
  {
    id: 'shard',
    title: 'FATTER SHARDS',
    kicker: 'SHARD VALUE +10',
    detail: 'Every crystal you swallow is worth more. HULL repair unchanged.',
    glyph: 'shard',
    tone: '#ffe6a8',
    apply: (state) => {
      state.shardValue += 10;
    },
  },
];

export function upgradeById(id: string): UpgradeDef {
  return UPGRADES.find((u) => u.id === id) ?? UPGRADES[0];
}

export function rollUpgrades(rand: Rand, count = 3): string[] {
  return rand.shuffled(UPGRADES.map((u) => u.id)).slice(0, count);
}

export function applyUpgrade(state: GameState, id: string): void {
  const def = upgradeById(id);
  def.apply(state);
  state.upgrades.push(def.title);
}
