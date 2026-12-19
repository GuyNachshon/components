import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {EmailDraft} from '../dist/EmailDraft.js';
test('email draft shows the recipient and the drafted body',()=>{const h=renderToStaticMarkup(createElement(EmailDraft,{reference:'INV-42',contacts:[{name:'Ada',email:'ada@example.com'}],tones:[{id:'short',label:'Short',body:c=>'Hi '+c.name+', quick note.'}]}));assert.match(h,/Ada/);assert.match(h,/INV-42/);assert.match(h,/quick note/);});
