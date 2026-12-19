import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {ProgressTracker} from '../dist/ProgressTracker.js';
test('progress tracker shows each caller step label',()=>{const h=renderToStaticMarkup(createElement(ProgressTracker,{steps:[{id:'a',label:'Brief',status:'done'},{id:'b',label:'Draft',status:'active'}]}));assert.match(h,/Brief/);assert.match(h,/Draft/);});
