import { useState } from 'react';
import { BlockedOnYou, type BlockedSpan } from '@guynachshon/components/BlockedOnYou';
const minute = 60000;
const initial: BlockedSpan[] = [
  {
    id: 'research',
    agent: 'researcher',
    kind: 'work',
    title: 'Gather references',
    start: 0,
    end: 20 * minute,
  },
  {
    id: 'review',
    agent: 'researcher',
    kind: 'wait',
    title: 'Review sources',
    ask: 'Are these sources appropriate for the guide?',
    start: 20 * minute,
  },
  {
    id: 'draft',
    agent: 'writer',
    kind: 'work',
    title: 'Prepare outline',
    start: 0,
    end: 35 * minute,
  },
  {
    id: 'outline',
    agent: 'writer',
    kind: 'wait',
    title: 'Approve outline',
    ask: 'Should I continue with this structure?',
    start: 35 * minute,
  },
];
export default function Example() {
  const [spans, setSpans] = useState(initial);
  const [event, setEvent] = useState('Select a waiting period to answer.');
  return (
    <div style={{ width: '100%', maxWidth: 900 }}>
      <BlockedOnYou
        agents={[
          { id: 'researcher', name: 'Researcher' },
          { id: 'writer', name: 'Writer' },
        ]}
        spans={spans}
        from={0}
        to={90 * minute}
        now={60 * minute}
        formatTime={(t) => `${Math.round(t / minute)}m`}
        onResolve={(span) => {
          setSpans((all) => all.map((s) => (s.id === span.id ? { ...s, end: 60 * minute } : s)));
          setEvent(`Resolved: ${span.title}`);
        }}
      />
      <button style={{ marginTop: 24 }} onClick={() => setSpans(initial)}>
        Reset
      </button>
      <p role="status">{event}</p>
    </div>
  );
}
