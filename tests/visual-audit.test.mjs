import { test } from 'node:test';
import assert from 'node:assert/strict';
import { styles } from '../scripts/audit-visuals.mjs';

test('visual audit includes interpolated CSS instead of silently comparing empty strings', () => {
  const source = 'const css = `.ui-example { height: ${ROW * 7}px; color: var(--aui-ink); }`;';
  const css = styles(source);
  assert.match(css, /height: \$\{ROW \* 7\}px/);
  assert.match(css, /--oz-ink/);
  assert.notEqual(css, styles(source.replace('ROW * 7', 'ROW * 6')));
  assert.equal(styles('const label = "plain text";'), '');
});
