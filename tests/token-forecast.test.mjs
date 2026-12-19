import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';import {TokenForecast} from '../dist/TokenForecast.js';
const render=props=>renderToStaticMarkup(createElement(TokenForecast,props));
const points=[{label:'Week 1',value:1200},{label:'Week 2',value:1500,forecast:1500,low:1300,high:1700}];
test('token forecast renders caller title and labels',()=>{const html=render({title:'Custom usage',usedLabel:'Custom used',points});assert.match(html,/Custom usage/);assert.match(html,/Custom used/);});
test('token forecast passes className and style through',()=>{const html=render({title:'x',points,className:'my-forecast',style:{color:'red'}});assert.match(html,/my-forecast/);assert.match(html,/color:red/);});
test('token forecast has no demo fixtures',()=>{const html=render({title:'x',points:[]});assert.doesNotMatch(html,/Agent Token Forecast|Claude added|Forecast by year end/);});
