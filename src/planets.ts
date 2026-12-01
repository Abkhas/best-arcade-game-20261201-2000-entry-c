// Planet bodies, their gravity, and the slingshot band that is the heart of the game.
// A pass inside the gravity ring adds speed along your heading and raises the chain.

import { SLING } from './config';
import type { Comet, GameState, Planet } from './state';
import { Rand } from './rng';

interface LayoutPlanet {
  name: string;
  x: number;
  y: number;
  r: number;
  hue: number;
  ring: boolean;
  tilt: number;
}

const LAYOUTS: LayoutPlanet[][] = [
  // 1 DRIFT
  [
    { name: 'ORIN-4', x: 300, y: 468, r: 92, hue: 26, ring: true, tilt: -0.34 },
    { name: 'VESPER', x: 1000, y: 322, r: 52, hue: 338, ring: true, tilt: 0.42 },
    { name: 'CINDER', x: 790, y: 606, r: 30, hue: 48, ring: false, tilt: 0 },
  ],
  // 2 SHOWER
  [
    { name: 'ASH-9', x: 402, y: 238, r: 62, hue: 14, ring: true, tilt: 0.5 },
    { name: 'MORROW', x: 912, y: 516, r: 78, hue: 292, ring: true, tilt: -0.42 },
    { name: 'PELL', x: 1040, y: 176, r: 26, hue: 42, ring: false, tilt: 0 },
  ],
  // 3 THE KING
  [
    { name: 'HALCYON', x: 250, y: 536, r: 72, hue: 352, ring: true, tilt: 0.38 },
    { name: 'VESPER', x: 1040, y: 512, r: 50, hue: 338, ring: true, tilt: -0.52 },
    { name: 'CINDER', x: 300, y: 210, r: 28, hue: 48, ring: false, tilt: 0 },
  ],
  // 4 CROSSWIND
  [
    { name: 'ORIN-4', x: 986, y: 430, r: 88, hue: 26, ring: true, tilt: -0.38 },
    { name: 'CINDER', x: 300, y: 248, r: 42, hue: 48, ring: false, tilt: 0 },
    { name: 'PELL', x: 610, y: 622, r: 28, hue: 20, ring: false, tilt: 0 },
  ],
  // 5 ROCK STORM
  [
    { name: 'ASH-9', x: 232, y: 330, r: 58, hue: 14, ring: false, tilt: 0 },
    { name: 'MORROW', x: 1040, y: 288, r: 64, hue: 292, ring: true, tilt: 0.46 },
    { name: 'HALCYON', x: 786, y: 602, r: 44, hue: 352, ring: false, tilt: 0 },
  ],
  // 6 FLARE RUN
  [
    { name: 'ORIN-4', x: 318, y: 300, r: 84, hue: 26, ring: true, tilt: 0.36 },
    { name: 'VESPER', x: 998, y: 470, r: 58, hue: 338, ring: true, tilt: -0.44 },
    { name: 'CINDER', x: 700, y: 170, r: 26, hue: 48, ring: false, tilt: 0 },
  ],
  // 7 STARFALL
  [
    { name: 'ORIN-4', x: 300, y: 455, r: 96, hue: 26, ring: true, tilt: -0.34 },
    { name: 'VESPER', x: 995, y: 320, r: 54, hue: 338, ring: true, tilt: 0.42 },
    { name: 'CINDER', x: 800, y: 610, r: 32, hue: 48, ring: false, tilt: 0 },
  ],
  // 8 THE KING RETURNS
  [
    { name: 'HALCYON', x: 262, y: 482, r: 72, hue: 352, ring: true, tilt: 0.36 },
    { name: 'ASH-9', x: 1012, y: 468, r: 64, hue: 14, ring: true, tilt: -0.4 },
    { name: 'PELL', x: 760, y: 620, r: 28, hue: 42, ring: false, tilt: 0 },
  ],
  // 9 DAWN
  [
    { name: 'ORIN-4', x: 282, y: 324, r: 90, hue: 26, ring: true, tilt: 0.34 },
    { name: 'MORROW', x: 1000, y: 424, r: 80, hue: 292, ring: true, tilt: -0.46 },
    { name: 'CINDER', x: 640, y: 612, r: 34, hue: 48, ring: false, tilt: 0 },
  ],
];

