import { useState } from 'react';
import { AgentRecap, type RecapEvent } from '@guynachshon/components/AgentRecap';
const since = Date.UTC(2026, 11, 19, 8),
  until = since + 3600000;
const events: RecapEvent[] = [
  {
    id: 'docs',
    at: since + 300000,
    kind: 'done',
    title: 'Updated the guide',
    detail: 'Configuration examples',
    count: 3,
  },
  {
    id: 'checks',
    at: since + 900000,
    kind: 'done',
    title: 'Completed layout checks',
    detail: 'Desktop and mobile',
    count: 12,
  },
  {
    id: 'review',
    at: since + 1800000,
    kind: 'needs',
    title: 'Review release notes',
    detail: 'Draft ready for approval',
    action: 'Approve',
    doneLabel: 'Approved',
  },
  {
    id: 'publish',
    at: since + 2700000,
    kind: 'failed',
    title: 'Publish the preview',
    detail: 'Hosting service was unavailable',
  },
];
export default function Example() {
  const [key, setKey] = useState(0);
  const [action, setAction] = useState('Review the recorded activity.');
  return (
    <div style={{ width: '100%', maxWidth: 920, display: 'grid', gap: 16 }}>
      <AgentRecap
        key={key}
        events={events}
        since={since}
        until={until}
        locale="en-US"
        onAction={async (event, kind) => {
          setAction(`${kind === 'review' ? 'Reviewing' : 'Completed'}: ${event.title}`);
        }}
        onUndo={(event) => setAction(`Undo requested: ${event.title}`)}
        onRedo={(event) => setAction(`Redo requested: ${event.title}`)}
      />
      <button
        type="button"
        onClick={() => {
          setKey((value) => value + 1);
          setAction('Review the recorded activity.');
        }}
      >
        Reset recap
      </button>
      <output aria-live="polite">{action}</output>
    </div>
  );
}
