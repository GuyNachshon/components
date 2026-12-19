import { useState } from 'react';
import { BeliefTrail, type BeliefTrailSource } from '@guynachshon/components/BeliefTrail';
const initial: BeliefTrailSource[] = [
  {
    id: 'notes',
    title: 'Project notes',
    href: 'https://example.com/notes',
    belief: 65,
    note: 'The brief supports a focused rollout.',
  },
  {
    id: 'research',
    title: 'Customer research',
    href: 'https://example.com/research',
    belief: 80,
    note: 'Most interviewees preferred the proposed direction.',
  },
  { id: 'review', title: 'Review findings', href: 'https://example.com/review', belief: null },
];
export default function Example() {
  const [sources, setSources] = useState(initial),
    [message, setMessage] = useState('Waiting for review evidence');
  return (
    <>
      <BeliefTrail
        title="Launch direction"
        question="Does the evidence support the plan?"
        agent={{ id: 'reviewer', name: 'Reviewer', color: '#168bea' }}
        sources={sources}
        prior={50}
        expected={3}
        labels={{ yes: 'Supported', no: 'Unsupported' }}
      />
      <p role="status">{message}</p>
      <button
        onClick={() => {
          setSources((items) =>
            items.map((item) =>
              item.id === 'review'
                ? { ...item, belief: 72, note: 'Review found a small remaining concern.' }
                : item,
            ),
          );
          setMessage('Review evidence received: 72');
        }}
      >
        Apply review evidence
      </button>
      <button
        onClick={() => {
          setSources(initial);
          setMessage('Waiting for review evidence');
        }}
      >
        Reset evidence
      </button>
    </>
  );
}
