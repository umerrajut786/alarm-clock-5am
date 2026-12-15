import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const expected =
  '5:00 AM: I snoozed myself twice and outsourced waking you to the sun, who is also running late. Rise and shine, eventually.';

test('writes the exact line within 140 characters, ending with a period', () => {
  const outputDir = mkdtempSync(join(tmpdir(), 'alarm-clock-'));
  const run = spawnSync(process.execPath, [join(root, 'main.ts')], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: outputDir },
    encoding: 'utf8',
  });

  assert.equal(run.status, 0, run.stderr);
  assert.equal(run.stdout, `${expected}\n`);
  assert.equal(readFileSync(join(outputDir, 'entry.txt'), 'utf8'), `${expected}\n`);
  assert.ok(expected.length <= 140, `line is ${expected.length} characters`);
  assert.ok(expected.endsWith('.'), 'line must end with a period');
  assert.ok(!expected.includes('\n'), 'entry must be a single line');
});
