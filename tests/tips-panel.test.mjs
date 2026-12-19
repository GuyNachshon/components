import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {TipsPanel} from '../dist/TipsPanel.js';
test('tips panel renders caller tips',()=>{const h=renderToStaticMarkup(createElement(TipsPanel,{tips:[{id:'t1',title:'Use the shortcut',description:'Press K to open.',action:'Got it'}]}));assert.match(h,/Use the shortcut/);assert.match(h,/Press K/);});
