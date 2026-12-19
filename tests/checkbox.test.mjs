import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {Checkbox} from '../dist/Checkbox.js';
test('checkbox renders a native checkbox with its label',()=>{const h=renderToStaticMarkup(createElement(Checkbox,{label:'Send copy',defaultChecked:true}));assert.match(h,/type="checkbox"/);assert.match(h,/Send copy/);assert.match(h,/checked/);});
