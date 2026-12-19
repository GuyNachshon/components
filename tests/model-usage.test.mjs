import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';import {ModelUsage} from '../dist/ModelUsage.js';
const render=props=>renderToStaticMarkup(createElement(ModelUsage,props));
const companies=[{id:'acme',name:'Acme Labs',models:[{id:'m1',name:'Custom Model Alpha',usage:{tokens:1234000,cost:3.5,requests:40},tasks:{code:{tokens:1000000,cost:3,requests:30}}}]}];
test('caller companies, title, and metric tabs render',()=>{const html=render({companies,title:'Custom window',metrics:['tokens','cost']});assert.match(html,/Acme Labs/);assert.match(html,/1\.23M/);assert.match(html,/Custom window/);});
test('style and className pass through to the root section',()=>{const html=render({companies,className:'my-usage',style:{color:'red'}});assert.match(html,/class="ui-muc my-usage"/);assert.match(html,/color:red/);});
test('no leftover demo fixtures render without caller data',()=>{const html=render({companies:[]});assert.doesNotMatch(html,/Claude Opus|GPT-5\.5|Anthropic/);assert.match(html,/No usage/);});
