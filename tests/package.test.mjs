import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, mkdtemp, writeFile, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import ts from 'typescript';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { Button, Select, TextReveal } from '../dist/index.js';

const inventory = JSON.parse(await readFile('docs/inventory.json', 'utf8'));
const included = inventory.filter(item => item.status === 'included');

test('every included module has a typed example and preserved client boundary', async () => {
  const examples = await readdir('gallery/examples');
  // Review workers may stage examples before promotion. Only the inventory
  // snapshot is shipped; every included module must still satisfy this gate.
  assert.equal(new Set(included.map(item => item.component)).size, included.length);
  for (const item of included) {
    assert.ok(examples.includes(`${item.component}.tsx`), item.component);
    const source = await readFile(`src/${item.component}.tsx`, 'utf8');
    const built = await readFile(`dist/${item.component}.js`, 'utf8');
    if (source.startsWith('"use client"')) assert.ok(built.startsWith('"use client"'), item.component);
    await readFile(`dist/${item.component}.d.ts`);
  }
});

test('all examples render on the server through the public package exports', async () => {
  const directory = await mkdtemp(resolve('.test-examples-'));
  try {
    for (const item of included) {
      const source = (await readFile(`gallery/examples/${item.component}.tsx`, 'utf8')).replace("import { usePreviewAppearance } from '../appearance';\n", '').replace('usePreviewAppearance()', '{}');
      const output = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 } }).outputText;
      const file = `${directory}/${item.component}.mjs`;
      await writeFile(file, output);
      const { default: Example } = await import(pathToFileURL(file).href);
      assert.doesNotThrow(() => renderToString(createElement(Example)), item.component);
    }
  } finally { await rm(directory, { recursive: true, force: true }); }
});

test('native and custom component roots accept styling overrides', () => {
  for (const [Component, props] of [[Button, {children:'Save'}], [Select, {options:[],label:'Status'}], [TextReveal, {text:'Hello'}]]) {
    const html = renderToString(createElement(Component, {...props, className:'consumer-class', style:{color:'rgb(1, 2, 3)'}}));
    assert.match(html, /consumer-class/);
    assert.match(html, /color:rgb\(1, 2, 3\)/);
  }
});

test('shipped components have no upstream branding or embedded business fixtures', async () => {
  for (const item of included) {
    const source = await readFile(`src/${item.component}.tsx`, 'utf8');
    assert.doesNotMatch(source, /affectui|--aui-|SUB-1182|northwind\.io|\$8,900/i, item.component);
  }
});
