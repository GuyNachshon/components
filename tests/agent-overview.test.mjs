import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AgentOverview } from '../dist/AgentOverview.js';

const render = props => renderToStaticMarkup(createElement(AgentOverview, props));

test('overview renders caller data text', () => {
  const html = render({
    title: 'Ops overview',
    transit: { from: { code: 'SFO' }, to: { code: 'JFK' }, progress: 0.5, eta: 60000, title: 'Ship report' },
  });
  assert.match(html, /Ops overview/);
  assert.match(html, /SFO/);
  assert.match(html, /Ship report/);
});

test('overview renders with no props and no sample text', () => {
  const html = render({});
  assert.match(html, /aria-label="Agent overview"/);
  assert.doesNotMatch(html, /Run Transit|Latency Range|Tool Activity|Agent Time Split|Run Window|Token Budget/);
});

test('panels with only required fields show no demo fixture values', () => {
  const html = render({
    activity: { tools: [], days: [] },
    timeSplit: { slices: [] },
    budget: { runs: [] },
    latency: { points: [] },
    transit: { from: { code: 'A' }, to: { code: 'B' } },
    window: { range: [0, 60] },
  });
  assert.doesNotMatch(html, /Opus|GPT|Gemini|Haiku|Postgres|Supabase|Migrator|Indexer|Web search|Customer migration|Reindex|prod-eu|Run #/);
});

test('motion off, className and style pass through to the root', () => {
  const off = render({ motion: false, className: 'custom-overview', style: { marginTop: '7px' } });
  assert.match(off, /class="ui-aovc custom-overview oz-motion-off"/);
  assert.match(off, /margin-top:7px/);
  assert.doesNotMatch(render({}), /class="[^"]*oz-motion-off/);
});
