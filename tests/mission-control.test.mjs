import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MissionControl } from '../dist/MissionControl.js';

test('renders caller agents and events', () => {
  const html = renderToStaticMarkup(createElement(MissionControl, {
    agents: [{ id: 'a1', name: 'Caller agent', status: 'running', task: 'Caller task' }],
    events: [{ agent: 'a1', kind: 'done', at: Date.now(), title: 'Caller event' }],
    now: Date.now(),
  }));
  assert.match(html, /Caller agent/);
  assert.match(html, /Caller task/);
});

test('renders without props and omits demo fixtures', () => {
  const html = renderToStaticMarkup(createElement(MissionControl));
  assert.match(html, /Mission control/);
  for (const sample of ['Launch lead', 'Support lead', 'Drafted the plan copy']) assert.doesNotMatch(html, new RegExp(sample));
});
