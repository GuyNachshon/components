import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {Kbd} from '../dist/Kbd.js';
test('kbd renders the keys it is given',()=>{const h=renderToStaticMarkup(createElement(Kbd,{keys:['Mod','K']}));assert.match(h,/<kbd/);assert.match(h,/K/);});
