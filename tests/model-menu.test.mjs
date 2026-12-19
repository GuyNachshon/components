import test from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {ModelMenu} from '../dist/ModelMenu.js';
const render=props=>renderToStaticMarkup(createElement(ModelMenu,props));
const models=[{name:'Alpha'},{name:'Beta'},{name:'Gamma'}];
test('model menu renders caller models and title',()=>{const html=render({models,title:'Pick one'});assert.match(html,/Alpha/);assert.match(html,/Beta/);assert.match(html,/Gamma/);assert.match(html,/Pick one/);});
test('model menu ships no demo fixtures and passes className and style through',()=>{const html=render({models:[{name:'Solo'}],className:'mine',style:{'--ui-mmn-at':1}});assert.match(html,/Solo/);assert.match(html,/class="ui-mmn mine"/);assert.doesNotMatch(html,/Best models|DeepSeek|Claude Opus|Mistral Large/);});
