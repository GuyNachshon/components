import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {TextArea} from '../dist/TextArea.js';
test('text area renders with its label and value',()=>{const h=renderToStaticMarkup(createElement(TextArea,{label:'Notes',defaultValue:'First line'}));assert.match(h,/Notes/);assert.match(h,/First line/);});
