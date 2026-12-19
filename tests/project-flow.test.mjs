import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {ProjectFlow} from '../dist/ProjectFlow.js';

test('ProjectFlow renders caller children inside the scene stage', () => {
 const html=renderToStaticMarkup(createElement(ProjectFlow,null,createElement('p',null,'Caller task')));
 assert.match(html,/Caller task/);
 assert.match(html,/class="ui-pf"/);
});

test('ProjectFlow with no children renders without sample copy', () => {
 const html=renderToStaticMarkup(createElement(ProjectFlow));
 assert.match(html,/class="ui-pf"/);
 assert.doesNotMatch(html,/Unify|Onboarded|Subtask|Web Design|memoji|data:image/);
});

test('ProjectFlow passes style, className, theme and motion to the root', () => {
 const html=renderToStaticMarkup(createElement(ProjectFlow,{className:'mine',style:{maxWidth:'640px'},theme:'dark',motion:false,label:'Flow'}));
 assert.match(html,/class="ui-pf mine"/);
 assert.match(html,/max-width:640px/);
 assert.match(html,/data-theme="dark"/);
 assert.match(html,/data-motion="off"/);
 assert.match(html,/aria-label="Flow"/);
});
