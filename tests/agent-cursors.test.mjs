import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AgentCursors } from '../dist/AgentCursors.js';
const render = props => renderToStaticMarkup(createElement(AgentCursors, props));
test('Cursors has no embedded document or fake activity for empty data', () => {
 const html = render({ agents: [], blocks: [], cursors: {}, title: 'Empty document', motion: false, style: { '--ui-acuc-card': 'pink' } });
 assert.match(html, /Empty document/);assert.match(html, /0 here/);assert.match(html, /oz-motion-off/);assert.match(html, /--ui-acuc-card:pink/);
 assert.doesNotMatch(html, /Pulse 2.0|Q3 survey|--aui-/);
});
test('Cursors shows actual suggestions, nested table data, and supplied cost formatting', () => {
 const html = render({ agents: [{ id: 'writer', name: 'Author', cost: 7 }], cursors: {}, formatCost: value => `${value} credits`,
 blocks: [{ id: 'title', kind: 'title', text: 'Old title' }, { id: 'table', kind: 'table', addRow: true, rows: [[{id:'cell',text:'Cell content'}]] }],
 suggestions: [{ id: 's', agent: 'writer', block: 'title', at: 0, remove: 3, insert: 'New' }],
 });
 assert.match(html, /7 credits/);assert.match(html, /suggests removing: Old/);assert.match(html, /suggests adding: New/);assert.match(html, /Cell content/);assert.match(html, /disabled=""/);
});
