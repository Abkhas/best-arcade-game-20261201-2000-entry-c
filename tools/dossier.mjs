// Builds dossier.json from the actual render manifest and authored config.

import { readFileSync, writeFileSync } from 'node:fs';
import { readConfig } from './parse-config.mjs';

const { saveState, waves, breakdown } = readConfig();
const manifest = JSON.parse(readFileSync('render-manifest.json', 'utf8'));

const notes = {
  '01-cover.jpg': 'Live play moment, wave 7. EMBER mid-slingshot off VESPER, x8 on the tail, THE VOID KING above, flare at the side.',
  '02-pick.jpg': 'Between waves. Pick one of three: WIDER SLINGSHOT / +1 BURST / STRONGER HULL.',
  '03-gameover.jpg': 'Final score 14,260 with the six-line run ledger, boss slain, max chain x8, instant restart.',
  '04-starfall.jpg': 'STARFALL, wave 7, the brightest moment: shard cascade across the full field.',
};

const screenshots = manifest.shots.map((shot) => ({
  file: `shots/${shot.file}`,
  label: shot.label,
  width: shot.width,
  height: shot.height,
  bytes: shot.bytes,
  sha256: shot.packedSha256,
  note: notes[shot.file],
  saveState: { ...saveState },
}));

const dossier = {
  title: 'VOIDSLING',
  bounty: 'best-arcade-game-20261201-2000',
  entry: 'main.ts',
  pitch:
    'Pilot the comet EMBER through a collapsing star system. Skim a planet gravity ring for speed and chain multiplier — the closer the pass, the faster you fly. Eat the shards, repair the hull, and do not touch the dark.',
  coverRule:
    "SLINGSHOT THE PLANETS — THE CLOSER, THE FASTER. EAT THE SHARDS. DON'T TOUCH THE DARK.",
  controls: {
    fly: 'Arrow keys / WASD — thrust and steer',
    burst: 'B — spend 10 shards to clear void rocks in a radius',
    orbitLock: 'O — spend 5 shards to lock orbit and bank 20 shards for the next wave',
    restart: 'R — instant restart',
    choose: '1 / 2 / 3 — take an upgrade between waves',
  },
  mechanics: {
    slingshot: 'Gravity rings accelerate EMBER along its heading; chain multiplier (max x16) rides the tail.',
    hull: 'Fourth vital. Shards repair hull; rocks, flares, and boss debris damage it.',
    burst: 'Spends 10 shards, clears rocks in 210px, cracks the Void King event horizon.',
    orbitLock: 'Spends 5 shards, invulnerable orbit for 2.4s, harvests 20 shards next wave.',
    boss: {
      name: 'THE VOID KING',
      hp: '3/5 in the event-horizon ring',
      states: ['PULL', 'SPIN', 'DEVOUR'],
      notes: 'PULL drags EMBER inward; SPIN sweeps a debris ring; DEVOUR launches 12 rocks at once.',
    },
    flares: 'Solar flares telegraph with a countdown and fire an expanding corona ring.',
  },
  waves,
  scoreBreakdown: breakdown,
  saveState,
  screenshots,
  render: {
    engine: 'Canvas 2D, authored TypeScript, esbuild bundle',
    viewport: '1280x720',
    seed: 14260,
    coverDeterminism: {
      rawIdentical: manifest.coverIdentical,
      packedIdentical: manifest.coverPackedIdentical,
      rawHashes: manifest.rawCoverHashes,
      packedHashes: manifest.coverPackedHashes,
    },
  },
};

writeFileSync('dossier.json', JSON.stringify(dossier, null, 2) + '\n');
console.log(`dossier.json written — ${screenshots.length} screenshots, wave ${saveState.wave}, score ${saveState.score}`);
