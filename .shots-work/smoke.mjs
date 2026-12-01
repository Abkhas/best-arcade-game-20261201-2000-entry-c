import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { extname, join, normalize } from 'node:path';
import { tmpdir } from 'node:os';

const ROOT = process.cwd();
const PORT = 4184;
const CDP_PORT = 9341;
const BASE = `http://127.0.0.1:${PORT}`;
const MIME = { '.html': 'text/html', '.js': 'text/javascript' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const server = await new Promise((resolve) => {
  const s = createServer(async (req, res) => {
    const url = new URL(req.url || '/', BASE);
    let rel = url.pathname === '/' ? '/index.html' : url.pathname;
    const file = normalize(join(ROOT, decodeURIComponent(rel)));
    try {
      const body = await readFile(file);
      res.writeHead(200, { 'Content-Type': MIME[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      res.end(body);
    } catch {
      res.writeHead(404).end('no');
    }
  });
  s.listen(PORT, '127.0.0.1', () => resolve(s));
});

const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', '--disable-gpu', '--mute-audio', '--no-first-run',
  `--remote-debugging-port=${CDP_PORT}`,
  `--user-data-dir=${join(tmpdir(), 'vs-smoke-' + Date.now())}`,
  '--window-size=1280,720', 'about:blank',
], { stdio: 'ignore' });

try {
  let info;
  for (let i = 0; i < 80; i++) {
    try { const r = await fetch(`http://127.0.0.1:${CDP_PORT}/json/version`); if (r.ok) { info = await r.json(); break; } } catch {}
    await sleep(150);
  }
  if (!info) throw new Error('chrome did not start');
  const target = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/new?${encodeURIComponent(BASE)}`, { method: 'PUT' })).json();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.addEventListener('open', res); ws.addEventListener('error', rej); });
  let id = 0; const pending = new Map();
  ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.reject(new Error(JSON.stringify(m.error))) : p.resolve(m.result); }
  });
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const mid = ++id; pending.set(mid, { resolve, reject }); ws.send(JSON.stringify({ id: mid, method, params }));
  });
  const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value;

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false });
  for (let i = 0; i < 100; i++) {
    if (await evaluate('!!(window.__VOIDSLING__ && window.__VOIDSLING__.ready)')) break;
    await sleep(100);
  }
  const snap = () => evaluate(`(()=>{const s=window.__VOIDSLING__.state;return {mode:s.mode,wave:s.wave,score:s.score,lives:s.lives,shards:s.shards,hull:s.hull,rocks:s.rocks.length,shardsOnField:s.shardsOnField.length,planets:s.planets.length,cometX:s.comet.x,cometY:s.comet.y,bursts:s.bursts.length,toasts:s.toasts.map(t=>t.text),mult:s.multiplier}})()`);
  const start = await snap();
  console.log('BOOT', JSON.stringify(start));
  if (start.mode !== 'playing' || start.planets < 2) throw new Error('bad boot');

  const key = (type, code, keyName) => send('Input.dispatchKeyEvent', { type, code, key: keyName, windowsVirtualKeyCode: keyName === 'ArrowUp' ? 38 : keyName === 'ArrowRight' ? 39 : keyName.charCodeAt(0) });
  await key('keyDown', 'ArrowUp', 'ArrowUp');
  await key('keyDown', 'ArrowRight', 'ArrowRight');
  await sleep(800);
  await key('keyUp', 'ArrowUp', 'ArrowUp');
  await key('keyUp', 'ArrowRight', 'ArrowRight');
  await sleep(200);
  const moved = await snap();
  console.log('FLY ', JSON.stringify({ x: moved.cometX.toFixed(1), y: moved.cometY.toFixed(1), score: moved.score }));
  if (Math.hypot(moved.cometX - start.cometX, moved.cometY - start.cometY) < 20) throw new Error('comet did not move');

  await evaluate('(()=>{window.__VOIDSLING__.state.waveTimer=0.05})()');
  await sleep(500);
  const pick = await snap();
  console.log('PICK', JSON.stringify({ mode: pick.mode, wave: pick.wave }));
  if (pick.mode !== 'pick') throw new Error('pick screen did not open');
  await key('keyDown', 'Digit1', '1'); await key('keyUp', 'Digit1', '1');
  await sleep(500);
  const wave2 = await snap();
  console.log('NEXT', JSON.stringify({ mode: wave2.mode, wave: wave2.wave, planets: wave2.planets }));
  if (wave2.mode !== 'playing' || wave2.wave !== 2) throw new Error('upgrade/wave flow failed');

  await key('keyDown', 'KeyB', 'b'); await key('keyUp', 'KeyB', 'b');
  await sleep(200);
  const burst = await snap();
  console.log('BURST', JSON.stringify({ bursts: burst.bursts, toast: burst.toasts[0] }));

  await key('keyDown', 'KeyR', 'r'); await key('keyUp', 'KeyR', 'r');
  await sleep(400);
  const restarted = await snap();
  console.log('RESTART', JSON.stringify({ mode: restarted.mode, wave: restarted.wave, score: restarted.score, planets: restarted.planets }));
  if (restarted.wave !== 1 || restarted.mode !== 'playing' || restarted.score !== 0) throw new Error('restart failed');

  console.log('LIVE SMOKE: PASS');
  ws.close();
} finally {
  chrome.kill();
  server.close();
}
