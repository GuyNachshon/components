import test from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {AgentGallery} from '../dist/AgentGallery.js';

const items=[{id:'triage',name:'Ticket triage',description:'Routes inbound tickets.',colors:['#a651f0','#e9dafa'],trigger:'Ticket created',steps:['Read the ticket.'],guardrail:'Cannot close tickets',owner:'Ada Lovelace',stats:[['Runs','7']]}];
const render=props=>renderToStaticMarkup(createElement(AgentGallery,props));

test('AgentGallery renders caller data and no bundled demo fixtures', ()=>{
 const html=render({items,title:'Team agents',subtitle:'Caller subtitle'});
 assert.match(html,/Team agents/);
 assert.match(html,/Caller subtitle/);
 assert.match(html,/Ticket triage/);
 assert.match(html,/Owner Ada Lovelace/);
 assert.match(html,/Runs/);
 for (const demo of ['Churn watch','Onboarding coach','Jonas Weber','Mara Lindqvist','Weekly summary','Agents that run your playbook'])
  assert.doesNotMatch(html,new RegExp(demo));
});

test('AgentGallery passes className and style to the root and motion=false turns decorative motion off', ()=>{
 const html=render({items,className:'mine',style:{'--oz-accent':'#123'},motion:false});
 assert.match(html,/<section[^>]*class="[^"]*\bmine\b/);
 assert.match(html,/<section[^>]*--oz-accent:#123/);
 assert.match(html,/data-motion="off"/);
 assert.doesNotMatch(render({items}),/data-motion="off"/);
});
