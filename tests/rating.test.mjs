import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {Rating} from '../dist/Rating.js';
test('star rating renders the caller value',()=>{const h=renderToStaticMarkup(createElement(Rating,{variant:'stars',value:3,max:5}));assert.match(h,/3/);});
