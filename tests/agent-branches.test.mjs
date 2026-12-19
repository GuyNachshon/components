import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AgentBranches } from '../dist/AgentBranches.js';
const view = props => renderToStaticMarkup(React.createElement(AgentBranches, { title: 'Custom run', agents: [], tasks: [], contextLimit: 10000, ...props }));
test('AgentBranches accepts custom empty content without demo agents', () => {
 const html = view({ empty: 'Waiting for your run' });
 assert.match(html, /Waiting for your run/);
 assert.doesNotMatch(html, /Report lead|Market research/);
});
test('AgentBranches renders supplied agents and context with no invented token usage', () => {
 const html = view({agents:[{id:'custom',name:'Custom coordinator'}], time:0});
 assert.match(html, /Custom coordinator/);
 assert.match(html, /0 of 10k tokens/);
 assert.doesNotMatch(html, /aria-label="Play"/);
});
test('AgentBranches controlled time reveals child tasks and failed states', () => {
 const agents=[{id:'root',name:'Root'},{id:'child',name:'Verifier',parent:'root',start:2,end:8}];
 const tasks=[{id:'check',agent:'child',label:'Validate artifact',start:3,end:7,failed:true,tokens:100}];
 const html=view({agents,tasks,time:8,duration:12});
 assert.match(html,/Validate artifact/);
 assert.match(html,/data-failed=""/);
 assert.match(html,/100 of 10k tokens/);
});
