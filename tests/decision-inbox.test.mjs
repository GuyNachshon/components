import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {DecisionInbox} from '../dist/DecisionInbox.js';
test('decision inbox lists caller decisions',()=>{const h=renderToStaticMarkup(createElement(DecisionInbox,{decisions:[{id:'d1',title:'Ship the pricing change',detail:'Needs approval'}],onDecide:()=>{}}));assert.match(h,/Ship the pricing change/);assert.doesNotMatch(h,/fixture/i);});
