// Funniest one-line late excuse entry.
// Writes the single-line excuse to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR locally, /output when graded).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const parts = [
  "Sorry I'm late — my GPS said 'recalculating' so many times",
  'I assumed it was going through something',
  'and gave it some privacy.',
];
const entry = parts.join(' ').trim();

if ([...entry].length > 160) {
  throw new Error('entry exceeds the 160 character cap');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
