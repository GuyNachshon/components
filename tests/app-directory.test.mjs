import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';import {AppDirectory} from '../dist/AppDirectory.js';
const render=props=>renderToStaticMarkup(createElement(AppDirectory,props));
const apps=[{id:'crm',name:'Ledger CRM',vendor:'Acme',description:'Sync deals and contacts.',categories:['sales'],essential:true,connected:true,tile:'#1f6feb'}];
test('app directory renders caller apps',()=>{const html=render({apps,title:'Team apps'});assert.match(html,/Ledger CRM/);assert.match(html,/Acme/);assert.match(html,/Team apps/);});
test('app directory shows no demo fixture text without caller data',()=>{const html=render({});assert.doesNotMatch(html,/Slack/);assert.doesNotMatch(html,/Get alerts in your channels/);});
test('app directory motion=false adds data-motion and style passes through',()=>{const html=render({apps,motion:false,style:{maxWidth:'40rem'},className:'x'});assert.match(html,/data-motion="off"/);assert.match(html,/max-width:40rem/);assert.match(html,/class="[^"]*\bx\b/);});
