// Composed screens: the live cover moment, the pick-1-of-3, game over, victory.
// Everything is typographic and painted, never a flat panel.

import { SCORE_BREAKDOWN } from '../config';
import { formatNum, type GameState } from '../state';
import { upgradeById } from '../upgrades';
import {
  drawText,
  gildedGradient,
  hairline,
  hsla,
  paintedPanel,
  quadStar,
  rgba,
  roundPath,
  softPool,
  sparkle,
} from './brush';

export function drawVeil(ctx: CanvasRenderingContext2D, strength = 0.55): void {
  ctx.save();
  const g = ctx.createRadialGradient(640, 330, 120, 640, 360, 760);
  g.addColorStop(0, `rgba(26,8,22,${0.18 * strength})`);
  g.addColorStop(0.55, `rgba(22,7,20,${0.5 * strength})`);
  g.addColorStop(1, `rgba(10,3,12,${0.86 * strength})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 720);
  ctx.restore();
}

export function drawCoverOverlay(ctx: CanvasRenderingContext2D, state: GameState): void {
  // Boss band (top, y 0–286) and headline band (y 330–560) are separate zones:
  // the rule marks the hand-off, and the headline never rides over the King's
  // name, HP, or state label again.
  hairline(ctx, 360, 292, 920, 'rgba(255,205,130,0.2)');

  ctx.save();
  ctx.translate(520, 430);
  ctx.rotate(-0.17);
  drawText(ctx, 'SLINGSHOT!', 3, 5, {
    size: 62,
    weight: 700,
    italic: true,
    font: 'Georgia, "Palatino Linotype", serif',
    align: 'center',
    color: 'rgba(42,8,22,0.62)',
    letterSpacing: -1,
  });
  drawText(ctx, 'SLINGSHOT!', 0, 0, {
    size: 62,
    weight: 700,
    italic: true,
    font: 'Georgia, "Palatino Linotype", serif',
    align: 'center',
    color: gildedGradient(ctx, 0, 0, 440, 80),
    glow: 'rgba(255,92,38,1)',
    glowBlur: 32,
    letterSpacing: -1,
  });
  ctx.restore();

  ctx.save();
  ctx.translate(800, 506);
  ctx.rotate(-0.17);
  drawText(ctx, 'x8', 4, 6, {
    size: 96,
    weight: 700,
    italic: true,
    font: 'Georgia, "Palatino Linotype", serif',
    align: 'center',
    color: 'rgba(42,8,22,0.62)',
    letterSpacing: -4,
  });
  drawText(ctx, 'x8', 0, 0, {
    size: 100,
    weight: 700,
    italic: true,
    font: 'Georgia, "Palatino Linotype", serif',
    align: 'center',
    color: gildedGradient(ctx, 0, 0, 220, 120),
    glow: 'rgba(255,84,36,1)',
    glowBlur: 40,
    letterSpacing: -4,
  });
  ctx.restore();

  // Flare warning anchored beside the flare star on the right.
  drawText(ctx, 'FLARES · 2 INCOMING · 8s', 1232, 606, {
    size: 11.5,
    weight: 700,
    align: 'right',
    color: '#ffdcaa',
    glow: 'rgba(255,86,50,0.95)',
    glowBlur: 18,
    letterSpacing: 2.4,
  });
  ctx.save();
  ctx.strokeStyle = 'rgba(255,150,90,0.4)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(1148, 594);
  ctx.lineTo(1168, 566);
  ctx.stroke();
  ctx.restore();

}

export function drawStarfallSky(ctx: CanvasRenderingContext2D): void {
  // The brightest moment: the sky itself is tearing into falling light.
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(860, 180, 10, 860, 180, 520);
  g.addColorStop(0, 'rgba(255,252,232,0.55)');
  g.addColorStop(0.18, 'rgba(255,224,152,0.28)');
  g.addColorStop(0.55, 'rgba(255,132,90,0.1)');
  g.addColorStop(1, 'rgba(255,80,110,0)');
  ctx.fillStyle = g;
  ctx.fillRect(300, -100, 1100, 900);
  for (let i = 0; i < 26; i++) {
    const angle = (i / 26) * Math.PI * 2;
    ctx.strokeStyle = `rgba(255,${180 + (i % 4) * 15},${110 + (i % 3) * 20},0.12)`;
    ctx.lineWidth = 1 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(860 + Math.cos(angle) * 40, 180 + Math.sin(angle) * 24);
    ctx.lineTo(860 + Math.cos(angle) * (260 + (i % 5) * 60), 180 + Math.sin(angle) * (150 + (i % 4) * 40));
    ctx.stroke();
  }
  ctx.restore();

  // Falling shard streaks.
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 34; i++) {
    const x = (i * 137.5 + 60) % 1220;
    const y = (i * 91 + 40) % 560;
    const len = 40 + (i % 7) * 22;
    const grad = ctx.createLinearGradient(x, y, x - 70, y + len);
    grad.addColorStop(0, 'rgba(255,246,210,0.5)');
    grad.addColorStop(0.5, 'rgba(255,190,100,0.24)');
    grad.addColorStop(1, 'rgba(255,110,90,0)');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1 + (i % 3) * 0.7;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 70, y + len);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawPickScreen(ctx: CanvasRenderingContext2D, state: GameState): void {
  drawVeil(ctx, 0.62);
  softPool(ctx, 640, 300, 460, 'rgba(255,172,100,0.12)', 'rgba(255,100,70,0.05)');

  drawText(ctx, `WAVE ${state.wave} CLEARED`, 640, 96, {
    size: 11,
    weight: 700,
    align: 'center',
    color: 'rgba(255,220,160,0.82)',
    letterSpacing: 7,
    glow: 'rgba(255,110,50,0.8)',
    glowBlur: 12,
  });
  drawText(ctx, 'CHOOSE YOUR EDGE', 640, 148, {
    size: 40,
    weight: 700,
    font: 'Georgia, "Palatino Linotype", serif',
    align: 'center',
    color: gildedGradient(ctx, 330, 148, 620, 52),
    glow: 'rgba(255,100,40,0.9)',
    glowBlur: 26,
    letterSpacing: 1,
  });
  drawText(ctx, 'ONE UPGRADE. THE SYSTEM KEEPS MOVING.', 640, 172, {
    size: 9,
    weight: 700,
    align: 'center',
    color: 'rgba(255,226,190,0.55)',
    letterSpacing: 4,
  });

  const cardW = 320;
  const cardH = 316;
  const y = 206;
  const gap = 32;
  const startX = (1280 - (cardW * 3 + gap * 2)) / 2;

  state.pickChoices.slice(0, 3).forEach((id, index) => {
    const def = upgradeById(id);
    const x = startX + index * (cardW + gap);
    const hover = false;
    paintedPanel(ctx, x, y, cardW, cardH, 14, {
      tint: index === 0 ? 'rgba(58,22,34,0.9)' : 'rgba(42,15,32,0.88)',
      alpha: hover ? 1 : 0.96,
    });

    // Key chip.
    ctx.save();
    roundPath(ctx, x + 18, y + 18, 26, 26, 13);
    ctx.fillStyle = 'rgba(255,205,120,0.1)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,210,130,0.5)';
    ctx.lineWidth = 1;
    ctx.stroke();
    drawText(ctx, String(index + 1), x + 31, y + 32, {
      size: 13,
      weight: 700,
      align: 'center',
      baseline: 'middle',
      color: '#ffe9bd',
      glow: 'rgba(255,120,50,0.8)',
      glowBlur: 8,
    });
    ctx.restore();

    drawGlyph(ctx, def.glyph, x + cardW / 2, y + 104, 54, def.tone);

    drawText(ctx, def.title, x + cardW / 2, y + 168, {
      size: 20,
      weight: 700,
      align: 'center',
      color: '#ffefcf',
      glow: 'rgba(255,104,44,0.85)',
      glowBlur: 14,
      letterSpacing: 1.6,
    });
    drawText(ctx, def.kicker, x + cardW / 2, y + 190, {
      size: 9,
      weight: 700,
      align: 'center',
      color: rgba(def.tone, 0.85),
      letterSpacing: 3,
    });
    hairline(ctx, x + 34, y + 206, x + cardW - 34, 'rgba(255,205,120,0.28)');
    drawWrapped(ctx, def.detail, x + cardW / 2, y + 230, cardW - 60, 16, {
      size: 12,
      align: 'center',
      color: 'rgba(255,236,208,0.7)',
      font: '"Trebuchet MS", sans-serif',
    });
    drawText(ctx, `PRESS ${index + 1}`, x + cardW / 2, y + cardH - 18, {
      size: 8.5,
      weight: 700,
      align: 'center',
      color: 'rgba(255,214,150,0.6)',
      letterSpacing: 4,
    });
  });

  drawText(ctx, '1 / 2 / 3  —  TAKE ONE  ·  B BURST 10  ·  O ORBIT 5  ·  V VENT 6 SHARDS — HEAT PAYS', 640, 566, {
    size: 10,
    weight: 700,
    align: 'center',
    color: 'rgba(255,222,175,0.6)',
    letterSpacing: 2.4,
  });
}

export function drawGameOverScreen(ctx: CanvasRenderingContext2D, state: GameState): void {
  drawVeil(ctx, 0.78);
  softPool(ctx, 360, 280, 380, 'rgba(255,148,80,0.16)', 'rgba(255,80,70,0.05)');

  drawText(ctx, 'GAME OVER', 640, 72, {
    size: 13,
    weight: 700,
    align: 'center',
    color: '#ffb2a0',
    letterSpacing: 11,
    glow: 'rgba(255,70,60,0.95)',
    glowBlur: 18,
  });

  drawText(ctx, 'FINAL SCORE', 100, 132, {
    size: 9,
    weight: 700,
    color: 'rgba(255,214,150,0.7)',
    letterSpacing: 5,
  });
  drawText(ctx, formatNum(state.score), 96, 264, {
    size: 132,
    weight: 700,
    font: 'Georgia, "Palatino Linotype", serif',
    color: gildedGradient(ctx, 96, 264, 560, 152),
    glow: 'rgba(255,104,44,1)',
    glowBlur: 40,
    letterSpacing: -5,
  });

  drawText(ctx, 'DEATH BY', 102, 314, {
    size: 8.5,
    weight: 700,
    color: 'rgba(255,170,140,0.75)',
    letterSpacing: 5,
  });
  drawWrapped(ctx, state.deathReason || 'THE DARK', 102, 340, 470, 20, {
    size: 16,
    color: '#ffc7a4',
    font: 'Georgia, serif',
  });

  ctx.save();
  const ruleY = 392;
  hairline(ctx, 100, ruleY, 600, 'rgba(255,190,130,0.3)');
  ctx.restore();

  drawText(ctx, 'BOSS SLAIN: THE VOID KING', 100, 434, {
    size: 15,
    weight: 700,
    color: '#ffe2ac',
    glow: 'rgba(255,120,50,0.85)',
    glowBlur: 12,
    letterSpacing: 1.4,
  });
  drawText(ctx, `MAX CHAIN x${state.maxChain}`, 100, 466, {
    size: 15,
    weight: 700,
    color: '#ffe2ac',
    glow: 'rgba(255,120,50,0.7)',
    glowBlur: 10,
    letterSpacing: 1.4,
  });
  drawText(ctx, `BEST ${formatNum(state.best)} · RUNS ${state.runs}`, 100, 498, {
    size: 12,
    weight: 700,
    color: 'rgba(255,228,188,0.72)',
    letterSpacing: 2.6,
  });

  ctx.save();
  roundPath(ctx, 96, 548, 520, 50, 8);
  ctx.fillStyle = 'rgba(255,190,110,0.07)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,210,130,0.4)';
  ctx.lineWidth = 1;
  ctx.stroke();
  drawText(ctx, 'PRESS R — INSTANT RESTART', 356, 580, {
    size: 19,
    weight: 700,
    align: 'center',
    color: gildedGradient(ctx, 180, 580, 380, 26),
    glow: 'rgba(255,120,50,0.95)',
    glowBlur: 20,
    letterSpacing: 2.2,
  });
  ctx.restore();

  // Ledger
  const lx = 700;
  const lxRight = 1180;
  drawText(ctx, 'RUN LEDGER', lx, 132, {
    size: 9,
    weight: 700,
    color: 'rgba(255,214,150,0.7)',
    letterSpacing: 5,
  });
  drawText(ctx, `WAVE ${state.wave} · ${state.waveName}`, lxRight, 132, {
    size: 9,
    weight: 700,
    align: 'right',
    color: 'rgba(255,214,150,0.55)',
    letterSpacing: 3.4,
  });
  hairline(ctx, lx, 144, lxRight, 'rgba(255,205,120,0.32)');

  const total = SCORE_BREAKDOWN.reduce((sum, line) => sum + line.value, 0);
  SCORE_BREAKDOWN.forEach((line, i) => {
    const y = 178 + i * 38;
    drawText(ctx, line.label, lx, y, {
      size: 11,
      weight: 700,
      color: 'rgba(255,232,200,0.72)',
      letterSpacing: 2.6,
    });
    drawText(ctx, formatNum(line.value), lxRight, y, {
      size: 16,
      weight: 700,
      align: 'right',
      font: 'Georgia, serif',
      color: '#ffe7b6',
      glow: 'rgba(255,120,50,0.5)',
      glowBlur: 8,
    });
    ctx.save();
    ctx.fillStyle = 'rgba(255,210,140,0.14)';
    ctx.fillRect(lx, y + 12, lxRight - lx, 1);
    ctx.fillStyle = 'rgba(255,190,100,0.5)';
    ctx.fillRect(lx, y + 12, (lxRight - lx) * (line.value / total), 1);
    ctx.restore();
  });

  hairline(ctx, lx, 410, lxRight, 'rgba(255,205,120,0.4)');
  drawText(ctx, 'TOTAL', lx, 440, {
    size: 10,
    weight: 700,
    color: 'rgba(255,226,184,0.8)',
    letterSpacing: 4.5,
  });
  drawText(ctx, formatNum(total), lxRight, 442, {
    size: 24,
    weight: 700,
    align: 'right',
    font: 'Georgia, serif',
    color: gildedGradient(ctx, lxRight - 120, 442, 120, 28),
    glow: 'rgba(255,120,50,0.7)',
    glowBlur: 12,
  });

  drawText(ctx, '"THE CLOSER, THE FASTER — AND YOU WERE CLOSE."', lx, 520, {
    size: 10,
    weight: 400,
    italic: true,
    font: 'Georgia, serif',
    color: 'rgba(255,224,190,0.45)',
    letterSpacing: 1,
  });
  drawText(ctx, 'SECTOR ORIN · THE LAST DAWN', lx, 546, {
    size: 8,
    weight: 700,
    color: 'rgba(255,222,178,0.52)',
    glow: 'rgba(40,10,20,0.9)',
    glowBlur: 6,
    letterSpacing: 3,
  });
}

export function drawVictoryScreen(ctx: CanvasRenderingContext2D, state: GameState): void {
  drawVeil(ctx, 0.66);
  softPool(ctx, 640, 300, 520, 'rgba(255,220,160,0.22)', 'rgba(255,150,80,0.08)');
  drawText(ctx, 'WAVE 9 · DAWN', 640, 150, {
    size: 12,
    weight: 700,
    align: 'center',
    color: '#ffe6b4',
    letterSpacing: 8,
    glow: 'rgba(255,160,70,0.9)',
    glowBlur: 16,
  });
  drawText(ctx, 'THE SYSTEM BREAKS', 640, 226, {
    size: 54,
    weight: 700,
    font: 'Georgia, serif',
    align: 'center',
    color: gildedGradient(ctx, 300, 226, 680, 66),
    glow: 'rgba(255,150,60,1)',
    glowBlur: 36,
    letterSpacing: 2,
  });
  drawText(ctx, formatNum(state.score), 640, 330, {
    size: 92,
    weight: 700,
    font: 'Georgia, serif',
    align: 'center',
    color: '#fff1cf',
    glow: 'rgba(255,120,50,0.9)',
    glowBlur: 30,
  });
  drawText(ctx, 'YOU SLINGSHOT THE LAST LIGHT OUT OF THE VOID', 640, 378, {
    size: 10,
    weight: 700,
    align: 'center',
    color: 'rgba(255,230,190,0.62)',
    letterSpacing: 4,
  });
  drawText(ctx, 'PRESS R — FLY AGAIN', 640, 470, {
    size: 18,
    weight: 700,
    align: 'center',
    color: '#ffe3a8',
    glow: 'rgba(255,120,50,0.9)',
    glowBlur: 18,
    letterSpacing: 3,
  });
}

function drawGlyph(
  ctx: CanvasRenderingContext2D,
  glyph: string,
  x: number,
  y: number,
  size: number,
  tone: string,
): void {
  ctx.save();
  ctx.translate(x, y);
  softPool(ctx, 0, 0, size * 1.9, rgba(tone, 0.18), rgba(tone, 0.05));
  ctx.strokeStyle = tone;
  ctx.fillStyle = tone;
  ctx.shadowColor = rgba(tone, 0.8);
  ctx.shadowBlur = 12;
  ctx.lineWidth = 1.6;

  if (glyph === 'sling') {
    ctx.beginPath();
    ctx.arc(-6, 2, 17, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = rgba(tone, 0.45);
    ctx.beginPath();
    ctx.ellipse(-6, 2, 33, 10, -0.28, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#fff4d6';
    ctx.beginPath();
    ctx.arc(30, -12, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = rgba('#fff4d6', 0.6);
    ctx.beginPath();
    ctx.arc(30, -12, 20, 3.4, 5.4);
    ctx.stroke();
  } else if (glyph === 'burst') {
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = rgba(tone, 0.4);
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.fillStyle = tone;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * 34, Math.sin(a) * 34, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (glyph === 'hull') {
    ctx.beginPath();
    ctx.moveTo(0, -30);
    ctx.lineTo(26, -16);
    ctx.lineTo(21, 18);
    ctx.lineTo(0, 30);
    ctx.lineTo(-21, 18);
    ctx.lineTo(-26, -16);
    ctx.closePath();
    ctx.stroke();
    ctx.strokeStyle = rgba(tone, 0.4);
    ctx.beginPath();
    ctx.moveTo(0, -18);
    ctx.lineTo(0, 18);
    ctx.stroke();
    ctx.fillStyle = '#fff4d6';
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, Math.PI * 2);
    ctx.fill();
  } else if (glyph === 'life') {
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 5; i++) {
      const a = Math.PI + (i - 2) * 0.42;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 12, Math.sin(a) * 12);
      ctx.lineTo(Math.cos(a) * 28, Math.sin(a) * 28);
      ctx.stroke();
    }
    sparkle(ctx, 0, 0, 16, rgba(tone, 0.7), 0.7);
  } else if (glyph === 'chain') {
    ctx.beginPath();
    ctx.arc(-9, 0, 13, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(9, 0, 13, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = rgba(tone, 0.4);
    ctx.beginPath();
    ctx.moveTo(-20, 0);
    ctx.lineTo(20, 0);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(0, -30);
    ctx.lineTo(18, 0);
    ctx.lineTo(0, 30);
    ctx.lineTo(-18, 0);
    ctx.closePath();
    ctx.stroke();
    ctx.strokeStyle = rgba(tone, 0.45);
    ctx.beginPath();
    ctx.moveTo(0, -18);
    ctx.lineTo(0, 18);
    ctx.moveTo(-9, 0);
    ctx.lineTo(9, 0);
    ctx.stroke();
    quadStar(ctx, 24, -20, 9, rgba(tone, 0.8), 0.8);
  }
  ctx.restore();
}

function drawWrapped(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  style: { size: number; align?: CanvasTextAlign; color: string; font?: string },
): void {
  ctx.save();
  ctx.font = `${style.size}px ${style.font ?? 'Georgia, serif'}`;
  ctx.textAlign = style.align ?? 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = style.color;
  const words = text.split(' ');
  let line = '';
  let cursor = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, cursor);
      line = word;
      cursor += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, cursor);
  ctx.restore();
}
