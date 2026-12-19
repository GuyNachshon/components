import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {EmptyState} from '../dist/EmptyState.js';
test('empty state shows caller title and text',()=>{const h=renderToStaticMarkup(createElement(EmptyState,{title:'No runs yet',text:'Start one to see it here.'}));assert.match(h,/No runs yet/);assert.match(h,/Start one/);});
