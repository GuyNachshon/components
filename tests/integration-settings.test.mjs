import test from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {IntegrationSettings} from '../dist/IntegrationSettings.js';

const render = props => renderToStaticMarkup(createElement(IntegrationSettings, {timeZones: ['UTC', 'Asia/Jerusalem'], ...props}));

test('caller name, count, meta and site reach the markup', () => {
  const html = render({name: 'Acme CRM', count: 1234, meta: 'Synced 5 min ago', defaultValues: {siteUrl: 'acme.io', timeZone: 'UTC'}});
  assert.match(html, /aria-label="Acme CRM settings"/);
  assert.match(html, />Acme CRM</);
  assert.match(html, />1,234</);
  assert.match(html, />Synced 5 min ago</);
  assert.match(html, /value="acme\.io"/);
});

test('style and className reach the root section', () => {
  const html = render({name: 'Acme', style: {color: 'red'}, className: 'my-settings'});
  assert.match(html, /<section class="ui-isc my-settings" style="color:red"/);
});

test('renders only caller data, never demo fixture text or a connected claim', () => {
  const html = render({name: 'Acme', defaultValues: {siteUrl: 'acme.io', timeZone: 'UTC'}});
  assert.doesNotMatch(html, /Project workspace|Local preview|Settings are saved|example\.com|connected/i);
});
