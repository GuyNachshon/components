import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {ToggleGroup} from '../dist/ToggleGroup.js';
test('ToggleGroup forwards custom style to its group root',()=>{
 const html=renderToStaticMarkup(React.createElement(ToggleGroup,{items:[{value:'a',label:'Alpha'}],defaultValue:['a'],style:{width:250,color:'rebeccapurple','--ui-tglc-gap':'12px'}}));
 assert.match(html,/<div[^>]*style="width:250px;color:rebeccapurple;--ui-tglc-gap:12px"[^>]*role="group"/);
 assert.match(html,/aria-pressed="true"/);
});
