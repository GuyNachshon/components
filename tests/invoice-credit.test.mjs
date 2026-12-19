import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { InvoiceCredit } from '../dist/InvoiceCredit.js';

const lines = [{ id: 'seats', name: 'Caller seat license', qty: 3, rate: 17, tax: 0.1 }];
const base = { seller: { name: 'Caller Seller', lines: ['1 Caller Way'] }, buyer: { name: 'Caller Buyer', lines: ['2 Caller Road'] }, invoiceNo: 'CALLER-7', lines, currency: 'EUR' };

test('renders caller data', () => {
  const html = renderToStaticMarkup(createElement(InvoiceCredit, base));
  for (const text of ['Caller Seller', 'Caller Buyer', 'CALLER-7', 'Caller seat license', '51.00']) assert.ok(html.includes(text), `missing ${text}`);
});

test('does not render demo fixture text', () => {
  const html = renderToStaticMarkup(createElement(InvoiceCredit, base));
  for (const text of ['Lumen Labs', 'Northwind', 'INV-2041', 'Growth plan', 'Extra seats', 'Demo']) assert.ok(!html.includes(text), `leaked ${text}`);
});

test('passes className and style to the root and turns motion off', () => {
  const html = renderToStaticMarkup(createElement(InvoiceCredit, { ...base, className: 'mine', style: { '--oz-focus': 'red' }, motion: false }));
  assert.match(html, /<section[^>]*class="[^"]*\bui-ivc\b[^"]*\bmine\b/);
  assert.match(html, /<section[^>]*data-motion="off"/);
  assert.match(html, /<section[^>]*style="[^"]*--oz-focus:red/);
});
