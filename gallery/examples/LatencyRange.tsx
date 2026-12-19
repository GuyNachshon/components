import { useState } from 'react';
import { LatencyRange } from '@guynachshon/components/LatencyRange';
const points = [
  { label: '09', p50: 620, p95: 1420, runs: 180 },
  { label: '10', p50: 710, p95: 1850, runs: 220 },
  { label: '11', p50: 900, p95: 2120, runs: 320 },
  { label: '12', p50: 810, p95: 1950, runs: 280 },
  { label: '13', p50: 1100, p95: 2810, runs: 430 },
  { label: '14', p50: 780, p95: 1840, runs: 260 },
];
export default function Example() {
  const [event, setEvent] = useState('Inspect an hour to see its latency range.');
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <LatencyRange
        points={points}
        target={2500}
        title="Support agent latency"
        actionLabel="View runs"
        onAction={() => setEvent('Runs opened')}
      />
      <p role="status" style={{ fontSize: 12, color: '#737373', marginTop: 16 }}>
        {event}
      </p>
    </div>
  );
}
