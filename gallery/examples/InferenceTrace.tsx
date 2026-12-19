import { useState } from 'react';
import { InferenceTrace } from '@guynachshon/components/InferenceTrace';
export default function Example() {
  const [done, setDone] = useState(false);
  return (
    <>
      <InferenceTrace
        model={{ name: 'Local model', detail: 'Recorded inference' }}
        now={1500}
        span={2000}
        firstToken={350}
        tokens={120}
        speed={80}
        steps={[
          { id: 'load', label: 'Load', kind: 'load', start: 0, end: 150 },
          { id: 'prefill', label: 'Prefill', kind: 'prefill', start: 150, end: 350 },
          {
            id: 'decode',
            label: 'Decode',
            kind: 'decode',
            start: 350,
            ...(done ? { end: 1500 } : {}),
          },
        ]}
      />
      <button onClick={() => setDone(true)}>Record completion</button>
    </>
  );
}
