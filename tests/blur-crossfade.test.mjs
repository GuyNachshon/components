import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BlurCrossfade } from '../dist/BlurCrossfade.js';

test('renders caller content', () => {
  const html = renderToStaticMarkup(createElement(BlurCrossfade, { id: 'a', className: 'x' }, createElement('p', null, 'Caller note')));
  assert.match(html, /Caller note/);
  assert.match(html, /class="ui-bx ui-bx--height x"/);
});

test('does not render demo fixture text', () => {
  const html = renderToStaticMarkup(createElement(BlurCrossfade, { id: 'a' }, createElement('p', null, 'Caller note')));
  for (const fixture of ['Release 2.4', 'Publishing', 'Published', 'Dark mode is live', 'Shipped']) assert.ok(!html.includes(fixture), fixture);
});

test('renders with every prop omitted', () => {
  assert.equal(typeof renderToStaticMarkup(createElement(BlurCrossfade)), 'string');
});
