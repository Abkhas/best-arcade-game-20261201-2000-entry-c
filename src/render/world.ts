// Everything that moves through the system: EMBER and its painted tail,
// golden shards, crag-like void rocks, solar flare stars, and burst light.

import type { BurstRing, Comet, FloatText, Flare, Rock, Shard, Spark } from '../state';
import { Rand } from '../rng';
import {
  drawText,
  gildedGradient,
  hsla,
  quadStar,
  rgba,
  roundPath,
  softPool,
  sparkle,
} from './brush';

export function drawShards(ctx: CanvasRenderingContext2D, shards: Shard[], time: number): void {
  for (const shard of shards) {
    const pulse = 0.75 + Math.sin(time * 3.2 + shard.phase) * 0.25;
    const s = shard.size;
    ctx.save();
    ctx.translate(shard.x, shard.y);
    softPool(ctx, 0, 0, s * 5, rgba('#ffdf8a', 0.26 * pulse), rgba('#ff9e44', 0.12));
    ctx.rotate(shard.phase * 0.35 + time * 0.4);
    const g = ctx.createLinearGradient(-s, -s, s, s);
    g.addColorStop(0, '#fffbe9');
    g.addColorStop(0.35, '#ffe9a8');
    g.addColorStop(0.7, '#ffb54d');
    g.addColorStop(1, '#e8732e');
    ctx.fillStyle = g;
    ctx.shadowColor = 'rgba(255,190,80,0.9)';
    ctx.shadowBlur = 12 * pulse;
    ctx.beginPath();
    ctx.moveTo(0, -s * 1.5);
    ctx.lineTo(s * 0.72, 0);
    ctx.lineTo(0, s * 1.5);
    ctx.lineTo(-s * 0.72, 0);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(255,250,225,0.8)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(0, -s * 1.5);
    ctx.lineTo(0, s * 1.5);
    ctx.stroke();
    ctx.restore();
    sparkle(ctx, shard.x, shard.y, s * 1.7, 'rgba(255,230,160,0.8)', 0.35 * pulse);
  }
}

