import { useState } from 'react';
import { TaintFlow } from '@guynachshon/components/TaintFlow';
export default function Example() {
  const [blocked, setBlocked] = useState(true);
  return (
    <div style={{ width: '100%', maxWidth: 900 }}>
      <TaintFlow
        title="Document provenance"
        participants={[
          { id: 'file', name: 'External document', kind: 'tool', untrusted: true },
          { id: 'reader', name: 'Reader' },
          { id: 'report', name: 'Report agent' },
        ]}
        messages={[
          {
            id: 'read',
            from: 'file',
            to: 'reader',
            label: 'Document received',
            detail: 'Externally supplied text',
            tainted: true,
          },
          {
            id: 'summary',
            from: 'reader',
            to: 'report',
            label: 'Summary handoff',
            blocked: blocked ? 'Requires source validation' : undefined,
          },
        ]}
        running={false}
      />
      <button onClick={() => setBlocked((b) => !b)}>
        {blocked ? 'Show recorded allowed handoff' : 'Show recorded block'}
      </button>
    </div>
  );
}
