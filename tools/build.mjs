import { build } from 'esbuild';
import { rmSync, mkdirSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });

await build({
  entryPoints: ['main.ts'],
  bundle: true,
  external: ['./tools/verify.mjs', 'node:fs/promises', 'node:path'],
  format: 'iife',
  target: 'chrome110',
  outfile: 'dist/voidsling.js',
  sourcemap: false,
  minify: false,
  logLevel: 'info',
});
