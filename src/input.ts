// Keyboard input. Controls are read same-frame: thrust, steer, B, O, V, R, 1-2-3.

export type GameAction =
  | 'burst'
  | 'orbit'
  | 'vent'
  | 'restart'
  | 'pick1'
  | 'pick2'
  | 'pick3'
  | 'start';

export interface InputFrame {
  thrust: number; // -1 .. 1
  turn: number; // -1 .. 1
  actions: GameAction[];
}

const DOWN = new Set<string>();
const PRESSED: GameAction[] = [];

function token(e: KeyboardEvent): string {
  return e.code || e.key;
}

function actionFor(code: string): GameAction | null {
  switch (code) {
    case 'KeyB':
      return 'burst';
    case 'KeyO':
      return 'orbit';
    case 'KeyV':
      return 'vent';
    case 'KeyR':
      return 'restart';
    case 'Digit1':
    case 'Numpad1':
      return 'pick1';
    case 'Digit2':
    case 'Numpad2':
      return 'pick2';
    case 'Digit3':
    case 'Numpad3':
      return 'pick3';
    case 'Space':
    case 'Enter':
      return 'start';
    default:
      return null;
  }
}

export function installInput(target: Window = window): void {
  target.addEventListener('keydown', (event) => {
    const code = token(event);
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
      event.preventDefault();
    }
    if (!DOWN.has(code)) {
      const action = actionFor(code);
      if (action) PRESSED.push(action);
    }
    DOWN.add(code);
  });
  target.addEventListener('keyup', (event) => {
    DOWN.delete(token(event));
  });
  target.addEventListener('blur', () => DOWN.clear());
}

export function readInput(): InputFrame {
  const up = DOWN.has('ArrowUp') || DOWN.has('KeyW');
  const down = DOWN.has('ArrowDown') || DOWN.has('KeyS');
  const left = DOWN.has('ArrowLeft') || DOWN.has('KeyA');
  const right = DOWN.has('ArrowRight') || DOWN.has('KeyD');
  const actions = PRESSED.splice(0, PRESSED.length);
  return {
    thrust: (up ? 1 : 0) + (down ? -1 : 0),
    turn: (right ? 1 : 0) + (left ? -1 : 0),
    actions,
  };
}

/** Drops buffered presses (used when a frozen render must not consume input). */
export function clearInput(): void {
  PRESSED.length = 0;
}
