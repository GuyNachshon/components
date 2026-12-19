import { useState } from 'react';
import { AgentTimeSplit } from '@guynachshon/components/AgentTimeSplit';
export default function Example() {
  const [extra, setExtra] = useState(false),
    [message, setMessage] = useState('Select a segment to inspect its share');
  return (
    <div style={{ maxWidth: 640, width: '100%', display: 'grid', gap: 16 }}>
      <AgentTimeSplit
        title="Release run"
        slices={[
          { id: 'think', label: 'Planning', ms: 24000 },
          { id: 'tools', label: 'Tools', ms: 18000 },
          { id: 'wait', label: 'Waiting', ms: 8000 },
          ...(extra
            ? [
                { id: 'review', label: 'Review', ms: 6000 },
                { id: 'write', label: 'Writing', ms: 4000 },
              ]
            : []),
        ]}
        actionLabel="Inspect run"
        onAction={() => setMessage('Opened release run')}
      />
      <output aria-live="polite">{message}</output>
      <button onClick={() => setExtra((x) => !x)}>Toggle detailed categories</button>
    </div>
  );
}
