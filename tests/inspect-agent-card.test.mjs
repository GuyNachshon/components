import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {InspectAgentCard} from '../dist/InspectAgentCard.js';

test('renders caller-supplied agent data', () => {
  const html = renderToStaticMarkup(createElement(InspectAgentCard, {
    agent: {name: 'Planner-X', model: 'Model Z', task: 'Ship the release notes', status: 'done', cost: '$1.23', time: '9s'},
  }));
  assert.match(html, /Planner-X/);
  assert.match(html, /Model Z/);
  assert.match(html, /Ship the release notes/);
  assert.match(html, /\$1\.23/);
  assert.match(html, /data-status="done"/);
});

test('omits the demo fixture text', () => {
  const html = renderToStaticMarkup(createElement(InspectAgentCard, {
    agent: {name: 'Planner-X', task: 'Ship the release notes'},
  }));
  for (const demo of ['Coder', 'Researcher', 'GPT-6 Sol', 'Sonnet 5.5', 'Build the page and wire up checkout', 'Compare the pricing of five competitors']) {
    assert.doesNotMatch(html, new RegExp(demo));
  }
});

test('renders with every prop omitted and passes className and style to the root', () => {
  const empty = renderToStaticMarkup(createElement(InspectAgentCard));
  assert.match(empty, /class="ui-iac/);

  const styled = renderToStaticMarkup(createElement(InspectAgentCard, {
    agent: {name: 'A'}, className: 'mine', style: {'--tint': 'red'},
  }));
  assert.match(styled, /class="ui-iac mine"/);
  assert.match(styled, /--tint:red/);
});
