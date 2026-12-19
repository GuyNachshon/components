import { useState } from 'react';
import { TokenFlow } from '@guynachshon/components/TokenFlow';
export default function Example() {
  const [unit, setUnit] = useState<'tokens' | 'cost'>('tokens');
  const [motion, setMotion] = useState(true);
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <TokenFlow
        title="Project review usage"
        sources={[
          { id: 'brief', label: 'Project brief', kind: 'file', file: 'md' },
          { id: 'tools', label: 'Tool results', kind: 'tool' },
        ]}
        models={[{ id: 'writer', label: 'Writing model', price: 3 }]}
        outcomes={[
          { id: 'delivered', label: 'Delivered', tone: 'delivered' },
          { id: 'retry', label: 'Retried', tone: 'retried' },
        ]}
        links={[
          { from: 'brief', to: 'writer', tokens: 12000 },
          { from: 'tools', to: 'writer', tokens: 8000 },
          { from: 'writer', to: 'delivered', tokens: 16000 },
          { from: 'writer', to: 'retry', tokens: 4000 },
        ]}
        unit={unit}
        onUnitChange={setUnit}
        motion={motion}
      />
      <button onClick={() => setMotion((value) => !value)}>
        {motion ? 'Disable motion' : 'Enable motion'}
      </button>
      <output aria-live="polite">Showing {unit}</output>
    </div>
  );
}
