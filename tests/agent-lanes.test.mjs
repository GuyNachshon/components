import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { AgentLanes } from '../dist/AgentLanes.js';
test('lanes accepts empty data and styling',()=>{const html=renderToString(createElement(AgentLanes,{agents:[],tasks:[],empty:'No work',style:{color:'red'}}));assert.match(html,/No work/);assert.match(html,/color:red/);assert.doesNotMatch(html,/Researcher/);});
test('lanes preserves real task times and excludes orphan records',()=>{const html=renderToString(createElement(AgentLanes,{agents:[{id:'a',name:'Custom agent'}],tasks:[{id:'t',agentId:'a',title:'Review facts',status:'waiting',start:100},{id:'x',agentId:'missing',title:'Orphan',status:'running',start:100}],now:60000,span:0,motion:false}));assert.match(html,/Custom agent/);assert.match(html,/Review facts/);assert.doesNotMatch(html,/Orphan|NaN|Infinity/);assert.match(html,/oz-motion-off/);});
