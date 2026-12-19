import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

test('skill references match the exported props types', () => {
  // Fails when a props type, description or example changed without `node scripts/build-skill.mjs`
  assert.doesNotThrow(() => execFileSync(process.execPath, ['scripts/build-skill.mjs', '--check'], { stdio: 'pipe' }));
});
