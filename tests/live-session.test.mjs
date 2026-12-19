import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LiveSession } from '../dist/LiveSession.js';
const render = props => renderToStaticMarkup(createElement(LiveSession, props));

test('LiveSession renders caller data and renders with every prop omitted', () => {
  const html = render({
    task: 'Caller session',
    agents: [{ id: 'a', name: 'Custom agent' }],
    messages: [{ id: 'm', from: 'you', to: 'a', kind: 'message', text: 'Custom message', at: '10:00' }],
    steps: [{ id: 's', title: 'Custom step', status: 'active' }],
    className: 'caller-class',
    style: { '--ui-lssc-stream-h': '300px' },
  });
  for (const label of ['Caller session', 'Custom agent', 'Custom message', 'Custom step', 'caller-class', '--ui-lssc-stream-h:300px']) assert.ok(html.includes(label), label);
  assert.doesNotMatch(html, /Launch the new pricing page|Opus 5\.5|Gemini 3\.8|price_team|pricing-table|--aui-/);
  assert.doesNotThrow(() => render({}));
});

test('LiveSession motion=false turns off decorative animation in its children', () => {
  const html = render({ motion: false, agents: [], messages: [], steps: [] });
  assert.match(html, /oz-motion-off/);
  assert.match(render({ agents: [], messages: [], steps: [] }), /Team plan/);
});
