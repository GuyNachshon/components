import { useState } from 'react';
import { ExperimentCard } from '@guynachshon/components/ExperimentCard';
export default function Example() {
  const [winner, setWinner] = useState<string | null>(null);
  const [action, setAction] = useState('');
  return (
    <>
      <ExperimentCard
        title="Signup button copy"
        defaultOpen
        trigger="click"
        status={{ label: 'Running', tone: 'green' }}
        metrics={[
          { id: 'conversion', label: 'Conversion', format: (value) => `${value.toFixed(1)}%` },
          { id: 'bounce', label: 'Bounce', lowerIsBetter: true },
        ]}
        variants={[
          {
            id: 'a',
            key: 'A',
            name: 'Start free trial',
            control: true,
            values: { conversion: 4.2, bounce: 41.3 },
          },
          { id: 'b', key: 'B', name: 'Try it free', values: { conversion: 4.7, bounce: 38.2 } },
        ]}
        winner={winner}
        onWinnerChange={setWinner}
        action={{
          label: (variant) => `Choose ${variant.key}`,
          onClick: (variant) => setAction(variant.id),
        }}
      />
      <output aria-label="Experiment action">{action}</output>
    </>
  );
}
