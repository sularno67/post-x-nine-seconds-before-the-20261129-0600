// Nine seconds before the deadline — make.fun program/v1 entry (Node 22,
// standard library only). The entry itself is the X post: this program only
// copies POST.json from the repository root to /output/POST.json, where the
// gate reads it. It uses no network, reads no clock and touches nothing
// outside the repository, so two runs write the same bytes.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POST.json');
const target = join(OUTPUT_DIR, 'POST.json');

if (!existsSync(source)) {
  console.error(`POST.json not found in ${BOT_DIR}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(source, target);

// Verify the copy landed whole: the grader runs this program twice and the
// two runs must write the same bytes, so a short copy must fail loudly here.
if (statSync(source).size !== statSync(target).size) {
  console.error(`POST.json copy incomplete: ${source} -> ${target}`);
  process.exit(1);
}
