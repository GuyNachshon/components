import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { InspectComposer } from '../dist/InspectComposer.js';

test('renders caller data', () => {
  const html = renderToStaticMarkup(createElement(InspectComposer, {
    message: 'Caller message text',
    above: 'Caller line above',
    mode: 'Review',
    className: 'caller-class',
  }));
  assert.match(html, /Caller message text/);
  assert.match(html, /Caller line above/);
  assert.match(html, /Review/);
  assert.match(html, /class="[^"]*caller-class/);
});

test('does not render demo fixture text when props are omitted', () => {
  const html = renderToStaticMarkup(createElement(InspectComposer));
  assert.match(html, /ui-icp/);
  assert.doesNotMatch(html, /Ask the agents to ship the new pricing page/);
  assert.doesNotMatch(html, /Summarize the pricing research/);
});
