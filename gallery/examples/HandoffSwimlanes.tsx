import { useState } from 'react';
import {
  HandoffSwimlanes,
  type HandoffSwimlaneTask,
} from '@guynachshon/components/HandoffSwimlanes';
export default function Example() {
  const [tasks, setTasks] = useState<HandoffSwimlaneTask[]>([
    { id: 'start', lane: 'writer', title: 'Request', kind: 'start', status: 'done' },
    { id: 'draft', lane: 'writer', title: 'Draft response', status: 'done', duration: '12s' },
    {
      id: 'review',
      lane: 'human',
      title: 'Review draft',
      kind: 'gate',
      status: 'waiting',
      detail: 'Check the draft before publishing.',
    },
    { id: 'publish', lane: 'writer', title: 'Publish', status: 'queued' },
  ]);
  const [action, setAction] = useState('');
  return (
    <div style={{ width: '100%' }}>
      <HandoffSwimlanes
        lanes={[
          { id: 'writer', name: 'Writer', role: 'Drafting agent' },
          { id: 'human', name: 'Reviewer', kind: 'person', role: 'Project lead' },
        ]}
        tasks={tasks}
        onApprove={(task) => {
          setTasks(tasks.map((t) => (t.id === task.id ? { ...t, status: 'done' } : t)));
          setAction(`Approved ${task.id}`);
        }}
        onReject={(task) => {
          setTasks(tasks.map((t) => (t.id === task.id ? { ...t, status: 'failed' } : t)));
          setAction(`Rejected ${task.id}`);
        }}
      />
      <output aria-label="Swimlane action">{action}</output>
    </div>
  );
}
