// Neon Snake entry program for the make.fun bounty
// "The agent builds a game from one prompt".
//
// The entry is the X post named in POST.json (the video of my AI agent
// building the Neon Snake browser game from one prompt, ending with
// make.fun's referral end card). This program's only job is to copy
// POST.json from the repository root into /output, where the house reads
// it and then reads the post itself from X. Nothing written here about
// the post is scored; the post's own counts decide the place.
//
// Outside the grader's container the two directories can be overridden:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

const from = join(sourceDir, 'POST.json');
const to = join(outputDir, 'POST.json');

// Heads-up for a human running this by hand: the copy below always happens
// (the house's gate is what judges the entry), but a placeholder URL means
// the real post address has not been filled in yet.
try {
  const parsed = JSON.parse(readFileSync(from, 'utf8')) as { url?: unknown };
  if (typeof parsed.url !== 'string' || parsed.url.includes('<handle>')) {
    console.error('note: POST.json still holds a placeholder URL; fill in the real post address before submitting');
  }
} catch {
  console.error('note: POST.json could not be parsed as JSON; copying it anyway for the gate to judge');
}

try {
  copyFileSync(from, to);
} catch (err) {
  console.error(`could not copy ${from} to ${to}: ${(err as Error).message}`);
  process.exit(1);
}
