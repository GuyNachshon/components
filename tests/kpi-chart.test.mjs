import test from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {KpiChart} from '../dist/KpiChart.js';

const render = props => renderToStaticMarkup(createElement(KpiChart, props));
const base = {title: 'Signups', value: '42', labels: ['Jan', 'Feb'], series: [{label: 'Alpha', color: '#123456', values: [1, 2]}]};

test('caller title, value, labels and series reach the markup without demo text', () => {
  const html = render({...base, className: 'x-kpi', style: {color: 'red'}, footer: 'Custom footer'});
  assert.match(html, /<h3[^>]*>Signups<\/h3>/);
  assert.match(html, /class="ui-kpic__amount">42</);
  assert.match(html, />Jan</);
  assert.match(html, /Custom footer/);
  assert.match(html, /<section class="ui-kpic x-kpi" style="color:red"/);
  assert.match(html, /stroke="#123456"/);
  assert.doesNotMatch(html, /Completed reviews|Research|Writing/);
});

test('delta renders with trend direction from caller data', () => {
  const html = render({...base, delta: -3});
  assert.match(html, /class="ui-kpic__delta" data-trend="down"/);
  assert.match(html, /−3/);
});

test('empty series shows caller emptyText and marks the plot empty', () => {
  const html = render({...base, labels: [], series: [], emptyText: 'Nothing here'});
  assert.match(html, /class="ui-kpic__empty"[^>]*>Nothing here</);
  assert.match(html, /data-empty="true"/);
});
