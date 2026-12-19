import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { KpiBoard } from '../dist/KpiBoard.js';
const render = props => renderToStaticMarkup(createElement(KpiBoard, props));

const days = ['Mon', 'Tue', 'Wed'];
const range = {
  stats: [{ id: 'orders', label: 'Caller orders', kind: 'count', labels: days, values: [4, 5, 6], previous: 12 }],
  overview: { title: 'Caller overview', labels: days, current: [10, 20, 30], previous: [8, 9, 10] },
  focus: { title: 'Caller focus', metric: 'Caller metric', unit: 'units', labels: days, values: [1, 2, 3], previous: 5 },
};
const props = { title: 'Caller board', ranges: [{ id: '7d', label: 'Caller range' }], data: { '7d': range } };

test('KpiBoard renders only caller-supplied figures and labels', () => {
  const html = render(props);
  for (const text of ['Caller board', 'Caller orders', 'Caller overview', 'Caller focus', 'Caller metric', 'Caller range']) assert.match(html, new RegExp(text));
  for (const fixture of ['Sales overview', 'Total revenue', 'Pro license', 'See full analytics', 'Emails sent', 'Refunds']) assert.doesNotMatch(html, new RegExp(fixture));
});

test('KpiBoard turns decorative motion off and passes className and style to the root', () => {
  const html = render({ ...props, motion: false, className: 'consumer-kpi', style: { '--oz-accent': 'teal' } });
  assert.match(html, /class="ui-kbc consumer-kpi"/);
  assert.match(html, /<div class="ui-kbc consumer-kpi"[^>]*data-motion="off"/);
  assert.match(html, /--oz-accent:teal/);
  assert.doesNotMatch(render(props).match(/<div class="ui-kbc"[^>]*>/)[0], /data-motion/);
});

test('KpiBoard renders without ranges and with empty data', () => {
  const html = render({ data: {} });
  assert.match(html, /class="ui-kbc"/);
  assert.doesNotMatch(html, /Caller/);
});
