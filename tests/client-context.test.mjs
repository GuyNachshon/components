import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {ClientContext} from '../dist/ClientContext.js';

const client = {id:'zeta',name:'Zeta Works',meta:'Caller meta',mark:{letter:'Z',bg:'#123456',fg:'#ffffff'},kpis:[],reports:[{name:'Caller report',when:'today',summary:'Caller summary'}],context:[{id:'c1',kind:'note',author:{name:'Caller Author'},when:'today',text:'Caller note text'}]};

test('caller data renders', () => {
  const html = renderToStaticMarkup(createElement(ClientContext, {clients:[client], className:'probe'}));
  assert.match(html, /Zeta Works/);
  assert.match(html, /Caller note text/);
  assert.match(html, /class="[^"]*probe/);
});

test('demo fixture text does not render', () => {
  const html = renderToStaticMarkup(createElement(ClientContext, {clients:[client], me:{name:'Caller Author'}}));
  for (const demo of ['Northwind', 'Sofia Lind', 'Lena Hart', 'Stripe', 'Monthly P&amp;L']) assert.ok(!html.includes(demo), demo);
});

test('omitted props render nothing without throwing', () => {
  assert.doesNotMatch(renderToStaticMarkup(createElement(ClientContext)), /Northwind|Lena Hart/);
});

test('motion false renders final values with animation disabled', () => {
  const kpi = {label:'Revenue',value:'$12,400',previous:'$11,000',delta:12.7,points:[1,2,3],color:'#00ff00'};
  const html = renderToStaticMarkup(createElement(ClientContext, {clients:[{...client,kpis:[kpi]}], motion:false}));
  assert.match(html, /data-motion="off"/);
  assert.match(html, /\$12,400/);
  assert.match(html, /Caller note text/);
});
