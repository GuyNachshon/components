import { test } from 'node:test';
import assert from 'node:assert/strict';
import { styles, compare } from '../scripts/audit-visuals.mjs';

test('visual audit includes interpolated CSS instead of silently comparing empty strings', () => {
  const source = 'const css = `.ui-example { height: ${ROW * 7}px; color: var(--aui-ink); }`;';
  const css = styles(source);
  assert.match(css, /height: \$\{ROW \* 7\}px/);
  assert.match(css, /--oz-ink/);
  assert.notEqual(css, styles(source.replace('ROW * 7', 'ROW * 6')));
  assert.equal(styles('const label = "plain text";'), '');
});

test('visual audit accepts added rules but rejects a changed or dropped original rule', () => {
  const original = '.ui-a{color: red}.ui-b{width: 1px}';
  assert.deepEqual(compare(original, original + '.ui-a[data-motion="off"]{animation: none}'), { preserved: true, added: 1 });
  assert.equal(compare(original, '.ui-a{color: blue}.ui-b{width: 1px}').preserved, false);
  assert.equal(compare(original, '.ui-b{width: 1px}').preserved, false);
});
