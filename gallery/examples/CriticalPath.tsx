import { useState } from 'react';
import { CriticalPath, type CriticalSpan } from '@guynachshon/components/CriticalPath';
const spans: CriticalSpan[] = [
  { id: 'research', name: 'Research', lane: 'researcher', duration: 4000, start: 0 },
  { id: 'draft', name: 'Draft', lane: 'writer', duration: 6000, deps: ['research'] },
  { id: 'review', name: 'Review', lane: 'researcher', duration: 2000, deps: ['draft'] },
];
const lanes = [
  { id: 'researcher', name: 'Researcher' },
  { id: 'writer', name: 'Writer' },
];
export default function Example() {
  const [event, setEvent] = useState('Adjust a duration to explore the run.');
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <CriticalPath
        lanes={lanes}
        spans={spans}
        title="Review workflow"
        onChange={(change) => setEvent(`What-if duration: ${change.end}ms`)}
      />
      <p role="status" style={{ fontSize: 12, color: '#737373', marginTop: 16 }}>
        {event}
      </p>
    </div>
  );
}
