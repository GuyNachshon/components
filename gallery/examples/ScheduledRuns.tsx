import { useState } from 'react';
import { ScheduledRuns } from '@guynachshon/components/ScheduledRuns';
const tasks = [
  { id: 'review', title: 'Review documentation', usage: 45, agent: 'Editor' },
  { id: 'checks', title: 'Run compatibility checks', usage: 70, agent: 'Tester' },
];
export default function Example() {
  const [result, setResult] = useState('No placement requested');
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <ScheduledRuns
        title="Upcoming capacity"
        tasks={tasks}
        days={['Monday', 'Tuesday']}
        sessions={['09:00', '14:00']}
        now={{ day: 0, session: 0 }}
        defaultMode="manual"
        onPlace={(task, parts) => setResult(`${task.title}: ${parts.length} placement`)}
        onMove={(p) => setResult(`Moved ${p.task.title}`)}
        onScheduled={(p) => setResult(`Planned ${p.length} placements`)}
      />
      <output>{result}</output>
    </div>
  );
}
