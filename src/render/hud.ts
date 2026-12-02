// One HUD skin for every screen: gilded small caps, serif numerals, thin rules.
// Three anchors only — score block top-left, instrument stack top-right, and a
// single vitals rail along the bottom — so the field between them stays clear.
// EMBER HEAT is part of the instrument stack and always prints its real percent.

import { formatClock, formatNum, type GameState } from '../state';
import { HEAT, PALETTE } from '../config';
import {
  drawText,
  gildedGradient,
  hairline,
  rgba,
} from './brush';

export interface HudOptions {
  cover?: boolean;
  controls?: boolean;
  dim?: number;
  flareTracker?: boolean;
}

const RIGHT = 1232;
const RAIL_LEFT = 336;
const RAIL_RIGHT = 944;

export function drawHud(ctx: CanvasRenderingContext2D, state: GameState, opts: HudOptions = {}): void {
  ctx.save();
  if (opts.dim) ctx.globalAlpha = 1 - opts.dim;

  drawWordmark(ctx);
  if (opts.cover) drawRule(ctx);
  drawScore(ctx, state);
  drawWaveClock(ctx, state);
  if (state.mode === 'playing') drawHeat(ctx, state);
  drawVitals(ctx, state);
  if (opts.flareTracker !== false && state.flares.some((f) => f.phase === 'charging')) {
    drawFlareTracker(ctx, state);
  }
  if (opts.controls) {
    drawText(ctx, 'ARROWS / WASD FLY  ·  B BURST 10  ·  O ORBIT 5  ·  SHARDS VENT 4 HEAT  ·  R RESTART', 640, 714, {
      size: 10,
      weight: 700,
      align: 'center',
      color: 'rgba(255,238,210,0.66)',
      glow: 'rgba(70,16,20,0.9)',
      glowBlur: 6,
      letterSpacing: 1.9,
    });
  }
  ctx.restore();
}

export function drawWordmark(ctx: CanvasRenderingContext2D): void {
  drawText(ctx, 'VOID', 48, 50, {
    size: 26,
    weight: 700,
    color: '#fff1cf',
    glow: 'rgba(255,112,44,0.9)',
    glowBlur: 18,
    letterSpacing: 4,
  });
  drawText(ctx, 'SLING', 48 + 74, 50, {
    size: 26,
    weight: 700,
    color: '#ffb45a',
    glow: 'rgba(255,90,60,0.9)',
    glowBlur: 18,
    letterSpacing: 6,
  });
  ctx.save();
  ctx.translate(48 + 171, 42);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = 'rgba(255,206,128,0.85)';
  ctx.fillRect(-2.5, -2.5, 5, 5);
  ctx.restore();
  hairline(ctx, 48, 58, 232, 'rgba(255,205,130,0.42)');
}

function drawRule(ctx: CanvasRenderingContext2D): void {
  drawText(ctx, 'SLINGSHOT THE PLANETS — THE CLOSER, THE FASTER.', 48, 80, {
    size: 11,
    weight: 700,
    color: 'rgba(255,236,205,0.82)',
    letterSpacing: 1.4,
    glow: 'rgba(120,30,20,0.7)',
    glowBlur: 6,
  });
  drawText(ctx, "EAT THE SHARDS. DON'T TOUCH THE DARK.", 48, 96, {
    size: 11,
    weight: 700,
    color: 'rgba(255,184,124,0.86)',
    letterSpacing: 1.4,
    glow: 'rgba(120,30,20,0.7)',
    glowBlur: 6,
  });
}

function drawScore(ctx: CanvasRenderingContext2D, state: GameState): void {
  drawText(ctx, 'SCORE', 48, 124, {
    size: 10.5,
    weight: 700,
    color: 'rgba(255,214,150,0.72)',
    letterSpacing: 4.4,
  });
  drawText(ctx, formatNum(state.score), 46, 172, {
    size: 48,
    weight: 700,
    font: 'Georgia, "Palatino Linotype", serif',
    color: gildedGradient(ctx, 48, 172, 300, 62),
    glow: 'rgba(255,120,44,0.95)',
    glowBlur: 22,
    letterSpacing: -1,
  });
  drawText(ctx, `BEST ${formatNum(state.best)}`, 48, 194, {
    size: 10.5,
    weight: 700,
    color: 'rgba(255,226,184,0.62)',
    letterSpacing: 3.2,
  });
}

function drawWaveClock(ctx: CanvasRenderingContext2D, state: GameState): void {
  drawText(ctx, `WAVE ${state.wave} · ${state.waveName}`, RIGHT, 48, {
    size: 13,
    weight: 700,
    align: 'right',
    color: '#ffe6ba',
    glow: 'rgba(38,8,22,0.95)',
    glowBlur: 9,
    letterSpacing: 3.2,
  });
  drawText(ctx, formatClock(state.waveTimer), RIGHT, 108, {
    size: 42,
    weight: 700,
    font: 'Georgia, "Palatino Linotype", serif',
    align: 'right',
    color: gildedGradient(ctx, RIGHT - 130, 108, 130, 52),
    glow: state.waveTimer < 10 ? 'rgba(255,70,60,1)' : 'rgba(255,130,50,0.9)',
    glowBlur: 20,
    letterSpacing: -1,
  });
  drawText(ctx, '— WAVE ENDS', RIGHT, 126, {
    size: 10,
    weight: 700,
    align: 'right',
    color: 'rgba(255,214,160,0.66)',
    letterSpacing: 3.2,
  });
  hairline(ctx, 960, 140, RIGHT, 'rgba(255,205,130,0.26)');
}

