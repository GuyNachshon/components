import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {ReactionBar} from '../dist/ReactionBar.js';
test('reaction bar shows counts from the caller',()=>{const h=renderToStaticMarkup(createElement(ReactionBar,{reactions:{like:{count:12,active:true}},onReact:()=>{}}));assert.match(h,/12/);});
