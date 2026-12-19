import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MetricsDashboard } from '../dist/MetricsDashboard.js';

const days = Array.from({ length: 30 }, (_, i) => ({ date: new Date(2026, 0, i + 1), orders: 10 + i, revenue: 1000 + i, refunded: 1 }));
const view = props => renderToStaticMarkup(React.createElement(MetricsDashboard, { data: days, ...props }));

test('MetricsDashboard renders caller title, site and product rows', () => {
  const html = view({ title: 'Q1 review', site: 'Acme Shop', products: [{ name: 'Lamp', share: 1 }] });
  assert.match(html, /Q1 review/);
  assert.match(html, /Acme Shop/);
  assert.match(html, /Lamp/);
});

test('MetricsDashboard shows no demo fixtures or branding when data is supplied', () => {
  const html = view({});
  assert.doesNotMatch(html, /Northwind|Linen overshirt|Everyday tote|Online store|Instagram/);
  assert.doesNotMatch(html, />Sales</);
  assert.match(html, /No products yet/);
  assert.match(html, /No channels yet/);
});

test('MetricsDashboard turns decorative motion off with motion={false}', () => {
  assert.match(view({ motion: false }), /<div[^>]*data-motion="off"/);
  assert.doesNotMatch(view({}), /<div[^>]*data-motion="off"/);
});
