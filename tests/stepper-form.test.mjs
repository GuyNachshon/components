import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';import {StepperForm} from '../dist/StepperForm.js';
const steps=[{id:'a',title:'Custom first',heading:'Custom first heading',render:()=> 'Body A'},{id:'b',title:'Custom second',render:()=> 'Body B'}];
const render=props=>renderToStaticMarkup(createElement(StepperForm,{steps,initialValues:{},...props}));
test('stepper renders caller step titles and first step body',()=>{const html=render({});assert.match(html,/Custom first/);assert.match(html,/Custom second/);assert.match(html,/Body A/);});
test('stepper passes className and style through to the root',()=>{const html=render({className:'mine',style:{'--ui-stpc-n':5,color:'red'}});assert.match(html,/class="[^"]*\bmine\b[^"]*"/);assert.match(html,/color:red/);});
test('stepper has no leftover demo text',()=>{const html=render({});assert.doesNotMatch(html,/Sample|Demo|Anthropic|Claude/i);});
