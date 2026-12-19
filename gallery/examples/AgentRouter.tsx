import { useState } from 'react';
import {
  AgentRouter,
  type RouterAgent,
  type RouterRequest,
} from '@guynachshon/components/AgentRouter';
const agents: RouterAgent[] = [
  {
    id: 'research',
    name: 'Research',
    model: 'Search model',
    status: 'idle',
    activity: 'Find sources and evidence',
    queue: 1,
  },
  {
    id: 'writer:team',
    name: 'Writer',
    model: 'Writing model',
    status: 'active',
    activity: 'Prepare drafts for review',
    queue: 1,
  },
  {
    id: 'reviewer',
    name: 'Review lead',
    human: true,
    status: 'idle',
    activity: 'Review unusual requests',
  },
];
const initial: RouterRequest[] = [
  {
    id: 'incoming',
    title: 'Prepare a launch summary',
    from: 'Product team',
    channel: 'chat',
    preview: 'Summarize the latest release notes.',
    status: 'routing',
    confidence: 0.86,
    scores: { research: 0.55, 'writer:team': 0.86, reviewer: 0.1 },
    reason: 'A writing task with supplied notes.',
  },
  {
    id: 'sources',
    title: 'Find supporting sources',
    from: 'Documentation team',
    channel: 'ticket',
    status: 'routed',
    to: 'research',
    confidence: 0.92,
    scores: { research: 0.92, 'writer:team': 0.3 },
    tags: ['Research'],
  },
  {
    id: 'draft',
    title: 'Update the guide',
    from: 'Content team',
    channel: 'email',
    status: 'routed',
    to: 'writer:team',
    confidence: 0.9,
    tags: ['Documentation'],
  },
];
export default function Example() {
  const [requests, setRequests] = useState(initial);
  const [event, setEvent] = useState('Select a request to inspect its routing scores.');
  const [layout, setLayout] = useState<'lanes' | 'columns'>('lanes');
  return (
    <div style={{ width: '100%', maxWidth: 960 }}>
      <AgentRouter
        router={{
          id: 'router',
          name: 'Router',
          activity: 'Match requests with the right teammate',
        }}
        agents={agents}
        requests={requests}
        title="Team inbox"
        layout={layout}
        onSelect={(r) => setEvent(`Selected: ${r.title}`)}
        onReroute={(r, to) => {
          setRequests((all) =>
            all.map((item) =>
              item.id === r.id
                ? { ...item, to, status: to === 'reviewer' ? 'escalated' : 'routed' }
                : item,
            ),
          );
          setEvent(`Routed: ${r.title}`);
        }}
      />
      <div style={{ display: 'flex', gap: 8, marginTop: 24 }}>
        <button
          onClick={() =>
            setRequests((all) =>
              all.map((r) =>
                r.id === 'incoming' ? { ...r, status: 'routed', to: 'writer:team' } : r,
              ),
            )
          }
        >
          Route incoming
        </button>
        <button onClick={() => setLayout((l) => (l === 'lanes' ? 'columns' : 'lanes'))}>
          Switch layout
        </button>
        <button
          onClick={() => {
            setRequests(initial);
            setEvent('Reset');
          }}
        >
          Reset
        </button>
      </div>
      <p role="status">{event}</p>
    </div>
  );
}
