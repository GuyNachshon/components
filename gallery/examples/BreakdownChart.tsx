import { useState } from 'react';
import { BreakdownChart } from '@guynachshon/components/BreakdownChart';
export default function Example() {
  const [selection, setSelection] = useState('');
  return (
    <>
      <BreakdownChart
        title="Workload"
        records={[
          { status: 'Planned', team: 'Design', hours: 3 },
          { status: 'Planned', team: 'Engineering', hours: 5 },
          { status: 'Done', team: 'Engineering', hours: 2 },
        ]}
        dimensions={[
          { key: 'status', label: 'Status', values: ['Planned', 'Done'] },
          { key: 'team', label: 'Team', values: ['Design', 'Engineering'] },
        ]}
        measures={[
          { key: 'count', label: 'Tasks', unit: 'tasks' },
          { key: 'hours', label: 'Hours', unit: 'hours', field: 'hours' },
        ]}
        onSelectionChange={(value) => setSelection(JSON.stringify(value))}
      />
      <output aria-label="Breakdown selection">{selection}</output>
    </>
  );
}
