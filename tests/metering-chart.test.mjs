import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';import {MeteringChart} from '../dist/MeteringChart.js';
// motion:false so SSR shows the real totals instead of the 0 start frame of the count-up.
const render=props=>renderToStaticMarkup(createElement(MeteringChart,{motion:false,...props}));
const data=[{label:'Mon',value:1234,breakdown:[{label:'Alpha',value:900},{label:'Beta',value:334}]},{label:'Tue',value:50}];

test('caller title, totals, period, labels and breakdown reach markup without demo fixture text',()=>{const html=render({title:'Custom meter',period:'Custom period',data,totals:[{label:'Calls',value:1284,format:v=>`${v} calls`}]});assert.match(html,/Custom meter/);assert.match(html,/Custom period/);assert.match(html,/1284 calls/);assert.match(html,/Mon/);assert.match(html,/1,234/);assert.match(html,/Alpha/);assert.match(html,/73%/);assert.doesNotMatch(html,/Workspace usage|Last 6 hours/);});

test('className and style reach the root section',()=>{const html=render({title:'Styled',data,className:'custom-x',style:{color:'red'}});assert.match(html,/<section class="ui-mtrc custom-x"[^>]*style="color:red;/);});

test('empty or non-finite input shows caller empty text and no invented numbers',()=>{for(const input of [[],[{label:'Mon',value:NaN}]]){const html=render({title:'Empty',data:input,emptyText:'Nothing metered yet',totals:[{label:'Calls',value:0}]});assert.match(html,/Nothing metered yet/);assert.match(html,/<b aria-hidden="true">0<\/b>/);assert.doesNotMatch(html,/No usage yet|NaN|Infinity/);}});
