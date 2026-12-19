import { useState } from 'react';
import { FanOutGrid, type FanOutTask } from '@guynachshon/components/FanOutGrid';
const initial: FanOutTask[] = Array.from({ length: 120 }, (_, i) => ({
  id: `task-${i}`,
  label: `Document ${i + 1}`,
  status: i === 5 ? 'failed' : i < 80 ? 'done' : i < 96 ? 'running' : 'queued',
  worker: `Worker ${(i % 8) + 1}`,
  start: i < 96 ? i * 50 : undefined,
  end: i < 80 ? i * 50 + 800 : undefined,
  cost: i < 80 ? 0.002 : 0,
  error: i === 5 ? 'Document could not be read' : undefined,
  result: i < 80 ? 'Text extracted' : undefined,
}));
export default function Example() {
  const [tasks, setTasks] = useState(initial);
  const [event, setEvent] = useState('Select a task to inspect it.');
  return (
    <div style={{ width: '100%', maxWidth: 800 }}>
      <FanOutGrid
        tasks={tasks}
        job="Extract document text"
        workers={8}
        now={6000}
        onSelect={(task) => setEvent(task ? `Selected ${task.label}` : 'Selection cleared')}
        onRetry={(ids) => {
          setTasks((tasks) =>
            tasks.map((task) =>
              ids.includes(task.id)
                ? { ...task, status: 'retrying', start: 6000, end: undefined, attempts: 2 }
                : task,
            ),
          );
          setEvent(`Retry requested for ${ids.length} task`);
        }}
      />
      <p role="status" style={{ fontSize: 12, color: '#737373', marginTop: 16 }}>
        {event}
      </p>
    </div>
  );
}
