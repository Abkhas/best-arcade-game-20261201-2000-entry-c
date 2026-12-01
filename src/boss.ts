// THE VOID KING — a black hole with a loud, legible three-beat turn order:
// PULL (drag), SPIN (debris ring), DEVOUR (twelve rocks).

import { VIEW } from './config';
import type { Boss, BossState, GameState, Rock } from './state';
import { addScore, markBossSlain, sparkBurst } from './state';

const CYCLE: BossState[] = ['PULL', 'SPIN', 'DEVOUR'];
const DURATION: Record<BossState, number> = {
  PULL: 4.2,
  SPIN: 4.0,
  DEVOUR: 3.4,
  LOOM: 5.0,
};

export function createBoss(state: GameState, mode: 'fight' | 'loom'): Boss {
  const hostile = mode === 'fight';
  const boss: Boss = {
    x: VIEW.width * 0.5,
    y: 128,
    r: 56,
    hp: hostile ? 5 : 3,
    maxHp: 5,
    state: hostile ? 'PULL' : 'LOOM',
    stateTime: 0,
    stateDuration: hostile ? DURATION.PULL : DURATION.LOOM,
    hostile,
    visible: true,
    ringAngle: 0.4,
    pulse: 0,
    devourFired: false,
    defeated: false,
  };
  state.boss = boss;
  return boss;
}

export function bossStateLabel(state: BossState): string {
  return state === 'LOOM' ? 'THE KING WATCHES' : state;
}

export function advanceBossState(state: GameState): void {
  const boss = state.boss;
  if (!boss) return;
  if (!boss.hostile) {
    boss.stateTime = 0;
    boss.stateDuration = DURATION.LOOM;
    return;
  }
  const index = CYCLE.indexOf(boss.state);
  boss.state = CYCLE[(index + 1) % CYCLE.length];
  boss.stateTime = 0;
  boss.stateDuration = DURATION[boss.state];
  boss.devourFired = false;
  if (boss.state === 'DEVOUR') {
    fireDevour(state, boss);
  }
}

function fireDevour(state: GameState, boss: Boss): void {
  boss.devourFired = true;
  const rand = state.rand;
  const count = 12;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + rand.range(-0.12, 0.12);
    const dist = boss.r * rand.range(1.9, 2.4);
    const speed = rand.range(112, 156);
    const rock: Rock = {
      x: boss.x + Math.cos(angle) * dist * 1.8,
      y: boss.y + Math.sin(angle) * dist * 0.7,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r: rand.range(10, 17),
      rot: rand.range(0, Math.PI * 2),
      spin: rand.range(-2, 2),
      seed: rand.int(1, 0x7fffffff),
      kind: 'devour',
      life: 9,
    };
    state.rocks.push(rock);
  }
  state.shake = Math.max(state.shake, 7);
}

export function updateBoss(state: GameState, dt: number): void {
  const boss = state.boss;
  if (!boss || boss.defeated) return;
  boss.pulse += dt;
  boss.ringAngle += dt * (boss.state === 'SPIN' ? 1.9 : 0.32);
  boss.stateTime += dt;
  boss.x = VIEW.width * 0.5 + Math.sin(state.time * 0.23) * 54;
  boss.y = 128 + Math.sin(state.time * 0.31 + 1.2) * 9;

  if (boss.hostile) {
    const comet = state.comet;
    if (boss.state === 'PULL') {
      const dx = boss.x - comet.x;
      const dy = boss.y - comet.y;
      const dist = Math.hypot(dx, dy) || 1;
      const force = 22500 / Math.max(dist * dist, 5000);
      comet.vx += (dx / dist) * force * dt;
      comet.vy += (dy / dist) * force * dt;
    } else if (boss.state === 'SPIN') {
      for (const d of devourRingPositions(boss)) {
        if (Math.hypot(d.x - comet.x, d.y - comet.y) < d.r + 10) {
          bossTouchcomet(state);
          break;
        }
      }
    } else if (boss.state === 'DEVOUR') {
      for (const rock of state.rocks) {
        if (rock.kind !== 'devour' || rock.life! <= 0) continue;
        const dx = comet.x - rock.x;
        const dy = comet.y - rock.y;
        const dist = Math.hypot(dx, dy) || 1;
        rock.vx += (dx / dist) * 52 * dt;
        rock.vy += (dy / dist) * 52 * dt;
      }
    }
  }

  if (boss.stateTime >= boss.stateDuration) advanceBossState(state);
}

function bossTouchcomet(state: GameState): void {
  // Collision consequence is owned by the simulation; this only nudges the state.
  state.hitFlash = Math.max(state.hitFlash, 0.35);
}

export interface DebrisPoint {
  x: number;
  y: number;
  r: number;
  angle: number;
}

export function devourRingPositions(boss: Boss): DebrisPoint[] {
  const points: DebrisPoint[] = [];
  const count = 14;
  for (let i = 0; i < count; i++) {
    const angle = boss.ringAngle + (i / count) * Math.PI * 2;
    const dist = boss.r * (2.4 + 0.24 * Math.sin(angle * 3 + boss.ringAngle));
    points.push({
      x: boss.x + Math.cos(angle) * dist * 1.25,
      y: boss.y + Math.sin(angle) * dist * 0.48,
      r: 8 + (i % 3) * 2,
      angle,
    });
  }
  return points;
}

export function damageBoss(state: GameState, amount: number, atX: number, atY: number): boolean {
  const boss = state.boss;
  if (!boss || boss.defeated || !boss.hostile) return false;
  boss.hp = Math.max(0, boss.hp - amount);
  state.stats.boss += 240;
  addScore(state, 240);
  sparkBurst(state, atX, atY, 34, 26, 210);
  state.shake = Math.max(state.shake, 10);
  if (boss.hp <= 0) {
    boss.defeated = true;
    boss.hostile = false;
    boss.visible = false;
    markBossSlain(state);
    addScore(state, 1600);
    state.stats.boss += 1600;
    sparkBurst(state, boss.x, boss.y, 90, 40, 320);
    state.flash = Math.max(state.flash, 0.8);
  }
  return true;
}

export function bossNextLabel(boss: Boss): string {
  if (!boss.hostile) return 'WATCH';
  const index = CYCLE.indexOf(boss.state);
  return CYCLE[(index + 1) % CYCLE.length];
}
