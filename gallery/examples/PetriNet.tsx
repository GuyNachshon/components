import { useState } from 'react';
import { PetriNet } from '@guynachshon/components/PetriNet';
export default function Example() {
  const [done, setDone] = useState(false);
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <PetriNet
        name="Document review"
        places={[
          { id: 'draft', label: 'Draft available', col: 0, row: 0, tokens: done ? 0 : 1 },
          { id: 'approved', label: 'Approved', col: 2, row: 0, tokens: done ? 1 : 0, kind: 'end' },
        ]}
        transitions={[
          {
            id: 'review',
            label: 'Review document',
            col: 1,
            row: 0,
            inputs: ['draft'],
            outputs: ['approved'],
            person: { name: 'Editor' },
            fired: done ? 1 : 0,
          },
        ]}
        onFire={() => setDone(true)}
      />
      <output>{done ? 'Review completed by caller' : 'Awaiting review'}</output>
      <button onClick={() => setDone(false)}>Reset example</button>
    </div>
  );
}