export function drawRocks(
  ctx: CanvasRenderingContext2D,
  rocks: Rock[],
  comet: Comet,
  time: number,
): void {
  for (const rock of rocks) {
    const seedRand = new Rand(rock.seed);
    const verts = 9;
    const points: { x: number; y: number }[] = [];
    for (let i = 0; i < verts; i++) {
      const a = (i / verts) * Math.PI * 2;
      const rad = rock.r * seedRand.range(0.72, 1.14);
      points.push({ x: Math.cos(a) * rad, y: Math.sin(a) * rad });
    }
    const distToComet = Math.hypot(rock.x - comet.x, rock.y - comet.y);
    const threat = distToComet < 190;

    ctx.save();
    ctx.translate(rock.x, rock.y);
    ctx.rotate(rock.rot);

    // Dark body with a warm rim — legible against the bright field.
    ctx.shadowColor = threat ? 'rgba(255,90,60,0.85)' : 'rgba(255,120,60,0.34)';
    ctx.shadowBlur = threat ? 26 : 14;
    const body = ctx.createRadialGradient(-rock.r * 0.3, -rock.r * 0.35, rock.r * 0.1, 0, 0, rock.r * 1.15);
    body.addColorStop(0, threat ? '#542031' : '#3a1a2c');
    body.addColorStop(0.55, '#25101f');
    body.addColorStop(1, '#150812');
    ctx.fillStyle = body;
    ctx.beginPath();
    points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;

    // Rim light, gold on the sun side, red on the shadow side.
    ctx.strokeStyle = threat ? 'rgba(255,72,64,0.7)' : 'rgba(255,90,60,0.32)';
    ctx.lineWidth = threat ? 4.6 : 2.6;
    ctx.beginPath();
    points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.closePath();
    ctx.stroke();
    ctx.strokeStyle = threat ? 'rgba(255,214,120,1)' : 'rgba(255,170,100,0.72)';
    ctx.lineWidth = threat ? 2 : 1.2;
    ctx.beginPath();
    points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.closePath();
    ctx.stroke();

    if (threat) {
      ctx.strokeStyle = 'rgba(255,70,80,0.55)';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.arc(0, 0, rock.r + 6 + Math.sin(time * 8 + rock.seed) * 2, 0.3, 2.1);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, rock.r + 6 + Math.sin(time * 8 + rock.seed) * 2, 3.4, 5.3);
      ctx.stroke();
    }

    // Cracks and mineral glints.
    ctx.strokeStyle = 'rgba(255,120,80,0.22)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(seedRand.range(-rock.r, rock.r), seedRand.range(-rock.r, rock.r));
      ctx.lineTo(seedRand.range(-rock.r, rock.r) * 0.4, seedRand.range(-rock.r, rock.r) * 0.4);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,190,110,0.35)';
    ctx.beginPath();
    ctx.arc(seedRand.range(-rock.r * 0.4, rock.r * 0.4), seedRand.range(-rock.r * 0.4, rock.r * 0.4), 1.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export interface CometStyle {
  invuln?: number;
  multiplier?: number;
  emphasize?: boolean;
  frozen?: boolean;
}

export function drawComet(
  ctx: CanvasRenderingContext2D,
  comet: Comet,
  time: number,
  style: CometStyle = {},
): void {
  const trail = comet.trail;
  const angle = Math.atan2(comet.vy, comet.vx);
  const speed = Math.hypot(comet.vx, comet.vy);
  const length = 26 + Math.min(110, speed * 0.16);

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  if (trail.length > 2) {
    const n = trail.length;
    const nx = Math.cos(angle + Math.PI / 2);
    const ny = Math.sin(angle + Math.PI / 2);
    const points = trail.map((p, i) => {
      const wobble = Math.sin(i * 0.5 + time * 5.5) * Math.min(9, i * 0.65);
      return { x: p.x + nx * wobble, y: p.y + ny * wobble, t: i / (n - 1) };
    });
    // Tapered plume, segment by segment.
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < n - 1; i++) {
        const p = points[i];
        const q = points[i + 1];
        const t = p.t;
        const taper = Math.pow(1 - t, pass === 0 ? 1.5 : 2.2);
        const width = (pass === 0 ? 34 : 13) * (0.55 + Math.min(1, speed / 440)) * taper + 0.8;
        ctx.strokeStyle = `hsla(${34 - t * 22}, 100%, ${88 - t * 20}%, ${(pass === 0 ? 0.16 : 0.72) * (1 - t * 0.9)})`;
        ctx.lineWidth = width;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }
    }
    // Hot white spine.
    ctx.beginPath();
    ctx.moveTo(comet.x, comet.y);
    for (let i = 0; i < n; i++) {
      const p = points[i];
      const t = p.t;
      ctx.lineTo(p.x - nx * 2, p.y - ny * 2);
      if (t > 0.5) break;
    }
    ctx.strokeStyle = 'rgba(255,250,225,0.72)';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Flame tongues peeling off the tail.
    for (let i = 4; i < n - 2; i += 5) {
      const p = points[i];
      const t = p.t;
      const wob = Math.sin(i * 1.7 + time * 7) * 12;
      ctx.strokeStyle = `rgba(255,${Math.round(110 + 90 * (1 - t))},90,${0.3 * (1 - t)})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x + nx * wob, p.y + ny * wob + Math.cos(angle) * 12);
      ctx.stroke();
    }
  } else {
    // Short painted tail even when nearly still.
    const g = ctx.createLinearGradient(comet.x, comet.y, comet.x - Math.cos(angle) * length, comet.y - Math.sin(angle) * length);
    g.addColorStop(0, 'rgba(255,220,160,0.8)');
    g.addColorStop(1, 'rgba(255,90,100,0)');
    ctx.strokeStyle = g;
    ctx.lineWidth = 16;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(comet.x, comet.y);
    ctx.lineTo(comet.x - Math.cos(angle) * length, comet.y - Math.sin(angle) * length);
    ctx.stroke();
  }
  ctx.restore();

  // Halo and head.
  softPool(ctx, comet.x, comet.y, 88, rgba('#fff3cf', 0.7), rgba('#ff9a44', 0.3));
  ctx.save();
  ctx.translate(comet.x, comet.y);
  ctx.rotate(angle);
  const core = ctx.createRadialGradient(-2, -2, 1, 0, 0, 16);
  core.addColorStop(0, '#fffef6');
  core.addColorStop(0.34, '#ffe8ae');
  core.addColorStop(0.72, '#ff9a3e');
  core.addColorStop(1, 'rgba(255,80,70,0)');
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(0, 0, 17, 0, Math.PI * 2);
  ctx.fill();

  // White-hot pinpoint and cross flare.
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = 'rgba(255,254,244,0.98)';
  ctx.beginPath();
  ctx.arc(0, 0, 4.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,246,214,0.75)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-24, 0);
  ctx.lineTo(24, 0);
  ctx.moveTo(0, -24);
  ctx.lineTo(0, 24);
  ctx.stroke();

  // Comet spikes.
  ctx.strokeStyle = 'rgba(255,232,170,0.55)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 5; i++) {
    const a = Math.PI + (i - 2) * 0.38;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 8, Math.sin(a) * 8);
    ctx.lineTo(Math.cos(a) * (22 + i * 2), Math.sin(a) * (22 + i * 2));
    ctx.stroke();
  }
  ctx.restore();

  const invuln = style.invuln ?? 0;
  if (invuln > 0) {
    ctx.save();
    ctx.strokeStyle = `rgba(140,240,210,${0.25 + Math.sin(time * 14) * 0.15})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(comet.x, comet.y, 24 + Math.sin(time * 6) * 3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // The multiplier rides on the tail.
  const mult = style.multiplier ?? 1;
  if (mult > 1) {
    const back = Math.min(120, 58 + speed * 0.08);
    const tx = comet.x - Math.cos(angle) * back + Math.cos(angle + Math.PI / 2) * 18;
    const ty = comet.y - Math.sin(angle) * back + Math.sin(angle + Math.PI / 2) * 18;
    const size = style.emphasize ? 76 : 20 + mult * 2.2;
    ctx.save();
    ctx.translate(tx, ty);
    ctx.rotate(angle + Math.PI / 2);
    drawText(ctx, `x${mult}`, 0, 0, {
      size,
      font: 'Georgia, serif',
      weight: 700,
      italic: true,
      align: 'center',
      baseline: 'middle',
      color: gildedGradient(ctx, 0, 0, size * 2, size * 1.1),
      glow: 'rgba(255,116,40,0.95)',
      glowBlur: style.emphasize ? 26 : 12,
      letterSpacing: -1,
    });
    if (style.emphasize) {
      drawText(ctx, 'CHAIN', 0, size * 0.62, {
        size: 11,
        weight: 700,
        align: 'center',
        baseline: 'middle',
        color: 'rgba(255,232,180,0.85)',
        letterSpacing: 5,
        glow: 'rgba(255,100,40,0.8)',
        glowBlur: 8,
      });
    }
    ctx.restore();
  }
}

export function drawFlares(ctx: CanvasRenderingContext2D, flares: Flare[], time: number): void {
  for (const flare of flares) {
    const rand = new Rand(flare.seed);
    ctx.save();
    ctx.translate(flare.x, flare.y);
    const charging = flare.phase === 'charging';
    const heat = charging ? 0.55 + (1 - Math.min(1, flare.countdown / flare.total)) * 0.45 : 1;
    softPool(ctx, 0, 0, 160, `rgba(255,244,205,${0.42 * heat})`, `rgba(255,120,50,${0.24 * heat})`);

    // Corona core.
    const core = ctx.createRadialGradient(0, 0, 2, 0, 0, 46);
    core.addColorStop(0, '#fffdf2');
    core.addColorStop(0.24, '#ffe3a0');
    core.addColorStop(0.6, '#ff9d4c');
    core.addColorStop(1, 'rgba(255,70,60,0)');
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(0, 0, 46, 0, Math.PI * 2);
    ctx.fill();

    // Flare rays.
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2 + time * 0.12;
      const len = 40 + rand.range(0, 60) * heat + Math.sin(time * 2 + i) * 6;
      ctx.strokeStyle = `rgba(255,${Math.round(190 + 40 * heat)},120,${0.18 + 0.2 * heat})`;
      ctx.lineWidth = rand.range(1, 3.2);
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 14, Math.sin(a) * 14);
      ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len);
      ctx.stroke();
    }

    // Warning rings while charging.
    if (charging) {
      const pulse = 0.5 + Math.sin(time * 6) * 0.5;
      ctx.strokeStyle = `rgba(255,190,90,${0.25 + pulse * 0.3})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, 0, 62 + pulse * 6, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    if (flare.phase === 'firing') {
      const r = flare.radius;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(flare.x, flare.y, Math.max(0, r - 40), flare.x, flare.y, r + 40);
      g.addColorStop(0, 'rgba(255,120,40,0)');
      g.addColorStop(0.45, 'rgba(255,150,60,0.16)');
      g.addColorStop(0.5, 'rgba(255,236,170,0.8)');
      g.addColorStop(0.56, 'rgba(255,110,60,0.2)');
      g.addColorStop(1, 'rgba(255,80,50,0)');
      ctx.fillStyle = g;
      ctx.fillRect(flare.x - r - 50, flare.y - r - 50, (r + 50) * 2, (r + 50) * 2);
      ctx.strokeStyle = 'rgba(255,246,208,0.8)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(flare.x, flare.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Countdown on a painted plate just below the flare star.
    if (charging) {
      const label = `${Math.ceil(Math.max(0, flare.countdown))}s`;
      ctx.save();
      ctx.translate(flare.x, flare.y + 56);
      roundPath(ctx, -27, -13, 54, 26, 13);
      ctx.fillStyle = 'rgba(24,7,18,0.8)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,206,130,0.7)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      drawText(ctx, label, 0, 1, {
        size: 16,
        weight: 700,
        align: 'center',
        baseline: 'middle',
        color: '#fff0c9',
        glow: 'rgba(255,96,40,0.95)',
        glowBlur: 12,
        letterSpacing: 1,
      });
      ctx.restore();
    }
  }
}

export function drawBursts(ctx: CanvasRenderingContext2D, bursts: BurstRing[]): void {
  for (const b of bursts) {
    const t = b.age / b.life;
    const r = b.radius * (0.25 + t * 0.95);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = (1 - t) * 0.9;
    ctx.strokeStyle = `hsla(${b.hue}, 100%, 76%, 0.95)`;
    ctx.lineWidth = 4 * (1 - t) + 1;
    ctx.shadowColor = 'rgba(255,160,60,0.9)';
    ctx.shadowBlur = 24;
    ctx.beginPath();
    ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,70,80,0.5)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(b.x, b.y, r * 0.78, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

export function drawSparks(ctx: CanvasRenderingContext2D, sparks: Spark[]): void {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const s of sparks) {
    const t = s.age / s.life;
    ctx.globalAlpha = (1 - t) * 0.95;
    ctx.fillStyle = hsla(s.hue, 100, 72);
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.size * (1 - t * 0.5), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawFloats(ctx: CanvasRenderingContext2D, floats: FloatText[]): void {
  for (const f of floats) {
    const t = f.age / f.life;
    ctx.save();
    ctx.globalAlpha = Math.min(1, (1 - t) * 1.8);
    drawText(ctx, f.text, f.x, f.y, {
      size: f.size,
      weight: 700,
      align: 'center',
      color: f.color,
      glow: f.glow,
      glowBlur: 14,
      baseline: 'middle',
    });
    ctx.restore();
  }
}

export function drawThreatReticle(
  ctx: CanvasRenderingContext2D,
  rocks: Rock[],
  comet: Comet,
  time: number,
): void {
  let nearest: Rock | null = null;
  let best = 200;
  for (const rock of rocks) {
    const d = Math.hypot(rock.x - comet.x, rock.y - comet.y);
    if (d < best) {
      best = d;
      nearest = rock;
    }
  }
  if (!nearest) return;
  const pulse = 0.6 + Math.sin(time * 9) * 0.4;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.strokeStyle = `rgba(255,${Math.round(90 + pulse * 60)},70,${0.35 + pulse * 0.4})`;
  ctx.lineWidth = 1.1;
  const r = nearest.r + 14 + pulse * 4;
  for (let i = 0; i < 4; i++) {
    const a = i * (Math.PI / 2) + Math.PI / 4;
    ctx.beginPath();
    ctx.arc(nearest.x, nearest.y, r, a, a + 0.5);
    ctx.stroke();
  }
  ctx.restore();
}
