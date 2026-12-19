import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';import {ProgressPill} from '../dist/ProgressPill.js';
const render=props=>renderToStaticMarkup(createElement(ProgressPill,props));
test('progress pill renders caller title, name and current step',()=>{const html=render({title:'Invoice audit',name:'Checker',agent:'checker',steps:['Fetch','Match','Report'],step:1});assert.match(html,/Invoice audit/);assert.match(html,/Checker/);assert.match(html,/Match/);assert.match(html,/33%/);});
test('progress pill does not render demo fixture text',()=>{const html=render({steps:['Fetch'],step:0});assert.doesNotMatch(html,/Q3 revenue|Read 24 sources|Pull the numbers|Analyst/);});
