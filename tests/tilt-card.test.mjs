import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { TiltCard } from '../dist/TiltCard.js';
const render = props => renderToStaticMarkup(createElement(TiltCard, props));

test('TiltCard renders caller content and passes className and style to the root', () => {
  const html = render({ children: 'Team plan', className: 'pricing', style: { '--ui-tc-radius': '4px' } });
  assert.match(html, /Team plan/);
  assert.match(html, /class="ui-tc pricing"/);
  assert.match(html, /--ui-tc-radius:4px/);
});

test('TiltCard does not render demo fixture text', () => {
  const html = render({ children: 'Team plan' });
  assert.doesNotMatch(html, /Alex Morgan|affectUI|4821|Move your pointer/);
});
