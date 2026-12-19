import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {TimePicker} from '../dist/TimePicker.js';
test('time picker renders the selected time',()=>{const h=renderToStaticMarkup(createElement(TimePicker,{value:'09:30'}));assert.match(h,/09:30|9:30/);});
