import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {SmartRecommendation} from '../dist/SmartRecommendation.js';
test('smart recommendation shows the caller recommendation',()=>{const h=renderToStaticMarkup(createElement(SmartRecommendation,{options:[{id:'r1',label:'Incremental sync',reason:'Saves 20 minutes',signal:3}],defaultOpen:true}));assert.match(h,/incremental sync/i);assert.match(h,/Saves 20 minutes/);});
