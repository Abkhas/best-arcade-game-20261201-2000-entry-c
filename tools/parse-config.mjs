// Reads the authored save-state numbers, wave names, and score ledger straight
// from src/config.ts so the dossier and checks can never drift from the game.

import { readFileSync } from 'node:fs';

export function readConfig() {
  const src = readFileSync('src/config.ts', 'utf8');

  const saveBlock = src.match(/export const SAVE_STATE = \{([\s\S]*?)\} as const;/);
  if (!saveBlock) throw new Error('SAVE_STATE not found in src/config.ts');
  const saveState = {};
  for (const m of saveBlock[1].matchAll(/(\w+):\s*('([^']*)'|\d+)/g)) {
    saveState[m[1]] = m[3] !== undefined ? m[3] : Number(m[2]);
  }

  const wavesBlock = src.match(/export const WAVE_NAMES = \[([\s\S]*?)\] as const;/);
  if (!wavesBlock) throw new Error('WAVE_NAMES not found in src/config.ts');
  const waves = [...wavesBlock[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);

  const ledgerBlock = src.match(/export const SCORE_BREAKDOWN = \[([\s\S]*?)\] as const;/);
  if (!ledgerBlock) throw new Error('SCORE_BREAKDOWN not found in src/config.ts');
  const breakdown = [...ledgerBlock[1].matchAll(/label:\s*'([^']+)',\s*value:\s*(\d+)/g)].map((m) => ({
    label: m[1],
    value: Number(m[2]),
  }));

  return { saveState, waves, breakdown };
}
