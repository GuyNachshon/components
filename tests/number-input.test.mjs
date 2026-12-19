import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {NumberInput} from '../dist/NumberInput.js';
test('number input renders its value',()=>{const h=renderToStaticMarkup(createElement(NumberInput,{value:7,min:0,max:10}));assert.match(h,/value="7"/);});
