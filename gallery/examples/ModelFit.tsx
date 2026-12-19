import { useState } from 'react';
import { ModelFit } from '@guynachshon/components/ModelFit';
export default function Example() {
  const [q, setQ] = useState('q4');
  return (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <ModelFit
        machine={{ name: 'Local workstation', total: 32, free: 24 }}
        models={[
          { id: 'small', name: 'Small model', params: 8, sizes: { q4: 5, q8: 9 } },
          { id: 'large', name: 'Large model', params: 32, sizes: { q4: 19, q8: 35 } },
        ]}
        quant={q}
        onQuantChange={setQ}
      />
      <output>Selected {q}</output>
    </div>
  );
}
