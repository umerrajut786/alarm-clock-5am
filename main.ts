import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line: string =
  '5:00 AM: I snoozed myself twice and outsourced waking you to the sun, who is also running late. Rise and shine, eventually.';
const cap = 140;

if (line.length > cap) {
  throw new Error(`Entry is ${line.length} characters, over the ${cap}-character cap.`);
}
if (!line.endsWith('.')) {
  throw new Error('Entry must end with a period.');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${line}\n`);
console.log(line);
