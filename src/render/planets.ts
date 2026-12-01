// Painted, textured ringed planets. Spheres lit by the dying sun, with soft
// banding, mineral mottling, rim light, atmospheric haze, and layered rings.

import type { Planet } from '../state';
import { Rand } from '../rng';
import { hsla, rgba, softPool } from './brush';

export function drawPlanet(
  ctx: CanvasRenderingContext2D,
  p: Planet,
  time: number,
  quality = 1,
): void {
  const rand = new Rand(p.seed);
  ctx.save();
  ctx.translate(p.x, p.y);

  // Atmosphere and pooled light around the body.
  softPool(
    ctx,
    -p.r * 0.1,
    -p.r * 0.15,
    p.r * 2.5,
    hsla(p.hue + 12, 90, 72, 0.16),
    hsla(p.hue + 4, 85, 58, 0.07),
  );

  if (p.ring) {
    ctx.save();
    ctx.rotate(p.ringTilt);
    drawRingHalf(ctx, p, rand, time, true, quality);
    ctx.restore();
  }

  drawSphere(ctx, p, rand, time, quality);

  if (p.ring) {
    ctx.save();
    ctx.rotate(p.ringTilt);
    drawRingHalf(ctx, p, rand, time, false, quality);
    ctx.restore();
  }

  for (const moon of p.moons) {
    const angle = moon.angle + time * moon.speed;
    const mx = Math.cos(angle) * moon.dist;
    const my = Math.sin(angle) * moon.dist * 0.36;
    ctx.save();
    ctx.globalAlpha = 0.9;
    const g = ctx.createRadialGradient(mx - moon.size * 0.4, my - moon.size * 0.4, 1, mx, my, moon.size);
    g.addColorStop(0, hsla(moon.hue, 55, 82, 1));
    g.addColorStop(0.65, hsla(moon.hue, 40, 56, 1));
    g.addColorStop(1, hsla(moon.hue, 34, 26, 1));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(mx, my, moon.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}

function drawSphere(
  ctx: CanvasRenderingContext2D,
  p: Planet,
  rand: Rand,
  time: number,
  quality: number,
): void {
  const r = p.r;
  const hue = p.hue;
  const lightX = -r * 0.38;
  const lightY = -r * 0.42;

  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.clip();

  const body = ctx.createRadialGradient(lightX, lightY, r * 0.04, 0, 0, r * 1.1);
  body.addColorStop(0, hsla(hue + 18, 88, 74));
  body.addColorStop(0.3, hsla(hue + 4, 74, 54));
  body.addColorStop(0.62, hsla(hue - 6, 60, 35));
  body.addColorStop(0.86, hsla(hue - 18, 52, 19));
  body.addColorStop(1, hsla(hue - 26, 48, 12));
  ctx.fillStyle = body;
  ctx.fillRect(-r, -r, r * 2, r * 2);

  // Mineral bands, painted with a soft brush.
  const bands = 9;
  for (let i = 0; i < bands; i++) {
    const y = -r + (i / bands) * r * 2 + rand.range(-3, 3);
    const thickness = rand.range(r * 0.05, r * 0.17);
    const bandHue = hue + rand.range(-14, 26);
    ctx.save();
    ctx.globalAlpha = rand.range(0.05, 0.16);
    const g = ctx.createLinearGradient(-r, y, r, y);
    g.addColorStop(0, hsla(bandHue, 72, 62));
    g.addColorStop(0.5, hsla(bandHue + 10, 80, 74));
    g.addColorStop(1, hsla(bandHue - 12, 60, 38));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-r, y);
    ctx.bezierCurveTo(-r * 0.4, y - thickness * 0.6, r * 0.3, y + thickness * 0.8, r, y);
    ctx.lineTo(r, y + thickness);
    ctx.bezierCurveTo(r * 0.3, y + thickness * 1.8, -r * 0.4, y + thickness * 0.4, -r, y + thickness);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Mottled mineral continents / storms.
  const patches = Math.round(16 * quality);
  for (let i = 0; i < patches; i++) {
    const angle = rand.range(0, Math.PI * 2);
    const dist = r * Math.sqrt(rand.float()) * 0.92;
    const px = Math.cos(angle) * dist;
    const py = Math.sin(angle) * dist;
    const size = rand.range(r * 0.08, r * 0.34);
    const patchHue = hue + rand.range(-18, 30);
    const g = ctx.createRadialGradient(px, py, 0, px, py, size);
    g.addColorStop(0, hsla(patchHue, rand.range(55, 88), rand.range(40, 65), rand.range(0.12, 0.3)));
    g.addColorStop(1, hsla(patchHue, 60, 40, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(px, py, size, size * rand.range(0.4, 0.9), rand.range(0, Math.PI), 0, Math.PI * 2);
    ctx.fill();
  }

  // Swirling painted streaks.
  for (let i = 0; i < 10; i++) {
    const y = rand.range(-r * 0.9, r * 0.9);
    ctx.strokeStyle = hsla(hue + rand.range(-6, 26), 80, rand.range(56, 82), rand.range(0.05, 0.13));
    ctx.lineWidth = rand.range(1, 4.4);
    ctx.beginPath();
    ctx.moveTo(-r, y);
    ctx.bezierCurveTo(-r * 0.3, y - rand.range(2, 16), r * 0.4, y + rand.range(2, 18), r, y + rand.range(-8, 8));
    ctx.stroke();
  }

  // Terminator shadow on the far side.
  const term = ctx.createRadialGradient(lightX, lightY, r * 0.2, r * 0.2, r * 0.15, r * 1.42);
  term.addColorStop(0, 'rgba(20,4,18,0)');
  term.addColorStop(0.6, 'rgba(24,5,20,0.16)');
  term.addColorStop(0.86, 'rgba(16,3,14,0.62)');
  term.addColorStop(1, 'rgba(10,2,10,0.9)');
  ctx.fillStyle = term;
  ctx.fillRect(-r, -r, r * 2, r * 2);

  // Fine grain on the sphere.
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = hsla(hue + rand.range(-20, 20), 40, 88, rand.range(0.03, 0.1));
    ctx.fillRect(rand.range(-r, r), rand.range(-r, r), rand.range(1, 4), rand.range(0.6, 1.4));
  }

  ctx.restore();

  // Rim light: hot edge where the dying sun grazes the horizon.
  ctx.save();
  const rim = ctx.createLinearGradient(lightX * 1.4, lightY * 1.4, r * 0.8, r * 0.8);
  rim.addColorStop(0, hsla(hue + 30, 100, 88, 0.95));
  rim.addColorStop(0.35, hsla(hue + 14, 100, 76, 0.5));
  rim.addColorStop(0.7, hsla(hue, 90, 55, 0.08));
  rim.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.strokeStyle = rim;
  ctx.lineWidth = Math.max(1.6, r * 0.035);
  ctx.shadowColor = hsla(hue + 24, 100, 68, 0.8);
  ctx.shadowBlur = 18;
  ctx.beginPath();
  ctx.arc(0, 0, r - ctx.lineWidth * 0.5, Math.PI * 0.68, Math.PI * 1.62);
  ctx.stroke();
  ctx.restore();

  // Atmospheric haze ring.
  ctx.save();
  ctx.strokeStyle = hsla(hue + 16, 90, 72, 0.32);
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(0, 0, r + 2.4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawRingHalf(
  ctx: CanvasRenderingContext2D,
  p: Planet,
  rand: Rand,
  time: number,
  back: boolean,
  quality: number,
): void {
  const inner = p.ringInner;
  const outer = p.ringOuter;
  const squash = 0.27;
  const start = back ? Math.PI : 0;
  const end = back ? Math.PI * 2 : Math.PI;
  const bands = Math.round(15 * quality);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < bands; i++) {
    const t = i / bands;
    const radius = inner + (outer - inner) * t;
    const bandHue = p.ringHue + Math.sin(i * 2.1 + p.seed) * 12;
    const alpha = (back ? 0.16 : 0.3) * rand.range(0.35, 1) * (0.5 + Math.sin(t * Math.PI) * 0.7);
    if (alpha < 0.03) continue;
    ctx.strokeStyle = hsla(bandHue, rand.range(55, 90), rand.range(56, 82), alpha);
    ctx.lineWidth = (outer - inner) / bands * rand.range(0.7, 1.5);
    ctx.beginPath();
    ctx.ellipse(0, 0, radius, radius * squash, 0, start, end);
    ctx.stroke();
  }
  // Bright ring edge and dust.
  ctx.strokeStyle = hsla(p.ringHue + 18, 95, 80, back ? 0.22 : 0.45);
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(0, 0, outer - 1, (outer - 1) * squash, 0, start, end);
  ctx.stroke();
  ctx.restore();

  if (!back) {
    // Shadow of the planet cast across the near ring.
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    const sg = ctx.createLinearGradient(-p.r, 0, p.r, 0);
    sg.addColorStop(0, 'rgba(255,255,255,1)');
    sg.addColorStop(0.5, 'rgba(60,20,40,1)');
    sg.addColorStop(1, 'rgba(255,255,255,1)');
    ctx.fillStyle = sg;
    ctx.globalAlpha = 0.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, p.r * 1.1, p.r * 1.1 * squash, 0, 0, Math.PI);
    ctx.ellipse(0, 0, outer, outer * squash, 0, Math.PI, 0, true);
    ctx.fill();
    ctx.restore();
  }
}
