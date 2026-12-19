import { useState } from 'react';
import { ThinkingState } from '@guynachshon/components/ThinkingState';
export default function Example() {
  const [done, setDone] = useState(false);
  return (
    <>
      <ThinkingState
        done={done}
        elapsed={12}
        steps={[
          {
            kind: 'search',
            label: 'Checked documentation',
            activeLabel: 'Checking documentation',
            sources: [{ label: 'React', href: 'https://react.dev' }],
            moreSources: [{ label: 'TypeScript', href: 'https://www.typescriptlang.org' }],
          },
          { label: 'Prepared the project update' },
        ]}
      />
      <button onClick={() => setDone(true)}>Complete recorded work</button>
    </>
  );
}
