import { useState } from 'react';
import { FallbackChain, type FallbackAttempt } from '@guynachshon/components/FallbackChain';
export default function Example() {
  const [attempts, setAttempts] = useState<FallbackAttempt[]>([
    { model: 'Primary model', status: 'failed', duration: 1200, reason: 'Request timed out' },
    { model: 'Backup model', status: 'failed', duration: 800, reason: 'Unavailable' },
  ]);
  return (
    <div style={{ width: '100%', maxWidth: 900 }}>
      <FallbackChain
        attempts={attempts}
        route="Draft summary"
        onRetry={() =>
          setAttempts([
            {
              model: 'Primary model',
              status: 'failed',
              duration: 1200,
              reason: 'Request timed out',
            },
            { model: 'Backup model', status: 'trying', startedAt: 0 },
          ])
        }
        now={2000}
      />
      <button
        onClick={() =>
          setAttempts((a) =>
            a.map((x, i) =>
              i === 1 ? { ...x, status: 'answered', duration: 900, cost: 0.02 } : x,
            ),
          )
        }
      >
        Receive answer
      </button>
    </div>
  );
}
