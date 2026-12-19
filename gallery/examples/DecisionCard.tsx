import { useState } from 'react';
import { DecisionCard, type DecisionCardDecision } from '@guynachshon/components/DecisionCard';
const initial: DecisionCardDecision[] = [
  {
    id: 'publish',
    kind: 'approval',
    task: 'Launch brief',
    question: 'Publish the reviewed brief?',
    facts: [{ label: 'Audience', value: 'Project team' }],
  },
  {
    id: 'format',
    kind: 'choice',
    task: 'Project update',
    question: 'Which format should we use?',
    options: [
      {
        id: 'short',
        title: 'Short summary',
        recommended: true,
        summary: 'A concise update with the next step.',
      },
      { id: 'full', title: 'Full report', summary: 'Include all source details.' },
    ],
  },
];
export default function Example() {
  const [decisions, setDecisions] = useState(initial),
    [message, setMessage] = useState('No action yet');
  return (
    <>
      <DecisionCard
        decisions={decisions}
        onDecide={(id, answer) => {
          setMessage(`Decision: ${id} ${JSON.stringify(answer)}`);
          setDecisions((items) => items.filter((item) => item.id !== id));
        }}
        onLater={(id) => setMessage(`Later: ${id}`)}
      />
      <p role="status">{message}</p>
    </>
  );
}
