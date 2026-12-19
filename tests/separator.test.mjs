import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {Separator} from '../dist/Separator.js';
test('separator renders its label',()=>{const h=renderToStaticMarkup(createElement(Separator,{label:'or'}));assert.match(h,/or/);});
