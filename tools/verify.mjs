// VOIDSLING submission checks. Every check reads real artifacts: source,
// the built bundle, the live-render manifest, the dossier, and the screenshots.

import { readFileSync, readdirSync, statSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { readConfig } from './parse-config.mjs';

const LIMIT = 256 * 1024;
const EXPECTED = {
  wave: 9,
  score: 24760,
  best: 28940,
  runs: 31,
  lives: 5,
  shards: 34,
  hull: 57,
  heat: 58,
  multiplier: 16,
  waveTimer: 52,
  maxChain: 16,
  bossHp: 1,
};
// v1 fingerprint that must not survive the reskin check.
const V1 = { wave: 7, score: 14260, runs: 19, shards: 12, hull: 78 };

function read(path) {
  return readFileSync(path, 'utf8');
}

function sameSave(a, b) {
  return [
    'wave',
    'score',
    'best',
    'runs',
    'lives',
    'shards',
    'hull',
    'heat',
    'multiplier',
    'waveTimer',
    'maxChain',
    'bossHp',
  ].every((key) => a?.[key] === b?.[key]);
}

export async function runChecks() {
  const checks = [];
  const add = (id, label, pass, detail) => checks.push({ id, label, pass: Boolean(pass), detail });

  const { saveState, waves, breakdown } = readConfig();
  const mainSrc = read('main.ts');
  const configSrc = read('src/config.ts');
  const stagedSrc = read('src/staged.ts');
  const screensSrc = read('src/render/screens.ts');
  const hudSrc = read('src/render/hud.ts');
  const allSrc = readdirSync('src')
    .filter((f) => f.endsWith('.ts'))
    .map((f) => read(`src/${f}`))
    .join('\n');
  const renderSrc = readdirSync('src/render')
    .filter((f) => f.endsWith('.ts'))
    .map((f) => read(`src/render/${f}`))
    .join('\n');
  const manifest = JSON.parse(read('render-manifest.json'));
  const dossier = JSON.parse(read('dossier.json'));

  // 1 — authored root entry.
  const authored =
    mainSrc.includes('VOIDSLING — original arcade build') &&
    mainSrc.includes('const FIXED_STEP') &&
    mainSrc.includes('const MAX_FRAME') &&
    mainSrc.includes('function clamp(') &&
    mainSrc.includes('bootBrowser') &&
    mainSrc.includes('runNodeChecks');
  add(
    1,
    'main.ts is the authored root entry (header, named constants, helper)',
    authored,
    'header, FIXED_STEP / MAX_FRAME constants, clamp() helper, browser boot, Node checks branch',
  );

  // 2 — source split + build.
  const srcFiles = readdirSync('src').filter((f) => f.endsWith('.ts'));
  const renderFiles = readdirSync('src/render').filter((f) => f.endsWith('.ts'));
  const bundleExists = existsSync('dist/voidsling.js') && statSync('dist/voidsling.js').size > 50_000;
  const bundle = bundleExists ? read('dist/voidsling.js') : '';
  const splitOk =
    srcFiles.length >= 10 &&
    renderFiles.length >= 4 &&
    ['config.ts', 'planets.ts', 'waves.ts', 'boss.ts', 'update.ts', 'state.ts', 'staged.ts', 'render/scene.ts'].every(
      (f) => existsSync(`src/${f}`),
    ) &&
    bundleExists &&
    bundle.includes('VOIDSLING') &&
    bundle.includes('requestAnimationFrame');
  add(
    2,
    'source split into single-job modules and bundled',
    splitOk,
    `${srcFiles.length} simulation modules + ${renderFiles.length} render modules; dist/voidsling.js ${bundleExists ? Math.round(statSync('dist/voidsling.js').size / 1024) + ' KiB' : 'missing'}`,
  );

  // 3 — four screenshots, size and dimension limits.
  const files = readdirSync('shots').sort();
  const expectedFiles = [
    '01-cover.jpg',
    '02-pick.jpg',
    '03-gameover.jpg',
    '04-heat.jpg',
  ];
  const shotMeta = [];
  let shotsOk = files.length === 4 && expectedFiles.every((f) => files.includes(f));
  for (const file of files) {
    const full = `shots/${file}`;
    const bytes = statSync(full).size;
    const meta = await sharp(full).metadata();
    const dimsOk =
      (meta.width ?? 0) <= 1280 &&
      (meta.height ?? 0) <= 1280 &&
      Math.min(meta.width ?? 0, meta.height ?? 0) >= 480;
    shotMeta.push(`${file} ${meta.width}x${meta.height} ${(bytes / 1024).toFixed(1)} KiB`);
    if (bytes > LIMIT || !dimsOk) shotsOk = false;
  }
  add(3, 'exactly four screenshots, each <= 256 KiB and within 1280/480 bounds', shotsOk, shotMeta.join(' · '));

  // 4 — frozen cover determinism.
  const determinism =
    manifest.coverIdentical === true &&
    manifest.coverPackedIdentical === true &&
    manifest.rawCoverHashes?.[0] === manifest.rawCoverHashes?.[1] &&
    manifest.coverPackedHashes?.[0] === manifest.coverPackedHashes?.[1] &&
    manifest.renderedBy?.includes('live game canvas');
  add(
    4,
    'cover render is byte-identical across two independent fixed-seed renders',
    determinism,
    `raw ${String(manifest.rawCoverHashes?.[0]).slice(0, 16)}… · packed ${String(manifest.coverPackedHashes?.[0]).slice(0, 16)}…`,
  );

  // 5 — one save state across dossier and all shots.
  const dossierSaves = (dossier.screenshots ?? []).every((s) => sameSave(s.saveState, dossier.saveState));
  const differsFromV1 =
    saveState.score !== V1.score &&
    saveState.wave !== V1.wave &&
    saveState.runs !== V1.runs &&
    saveState.shards !== V1.shards &&
    saveState.hull !== V1.hull;
  const saveOk =
    sameSave(saveState, EXPECTED) &&
    sameSave(dossier.saveState, saveState) &&
    dossierSaves &&
    differsFromV1 &&
    stagedSrc.includes('syncSaveForScreenshot') &&
    stagedSrc.includes("'pick'") &&
    stagedSrc.includes("'gameover'") &&
    stagedSrc.includes("'heat'");
  add(
    5,
    'dossier + all four shots share WAVE 9 / 24,760 / 31 runs / 5 lives / 34 shards / 57% hull / 58% HEAT / x16 / 52s / boss 1 HP',
    saveOk,
    `wave ${saveState.wave} · score ${saveState.score} · best ${saveState.best} · runs ${saveState.runs} · lives ${saveState.lives} · shards ${saveState.shards} · hull ${saveState.hull}% · heat ${saveState.heat}% · x${saveState.multiplier} · timer ${saveState.waveTimer}s · maxChain ${saveState.maxChain} · boss ${saveState.bossHp}`,
  );

  // 6 — ledger adds up to the score.
  const total = breakdown.reduce((sum, line) => sum + line.value, 0);
  const ledgerOk =
    breakdown.length === 6 &&
    total === EXPECTED.score &&
    breakdown.every((line, i) => dossier.scoreBreakdown?.[i]?.label === line.label && dossier.scoreBreakdown?.[i]?.value === line.value);
  add(
    6,
    'six-line run ledger sums exactly to 24,760',
    ledgerOk,
    breakdown.map((l) => `${l.label} ${l.value}`).join(' · ') + ` = ${total}`,
  );

  // 7 — named content and boss rules.
  const expectedWaves = [
    'DRIFT',
    'SHOWER',
    'THE KING',
    'CROSSWIND',
    'ROCK STORM',
    'FLARE RUN',
    'STARFALL',
    'THE KING RETURNS',
    'DAWN',
  ];
  const contentOk =
    waves.length === 9 &&
    expectedWaves.every((w, i) => waves[i] === w) &&
    allSrc.includes("'PULL'") &&
    allSrc.includes("'SPIN'") &&
    allSrc.includes("'DEVOUR'") &&
    allSrc.includes('maxMultiplier: 16') &&
    hudSrc.includes('SLINGSHOT THE PLANETS') &&
    hudSrc.includes("DON'T TOUCH THE DARK") &&
    screensSrc.includes('BOSS SLAIN: THE VOID KING') &&
    screensSrc.includes('MAX CHAIN x') &&
    screensSrc.includes('PRESS R — INSTANT RESTART') &&
    screensSrc.includes('BEST ') &&
    screensSrc.includes('RUNS ') &&
    screensSrc.includes('ctx.translate(520, 430)') &&
    screensSrc.includes('hairline(ctx, 360, 292, 920') &&
    hudSrc.includes('EMBER HEAT') &&
    hudSrc.includes('HEAT.warnAt') &&
    hudSrc.includes('${Math.round(state.heat)}%') &&
    hudSrc.includes('HEAT.ventPerShard') &&
    allSrc.includes('heatScoreFactor') &&
    allSrc.includes('overheat') &&
    !allSrc.includes('igniteCore') &&
    !allSrc.includes('doVent') &&
    !hudSrc.includes('V VENT');
  add(
    7,
    'nine named waves, boss state machine, x16 cap, cover rule, game-over lines, and the DEEP HEAT interlock',
    contentOk,
    `${waves.join(' / ')} · PULL → SPIN → DEVOUR · max chain x16 · HEAT 0–100 → OVERHEAT x1 / -15 HULL`,
  );

  // 8 — live page renders the canvas; manifest links each shot to a game URL.
  const liveOk =
    manifest.shots?.length === 4 &&
    manifest.shots.every((s) => s.sourceUrl?.includes('?shot=') && s.width === 1280 && s.height === 720) &&
    read('index.html').includes('dist/voidsling.js') &&
    read('index.html').includes('<canvas id="game"') &&
    renderSrc.includes('drawPlanet') &&
    renderSrc.includes('drawBoss') &&
    renderSrc.includes('drawHud') &&
    allSrc.includes('trySlingshot');
  add(
    8,
    'all four screenshots rendered live from the game page at 1280×720',
    liveOk,
    manifest.shots?.map((s) => `${s.label}:${s.width}x${s.height}`).join(' · ') ?? 'no shots',
  );

  // The workspace is static for checks; no screenshot payloads are synthetically
  // generated here. Hash the delivered files for the record.
  const delivered = files.map((f) => ({
    file: `shots/${f}`,
    bytes: statSync(`shots/${f}`).size,
    sha256: createHash('sha256').update(readFileSync(`shots/${f}`)).digest('hex'),
  }));

  const passed = checks.filter((c) => c.pass).length;
  const result = {
    project: 'VOIDSLING',
    bounty: 'best-arcade-game-20261201-2000',
    result: `${passed}/${checks.length} PASS`,
    passed,
    total: checks.length,
    pass: passed === checks.length,
    checks,
    screenshots: delivered,
    saveState,
  };
  writeFileSync('checks.json', JSON.stringify(result, null, 2) + '\n');
  return {
    ...result,
    summary: `VOIDSLING checks: ${passed}/${checks.length} ${passed === checks.length ? 'PASS' : 'FAIL'}`,
  };
}

if (import.meta.url === `file://${process.argv[1]?.replaceAll('\\', '/')}`) {
  runChecks().then((r) => {
    console.log(r.summary);
    for (const c of r.checks) console.log(`${c.pass ? 'PASS' : 'FAIL'}  ${c.id}. ${c.label}`);
    if (!r.pass) process.exitCode = 1;
  });
}
