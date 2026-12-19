import test from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {IrisGradient} from '../dist/IrisGradient.js';

test('renders caller content inside the gradient', () => {
  const html = renderToStaticMarkup(createElement(IrisGradient, {className: 'mine'}, createElement('p', null, 'Caller content')));
  assert.match(html, /Caller content/);
  assert.match(html, /class="ui-irg mine"/);
});

test('renders with every prop omitted and does not include demo fixture text', () => {
  const html = renderToStaticMarkup(createElement(IrisGradient));
  assert.match(html, /class="ui-irg"/);
  assert.doesNotMatch(html, /iris-gradient-demo/);
});
