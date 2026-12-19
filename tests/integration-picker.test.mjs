import test from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {IntegrationPicker} from '../dist/IntegrationPicker.js';

const base = {appName: 'Workspace', appIcon: null};
const render = props => renderToStaticMarkup(createElement(IntegrationPicker, {...base, ...props}));
const crm = {id: 'crm', name: 'Acme CRM', domain: 'crm.acme.test', category: 'Sales'};
const demoNames = /Documents|Calendar/;

test('caller integrations render and demo fixtures do not leak', () => {
  const html = render({integrations: [crm]});
  assert.match(html, /Acme CRM/);
  assert.match(html, /0 of 1 connected/);
  assert.doesNotMatch(html, demoNames);
});

test('className and style reach the root element', () => {
  const html = render({integrations: [crm], className: 'custom-x', style: {color: 'red'}});
  assert.match(html, /<div class="ui-ipc custom-x" style="color:red"/);
  assert.match(render({integrations: [crm], motion: false}), /class="ui-ipc oz-motion-off"/);
});

test('empty integrations render no invented options', () => {
  const html = render({integrations: []});
  assert.doesNotMatch(html, /role="option"/);
  assert.doesNotMatch(html, demoNames);
  assert.match(html, /0 of 0 connected/);
});
