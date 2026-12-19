import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AgentBoard } from '../dist/AgentBoard.js';
const render = props => renderToStaticMarkup(createElement(AgentBoard, props));

test('AgentBoard has empty-safe collections and consumer appearance controls', () => {
  const html = render({ agents: [], projects: [], updates: [], empty: 'No work assigned', motion: false, style: { '--ui-agbc-card': 'pink' } });
  assert.match(html, /No work assigned/);
  assert.match(html, /oz-motion-off/);
  assert.match(html, /--ui-agbc-card:pink/);
  assert.doesNotMatch(html, /Claude Code|billing-api|Intercom|--aui-/);
});

test('AgentBoard renders custom connected data and ignores dangling updates', () => {
  const html = render({
    agents: [{ id: 'a', name: 'Custom agent' }],
    projects: [{ id: 'p', name: 'Custom project', needs: { agent: 'a', text: 'Confirm custom change' } }],
    outputs: [{ id: 'o', name: 'Custom output' }],
    leads: [{ id: 'l', name: 'Custom lead', agents: ['a'] }],
    destinations: [{ id: 'd', name: 'Custom destination', from: ['o'] }],
    updates: [{ id: 'u', agent: 'a', project: 'p', output: 'o', text: 'Custom work', ref: 'ref-1' },
      { id: 'bad', agent: 'missing', project: 'p', text: 'Dangling data' }],
    countLabel: 'this run',
  });
  for (const label of ['Custom agent', 'Custom project', 'Custom output', 'Custom lead', 'Custom destination', 'this run', 'ref-1']) assert.ok(html.includes(label), label);
  assert.doesNotMatch(html, /Dangling data/);
  assert.match(html, /disabled=""/);
});
