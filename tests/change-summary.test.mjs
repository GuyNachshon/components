import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {ChangeSummary} from '../dist/ChangeSummary.js';
test('change summary shows its title and caller changes only',()=>{const h=renderToStaticMarkup(createElement(ChangeSummary,{period:'This week',changes:[{label:'Revenue',value:'$12k',delta:'+4%'}]}));assert.match(h,/What&#x27;s changed|What's changed/);assert.match(h,/Revenue/);assert.doesNotMatch(h,/Churn/);});
