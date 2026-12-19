import { useState } from 'react';
import { ParallelAttempts, type ParallelAttempt } from '@guynachshon/components/ParallelAttempts';
const attempts: ParallelAttempt[] = [
  {
    id: 'concise',
    name: 'Concise draft',
    approach: 'Direct',
    status: 'done',
    score: 88,
    took: 2400,
    cost: 0.012,
    note: 'Ready for review',
  },
  {
    id: 'detailed',
    name: 'Detailed draft',
    approach: 'Examples',
    status: 'done',
    score: 94,
    took: 3600,
    cost: 0.024,
    note: 'Ready for review',
  },
  {
    id: 'alternative',
    name: 'Alternative draft',
    status: 'failed',
    took: 1700,
    cost: 0.003,
    note: 'Source unavailable',
  },
];
export default function Example() {
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <div style={{ width: '100%', maxWidth: 800 }}>
      <ParallelAttempts
        attempts={attempts}
        task="Prepare a project update"
        picked={picked}
        onPick={(attempt) => setPicked(attempt.id)}
      />
      <p role="status" style={{ fontSize: 12, color: '#737373', marginTop: 16 }}>
        {picked ? `Selected ${picked}` : 'Choose a result to use.'}
      </p>
    </div>
  );
}
