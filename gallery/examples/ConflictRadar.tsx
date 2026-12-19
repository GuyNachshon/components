import { useState } from 'react';
import { ConflictRadar } from '@guynachshon/components/ConflictRadar';
export default function Example() {
  const [resolved, setResolved] = useState<Record<string, string>>({}),
    [message, setMessage] = useState('Choose a change to keep');
  return (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <ConflictRadar
        agents={[
          { id: 'writer', name: 'Writer', status: 'done' },
          { id: 'reviewer', name: 'Reviewer', status: 'done' },
        ]}
        files={[
          {
            path: 'docs/guide.md',
            edits: [
              { agentId: 'writer', lines: [10, 24] },
              { agentId: 'reviewer', lines: [18, 30] },
            ],
          },
        ]}
        resolved={resolved}
        onResolve={(path, id) => {
          setResolved((r) => ({ ...r, [path]: id }));
          setMessage(`Kept ${id}`);
        }}
        onMerge={() => setMessage('Merge requested')}
      />
      <output>{message}</output>
    </div>
  );
}
