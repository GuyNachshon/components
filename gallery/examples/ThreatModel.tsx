import { useState } from 'react';
import { ThreatModel } from '@guynachshon/components/ThreatModel';
export default function Example() {
  const [resolved, setResolved] = useState<string[]>([]);
  return (
    <>
      <ThreatModel
        name="Project assistant"
        nodes={[
          { id: 'agent', name: 'Assistant', kind: 'agent', col: 0, row: 0 },
          { id: 'docs', name: 'Documents', kind: 'store', col: 1, row: 0 },
        ]}
        boundaries={[{ id: 'workspace', label: 'Workspace', nodes: ['agent', 'docs'] }]}
        flows={[
          {
            id: 'read',
            from: 'agent',
            to: 'docs',
            label: 'Read documents',
            data: 'internal',
            encrypted: true,
            risk: {
              level: 'medium',
              title: 'Review document access scope',
              fix: 'Limit access to the selected project folder.',
            },
          },
        ]}
        resolved={resolved}
        onResolve={(id) => setResolved((ids) => [...ids, id])}
      />
      <output aria-label="Resolved flow IDs">{resolved.join(',')}</output>
    </>
  );
}
