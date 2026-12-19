import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {ColorPicker,ColorPickerPanel} from '../dist/ColorPicker.js';
test('color picker shows the current value',()=>{const h=renderToStaticMarkup(createElement(ColorPicker,{value:'#ff0000'}));assert.match(h,/#ff0000/i);});
test('color picker panel renders caller presets',()=>{const h=renderToStaticMarkup(createElement(ColorPickerPanel,{value:'#00ff00',presets:['#00ff00','#123456']}));assert.match(h,/#123456/i);});
