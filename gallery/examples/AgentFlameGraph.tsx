'use client';
import { useState } from 'react';
import {
  AgentFlameGraph,
  type FlameNode,
  type FlameMetric,
} from '@guynachshon/components/AgentFlameGraph';

const run: FlameNode = {
  id: 'run',
  name: 'Release coordinator',
  kind: 'agent',
  start: 0,
  end: 12000,
  children: [
    {
      id: 'plan',
      name: 'Plan release',
      kind: 'llm',
      start: 0,
      end: 1800,
      tokens: 1800,
      cost: 0.03,
      model: 'Planner',
    },
    {
      id: 'research',
      name: 'Researcher',
      kind: 'agent',
      start: 1900,
      end: 5900,
      children: [
        {
          id: 'sources',
          name: 'Read sources',
          kind: 'tool',
          start: 2000,
          end: 3300,
          tool: 'Documents',
          detail: 'Review the release checklist',
        },
        {
          id: 'compare',
          name: 'Compare changes',
          kind: 'llm',
          start: 3400,
          end: 5800,
          tokens: 6200,
          cost: 0.12,
        },
      ],
    },
    {
      id: 'build',
      name: 'Builder',
      kind: 'agent',
      start: 6000,
      end: 10400,
      children: [
        {
          id: 'draft',
          name: 'Write patch',
          kind: 'llm',
          start: 6100,
          end: 7800,
          tokens: 4200,
          cost: 0.08,
        },
        {
          id: 'test',
          name: 'Run tests',
          kind: 'tool',
          start: 7900,
          end: 10300,
          status: 'failed',
          tool: 'Test runner',
          detail: 'A test failed; review before retrying',
        },
      ],
    },
    {
      id: 'review',
      name: 'Review report',
      kind: 'llm',
      start: 10500,
      end: 12000,
      tokens: 2100,
      cost: 0.04,
    },
  ],
};
export default function AgentFlameGraphExample() {
  const [metric, setMetric] = useState<FlameMetric>('time');
  const [zoom, setZoom] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [message, setMessage] = useState('Inspect a block or change the metric.');
  return (
    <div style={{ width: '100%', maxWidth: 900 }}>
      <AgentFlameGraph
        root={run}
        now={12000}
        title="Release run"
        metric={metric}
        onMetricChange={setMetric}
        zoomId={zoom}
        onZoomChange={(id, node) => {
          setZoom(id);
          setMessage(`Viewing ${node.name}`);
        }}
        query={query}
        onQueryChange={setQuery}
        onRetry={(node) => setMessage(`Retry requested: ${node.name}`)}
      />
      <p role="status">{message}</p>
      <button
        type="button"
        onClick={() => {
          setMetric('time');
          setZoom(null);
          setQuery('');
          setMessage('View reset.');
        }}
      >
        Reset view
      </button>
    </div>
  );
}