/**
 * EMBER HEAT — the visible half of the interlock. The label, the exact percent,
 * and the fill share one line so the number can never drift away from the bar.
 * Shards are the vent: eating one dumps HEAT.ventPerShard, which is why the
 * same currency pays BURST and ORBIT LOCK.
 */
function drawHeat(ctx: CanvasRenderingContext2D, state: GameState): void {
  const x = 960;
  const width = RIGHT - x;
  const pct = Math.max(0, Math.min(1, state.heat / HEAT.max));
  const hot = state.heat >= HEAT.warnAt;
  const pulse = hot ? 0.72 + Math.sin(state.time * 7) * 0.28 : 1;

  drawText(ctx, 'EMBER HEAT', x, 164, {
    size: 10.5,
    weight: 700,
    color: hot ? '#ffc0a8' : 'rgba(255,224,166,0.8)',
    glow: hot ? 'rgba(255,60,50,0.95)' : 'rgba(70,16,20,0.85)',
    glowBlur: hot ? 10 : 5,
    letterSpacing: 3.2,
  });
  drawText(ctx, `${Math.round(state.heat)}%`, RIGHT, 171, {
    size: 22,
    weight: 700,
    align: 'right',
    font: 'Georgia, serif',
    color: hot ? '#ff8f7a' : '#ffe9b8',
    glow: hot ? 'rgba(255,60,50,0.95)' : 'rgba(255,160,60,0.85)',
    glowBlur: hot ? 12 : 8,
  });

  const barY = 180;
  const barH = 7;
  ctx.save();
  ctx.fillStyle = 'rgba(255,206,140,0.13)';
  ctx.fillRect(x, barY, width, barH);
  const fill = ctx.createLinearGradient(x, barY, RIGHT, barY);
  fill.addColorStop(0, '#ffd477');
  fill.addColorStop(0.55, '#ff9a5a');
  fill.addColorStop(1, '#ff5677');
  ctx.globalAlpha = pulse;
  ctx.fillStyle = fill;
  ctx.shadowColor = hot ? 'rgba(255,60,50,0.95)' : 'rgba(255,150,70,0.75)';
  ctx.shadowBlur = hot ? 12 : 7;
  ctx.fillRect(x, barY, width * pct, barH);
  ctx.shadowBlur = 0;
  ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgba(255,220,170,0.25)';
  for (let i = 1; i < 4; i++) {
    ctx.fillRect(x + (width / 4) * i, barY, 1, barH);
  }
  // The warning notch: crossing HEAT.warnAt is the last chance to eat a shard.
  const notch = x + width * (HEAT.warnAt / HEAT.max);
  ctx.fillStyle = 'rgba(255,90,70,0.9)';
  ctx.fillRect(notch, barY - 3, 1.5, barH + 6);
  ctx.restore();

  const bonus = Math.round((state.heat / HEAT.max) * HEAT.scoreBonus * 100);
  drawText(
    ctx,
    hot
      ? `HEAT +${bonus}% · OVERHEAT AT 100`
      : `+${bonus}% SCORE · x${state.multiplier} CHAIN`,
    RIGHT,
    202,
    {
      size: 10,
      weight: 700,
      align: 'right',
      color: hot ? 'rgba(255,180,158,0.92)' : 'rgba(255,214,170,0.6)',
      letterSpacing: 1.8,
      glow: hot ? 'rgba(255,60,50,0.7)' : 'rgba(70,16,20,0.8)',
      glowBlur: 4,
    },
  );
}

/**
 * One vitals rail instead of three corner clusters: lives, hull, shards read
 * left-to-right on the same baseline, so the eye never crosses the field.
 */
