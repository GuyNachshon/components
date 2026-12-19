import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {Spinner} from '../dist/Spinner.js';
test('spinner exposes its label to assistive tech',()=>{const h=renderToStaticMarkup(createElement(Spinner,{label:'Loading runs'}));assert.match(h,/Loading runs/);});
