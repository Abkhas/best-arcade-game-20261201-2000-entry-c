// Renders the four required screenshots from the live game page with headless
// Chrome over the DevTools protocol, compresses each under 256 KiB, and proves
// the frozen cover is byte-identical across two independent renders.

import { createServer } from 'node:http';
import { readFile, mkdir, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { extname, join, normalize } from 'node:path';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import sharp from 'sharp';

const ROOT = process.cwd();
const PORT = 4183;
const CDP_PORT = 9339;
const BASE = `http://127.0.0.1:${PORT}`;
const OUT = join(ROOT, 'shots');
const WORK = join(ROOT, '.shots-work');
const LIMIT = 256 * 1024;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
};

function chromePath() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ].filter(Boolean);
  const found = candidates.find((p) => existsSync(p));
  if (!found) throw new Error('Chrome not found; set CHROME_PATH');
  return found;
}

class CDP {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    ws.addEventListener('message', (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(JSON.stringify(msg.error)));
        else resolve(msg.result);
      }
    });
  }

  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
}

function connect(url) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url);
    ws.addEventListener('open', () => resolve(new CDP(ws)));
    ws.addEventListener('error', reject);
  });
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function startServer() {
  const server = createServer(async (req, res) => {
    const url = new URL(req.url || '/', BASE);
    let rel = decodeURIComponent(url.pathname);
    if (rel === '/') rel = '/index.html';
    const file = normalize(join(ROOT, rel));
    if (!file.startsWith(ROOT)) {
      res.writeHead(403).end('forbidden');
      return;
    }
    try {
      const body = await readFile(file);
      res.writeHead(200, {
        'Content-Type': MIME[extname(file)] || 'application/octet-stream',
        'Cache-Control': 'no-store',
      });
      res.end(body);
    } catch {
      res.writeHead(404).end('not found');
    }
  });
  return new Promise((resolve) => server.listen(PORT, '127.0.0.1', () => resolve(server)));
}

async function waitForChrome() {
  for (let i = 0; i < 80; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${CDP_PORT}/json/version`);
      if (res.ok) return await res.json();
    } catch {
      /* retry */
    }
    await sleep(150);
  }
  throw new Error('Chrome DevTools endpoint never came up');
}

async function newTarget(url) {
  const res = await fetch(`http://127.0.0.1:${CDP_PORT}/json/new?${encodeURIComponent(url)}`, {
    method: 'PUT',
  });
  if (!res.ok) throw new Error(`target create failed: ${res.status}`);
  return res.json();
}

async function renderShot(cdp, shot, extraWait = 120) {
  const url = `${BASE}/?shot=${shot}&seed=18940&freeze=1`;
  await cdp.send('Page.navigate', { url });
  const deadline = Date.now() + 15000;
  let ready = false;
  while (Date.now() < deadline) {
    try {
      const res = await cdp.send('Runtime.evaluate', {
        expression: '!!(window.__VOIDSLING__ && window.__VOIDSLING__.ready)',
        returnByValue: true,
      });
      if (res.result?.value === true) {
        ready = true;
        break;
      }
    } catch {
      /* navigation in progress */
    }
    await sleep(80);
  }
  if (!ready) throw new Error(`page never became ready for ${shot}`);
  await sleep(extraWait);
  const shotResult = await cdp.send('Page.captureScreenshot', {
    format: 'png',
    fromSurface: true,
    captureBeyondViewport: false,
  });
  return Buffer.from(shotResult.data, 'base64');
}

async function reload(cdp) {
  await cdp.send('Page.reload', { ignoreCache: true });
  await sleep(120);
}

async function compress(raw, name) {
  // The starfield is dense; JPEG at q85 keeps it vivid and far under 256 KiB.
  const meta = await sharp(raw).metadata();
  const buf = await sharp(raw)
    .jpeg({ quality: 85, chromaSubsampling: '4:4:4', progressive: true, optimizeCoding: true })
    .toBuffer();
  if (buf.length > LIMIT) throw new Error(`${name} is ${(buf.length / 1024).toFixed(1)} KiB > 256 KiB`);
  if ((meta.width ?? 0) > 1280 || (meta.height ?? 0) > 1280) {
    throw new Error(`${name} longest side too large: ${meta.width}x${meta.height}`);
  }
  if (Math.min(meta.width ?? 0, meta.height ?? 0) < 480) {
    throw new Error(`${name} shortest side too small: ${meta.width}x${meta.height}`);
  }
  return { buf, width: meta.width, height: meta.height, bytes: buf.length };
}