function drawVitals(ctx: CanvasRenderingContext2D, state: GameState): void {
  const ink = 'rgba(255,224,166,0.82)';
  const glow = 'rgba(70,16,20,0.85)';
  hairline(ctx, RAIL_LEFT, 642, RAIL_RIGHT, 'rgba(255,205,130,0.3)');

  drawText(ctx, 'LIVES', 350, 662, {
    size: 10.5,
    weight: 700,
    color: ink,
    glow,
    glowBlur: 5,
    letterSpacing: 4,
  });
  drawText(ctx, String(state.lives), 350, 688, {
    size: 22,
    weight: 700,
    font: 'Georgia, serif',
    color: '#ffefc9',
    glow: 'rgba(255,120,50,0.8)',
    glowBlur: 10,
  });
  for (let i = 0; i < 5; i++) {
    const px = 390 + i * 16;
    const alive = i < state.lives;
    ctx.save();
    ctx.translate(px, 680);
    ctx.globalAlpha = alive ? 1 : 0.2;
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 7);
    g.addColorStop(0, '#fff6dc');
    g.addColorStop(0.4, '#ffb861');
    g.addColorStop(1, 'rgba(255,90,60,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = alive ? '#fff3d2' : 'rgba(255,220,180,0.5)';
    ctx.beginPath();
    ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  ctx.fillStyle = 'rgba(255,210,140,0.22)';
  ctx.fillRect(478, 650, 1, 46);
  ctx.fillRect(774, 650, 1, 46);
  ctx.restore();

  const hullX = 502;
  const hullRight = 748;
  const hullW = hullRight - hullX;
  const hullPct = Math.max(0, Math.min(1, state.hull / state.hullMax));
  drawText(ctx, 'HULL', hullX, 662, {
    size: 10.5,
    weight: 700,
    color: ink,
    glow,
    glowBlur: 5,
    letterSpacing: 4,
  });
  drawText(ctx, `${Math.round(hullPct * 100)}%`, hullRight, 688, {
    size: 22,
    weight: 700,
    font: 'Georgia, serif',
    align: 'right',
    color: hullPct < 0.35 ? '#ff8f7a' : '#ffeac0',
    glow: hullPct < 0.35 ? 'rgba(255,60,50,0.95)' : 'rgba(255,130,60,0.7)',
    glowBlur: 12,
  });
  ctx.save();
  ctx.fillStyle = 'rgba(255,206,140,0.13)';
  ctx.fillRect(hullX, 696, hullW, 4);
  const hullFill = ctx.createLinearGradient(hullX, 696, hullRight, 696);
  hullFill.addColorStop(0, hullPct < 0.35 ? '#ff5a52' : '#79f0c8');
  hullFill.addColorStop(0.55, hullPct < 0.35 ? '#ff9060' : '#ffd477');
  hullFill.addColorStop(1, hullPct < 0.35 ? '#ffb27a' : '#ff9a5a');
  ctx.fillStyle = hullFill;
  ctx.shadowColor = hullPct < 0.35 ? 'rgba(255,70,60,0.9)' : 'rgba(255,170,90,0.8)';
  ctx.shadowBlur = 8;
  ctx.fillRect(hullX, 696, hullW * hullPct, 4);
  ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(255,220,170,0.3)';
  for (let i = 0; i <= 4; i++) {
    ctx.fillRect(hullX + (hullW / 4) * i, 696, 1, 4);
  }
  ctx.restore();

  drawText(ctx, 'SHARDS', 798, 662, {
    size: 10.5,
    weight: 700,
    color: ink,
    glow,
    glowBlur: 5,
    letterSpacing: 4,
  });
  drawText(ctx, String(state.shards), 896, 688, {
    size: 22,
    weight: 700,
    font: 'Georgia, serif',
    align: 'right',
    color: '#ffe9b8',
    glow: 'rgba(255,160,60,0.85)',
    glowBlur: 12,
  });
  ctx.save();
  ctx.translate(916, 677);
  const gem = ctx.createLinearGradient(-5, -5, 5, 5);
  gem.addColorStop(0, '#fffbe8');
  gem.addColorStop(0.6, '#ffc766');
  gem.addColorStop(1, '#f07630');
  ctx.fillStyle = gem;
  ctx.shadowColor = 'rgba(255,180,70,0.9)';
  ctx.shadowBlur = 9;
  ctx.beginPath();
  ctx.moveTo(0, -5.5);
  ctx.lineTo(4.2, 0);
  ctx.lineTo(0, 5.5);
  ctx.lineTo(-4.2, 0);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawFlareTracker(ctx: CanvasRenderingContext2D, state: GameState): void {
  let count = 0;
  let soonest = Infinity;
  for (const f of state.flares) {
    if (f.phase !== 'charging') continue;
    count += 1;
    soonest = Math.min(soonest, f.countdown);
  }
  if (count === 0) return;
  const label = `FLARES · ${count} INCOMING · ${Math.ceil(soonest)}s`;
  const pulse = 0.7 + Math.sin(state.time * 5) * 0.3;
  drawText(ctx, label, RIGHT, 224, {
    size: 11,
    weight: 700,
    align: 'right',
    color: soonest < 4 ? '#ffd3a0' : '#ffe8cc',
    glow: soonest < 4 ? `rgba(255,70,55,${pulse})` : 'rgba(38,8,22,0.95)',
    glowBlur: 16,
    letterSpacing: 2.2,
  });
}

export function tinyDiamond(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string,
): void {
  ctx.save();
  ctx.fillStyle = color;
  ctx.translate(x, y);
  ctx.rotate(Math.PI / 4);
  ctx.fillRect(-size / 2, -size / 2, size, size);
  ctx.restore();
}

export const HUD_INK = {
  cream: PALETTE.cream,
  gold: PALETTE.gold,
  rule: rgba('#ffcd82', 0.3),
};
