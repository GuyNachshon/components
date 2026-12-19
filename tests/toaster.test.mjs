import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';import {Toaster} from '../dist/Toaster.js';
const render=props=>renderToStaticMarkup(createElement(Toaster,{inline:true,...props}));
test('empty toaster renders no caller or demo toast text',()=>{const html=render({style:{color:'red'}});assert.match(html,/color:red/);assert.doesNotMatch(html,/Draft saved|Budget-2027|Q3 Board Report/);});
test('toaster passes className and label through',()=>{const html=render({className:'my-toaster',label:'Alerts'});assert.match(html,/class="[^"]*my-toaster/);assert.match(html,/aria-label="Alerts \(F8\)"/);});
