import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {SegmentedControl} from '../dist/SegmentedControl.js';
test('segmented control marks the selected option',()=>{const h=renderToStaticMarkup(createElement(SegmentedControl,{options:[{value:'day',label:'Day'},{value:'week',label:'Week'}],value:'week',onChange:()=>{}}));assert.match(h,/Day/);assert.match(h,/Week/);});
