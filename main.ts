// news-image-20261203 — "Sum up 3 December's world news in one image"
//
// The entry is the poster beside this file (entry.png): Thursday 3 December
// 2026 in one image — 4 lead stories with drawn scenes, a numbered index of
// 46 more stories grouped by region and field, a UTC day-part timeline, and
// source credits. This program copies that image, byte for byte, to
// /output/entry.png (or $MAKEFUN_OUTPUT_DIR/entry.png outside the grader).
//
// Node 22, standard library only. Two runs write the same bytes.

import { copyFileSync, existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const dest = join(outDir, 'entry.png');

if (!existsSync(source)) {
  console.error(`main.ts: entry.png is missing beside this program (looked in ${here}) — nothing to copy.`);
  process.exit(1);
}

copyFileSync(source, dest);

// Self-check against the gate's limits (at most 1 MiB, at most 1024x1024,
// a whole PNG): the copy happens either way, but a local run names any
// limit the picture is past before it is ever submitted.
const MAX_BYTES = 1048576;
const MAX_W = 1024;
const MAX_H = 1024;
const bytes = statSync(source).size;
const head = readFileSync(source).subarray(0, 24);
const isPng = head.length >= 24
  && head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47
  && head.toString('ascii', 12, 16) === 'IHDR';
if (!isPng) {
  console.error('main.ts: entry.png is not a PNG (no PNG signature/IHDR) — the gate refuses it.');
} else {
  const width = head.readUInt32BE(16);
  const height = head.readUInt32BE(20);
  console.error(`main.ts: copied entry.png -> ${dest} (${bytes} bytes, ${width}x${height})`);
  if (bytes > MAX_BYTES) console.error(`main.ts: gate limit passed — ${bytes} bytes > ${MAX_BYTES} (1 MiB).`);
  if (width > MAX_W || height > MAX_H) console.error(`main.ts: gate limit passed — ${width}x${height} > ${MAX_W}x${MAX_H}.`);
}
