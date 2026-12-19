import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AgentConsensus } from '../dist/AgentConsensus.js';
const render = props => renderToStaticMarkup(createElement(AgentConsensus, props));
const agents = [{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }];
const options = [{ id: 'x', label: 'X' }, { id: 'y', label: 'Y' }];

test('Consensus empty data and appearance are consumer controlled', () => {
 const html = render({ agents: [], options: [], votes: [], empty: 'Waiting for a question', motion: false, style: { '--ui-cnsc-card': 'pink' } });
 assert.match(html, /Waiting for a question/);
 assert.match(html, /--ui-cnsc-card:pink/);
 assert.match(html, /oz-motion-off/);
 assert.doesNotMatch(html, /ClickHouse|BigQuery|--aui-/);
});
test('Consensus requires strict quorum and does not treat ties as agreement', () => {
 const tie = render({ agents, options, votes: [{ agent: 'a', option: 'x' }, { agent: 'b', option: 'y' }] });
 assert.match(tie, /data-state="stuck"/);
 const incomplete = render({ agents, options, votes: [{ agent: 'a', option: 'x' }, { agent: 'unknown', option: 'x' }] });
 assert.match(incomplete, /data-state="open"/);
 const agreement = render({ agents, options, votes: [{ agent: 'a', option: 'y' }, { agent: 'a', option: 'x' }, { agent: 'b', option: 'x' }] });
 assert.match(agreement, /data-state="agreed"/);
 assert.match(agreement, /2 of 2 agree/);
});
