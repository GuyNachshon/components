import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {WorldMap} from '../dist/WorldMap.js';

test('WorldMap renders caller label and className', () => {
  const html = renderToStaticMarkup(createElement(WorldMap, {continent: 'asia', label: 'Caller region', className: 'caller-map'}));
  assert.match(html, /Caller region/);
  assert.match(html, /caller-map/);
});

test('WorldMap renders no demo fixture text by default', () => {
  const html = renderToStaticMarkup(createElement(WorldMap, {continent: 'asia'}));
  assert.doesNotMatch(html, /world-map-demo/);
  assert.doesNotMatch(html, /Select a continent/);
  assert.doesNotMatch(html, /North America/);
});

test('WorldMap highlights no continent by default and highlights the passed continent', () => {
  const none = renderToStaticMarkup(createElement(WorldMap, {}));
  assert.doesNotMatch(none, /Europe/);
  assert.doesNotMatch(none, /highlighted/);
  const asia = renderToStaticMarkup(createElement(WorldMap, {continent: 'asia'}));
  assert.match(asia, /World map with Asia highlighted/);
});
