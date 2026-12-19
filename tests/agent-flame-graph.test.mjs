import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { AgentFlameGraph } from '../dist/AgentFlameGraph.js';
const view = props => renderToString(createElement(AgentFlameGraph, props));
test('flame graph accepts empty consumer data without fixture tasks', () => {
  assert.match(view({ root: null, empty: 'Nothing recorded' }), /Nothing recorded/);
  assert.doesNotMatch(view({ root: null }), /Ship v2.4|Orchestrator/);
});
test('flame graph aggregates real usage and accepts cost and root style overrides', () => {
  const html = view({ root: { id: 'custom', name: 'Custom run', kind: 'agent', start: 0, end: 1000,
    children: [{ id: 'call', name: 'Custom call', kind: 'llm', start: 0, end: 900, tokens: 321, cost: 7 }] },
    formatCost: n => `${n} credits`, style: { '--ui-afgc-card': 'pink' }, motion: false });
  assert.match(html, /321 tokens/); assert.match(html, /7 credits/);
  assert.match(html, /--ui-afgc-card:pink/); assert.match(html, /oz-motion-off/);
});
