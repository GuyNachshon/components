import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';import {ChatComposer} from '../dist/ChatComposer.js';
const render=props=>renderToStaticMarkup(createElement(ChatComposer,props));
test('chat composer uses caller placeholder and folder',()=>{const html=render({placeholder:'Ask the team',folder:'Research',folders:['Research']});assert.match(html,/Ask the team/);assert.match(html,/Research/);});
test('chat composer renders with defaults and no tray when disabled',()=>{const html=render({tray:false});assert.match(html,/data-tray="off"/);});
