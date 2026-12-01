// THE VOID KING: a painted black hole with an accretion disk, a lensing halo,
// and its turn order written into the event horizon.

import type { Boss } from '../state';
import { devourRingPositions } from '../boss';
import { Rand } from '../rng';
import { drawText, hsla, softPool } from './brush';

export function drawBoss(ctx: CanvasRenderingContext2D, boss: Boss, time: number): void {
  if (!boss.visible) return;
  const r = boss.r;
  const rand = new Rand(14260);
  ctx.save();
  ctx.translate(boss.x, boss.y);

  // Gravitational lensing and pooled heat.
  softPool(ctx, 0, 0, r * 5.4, 'rgba(255,180,120,0.17)', 'rgba(255,86,100,0.11)');
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = `rgba(255,${140 + i * 30},${90 + i * 20},${0.16 - i * 0.035})`;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(0, 0, r * (1.5 + i * 0.22), r * (1.15 + i * 0.16), 0.2 + i * 0.12, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // PULL streams: visible gravity drag.
  if (boss.state === 'PULL' && !boss.defeated) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + time * 0.16;
      const start = r * (4.4 + Math.sin(i * 2.3) * 0.9);
      const cx = Math.cos(a + 0.55) * start * 0.55;
      const cy = Math.sin(a + 0.55) * start * 0.4;
      const ex = Math.cos(a) * r * 1.15;
      const ey = Math.sin(a) * r * 1.15;
      ctx.strokeStyle = `rgba(255,${120 + (i % 5) * 18},90,${0.1 + (i % 4) * 0.04})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * start, Math.sin(a) * start);
      ctx.quadraticCurveTo(cx, cy, ex, ey);
      ctx.stroke();
    }
    ctx.restore();
  }

  // SPIN debris ring (drawn under the disk rim).
  if (boss.state === 'SPIN') {
    ctx.save();
    for (const point of devourRingPositions(boss)) {
      const px = point.x - boss.x;
      const py = point.y - boss.y;
      ctx.fillStyle = '#2a1020';
      ctx.strokeStyle = 'rgba(255,170,90,0.75)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      const rr = point.r;
      for (let k = 0; k < 7; k++) {
        const aa = (k / 7) * Math.PI * 2;
        const rad = rr * (0.75 + ((k * 37) % 10) / 22);
        ctx.lineTo(px + Math.cos(aa) * rad, py + Math.sin(aa) * rad * 0.7);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  // Accretion disk: layered painted arcs.
  ctx.save();
  ctx.rotate(-0.16);
  const diskR = r * (2.1 + Math.sin(time * 0.5) * 0.04);
  for (let layer = 0; layer < 5; layer++) {
    const rr = diskR * (0.78 + layer * 0.12);
    const squash = 0.21 + layer * 0.017;
    const heat = 0.5 + 0.5 * Math.sin(time * 0.9 + layer * 1.7);
    ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createLinearGradient(-rr, 0, rr, 0);
    g.addColorStop(0, 'rgba(255,70,80,0)');
    g.addColorStop(0.16, `hsla(${8 + layer * 4}, 100%, ${52 + heat * 12}%, 0.34)`);
    g.addColorStop(0.46, `hsla(${34 + layer * 5}, 100%, ${74 + heat * 12}%, 0.6)`);
    g.addColorStop(0.62, `hsla(${46 + layer * 3}, 100%, ${86 - layer * 4}%, 0.5)`);
    g.addColorStop(0.85, `hsla(${20 + layer * 4}, 100%, ${60 + heat * 8}%, 0.32)`);
    g.addColorStop(1, 'rgba(255,80,70,0)');
    ctx.strokeStyle = g;
    ctx.lineWidth = 11 - layer * 1.7;
    ctx.shadowColor = 'rgba(255,130,60,0.5)';
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.ellipse(0, 0, rr, rr * squash, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = `rgba(255,${226 - layer * 18},${168 - layer * 22},${0.14 - layer * 0.015})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, 0, rr + 3, (rr + 3) * squash, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Two long incandescent arcs sweep the disk.
  for (let i = 0; i < 3; i++) {
    const rr = diskR * (0.94 + i * 0.08);
    ctx.strokeStyle = `hsla(${30 + i * 8}, 100%, 82%, ${0.4 - i * 0.08})`;
    ctx.lineWidth = 2.2;
    ctx.shadowColor = 'rgba(255,180,90,0.8)';
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.ellipse(0, 0, rr, rr * 0.23, 0, boss.ringAngle * 0.4 + i * 1.1, boss.ringAngle * 0.4 + i * 1.1 + 1.7);
    ctx.stroke();
    ctx.shadowBlur = 0;
  }
  ctx.restore();

  // Event horizon.
  const hole = ctx.createRadialGradient(0, 0, r * 0.15, 0, 0, r);
  hole.addColorStop(0, '#050208');
  hole.addColorStop(0.72, '#0b0410');
  hole.addColorStop(0.94, '#1b0a1e');
  hole.addColorStop(1, '#3b1424');
  ctx.fillStyle = hole;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  // Photon ring.
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.strokeStyle = 'rgba(255,224,170,0.85)';
  ctx.lineWidth = 2.2;
  ctx.shadowColor = 'rgba(255,142,60,0.9)';
  ctx.shadowBlur = 22;
  ctx.beginPath();
  ctx.arc(0, 0, r + 1.5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // HP segments in the event-horizon ring.
  const segs = boss.maxHp;
  const hpRadius = r + 16;
  for (let i = 0; i < segs; i++) {
    const a0 = -Math.PI / 2 + (i / segs) * Math.PI * 2 + 0.09;
    const a1 = a0 + (Math.PI * 2) / segs - 0.18;
    const alive = i < boss.hp;
    ctx.save();
    ctx.strokeStyle = alive ? 'rgba(255,214,132,1)' : 'rgba(255,82,74,0.45)';
    ctx.lineWidth = 5;
    if (alive) {
      ctx.shadowColor = 'rgba(255,170,60,1)';
      ctx.shadowBlur = 16;
    }
    ctx.beginPath();
    ctx.arc(0, 0, hpRadius, a0, a1);
    ctx.stroke();
    ctx.restore();
  }

  // HP value inside the event horizon itself: gold on the black.
  drawText(ctx, `HP ${boss.hp}/${boss.maxHp}`, 0, r * 0.72, {
    size: 16,
    weight: 700,
    align: 'center',
    color: '#ffe6b0',
    glow: 'rgba(255,110,50,0.95)',
    glowBlur: 12,
    letterSpacing: 1.5,
  });

  // State label and its remaining-turn meter.
  const stateText = boss.defeated ? 'COLLAPSED' : boss.state === 'LOOM' ? 'PULL' : boss.state;
  drawText(ctx, stateText, 0, -r - 36, {
    size: boss.state === 'LOOM' ? 26 : 32,
    weight: 700,
    align: 'center',
    color: '#fff3d4',
    glow: 'rgba(255,90,60,1)',
    glowBlur: 20,
    letterSpacing: boss.state === 'LOOM' ? 5 : 10,
  });
  const meterW = r * 2.2;
  const t = Math.min(1, boss.stateTime / boss.stateDuration);
  ctx.save();
  ctx.fillStyle = 'rgba(30,8,20,0.55)';
  ctx.fillRect(-meterW / 2, -r - 26, meterW, 3);
  ctx.fillStyle = 'rgba(255,214,138,0.9)';
  ctx.fillRect(-meterW / 2, -r - 26, meterW * (1 - t), 3);
  ctx.restore();

  // Name beneath the pit.
  drawText(ctx, 'THE VOID KING', 1.5, r + 79.5, {
    size: 12,
    weight: 700,
    align: 'center',
    color: 'rgba(28,5,16,0.8)',
    letterSpacing: 5,
  });
  ctx.save();
  ctx.font = '700 12px "Trebuchet MS", "Segoe UI", sans-serif';
  (ctx as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = '5px';
  ctx.textAlign = 'center';
  ctx.lineWidth = 4;
  ctx.strokeStyle = 'rgba(16,4,15,0.92)';
  ctx.strokeText('THE VOID KING', 0, r + 78);
  ctx.restore();
  drawText(ctx, 'THE VOID KING', 0, r + 78, {
    size: 12,
    weight: 700,
    align: 'center',
    color: 'rgba(255,238,206,0.92)',
    glow: 'rgba(255,80,50,0.8)',
    glowBlur: 10,
    letterSpacing: 5,
  });

  ctx.restore();

  // DEVOUR telegraph.
  if (boss.state === 'DEVOUR' && boss.hostile) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = `rgba(255,70,70,${0.22 + Math.sin(time * 8) * 0.12})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(boss.x, boss.y, r * 4.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}
