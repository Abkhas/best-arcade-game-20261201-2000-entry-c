// One HUD skin for every screen: gilded small caps, serif numerals, thin rules,
// no heavy panels. Numbers sit in corners and on world objects.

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

export function drawHud(ctx: CanvasRenderingContext2D, state: GameState, opts: HudOptions = {}): void {
  ctx.save();
  if (opts.dim) ctx.globalAlpha = 1 - opts.dim;

  drawWordmark(ctx);
  if (opts.cover) drawRule(ctx);
  drawScore(ctx, state);
  drawWaveClock(ctx, state);
  if (state.mode === 'playing') drawHeat(ctx, state);
  drawLives(ctx, state);
  drawHull(ctx, state);
  drawShards(ctx, state);
  if (opts.flareTracker !== false && state.flares.some((f) => f.phase === 'charging')) {
    drawFlareTracker(ctx, state);
  }
  if (opts.controls) {
    drawText(ctx, 'ARROWS / WASD FLY  ·  B BURST  ·  O ORBIT LOCK  ·  V VENT  ·  R RESTART', 640, 704, {
      size: 9.5,
      align: 'center',
      color: 'rgba(255,238,210,0.68)',
      glow: 'rgba(70,16,20,0.9)',
      glowBlur: 6,
      letterSpacing: 2.2,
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
    size: 9,
    weight: 700,
    color: 'rgba(255,214,150,0.72)',
    letterSpacing: 5,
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
  drawText(ctx, `BEST ${formatNum(state.best)}`, 48, 192, {
    size: 9.5,
    weight: 700,
    color: 'rgba(255,226,184,0.6)',
    letterSpacing: 3.2,
  });
}

function drawWaveClock(ctx: CanvasRenderingContext2D, state: GameState): void {
  const right = 1232;
  drawText(ctx, `WAVE ${state.wave} · ${state.waveName}`, right, 50, {
    size: 13,
    weight: 700,
    align: 'right',
    color: '#ffe6ba',
    glow: 'rgba(38,8,22,0.95)',
    glowBlur: 9,
    letterSpacing: 3.4,
  });
  drawText(ctx, formatClock(state.waveTimer), right, 112, {
    size: 44,
    weight: 700,
    font: 'Georgia, "Palatino Linotype", serif',
    align: 'right',
    color: gildedGradient(ctx, right - 130, 112, 130, 55),
    glow: state.waveTimer < 10 ? 'rgba(255,70,60,1)' : 'rgba(255,130,50,0.9)',
    glowBlur: 20,
    letterSpacing: -1,
  });
  drawText(ctx, '— WAVE ENDS', right, 132, {
    size: 9,
    weight: 700,
    align: 'right',
    color: 'rgba(255,214,160,0.66)',
    letterSpacing: 3.4,
  });
}

/**
 * EMBER HEAT — the visible half of the interlock. Filling it raises every
 * score; capping it costs hull and shards. Kept in the right column so it
 * never collides with the boss band or the cover headline.
 */
function drawHeat(ctx: CanvasRenderingContext2D, state: GameState): void {
  const x = 984;
  const right = 1232;
  const y = 210;
  const width = right - x;
  const pct = Math.max(0, Math.min(1, state.heat / HEAT.max));
  const hot = state.heat >= HEAT.warnAt;
  const pulse = hot ? 0.72 + Math.sin(state.time * 7) * 0.28 : 1;

  drawText(ctx, 'EMBER HEAT', x, y, {
    size: 9.5,
    weight: 700,
    color: hot ? '#ffc0a8' : 'rgba(255,224,166,0.8)',
    glow: hot ? 'rgba(255,60,50,0.95)' : 'rgba(70,16,20,0.85)',
    glowBlur: hot ? 10 : 5,
    letterSpacing: 3.4,
  });
  drawText(ctx, `${Math.round(state.heat)}%`, right, y, {
    size: 13,
    weight: 700,
    align: 'right',
    font: 'Georgia, serif',
    color: hot ? '#ff8f7a' : '#ffe9b8',
    glow: hot ? 'rgba(255,60,50,0.95)' : 'rgba(255,160,60,0.85)',
    glowBlur: hot ? 12 : 8,
  });

  const barY = y + 8;
  ctx.save();
  ctx.fillStyle = 'rgba(255,206,140,0.14)';
  ctx.fillRect(x, barY, width, 4);
  const fill = ctx.createLinearGradient(x, barY, right, barY);
  fill.addColorStop(0, '#ffd477');
  fill.addColorStop(0.55, '#ff9a5a');
  fill.addColorStop(1, '#ff5677');
  ctx.globalAlpha = pulse;
  ctx.fillStyle = fill;
  ctx.shadowColor = hot ? 'rgba(255,60,50,0.95)' : 'rgba(255,150,70,0.75)';
  ctx.shadowBlur = hot ? 12 : 7;
  ctx.fillRect(x, barY, width * pct, 4);
  ctx.shadowBlur = 0;
  ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgba(255,220,170,0.3)';
  for (let i = 1; i < 4; i++) {
    ctx.fillRect(x + (width / 4) * i, barY, 1, 4);
  }
  ctx.restore();

  const canVent = state.shards >= HEAT.ventCost;
  const bonus = Math.round((state.heat / HEAT.max) * HEAT.scoreBonus * 100);
  drawText(
    ctx,
    hot
      ? canVent
        ? `HEAT +${bonus}% · OVERHEAT · V VENT -${HEAT.ventCost}`
        : `OVERHEAT · FLY WIDE TO COOL`
      : canVent
        ? `HEAT +${bonus}% SCORE · V VENT -${HEAT.ventCost}`
        : 'FLY WIDE TO COOL',
    right,
    y + 27,
    {
      size: 8.5,
      weight: 700,
      align: 'right',
      color: hot ? 'rgba(255,170,150,0.92)' : 'rgba(255,214,170,0.5)',
      letterSpacing: 2,
      glow: 'rgba(70,16,20,0.8)',
      glowBlur: 4,
    },
  );
}

function drawLives(ctx: CanvasRenderingContext2D, state: GameState): void {
  const x = 48;
  const y = 654;
  drawText(ctx, 'LIVES', x, y, {
    size: 9.5,
    weight: 700,
    color: 'rgba(255,224,166,0.8)',
    glow: 'rgba(70,16,20,0.85)',
    glowBlur: 5,
    letterSpacing: 4,
  });
  drawText(ctx, String(state.lives), x + 46, y + 22, {
    size: 24,
    weight: 700,
    font: 'Georgia, serif',
    color: '#ffefc9',
    glow: 'rgba(255,120,50,0.8)',
    glowBlur: 10,
  });
  for (let i = 0; i < 3; i++) {
    const px = x + 70 + i * 21;
    const alive = i < state.lives;
    ctx.save();
    ctx.translate(px, y + 11);
    ctx.globalAlpha = alive ? 1 : 0.22;
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 8);
    g.addColorStop(0, '#fff6dc');
    g.addColorStop(0.4, '#ffb861');
    g.addColorStop(1, 'rgba(255,90,60,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = alive ? '#fff3d2' : 'rgba(255,220,180,0.5)';
    ctx.beginPath();
    ctx.arc(0, 0, 2.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawHull(ctx: CanvasRenderingContext2D, state: GameState): void {
  const x = 468;
  const y = 654;
  const width = 268;
  const pct = Math.max(0, Math.min(1, state.hull / state.hullMax));
  drawText(ctx, 'HULL', x, y, {
    size: 9.5,
    weight: 700,
    color: 'rgba(255,224,166,0.8)',
    glow: 'rgba(70,16,20,0.85)',
    glowBlur: 5,
    letterSpacing: 4,
  });
  drawText(ctx, `${Math.round(pct * 100)}%`, x + width, y + 20, {
    size: 22,
    weight: 700,
    font: 'Georgia, serif',
    align: 'right',
    color: pct < 0.35 ? '#ff8f7a' : '#ffeac0',
    glow: pct < 0.35 ? 'rgba(255,60,50,0.95)' : 'rgba(255,130,60,0.7)',
    glowBlur: 12,
  });

  const barY = y + 28;
  ctx.save();
  ctx.fillStyle = 'rgba(255,206,140,0.14)';
  ctx.fillRect(x, barY, width, 3);
  const fill = ctx.createLinearGradient(x, barY, x + width, barY);
  fill.addColorStop(0, pct < 0.35 ? '#ff5a52' : '#79f0c8');
  fill.addColorStop(0.55, pct < 0.35 ? '#ff9060' : '#ffd477');
  fill.addColorStop(1, pct < 0.35 ? '#ffb27a' : '#ff9a5a');
  ctx.fillStyle = fill;
  ctx.shadowColor = pct < 0.35 ? 'rgba(255,70,60,0.9)' : 'rgba(255,170,90,0.8)';
  ctx.shadowBlur = 9;
  ctx.fillRect(x, barY, width * pct, 3);
  ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(255,220,170,0.35)';
  for (let i = 0; i <= 4; i++) {
    ctx.fillRect(x + (width / 4) * i, barY + 5, 1, 3);
  }
  ctx.restore();
}

function drawShards(ctx: CanvasRenderingContext2D, state: GameState): void {
  const right = 1232;
  const y = 654;
  drawText(ctx, 'SHARDS', right - 48, y, {
    size: 9.5,
    weight: 700,
    align: 'right',
    color: 'rgba(255,224,166,0.8)',
    glow: 'rgba(70,16,20,0.85)',
    glowBlur: 5,
    letterSpacing: 4,
  });
  drawText(ctx, String(state.shards), right, y + 22, {
    size: 24,
    weight: 700,
    font: 'Georgia, serif',
    align: 'right',
    color: '#ffe9b8',
    glow: 'rgba(255,160,60,0.85)',
    glowBlur: 12,
  });
  ctx.save();
  ctx.translate(right - 2, y - 7);
  const g = ctx.createLinearGradient(-5, -5, 5, 5);
  g.addColorStop(0, '#fffbe8');
  g.addColorStop(0.6, '#ffc766');
  g.addColorStop(1, '#f07630');
  ctx.fillStyle = g;
  ctx.shadowColor = 'rgba(255,180,70,0.9)';
  ctx.shadowBlur = 9;
  ctx.beginPath();
  ctx.moveTo(0, -6);
  ctx.lineTo(4.6, 0);
  ctx.lineTo(0, 6);
  ctx.lineTo(-4.6, 0);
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
  const right = 1232;
  const y = 176;
  const pulse = 0.7 + Math.sin(state.time * 5) * 0.3;
  drawText(ctx, label, right, y, {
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
