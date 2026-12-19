import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {GradientText} from '../dist/GradientText.js';

test('GradientText renders caller text', () => {
  const html = renderToStaticMarkup(createElement(GradientText, {children: 'Ship faster'}));
  assert.match(html, /Ship faster/);
  assert.match(html, /class="ui-gt/);
});

test('GradientText renders no demo fixture text and honors motion=false', () => {
  const html = renderToStaticMarkup(createElement(GradientText, {children: 'Ship faster', motion: false, className: 'hero'}));
  assert.doesNotMatch(html, /Interfaces people actually/);
  assert.doesNotMatch(html, /Replay/);
  assert.match(html, /hero/);
  assert.match(html, /--ui-gt-flow:none/);
});
