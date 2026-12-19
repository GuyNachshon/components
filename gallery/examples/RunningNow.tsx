import { useState } from 'react';
import { RunningNow, type RunningNowTask } from '@guynachshon/components/RunningNow';
export default function Example() {
  const [tasks, setTasks] = useState<RunningNowTask[]>([
    {
      id: 'research',
      title: 'Research project',
      state: 'running',
      done: 2,
      total: 4,
      step: 'Reviewing sources',
    },
    {
      id: 'draft',
      title: 'Project draft',
      state: 'needs-you',
      done: 3,
      total: 4,
      step: 'Review the draft',
    },
  ]);
  const [opened, setOpened] = useState('');
  const state = (id: string, state: RunningNowTask['state']) =>
    setTasks((t) => t.map((x) => (x.id === id ? { ...x, state } : x)));
  return (
    <div style={{ minHeight: 350, display: 'grid', justifyItems: 'center', alignContent: 'start' }}>
      <RunningNow
        tasks={tasks}
        defaultOpen
        align="start"
        onPause={(id) => state(id, 'paused')}
        onResume={(id) => state(id, 'running')}
        onOpen={setOpened}
        onOpenAll={() => setOpened('all')}
      />
      <output aria-label="Opened task" style={{ marginTop: 280 }}>
        {opened}
      </output>
    </div>
  );
}
