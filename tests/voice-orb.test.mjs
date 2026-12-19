import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';import {VoiceOrb} from '../dist/VoiceOrb.js';
const render=props=>renderToStaticMarkup(createElement(VoiceOrb,props));
test('voice orb renders caller state, label and className',()=>{const html=render({state:'speaking',label:{speaking:'Reading your reply'},className:'caller-orb'});assert.match(html,/Reading your reply/);assert.match(html,/data-state="speaking"/);assert.match(html,/caller-orb/);});
test('voice orb renders with no props and shows no demo fixture text',()=>{const html=render({});assert.match(html,/Voice assistant: Tap to speak/);assert.doesNotMatch(html,/Speaking|Listening/);});
test('voice orb motion off marks the root for static rendering',()=>{const html=render({motion:false});assert.match(html,/data-motion="off"/);});
