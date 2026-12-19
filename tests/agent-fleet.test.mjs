import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AgentFleet } from '../dist/AgentFleet.js';
const render=props=>renderToStaticMarkup(createElement(AgentFleet,props));
test('Fleet empty data and styles are configurable',()=>{
 const html=render({agents:[],empty:'No work assigned',motion:false,style:{'--ui-agfc-card':'pink'},now:0});
 assert.match(html,/No work assigned/);assert.match(html,/oz-motion-off/);assert.match(html,/--ui-agfc-card:pink/);assert.doesNotMatch(html,/GPT-6|App Store|--aui-/);
});
test('Fleet aggregates nested costs and accepts epoch-zero start times',()=>{
 const html=render({agents:[{id:'lead',name:'Lead',task:'Coordinate',status:'running',cost:2,started:0,children:[{id:'child',name:'Worker',task:'Review',status:'waiting',cost:3,ask:'Ready?',steps:[{title:'Review inputs',took:5000}]}]}],now:10000,formatCost:value=>`${value} credits`});
 assert.match(html,/5 credits/);assert.match(html,/10s/);assert.match(html,/Sub-agents of Lead/);assert.match(html,/1 needs you/);assert.match(html,/Worker/);
});
