import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';import {AgentTree} from '../dist/AgentTree.js';
const render=props=>renderToStaticMarkup(createElement(AgentTree,props));
const root={id:'lead',name:'Planner',status:'running',task:'Plan the release',cost:0.42,children:[{id:'sub',name:'Checker',status:'waiting',task:'Verify plan',ask:'Approve the file write?'}]};
test('agent tree renders caller agents and statuses',()=>{const html=render({root,title:'Release run'});assert.match(html,/Planner/);assert.match(html,/Checker/);assert.match(html,/Release run/);assert.match(html,/Needs you/);});
test('agent tree shows a clean empty root without fixture agents',()=>{const html=render({root:{id:'only',name:'Solo',status:'done'}});assert.match(html,/Solo/);assert.doesNotMatch(html,/Checker/);});
