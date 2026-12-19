import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {DatePicker} from '../dist/DatePicker.js';
test('date picker renders its label and selected date',()=>{const h=renderToStaticMarkup(createElement(DatePicker,{label:'Due date',value:new Date(2026,11,19)}));assert.match(h,/Due date/);assert.match(h,/19/);});
