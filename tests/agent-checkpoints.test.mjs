import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {AgentCheckpoints} from '../dist/AgentCheckpoints.js';
const view=props=>renderToStaticMarkup(React.createElement(AgentCheckpoints,props));
test('empty checkpoint history supports consumer content',()=>{
 const html=view({checkpoints:[],empty:'No saved work'});assert.match(html,/No saved work/);assert.doesNotMatch(html,/pricing page/);
});
test('checkpoint branches retain failed history and controlled current selection',()=>{
 const html=view({checkpoints:[{id:'a',title:'Seed'},{id:'b',parent:'a',title:'Failed branch',status:'failed'},{id:'c',parent:'a',title:'Alternative'}],head:'c'});
 assert.match(html,/Attempt 2/);assert.match(html,/data-fork=""/);assert.match(html,/Alternative, attempt 2, current/);assert.match(html,/Failed branch, failed, left behind/);
});
test('caller formats costs and elapsed time without sample metadata',()=>{
 const html=view({checkpoints:[{id:'a',title:'Custom checkpoint',at:25,cost:4}],formatTime:n=>`${n}ms`,formatCost:n=>`${n} credits`});assert.match(html,/25ms/);assert.match(html,/4 credits/);assert.doesNotMatch(html,/\$4/);
});
