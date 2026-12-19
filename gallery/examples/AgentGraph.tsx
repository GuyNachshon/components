import { useState } from 'react';
import { AgentGraph } from '@guynachshon/components/AgentGraph';
import type { AgentGraphNode, AgentGraphCall } from '@guynachshon/components/AgentGraph';
const nodes: AgentGraphNode[] = [
  {
    id: 'lead',
    name: 'Coordinator',
    short: 'Lead',
    kind: 'agent',
    lead: true,
    status: 'working',
    detail: 'Planning the report',
    cost: 0.24,
  },
  {
    id: 'research',
    name: 'Researcher',
    short: 'Scout',
    kind: 'agent',
    status: 'working',
    doing: 'Verifying source material',
    cost: 0.13,
  },
  {
    id: 'writer',
    name: 'Writer',
    kind: 'agent',
    status: 'waiting',
    doing: 'Approve the proposed outline',
    cost: 0.09,
  },
  { id: 'search', name: 'Search', kind: 'tool', detail: 'Find relevant sources' },
  { id: 'files', name: 'Files', kind: 'tool', detail: 'Read the project documents' },
  { id: 'user', name: 'You', kind: 'user' },
];
const edges: [string, string][] = [
  ['lead', 'research'],
  ['lead', 'writer'],
  ['research', 'search'],
  ['research', 'files'],
  ['writer', 'files'],
  ['writer', 'user'],
];
export default function AgentGraphExample() {
  const [now, setNow] = useState(100000),
    [calls, setCalls] = useState<AgentGraphCall[]>([
      {
        id: 'first',
        from: 'research',
        to: 'search',
        at: 98000,
        status: 'ok',
        label: 'Find sources',
        ms: 240,
      },
    ]),
    [selected, setSelected] = useState('None'),
    [motion, setMotion] = useState(true);
  return (
    <div style={{ width: '100%' }}>
      <AgentGraph
        nodes={nodes}
        calls={calls}
        edges={edges}
        now={now}
        motion={motion}
        title="Launch crew"
        onSelect={(node) => setSelected(node?.name ?? 'None')}
      />
      <p role="status">Selected: {selected}</p>
      <button
        onClick={() => {
          const next = now + 1000;
          setNow(next);
          setCalls((items) => [
            ...items,
            {
              id: `call-${items.length}`,
              from: 'writer',
              to: 'user',
              at: next,
              status: 'pending',
              label: 'Review the outline',
            },
          ]);
        }}
      >
        Request outline review
      </button>
      <label>
        <input
          type="checkbox"
          checked={motion}
          onChange={(event) => setMotion(event.target.checked)}
        />
        Motion
      </label>
    </div>
  );
}
