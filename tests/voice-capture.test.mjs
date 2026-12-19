import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {VoiceCapture} from '../dist/VoiceCapture.js';

test('renders caller elapsed time and level bars', () => {
  const html = renderToStaticMarkup(createElement(VoiceCapture, {elapsed: 42, levels: [0.5, 0.9]}));
  assert.match(html, /0:42/);
  assert.match(html, /ui-vcp__voice/);
});

test('renders with no props without the original fixture start time or fabricated values', () => {
  const html = renderToStaticMarkup(createElement(VoiceCapture));
  assert.match(html, /0:00/);
  assert.doesNotMatch(html, /0:07/);
  assert.doesNotMatch(html, /NaN/);
});

test('motion false marks the root as still', () => {
  const html = renderToStaticMarkup(createElement(VoiceCapture, {motion: false}));
  assert.match(html, /data-still=""/);
});
