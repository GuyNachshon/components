import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ModelMenu } from '../dist/ModelMenu.js';
import { AgentMode } from '../dist/AgentMode.js';
import { InspectComposer } from '../dist/InspectComposer.js';

// The root element's opening tag must not be aria-hidden, or its text is hidden from assistive tech.
const rootTag = html => html.slice(0, html.indexOf('>') + 1);

test('ModelMenu root is not aria-hidden and keeps model names visible', () => {
  const html = renderToStaticMarkup(createElement(ModelMenu, { models: [{ name: 'Alpha' }, { name: 'Beta' }] }));
  assert.doesNotMatch(rootTag(html), /aria-hidden/);
  assert.match(html, /Alpha/);
});

test('AgentMode root is not aria-hidden and keeps agent copy visible', () => {
  const html = renderToStaticMarkup(createElement(AgentMode, { agentPlaceholder: 'Send to billing' }));
  assert.doesNotMatch(rootTag(html), /aria-hidden/);
  assert.match(html, /Send to billing/);
});

test('InspectComposer root is not aria-hidden and keeps message text visible', () => {
  const html = renderToStaticMarkup(createElement(InspectComposer, { message: 'Caller message text' }));
  assert.doesNotMatch(rootTag(html), /aria-hidden/);
  assert.match(html, /Caller message text/);
});
