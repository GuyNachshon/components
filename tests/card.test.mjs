import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {Card,CardHeader,CardContent,CardFooter} from '../dist/Card.js';
test('card composes header, content and footer',()=>{const h=renderToStaticMarkup(createElement(Card,null,createElement(CardHeader,{title:'Plan'}),createElement(CardContent,null,'Body text'),createElement(CardFooter,null,'Footer text')));assert.match(h,/Plan/);assert.match(h,/Body text/);assert.match(h,/Footer text/);});
