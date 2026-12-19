import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';import {SetupGuide} from '../dist/SetupGuide.js';
const render=props=>renderToStaticMarkup(createElement(SetupGuide,props));
const groups=[{id:'ws',title:'Workspace steps',tasks:[{id:'name',label:'Name it'},{id:'invite',label:'Invite people',done:true}]},{id:'proj',title:'Project steps',tasks:[{id:'create',label:'Create thing'}]}];

test('caller title, groups and labels render without demo fixture text',()=>{const html=render({title:'Custom guide',groups});for(const text of ['Custom guide','Workspace steps','Project steps','Name it','Invite people','Create thing'])assert.match(html,new RegExp(text));assert.match(html,/aria-valuenow="33"/);assert.doesNotMatch(html,/Set up your workspace|Choose a workspace name|Create project/);});

test('style and className reach the section root, motion-off class applied',()=>{const html=render({groups,style:{color:'red'},className:'host-cls',motion:false});assert.match(html,/<section class="ui-sgdc host-cls oz-motion-off"[^>]*style="color:red"/);});

test('empty groups render no invented steps',()=>{const html=render({groups:[]});assert.doesNotMatch(html,/class="ui-sgdc__group"/);assert.match(html,/aria-valuenow="0"/);});
