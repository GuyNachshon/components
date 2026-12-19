import { useState } from 'react';
import {
  WorkflowRunTimeline,
  type WorkflowTimelineRun,
} from '@guynachshon/components/WorkflowRunTimeline';
const start = Date.UTC(2026, 11, 14),
  hour = 3600000;
const runs: WorkflowTimelineRun[] = [
  {
    id: 'review',
    label: '#104',
    subject: 'Project review',
    phases: [
      {
        id: 'draft',
        kind: 'agent',
        title: 'Draft',
        start: start + hour,
        end: start + hour * 3,
        status: 'done',
      },
      {
        id: 'approval',
        kind: 'approval',
        title: 'Approval',
        start: start + hour * 3,
        end: start + hour * 6,
        status: 'done',
        note: 'Reviewed by Alex',
      },
      {
        id: 'send',
        kind: 'action',
        title: 'Sent',
        start: start + hour * 6,
        end: start + hour * 8,
        status: 'done',
      },
    ],
  },
  {
    id: 'followup',
    label: '#105',
    subject: 'Follow-up',
    phases: [
      {
        id: 'draft',
        kind: 'agent',
        title: 'Draft',
        start: start + hour * 6,
        end: start + hour * 8,
        status: 'done',
      },
      {
        id: 'approval',
        kind: 'approval',
        title: 'Approval',
        start: start + hour * 8,
        status: 'needs-you',
        note: 'Waiting for review',
      },
    ],
  },
];
export default function Example() {
  const [shift, setShift] = useState(0);
  const [opened, setOpened] = useState('');
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <WorkflowRunTimeline
        runs={runs}
        from={start + shift * hour * 12}
        to={start + (shift + 1) * hour * 12}
        now={start + hour * 10}
        onShift={(direction) => setShift((value) => value + direction)}
        onOpen={setOpened}
      />
      <output aria-live="polite">{opened ? `Opened ${opened}` : `Window ${shift}`}</output>
    </div>
  );
}
