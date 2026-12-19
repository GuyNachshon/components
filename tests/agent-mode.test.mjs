import test from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {AgentMode} from '../dist/AgentMode.js';

const render=props=>renderToStaticMarkup(createElement(AgentMode,props));
test('caller copy and className render on the root',()=>{const html=render({placeholder:'Find the invoice',agentPlaceholder:'Send to billing',label:'Billing bot',className:'custom-root'});assert.match(html,/Find the invoice/);assert.match(html,/Send to billing/);assert.match(html,/Billing bot/);assert.match(html,/class="ui-agmd custom-root"/);});
test('renders with no props and keeps the library default copy only',()=>{const html=render({});assert.match(html,/Ask anything/);assert.doesNotMatch(html,/Find the invoice/);assert.match(html,/class="ui-agmd"/);});
test('motion=false adds the still class and style passes through',()=>{const html=render({motion:false,style:{'--ui-agmd-radius':'4px'}});assert.match(html,/class="ui-agmd ui-agmd--still"/);assert.match(html,/--ui-agmd-radius:4px/);});
