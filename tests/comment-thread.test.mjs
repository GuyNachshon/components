import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {CommentThread} from '../dist/CommentThread.js';
test('comment thread renders author and message text',()=>{const h=renderToStaticMarkup(createElement(CommentThread,{currentUser:{name:'You'},messages:[{id:'1',author:{name:'Sam'},text:'Looks good',createdAt:0}]}));assert.match(h,/Sam/);assert.match(h,/Looks good/);});
