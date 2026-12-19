import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {TextField} from '../dist/TextField.js';
test('text field renders label, placeholder and value',()=>{const h=renderToStaticMarkup(createElement(TextField,{label:'Name',placeholder:'Your name',defaultValue:'Ada'}));assert.match(h,/Name/);assert.match(h,/Your name/);assert.match(h,/Ada/);});
