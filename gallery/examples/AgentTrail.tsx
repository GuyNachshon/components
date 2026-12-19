import { useState } from 'react';
import { AgentTrail, type AgentTrailStep } from '@guynachshon/components/AgentTrail';
const initial: AgentTrailStep[] = [
  { id: 'read', title: 'Read project notes', state: 'done', duration: 2100 },
  {
    id: 'draft',
    title: 'Prepare launch brief',
    state: 'running',
    status: 'Drafting',
    substeps: [
      { id: 'outline', title: 'Outline the message', state: 'done' },
      { id: 'copy', title: 'Write the copy', state: 'running', detail: 'launch-brief.md' },
      { id: 'check', title: 'Check the sources', state: 'pending' },
    ],
  },
  {
    id: 'publish',
    title: 'Publish the brief',
    state: 'waiting',
    gate: true,
    ask: 'Approve publishing the reviewed brief?',
  },
  { id: 'archive', title: 'Archive the run', state: 'pending' },
];
export default function Example() {
  const [steps, setSteps] = useState(initial),
    [expanded, setExpanded] = useState(['draft']),
    [message, setMessage] = useState('No action yet');
  const decide = (step: AgentTrailStep, state: 'done' | 'declined') => {
    setSteps((items) => items.map((item) => (item.id === step.id ? { ...item, state } : item)));
    setMessage(`${state === 'done' ? 'Approved' : 'Declined'}: ${step.id}`);
  };
  return (
    <>
      <AgentTrail
        title="Launch brief"
        agent={{ name: 'Writer' }}
        steps={steps}
        expanded={expanded}
        onExpandedChange={(ids) => {
          setExpanded(ids);
          setMessage(`Expanded: ${ids.join(',') || 'none'}`);
        }}
        onApprove={(step) => decide(step, 'done')}
        onDecline={(step) => decide(step, 'declined')}
      />
      <p role="status">{message}</p>
      <button
        onClick={() => {
          setSteps(initial);
          setExpanded(['draft']);
          setMessage('Reset');
        }}
      >
        Reset trail
      </button>
    </>
  );
}
