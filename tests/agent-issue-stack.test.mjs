import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AgentIssueStack } from '../dist/AgentIssueStack.js';
test('Issue stack handles empty data and consumer styling',()=>{
 const html=renderToStaticMarkup(createElement(AgentIssueStack,{issues:[],empty:'Nothing pending',style:{'--ui-aisc-ink':'purple'},motion:false}));
 assert.match(html,/Nothing pending/);assert.match(html,/--ui-aisc-ink:purple/);assert.doesNotMatch(html,/auth key rotation/);
});
test('Issue stack renders supplied issue metadata and controlled selection',()=>{
 const html=renderToStaticMarkup(createElement(AgentIssueStack,{issues:[{id:'a',title:'First'},{id:'b',title:'Second',users:12,diff:{add:8,del:2},owner:{id:'r',name:'Reviewer'},ref:{kind:'pr',label:'#7'}}],index:1}));
 assert.match(html,/2 of 2: Second/);assert.match(html,/12 users affected/);assert.match(html,/8 lines added, 2 removed/);assert.match(html,/Reviewer/);assert.match(html,/>2 \/ 2</);
});
