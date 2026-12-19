import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {TrendChart} from '../dist/TrendChart.js';
const render=props=>renderToStaticMarkup(createElement(TrendChart,props));
test('trend chart draws caller series with their labels',()=>{const h=render({labels:['Mon','Tue','Wed'],series:[{label:'Signups',values:[3,5,4]}],label:'Weekly signups'});assert.match(h,/Weekly signups/);assert.match(h,/<svg/);assert.doesNotMatch(h,/No data yet/);});
test('trend chart shows its empty text without series',()=>{const h=render({labels:[],series:[],emptyText:'Nothing here'});assert.match(h,/Nothing here/);});
test('trend chart accepts null gaps without crashing',()=>{const h=render({labels:['a','b','c'],series:[{label:'Gap',values:[1,null,3]}]});assert.match(h,/<svg/);});
