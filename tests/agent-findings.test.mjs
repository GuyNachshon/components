import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AgentFindings } from '../dist/AgentFindings.js';
const render = props => renderToStaticMarkup(createElement(AgentFindings, props));
test('Findings accepts empty/custom presentation without demo data', () => {
 const html = render({agents:[],findings:[],now:0,emptyAgents:'No reviewers',emptyFindings:'No findings',motion:false,style:{'--ui-afc-card':'pink'}});
 assert.match(html,/No reviewers/);assert.match(html,/No findings/);assert.match(html,/--ui-afc-card:pink/);assert.match(html,/oz-motion-off/);assert.doesNotMatch(html,/Vault.sol|Opus|--aui-/);
});
test('Findings clamps progress, filters and sorts real records with custom timestamps', () => {
 const html = render({agents:[{id:'a',name:'Reviewer',total:2,done:99},{id:'b',name:'Other',total:-2,done:-4}], findings:[
 {id:'old',agentId:'a',severity:'note',title:'Older',at:10}, {id:'new',agentId:'a',severity:'critical',title:'Newer',at:30}, {id:'other',agentId:'b',severity:'warning',title:'Excluded',at:40}],selectedAgent:'a',now:50,formatTime:at=>`time:${at}`});
 assert.match(html,/2 of 2 checks/);assert.ok(html.indexOf('title="Newer"')<html.indexOf('title="Older"'));assert.match(html,/time:30/);assert.doesNotMatch(html,/title="Excluded"/);assert.match(html,/disabled=""/);
});
