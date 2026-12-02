// Frame composition: world first, then light, then message.
// Static screenshot scenes skip all animated state; the simulation sets time.

import type { GameState } from '../state';
import { VIEW } from '../config';
import { backdropFor } from './backdrop';
import { drawPlanet } from './planets';
import {
  drawBursts,
  drawComet,
  drawFlares,
  drawFloats,
  drawRocks,
  drawShards,
  drawSparks,
  drawThreatReticle,
} from './world';
import { drawBoss } from './boss';
import { drawHud } from './hud';
import {
  drawCoverOverlay,
  drawGameOverScreen,
  drawPickScreen,
  drawStarfallSky,
  drawVictoryScreen,
} from './screens';
import { drawText, gildedGradient, overlayGrain, screenVignette, softPool } from './brush';

export interface SceneOptions {
  cover?: boolean;
  starfall?: boolean;
  frozen?: boolean;
}

export function renderScene(
  ctx: CanvasRenderingContext2D,
  state: GameState,
  opts: SceneOptions = {},
): void {
  ctx.save();
  ctx.clearRect(0, 0, VIEW.width, VIEW.height);

  const shakeX = state.staged ? 0 : Math.sin(state.time * 91) * state.shake * 0.55;
  const shakeY = state.staged ? 0 : Math.cos(state.time * 73) * state.shake * 0.4;
  ctx.save();
  ctx.translate(shakeX, shakeY);

  const backdrop = backdropFor(state.seed, opts.starfall ? 1 : 0.92);
  ctx.drawImage(backdrop, -12, -12, VIEW.width + 24, VIEW.height + 24);

  if (opts.starfall) drawStarfallSky(ctx);

  // World light pools beneath the actors.
  softPool(ctx, 300, 470, 320, 'rgba(255,150,80,0.12)', 'rgba(255,80,70,0.04)');
  softPool(ctx, 1010, 330, 250, 'rgba(255,110,120,0.1)', 'rgba(255,80,90,0.03)');

  const gameOver = state.mode === 'gameover';
  if (!gameOver) {
    for (const planet of state.planets) {
      drawPlanet(ctx, planet, state.time);
    }
  }

  drawFlares(ctx, state.flares, state.time);
  if (state.boss) drawBoss(ctx, state.boss, state.time);

  if (!gameOver) {
    drawShards(ctx, state.shardsOnField, state.time);
    drawRocks(ctx, state.rocks, state.comet, state.time);
    if (state.mode === 'playing') drawThreatReticle(ctx, state.rocks, state.comet, state.time);
    drawBursts(ctx, state.bursts);
  }

  if (state.mode === 'playing' && (state.comet.alive || state.staged)) {
    drawComet(ctx, state.comet, state.time, {
      invuln: state.invuln,
      multiplier: opts.cover ? 1 : state.multiplier,
      frozen: state.staged,
    });
  }

  drawSparks(ctx, state.sparks);
  drawFloats(ctx, state.floats);
  ctx.restore();

  // Message layer.
  if (state.mode === 'pick') {
    drawPickScreen(ctx, state);
    drawHud(ctx, state, { dim: 0.12 });
  } else if (state.mode === 'gameover') {
    drawGameOverScreen(ctx, state);
  } else if (state.mode === 'victory') {
    drawVictoryScreen(ctx, state);
  } else {
    drawHud(ctx, state, {
      cover: opts.cover,
      controls: !opts.cover,
      flareTracker: !opts.cover,
    });
    drawToasts(ctx, state);
  }

  if (opts.cover) {
    drawCoverOverlay(ctx, state);
  }

  if (opts.starfall) {
    drawStarfallBanner(ctx);
  }

  // Grain and warmth over the whole field, then a gentle vignette.
  overlayGrain(ctx, state.seed ^ 0x2f1, 0.035, VIEW.width, VIEW.height);
  screenVignette(ctx, VIEW.width, VIEW.height, 0.85);

  if (state.flash > 0.01) {
    ctx.fillStyle = `rgba(255,228,180,${Math.min(0.5, state.flash * 0.45)})`;
    ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  }
  if (state.hitFlash > 0.01) {
    const g = ctx.createRadialGradient(640, 360, 200, 640, 360, 760);
    g.addColorStop(0, 'rgba(255,50,50,0)');
    g.addColorStop(1, `rgba(255,40,50,${Math.min(0.5, state.hitFlash * 0.4)})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  }

  ctx.restore();
}

function drawStarfallBanner(ctx: CanvasRenderingContext2D): void {
  // Mid-field zone (y 250–330). Keeps clear of the score/wave/heat column,
  // which owns y 30–240 on the right and y 30–200 on the left.
  ctx.save();
  ctx.globalAlpha = 0.8;
  drawText(ctx, 'STARFALL', 640, 300, {
    size: 52,
    weight: 700,
    font: 'Georgia, "Palatino Linotype", serif',
    align: 'center',
    color: gildedGradient(ctx, 340, 300, 600, 64),
    glow: 'rgba(255,120,40,0.95)',
    glowBlur: 34,
    letterSpacing: 14,
  });
  ctx.restore();
}

function drawToasts(ctx: CanvasRenderingContext2D, state: GameState): void {
  state.toasts.forEach((toast, i) => {
    const t = toast.age / toast.life;
    const alpha = Math.min(1, t * 5) * (1 - Math.pow(Math.max(0, t - 0.7) / 0.3, 2));
    const color =
      toast.tone === 'rose' ? '#ffb09a' : toast.tone === 'jade' ? '#a8f4d8' : '#ffe1a8';
    const glow =
      toast.tone === 'rose'
        ? 'rgba(255,70,60,0.9)'
        : toast.tone === 'jade'
          ? 'rgba(60,230,180,0.8)'
          : 'rgba(255,120,50,0.9)';
    ctx.save();
    ctx.globalAlpha = Math.max(0, alpha);
    drawText(ctx, toast.text, 640, 628 - i * 18, {
      size: 10.5,
      weight: 700,
      align: 'center',
      color,
      glow,
      glowBlur: 12,
      letterSpacing: 3.4,
    });
    ctx.restore();
  });
}
