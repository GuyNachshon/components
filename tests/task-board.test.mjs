import test from 'node:test';
import assert from 'node:assert/strict';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {TaskBoard} from '../dist/TaskBoard.js';

const render = props => renderToStaticMarkup(createElement(TaskBoard, props));
const statuses = [{id: 'ready', label: 'Ready for pickup'}, {id: 'active', label: 'Working now'}];
const tasks = [{id: 'c1', key: 'CUS-7', title: 'Caller ticket alpha', status: 'ready', priority: 2}];

test('caller tasks, statuses and path render', () => {
  const html = render({tasks, statuses, path: ['Customer org', 'Queue']});
  assert.match(html, /Caller ticket alpha/);
  assert.match(html, /CUS-7/);
  assert.match(html, /Ready for pickup/);
  assert.match(html, /Customer org/);
});

test('demo fixture text never appears unless the caller supplies it', () => {
  const html = render({tasks: [], statuses});
  assert.doesNotMatch(html, /Northwind|Sprint 12|Redesign|Ada Lovelace/);
});

test('style and className pass through to the root, and motion=false disables animation', () => {
  const html = render({tasks, statuses, className: 'mine', style: {'--oz-focus': 'red'}, motion: false});
  assert.match(html, /<section[^>]*class="[^"]*mine/);
  assert.match(html, /--oz-focus:red/);
  assert.match(html, /data-motion="off"/);
});
