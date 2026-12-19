import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {MessageActions,MessageText} from '../dist/MessageText.js';
test('message actions renders the requested actions only',()=>{const h=renderToStaticMarkup(createElement(MessageActions,{actions:['copy']}));assert.match(h,/[Cc]opy/);assert.doesNotMatch(h,/aria-label="Regenerate/);});
test('message text renders its children',()=>{const h=renderToStaticMarkup(createElement(MessageText,{version:1},'Hello there'));assert.match(h,/Hello there/);});