async function main() {
  if (!existsSync(join(ROOT, 'dist', 'voidsling.js'))) {
    throw new Error('build first: npm run build');
  }
  await mkdir(OUT, { recursive: true });
  await mkdir(WORK, { recursive: true });
  const server = await startServer();
  const profile = join(tmpdir(), `voidsling-chrome-${Date.now()}`);
  const chrome = spawn(
    chromePath(),
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--mute-audio',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-extensions',
      '--force-device-scale-factor=1',
      `--remote-debugging-port=${CDP_PORT}`,
      `--user-data-dir=${profile}`,
      '--window-size=1280,720',
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'ignore'], detached: false },
  );

  let cdp;
  const results = [];
  try {
    await waitForChrome();
    const target = await newTarget('about:blank');
    cdp = await connect(target.webSocketDebuggerUrl);
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1280,
      height: 720,
      deviceScaleFactor: 1,
      mobile: false,
      screenWidth: 1280,
      screenHeight: 720,
    });
    await cdp.send('Emulation.setVisibleSize', { width: 1280, height: 720 }).catch(() => {});

    // Cover: capture twice from independent page loads and compare bytes.
    const coverA = await renderShot(cdp, 'cover', 260);
    await reload(cdp);
    const coverB = await renderShot(cdp, 'cover', 260);
    await writeFile(join(WORK, 'cover-a.png'), coverA);
    await writeFile(join(WORK, 'cover-b.png'), coverB);
    const hashA = createHash('sha256').update(coverA).digest('hex');
    const hashB = createHash('sha256').update(coverB).digest('hex');
    console.log(`cover raw render A: ${hashA}`);
    console.log(`cover raw render B: ${hashB}`);
    if (hashA !== hashB) throw new Error('COVER IS NOT BYTE-IDENTICAL ACROSS RENDERS');

    const shots = [
      { name: '01-cover.jpg', raw: coverA, label: 'cover' },
      { name: '02-pick.jpg', raw: await renderShot(cdp, 'pick'), label: 'pick' },
      { name: '03-gameover.jpg', raw: await renderShot(cdp, 'gameover'), label: 'gameover' },
      { name: '04-starfall.jpg', raw: await renderShot(cdp, 'starfall'), label: 'starfall' },
    ];
    const manifest = {
      renderedBy: 'headless Chrome via DevTools Protocol, live game canvas',
      baseUrl: BASE,
      seed: 18940,
      rawCoverHashes: [hashA, hashB],
      coverIdentical: hashA === hashB,
      shots: [],
    };

    for (const shot of shots) {
      const packed = await compress(shot.raw, shot.name);
      await writeFile(join(OUT, shot.name), packed.buf);
      if (shot.name === '01-cover.jpg') {
        const copy = await compress(coverB, shot.name);
        const compressedA = createHash('sha256').update(packed.buf).digest('hex');
        const compressedB = createHash('sha256').update(copy.buf).digest('hex');
        console.log(`cover packed A: ${compressedA}`);
        console.log(`cover packed B: ${compressedB}`);
        if (compressedA !== compressedB) throw new Error('PACKED COVER NOT BYTE-IDENTICAL');
        manifest.coverPackedHashes = [compressedA, compressedB];
        manifest.coverPackedIdentical = compressedA === compressedB;
      }
      const rawSha256 = createHash('sha256').update(shot.raw).digest('hex');
      const packedSha256 = createHash('sha256').update(packed.buf).digest('hex');
      manifest.shots.push({
        file: shot.name,
        label: shot.label,
        sourceUrl: `${BASE}/?shot=${shot.label}&seed=18940&freeze=1`,
        width: packed.width,
        height: packed.height,
        bytes: packed.bytes,
        rawSha256,
        packedSha256,
      });
      results.push({ file: shot.name, width: packed.width, height: packed.height, bytes: packed.bytes });
    }
    await writeFile(join(WORK, 'render-manifest.json'), JSON.stringify(manifest, null, 2));
    await writeFile(join(ROOT, 'render-manifest.json'), JSON.stringify(manifest, null, 2));
  } finally {
    try {
      cdp?.ws.close();
    } catch {
      /* ignore */
    }
    chrome.kill();
    server.close();
    await rm(profile, { recursive: true, force: true }).catch(() => {});
  }

  console.log('\nVOIDSLING screenshots');
  for (const r of results) {
    console.log(
      `  ${r.file}  ${r.width}x${r.height}  ${(r.bytes / 1024).toFixed(1)} KiB  ${r.bytes <= LIMIT ? 'OK' : 'TOO BIG'}`,
    );
  }
}

main().catch(async (err) => {
  console.error(err);
  process.exitCode = 1;
});
