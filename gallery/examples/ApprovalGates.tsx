import { useState } from 'react';
import { ApprovalGates, type ApprovalGate } from '@guynachshon/components/ApprovalGates';
const initial: ApprovalGate[] = [
  {
    id: 'publish',
    agent: 'Writer',
    kind: 'message',
    action: 'Publish the release summary',
    reason: 'Review the wording before sharing.',
    status: 'open',
    at: 'Now',
    input: 'The updated guide is ready for review.',
    context: ['Prepared the first draft', 'Checked source references'],
    holds: ['Publish summary'],
  },
  {
    id: 'docs',
    agent: 'Editor',
    kind: 'file',
    action: 'Update the guide title',
    reason: 'Confirm the revised heading.',
    status: 'open',
    diff: [
      {
        file: 'guide.md',
        lines: [
          { type: 'del', text: '# Getting started' },
          { type: 'add', text: '# Start your first project' },
        ],
      },
    ],
    files: ['guide.md'],
    holds: ['Build documentation'],
  },
  {
    id: 'search',
    agent: 'Researcher',
    kind: 'tool',
    action: 'Search reference pages',
    status: 'approved',
    at: 'Earlier',
    input: '{"query":"release notes"}',
  },
];
export default function Example() {
  const [gates, setGates] = useState(initial);
  const [event, setEvent] = useState('Review each proposed action.');
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <ApprovalGates
        gates={gates}
        task="Prepare the release guide"
        onDecide={(id, status, input) => {
          setGates((all) =>
            all.map((g) => (g.id === id ? { ...g, status, note: input, at: 'Now' } : g)),
          );
          setEvent(`${id}: ${status}`);
        }}
      />
      <button style={{ marginTop: 24 }} onClick={() => setGates(initial)}>
        Reset
      </button>
      <p role="status">{event}</p>
    </div>
  );
}
