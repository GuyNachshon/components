import { test } from 'node:test';
import assert from 'node:assert/strict';
import { extractSource } from '../scripts/recover.mjs';

test('recovers escaped TSX without evaluating downloaded JavaScript', () => {
  const source = 'export const Example = () => <div>{`hello ${name}`}</div>;';
  assert.equal(extractSource(`throw new Error('must not run'); var s=${JSON.stringify(source)}; export {s as default};`), source);
  assert.equal(extractSource('var s = `export const x = ${danger()}`;'), null);
  assert.equal(extractSource('import x from "missing"; export {x};'), null);
});
