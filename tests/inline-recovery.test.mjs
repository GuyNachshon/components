import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extractImplementation, recoveries } from '../scripts/recover-inline.mjs';

test('inline recovery follows symbols without pulling in fixtures or running code', () => {
  const recovered = extractImplementation(`import {t as factory} from './react-runtime.js';
    const runtime = factory(), value = 2, demo = (() => { throw new Error('never execute'); })();
    function helper(value) { return value + 1; }
    function Board({items}) { return runtime.createElement('div', null, items.map(helper), value); }
    function Demo() { return Board({items: demo}); }`, 'Board');
  assert.match(recovered, /from 'react'/);
  assert.match(recovered, /const value = 2/);
  assert.match(recovered, /function helper/);
  assert.doesNotMatch(recovered, /never execute|function Demo|const demo/);
});

// ponytail: the raw downloads in components/ are local-only (git-ignored), so CI skips this check
test('both recovered implementations exclude demo data and simulation', { skip: !existsSync('components') && 'local originals not present' }, async () => {
  for (const item of recoveries) {
    const source = await readFile(`components/${item.file}`, 'utf8');
    const recovered = extractImplementation(source, item.entry);
    assert.doesNotMatch(recovered, /Reply to churned|pricing-launch|setInterval|--aui-/);
    assert.match(recovered, /ResizeObserver/);
    assert.match(recovered, /prefers-reduced-motion/);
  }
});

test('recovery preserves mutable module counters used by original interactions', () => {
  const recovered = extractImplementation('var counter = 0; let total = 0; function Component() { return ++counter + ++total; }', 'Component');
  assert.match(recovered, /var counter = 0/);
  assert.match(recovered, /let total = 0/);
  assert.doesNotMatch(recovered, /const (counter|total)/);
});

test('original public APIs accept style and currency overrides without demo defaults', async () => {
  const { createElement } = await import('react');
  const { renderToString } = await import('react-dom/server');
  const { AgentHandoff, AgentActivityLog } = await import('../dist/index.js');
  const board = renderToString(createElement(AgentHandoff, {
    agents: [{id:'a',name:'Agent',cost:12}], tasks:[], handoffs:[], motion:false,
    formatCost: cost => `${cost} credits`, style:{'--ui-ahc-card':'pink'},
  }));
  assert.match(board, /12 credits/);
  assert.doesNotMatch(board, /\$12/);
  assert.match(board, /--ui-ahc-card:pink/);
  assert.match(board, /oz-motion-off/);
  const log = renderToString(createElement(AgentActivityLog, {entries:[], empty:'No records',style:{'--ui-aalc-card':'pink'}}));
  assert.match(log, /No records/);
  assert.match(log, /--ui-aalc-card:pink/);
});

test('reference catalog retains separate wrapper CSS and remains outside library exports', async () => {
  const catalog = JSON.parse(await readFile('docs/reference-catalog.json', 'utf8'));
  assert.equal(new Set(catalog.map(item => item.component)).size, catalog.length);
  const exports = await import('../dist/index.js');
  for (const item of catalog) assert.equal(item.component in exports, false, item.component);
});

test('explicit dependency metadata permits slicing while undeclared imports remain errors', () => {
  const source = "import {Component as Child} from './child.js'; function Parent() { return Child(); }";
  assert.throws(() => extractImplementation(source, 'Parent'), /Unresolved external dependency/);
  assert.match(extractImplementation(source, 'Parent', ['./child.js']), /function Parent/);
});