export function createPlanetsForWave(wave: number, seed: number): Planet[] {
  const layout = LAYOUTS[(wave - 1) % LAYOUTS.length];
  const rand = new Rand(seed ^ (wave * 7919));
  return layout.map((p, index) => {
    const moons = [] as Planet['moons'];
    if (p.r > 60 && rand.chance(0.75)) {
      moons.push({
        dist: p.r * rand.range(1.9, 2.6),
        size: p.r * rand.range(0.1, 0.18),
        angle: rand.range(0, Math.PI * 2),
        speed: rand.range(0.04, 0.14) * rand.sign(),
        hue: p.hue + rand.range(-16, 22),
      });
    }
    if (p.r > 80 && rand.chance(0.6)) {
      moons.push({
        dist: p.r * rand.range(2.7, 3.4),
        size: p.r * rand.range(0.06, 0.1),
        angle: rand.range(0, Math.PI * 2),
        speed: rand.range(0.08, 0.2) * rand.sign(),
        hue: p.hue + rand.range(30, 70),
      });
    }
    return {
      id: index,
      name: p.name,
      x: p.x,
      y: p.y,
      r: p.r,
      mass: 0.09 * p.r * p.r,
      hue: p.hue,
      seed: Math.floor(rand.range(0, 0xfffffff)),
      ring: p.ring,
      ringTilt: p.tilt,
      ringInner: p.r * rand.range(1.32, 1.44),
      ringOuter: p.r * rand.range(1.78, 1.95),
      ringHue: p.hue + rand.range(10, 34),
      spin: rand.range(0.02, 0.07) * rand.sign(),
      moons,
      lastSling: -99,
    };
  });
}

export function gravityAt(
  x: number,
  y: number,
  planets: Planet[],
  scale = 1,
): { ax: number; ay: number; closest: Planet | null; closestDist: number } {
  let ax = 0;
  let ay = 0;
  let closest: Planet | null = null;
  let closestDist = Infinity;
  for (const p of planets) {
    const dx = p.x - x;
    const dy = p.y - y;
    const dist = Math.hypot(dx, dy);
    if (dist < closestDist) {
      closestDist = dist;
      closest = p;
    }
    const soft = Math.max(dist, p.r * 0.9);
    const pull = (5200 * p.mass) / (soft * soft) * scale;
    ax += (dx / (dist || 1)) * pull;
    ay += (dy / (dist || 1)) * pull;
  }
  return { ax, ay, closest, closestDist };
}

export interface SlingResult {
  planet: Planet;
  closeness: number;
  gain: number;
}

/** Applies slingshot acceleration if the comet is inside a gravity ring. */
export function trySlingshot(
  state: GameState,
  comet: Comet,
  planets: Planet[],
  dt: number,
): SlingResult | null {
  let best: SlingResult | null = null;
  for (const p of planets) {
    const dx = comet.x - p.x;
    const dy = comet.y - p.y;
    const dist = Math.hypot(dx, dy);
    const inner = p.r * SLING.bandStart;
    const outer = p.r * (SLING.bandStart + (SLING.bandOuter - SLING.bandStart) * (1 + state.slingBonus * 0.9));
    if (dist < inner || dist > outer) continue;
    if (state.time - p.lastSling < 1.1) continue;
    const closeness = 1 - (dist - inner) / Math.max(1, outer - inner);
    const speed = Math.hypot(comet.vx, comet.vy);
    const heading = speed > 20 ? Math.atan2(comet.vy, comet.vx) : Math.atan2(dy, dx) + Math.PI / 2;
    const gain = SLING.speedGain * (0.35 + closeness * 0.8) * (1 + state.slingBonus * 0.35);
    comet.vx += Math.cos(heading) * gain * dt * 2.4;
    comet.vy += Math.sin(heading) * gain * dt * 2.4;
    const cap = 760 + closeness * 210;
    const newSpeed = Math.hypot(comet.vx, comet.vy);
    if (newSpeed > cap) {
      comet.vx = (comet.vx / newSpeed) * cap;
      comet.vy = (comet.vy / newSpeed) * cap;
    }
    p.lastSling = state.time;
    const result = { planet: p, closeness, gain };
    if (!best || closeness > best.closeness) best = result;
  }
  return best;
}

export function nearestPlanet(planets: Planet[], x: number, y: number): Planet | null {
  let best: Planet | null = null;
  let bestDist = Infinity;
  for (const p of planets) {
    const d = Math.hypot(p.x - x, p.y - y);
    if (d < bestDist) {
      bestDist = d;
      best = p;
    }
  }
  return best;
}
