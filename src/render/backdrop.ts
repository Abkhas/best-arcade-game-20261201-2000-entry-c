// The dying star system itself: a warm painted nebula, a dense high-contrast
// starfield, pooled light, and grain. Cached per seed so it never flickers.

import { VIEW } from '../config';
import { Rand } from '../rng';
import { hsla, overlayGrain, quadStar, rgba } from './brush';

const CACHE = new Map<string, HTMLCanvasElement>();

export function backdropFor(seed: number, sky: number): HTMLCanvasElement {
  const key = `${seed}:${sky.toFixed(2)}`;
  const cached = CACHE.get(key);
  if (cached) return cached;
  const canvas = document.createElement('canvas');
  canvas.width = VIEW.width;
  canvas.height = VIEW.height;
  paintBackdrop(canvas, seed, sky);
  CACHE.set(key, canvas);
  return canvas;
}

function paintBackdrop(canvas: HTMLCanvasElement, seed: number, sky: number): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const rand = new Rand(seed ^ 0x7a11);
  const w = VIEW.width;
  const h = VIEW.height;

  const base = ctx.createLinearGradient(0, 0, 0, h);
  base.addColorStop(0, '#1d0a22');
  base.addColorStop(0.26, '#3d102c');
  base.addColorStop(0.52, `hsl(${339 + sky * 5}, 46%, ${28 + sky * 8}%)`);
  base.addColorStop(0.76, `hsl(${15 + sky * 4}, 58%, ${34 + sky * 9}%)`);
  base.addColorStop(1, `hsl(${24 + sky * 4}, 62%, ${38 + sky * 10}%)`);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  // Great dying sun: pooled warm light behind everything.
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sunX = 770 + rand.range(-40, 40);
  const sunY = 330 + rand.range(-30, 30);
  const sun = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 520);
  sun.addColorStop(0, 'rgba(255,246,214,0.78)');
  sun.addColorStop(0.08, 'rgba(255,206,128,0.5)');
  sun.addColorStop(0.26, 'rgba(255,142,74,0.24)');
  sun.addColorStop(0.55, 'rgba(255,92,84,0.11)');
  sun.addColorStop(1, 'rgba(255,60,90,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();

  // Nebula clouds — orange, rose, magenta and hot cream billows.
  const cloudHues = [18, 32, 344, 356, 8, 300, 26, 336, 42];
  for (let i = 0; i < 11; i++) {
    const hue = cloudHues[i % cloudHues.length] + rand.range(-8, 8);
    const cx = rand.range(80, w - 80);
    const cy = rand.range(60, h - 40);
    const radius = rand.range(150, 360);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.translate(cx, cy);
    ctx.rotate(rand.range(-0.5, 0.5));
    ctx.scale(rand.range(0.8, 1.9), rand.range(0.3, 0.7));
    const g = ctx.createRadialGradient(0, 0, radius * 0.05, 0, 0, radius);
    g.addColorStop(0, hsla(hue, 92, 68, rand.range(0.15, 0.3)));
    g.addColorStop(0.35, hsla(hue + 8, 88, 55, rand.range(0.09, 0.18)));
    g.addColorStop(0.72, hsla(hue + 16, 78, 42, 0.05));
    g.addColorStop(1, hsla(hue, 70, 30, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Wispy dust ribbons: depth without murk.
  for (let i = 0; i < 9; i++) {
    const y = rand.range(60, h - 60);
    const len = rand.range(240, 760);
    const x = rand.range(-100, w - len);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createLinearGradient(x, y, x + len, y + rand.range(-60, 60));
    g.addColorStop(0, 'rgba(255,150,110,0)');
    g.addColorStop(0.4, `rgba(255,${rand.int(120, 190)},${rand.int(90, 150)},0.05)`);
    g.addColorStop(0.7, 'rgba(255,210,170,0.08)');
    g.addColorStop(1, 'rgba(255,120,120,0)');
    ctx.strokeStyle = g;
    ctx.lineWidth = rand.range(4, 26);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(
      x + len * 0.3,
      y + rand.range(-50, 50),
      x + len * 0.7,
      y + rand.range(-30, 30),
      x + len,
      y + rand.range(-20, 20),
    );
    ctx.stroke();
    ctx.restore();
  }

  // Dense starfield, high contrast against the warm field.
  const starHues = [42, 38, 28, 350, 340, 200, 48];
  for (let i = 0; i < 560; i++) {
    const x = rand.range(0, w);
    const y = rand.range(0, h);
    const close = rand.chance(0.1);
    const size = close ? rand.range(1.3, 2.8) : rand.range(0.4, 1.4);
    const hue = rand.pick(starHues);
    const alpha = close ? rand.range(0.65, 1) : rand.range(0.24, 0.8);
    ctx.save();
    if (close) {
      ctx.shadowColor = hsla(hue, 90, 75, 0.8);
      ctx.shadowBlur = rand.range(4, 10);
    }
    ctx.fillStyle = hsla(hue, close ? 72 : 40, close ? 92 : 85, alpha);
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // A milky run of fine stars.
  for (let i = 0; i < 260; i++) {
    const t = rand.range(0, 1);
    const x = t * w + rand.gauss(0, 26);
    const y = h * 0.22 + Math.sin(t * 2.4) * 110 + t * 130 + rand.gauss(0, 18);
    ctx.fillStyle = hsla(rand.pick([34, 20, 44, 350]), 60, 88, rand.range(0.18, 0.55));
    ctx.beginPath();
    ctx.arc(x, y, rand.range(0.3, 1.1), 0, Math.PI * 2);
    ctx.fill();
  }

  // Bright beacons with four-point flares.
  for (let i = 0; i < 20; i++) {
    const x = rand.range(30, w - 30);
    const y = rand.range(24, h - 24);
    quadStar(
      ctx,
      x,
      y,
      rand.range(5, 13),
      hsla(rand.pick([42, 36, 350, 46, 300]), 90, 84, 0.9),
      rand.range(0.35, 0.85),
    );
  }

  // Faint painted constellation strokes.
  ctx.save();
  ctx.strokeStyle = 'rgba(255,212,150,0.1)';
  ctx.lineWidth = 0.7;
  const pts = Array.from({ length: 7 }, () => ({ x: rand.range(80, w - 80), y: rand.range(60, 300) }));
  ctx.beginPath();
  pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.stroke();
  ctx.restore();

  // Radial pooled light pockets: the field feels lit, never empty.
  for (let i = 0; i < 5; i++) {
    const x = rand.range(100, w - 100);
    const y = rand.range(80, h - 80);
    const r = rand.range(100, 260);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(255,${rand.int(180, 230)},${rand.int(120, 170)},0.09)`);
    g.addColorStop(1, 'rgba(255,120,60,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.restore();
  }

  overlayGrain(ctx, seed ^ 0x51a9, 0.075, w, h);

  // Warm bloom at the horizon.
  const horizon = ctx.createLinearGradient(0, h * 0.65, 0, h);
  horizon.addColorStop(0, 'rgba(255,132,64,0)');
  horizon.addColorStop(1, rgba('#ff8d4f', 0.14));
  ctx.fillStyle = horizon;
  ctx.fillRect(0, h * 0.65, w, h * 0.35);
}
