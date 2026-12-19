import { useState } from 'react';
import { StatCard } from '@guynachshon/components/StatCard';
export default function Example() {
  const [opened, setOpened] = useState(false);
  return (
    <div style={{ width: '100%', maxWidth: 440 }}>
      <StatCard
        label="Completed reviews"
        value={128}
        change={18}
        changeLabel="vs. previous week"
        onClick={() => setOpened(true)}
        footer="Project workspace"
      />
      <output aria-live="polite">
        {opened ? 'Review report requested' : 'Select the metric to open its report'}
      </output>
    </div>
  );
}
