import { useState } from 'react';
import { TrendChart } from '@guynachshon/components/TrendChart';
export default function Example() {
  const [index, setIndex] = useState<number | null>(null);
  const [variant, setVariant] = useState<'line' | 'bar'>('line');
  return (
    <div style={{ width: '100%', maxWidth: 720 }}>
      <TrendChart
        label="Review activity"
        labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
        series={[
          { label: 'This week', values: [12, 18, 16, 24, 28] },
          { label: 'Previous week', values: [10, 12, 18, 16, 20], previous: true },
        ]}
        variant={variant}
        index={index}
        onIndexChange={setIndex}
      />
      <button onClick={() => setVariant((value) => (value === 'line' ? 'bar' : 'line'))}>
        Switch chart
      </button>
      <output aria-live="polite">
        {index === null ? 'Inspect a day' : `Inspecting day ${index + 1}`}
      </output>
    </div>
  );
}
