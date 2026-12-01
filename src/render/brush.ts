// Painterly primitives: warm color helpers, soft light pools, grain, gilded type.
// Canvas only — no images, no flat clip-art silhouettes.

import { FONTS, PALETTE } from '../config';
import { Rand } from '../rng';

export function hsla(h: number, s: number, l: number, a = 1): string {
  return `hsla(${((h % 360) + 360) % 360}, ${s}%, ${l}%, ${a})`;
}

export function rgba(hex: string, alpha: number): string {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const num = parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export interface TextStyle {
  size: number;
  font?: string;
  weight?: number | string;
  italic?: boolean;
  align?: CanvasTextAlign;
  baseline?: CanvasTextBaseline;
  color?: string | CanvasGradient;
  glow?: string;
  glowBlur?: number;
  letterSpacing?: number;
  alpha?: number;
  shadowY?: number;
  shadowColor?: string;
}

export function setType(ctx: CanvasRenderingContext2D, style: TextStyle): void {
  const weight = style.weight ?? 400;
  const italic = style.italic ? 'italic ' : '';
  ctx.font = `${italic}${weight} ${style.size}px ${style.font ?? FONTS.ui}`;
  ctx.textAlign = style.align ?? 'left';
  ctx.textBaseline = style.baseline ?? 'alphabetic';
  const spaced = ctx as CanvasRenderingContext2D & { letterSpacing?: string };
  spaced.letterSpacing = `${style.letterSpacing ?? 0}px`;
}

export function drawText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  style: TextStyle,
): void {
  ctx.save();
  setType(ctx, style);
  if (style.alpha !== undefined) ctx.globalAlpha = style.alpha;
  if (style.glow) {
    ctx.shadowColor = style.glow;
    ctx.shadowBlur = style.glowBlur ?? 14;
    ctx.shadowOffsetY = style.shadowY ?? 0;
  }
  ctx.fillStyle = style.color ?? PALETTE.cream;
  ctx.fillText(text, x, y);
  ctx.restore();
}

export function gildedGradient(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  hot = true,
): CanvasGradient {
  const g = ctx.createLinearGradient(x, y - height, x, y + 4);
  g.addColorStop(0, hot ? '#fff8e6' : '#ffe9bb');
  g.addColorStop(0.42, hot ? '#ffe1a0' : '#ffd477');
  g.addColorStop(0.78, '#ffad57');
  g.addColorStop(1, '#f0793d');
  return g;
}

export function softPool(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  inner: string,
  mid: string,
  outer = 'rgba(0,0,0,0)',
  sx = 1,
  sy = 1,
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sx, sy);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
  g.addColorStop(0, inner);
  g.addColorStop(0.42, mid);
  g.addColorStop(0.78, mid.replace(/[\d.]+\)$/, '0.06)'));
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

let grainTile: HTMLCanvasElement | null = null;
let grainSeed = 0;

export function grainPattern(ctx: CanvasRenderingContext2D, seed: number): CanvasPattern | null {
  if (!grainTile || grainSeed !== seed) {
    grainTile = document.createElement('canvas');
    grainTile.width = 180;
    grainTile.height = 180;
    const gctx = grainTile.getContext('2d');
    if (!gctx) return null;
    const img = gctx.createImageData(180, 180);
    const rand = new Rand(seed);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = rand.int(0, 255);
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    gctx.putImageData(img, 0, 0);
    grainSeed = seed;
  }
  return ctx.createPattern(grainTile, 'repeat');
}

export function overlayGrain(
  ctx: CanvasRenderingContext2D,
  seed: number,
  alpha = 0.06,
  w = 1280,
  h = 720,
): void {
  const pattern = grainPattern(ctx, seed);
  if (!pattern) return;
  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  ctx.globalAlpha = alpha;
  ctx.fillStyle = pattern;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

export function quadStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string,
  alpha = 1,
): void {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, size);
  g.addColorStop(0, color);
  g.addColorStop(0.25, color);
  g.addColorStop(1, 'rgba(255,180,90,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const r = i % 2 === 0 ? size : size * 0.16;
    ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function sparkle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string,
  alpha = 1,
): void {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(0.7, size * 0.09);
  ctx.beginPath();
  ctx.moveTo(x - size, y);
  ctx.lineTo(x + size, y);
  ctx.moveTo(x, y - size * 1.5);
  ctx.lineTo(x, y + size * 1.5);
  ctx.stroke();
  const g = ctx.createRadialGradient(x, y, 0, x, y, size * 0.7);
  g.addColorStop(0, '#fffbe9');
  g.addColorStop(1, 'rgba(255,190,90,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, size * 0.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function paintedPanel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number,
  opts: { alpha?: number; border?: string; glow?: string; tint?: string } = {},
): void {
  ctx.save();
  ctx.globalAlpha = opts.alpha ?? 1;
  const g = ctx.createLinearGradient(x, y, x + w * 0.2, y + h);
  g.addColorStop(0, opts.tint ?? 'rgba(42,16,34,0.84)');
  g.addColorStop(0.58, 'rgba(28,11,27,0.9)');
  g.addColorStop(1, 'rgba(64,20,28,0.86)');
  ctx.fillStyle = g;
  ctx.shadowColor = opts.glow ?? 'rgba(255,120,50,0.32)';
  ctx.shadowBlur = 34;
  roundPath(ctx, x, y, w, h, radius);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = opts.border ?? 'rgba(255,205,120,0.55)';
  ctx.lineWidth = 1.2;
  roundPath(ctx, x, y, w, h, radius);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,238,200,0.14)';
  ctx.lineWidth = 3;
  roundPath(ctx, x + 4, y + 4, w - 8, h - 8, Math.max(2, radius - 3));
  ctx.stroke();
  ctx.restore();
}

export function roundPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

export function hairline(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y: number,
  x2: number,
  color = 'rgba(255,205,120,0.3)',
): void {
  const g = ctx.createLinearGradient(x1, y, x2, y);
  g.addColorStop(0, 'rgba(255,205,120,0)');
  g.addColorStop(0.2, color);
  g.addColorStop(0.8, color);
  g.addColorStop(1, 'rgba(255,205,120,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x1, y, x2 - x1, 1);
}

export function screenVignette(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  strength = 0.5,
): void {
  const g = ctx.createRadialGradient(w * 0.5, h * 0.48, h * 0.25, w * 0.5, h * 0.5, w * 0.72);
  g.addColorStop(0, 'rgba(20,6,16,0)');
  g.addColorStop(0.78, `rgba(30,8,20,${0.14 * strength})`);
  g.addColorStop(1, `rgba(14,4,12,${0.52 * strength})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}
