import { useState } from 'react';
import { CaseModel, type CaseModelCase } from '@guynachshon/components/CaseModel';
const initial: CaseModelCase[] = [
  {
    id: 'launch',
    name: 'Launch brief',
    stages: [
      { id: 'prepare', label: 'Prepare' },
      { id: 'review', label: 'Review' },
    ],
    items: [{ id: 'brief', label: 'Project brief', at: 0 }],
    tasks: [
      {
        id: 'draft',
        stage: 'prepare',
        label: 'Draft copy',
        kind: 'agent',
        by: 'Writer',
        entry: ['brief'],
        startedAt: 0,
        completedAt: 4000,
      },
      {
        id: 'approval',
        stage: 'review',
        label: 'Approve draft',
        kind: 'person',
        by: 'Project lead',
        entry: ['draft'],
        startedAt: 5000,
      },
      {
        id: 'extra',
        stage: 'review',
        label: 'Extra review',
        kind: 'agent',
        by: 'Reviewer',
        optional: true,
        entry: ['draft'],
      },
    ],
    milestones: [{ id: 'ready', stage: 'review', label: 'Ready to publish', entry: ['approval'] }],
  },
  {
    id: 'research',
    name: 'Research brief',
    stages: [{ id: 'read', label: 'Research' }],
    tasks: [
      {
        id: 'sources',
        stage: 'read',
        label: 'Collect sources',
        kind: 'agent',
        by: 'Researcher',
        startedAt: 0,
      },
    ],
  },
];
export default function Example() {
  const [cases, setCases] = useState(initial),
    [caseId, setCase] = useState('launch'),
    [paused, setPaused] = useState(false),
    [message, setMessage] = useState('No action yet');
  return (
    <>
      <CaseModel
        cases={cases}
        caseId={caseId}
        elapsed={7000}
        paused={paused}
        onCaseChange={(id) => {
          setCase(id);
          setMessage(`Case: ${id}`);
        }}
        onPausedChange={(value) => {
          setPaused(value);
          setMessage(value ? 'Paused' : 'Resumed');
        }}
        onRestart={() => {
          setCases(initial);
          setMessage('Reset requested');
        }}
        onApprove={(id) => {
          setCases((items) =>
            items.map((item) => ({
              ...item,
              tasks: item.tasks.map((task) =>
                task.id === id ? { ...task, completedAt: 7000 } : task,
              ),
            })),
          );
          setMessage(`Approved: ${id}`);
        }}
        onPlan={(id) => {
          setCases((items) =>
            items.map((item) => ({
              ...item,
              planned: [...(item.planned ?? []), id],
              tasks: item.tasks.map((task) =>
                task.id === id ? { ...task, startedAt: 7000 } : task,
              ),
            })),
          );
          setMessage(`Planned: ${id}`);
        }}
      />
      <p role="status">{message}</p>
    </>
  );
}
