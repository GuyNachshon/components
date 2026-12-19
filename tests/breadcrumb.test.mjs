import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {Breadcrumb} from '../dist/Breadcrumb.js';
test('breadcrumb renders every item label and marks the last as current',()=>{const h=renderToStaticMarkup(createElement(Breadcrumb,{items:[{label:'Projects',href:'/p'},{label:'Launch'}]}));assert.match(h,/Projects/);assert.match(h,/Launch/);assert.match(h,/aria-current="page"/);});
