import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {MissionTimeline} from '../dist/MissionTimeline.js';

const now = Date.UTC(2026, 0, 1, 12);
const agents = [{id: 'caller-agent', name: 'Caller agent', status: 'running', task: 'Caller task', started: now - 60_000}];

test('renders caller data and no demo fixture text', () => {
  const html = renderToStaticMarkup(createElement(MissionTimeline, {agents, now, since: now - 3_600_000, title: 'Caller mission'}));
  assert.match(html, /Caller agent/);
  assert.match(html, /Caller mission/);
  assert.doesNotMatch(html, /Launch lead|Researcher|Mission timeline/);
});

test('motion=false adds the motion-off class and passes className and style to the root', () => {
  const html = renderToStaticMarkup(createElement(MissionTimeline, {agents, now, since: now - 3_600_000, motion: false, className: 'host', style: {'--oz-x': '1'}}));
  assert.match(html, /class="ui-mtc oz-motion-off host"/);
  assert.match(html, /style="--oz-x:1"/);
});

test('renders without a since prop and does not throw', () => {
  assert.doesNotThrow(() => renderToStaticMarkup(createElement(MissionTimeline, {agents, now})));
});
