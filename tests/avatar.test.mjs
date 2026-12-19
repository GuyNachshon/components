import test from 'node:test';import assert from 'node:assert/strict';import {createElement} from 'react';import {renderToStaticMarkup} from 'react-dom/server';
import {Avatar,AvatarGroup} from '../dist/Avatar.js';const r=p=>renderToStaticMarkup(createElement(Avatar,p));
test('avatar shows initials when no image is given',()=>{assert.match(r({name:'Ada Lovelace'}),/AL/);});
test('avatar group caps visible avatars',()=>{const h=renderToStaticMarkup(createElement(AvatarGroup,{max:1,total:3},createElement(Avatar,{name:'A B'}),createElement(Avatar,{name:'C D'})));assert.match(h,/A B|AB/);assert.doesNotMatch(h,/CD/);});
