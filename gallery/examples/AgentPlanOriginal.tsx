import { useState } from 'react';
import { AgentPlanOriginal } from '@guynachshon/components/AgentPlanOriginal';
import type {
  AgentPlanOriginalStep,
  AgentPlanOriginalProps,
} from '@guynachshon/components/AgentPlanOriginal';
const initial: AgentPlanOriginalStep[] = [
  {
    id: 'brief',
    title: 'Read the project brief',
    detail: 'Collect goals and constraints',
    tool: 'files',
  },
  { id: 'research', title: 'Find supporting sources', tool: 'search' },
  { id: 'draft', title: 'Prepare the launch outline', tool: 'documents' },
];
export default function AgentPlanOriginalExample() {
  const [steps, setSteps] = useState(initial),
    [status, setStatus] = useState<AgentPlanOriginalProps['status']>('draft'),
    [message, setMessage] = useState('Edit the steps before starting.');
  return (
    <div style={{ width: '100%' }}>
      <AgentPlanOriginal
        title="Prepare a launch brief"
        steps={steps}
        status={status}
        estimate="2–4 min"
        onChange={(value) => {
          setSteps(value);
          setMessage(`Plan updated: ${value.length} steps`);
        }}
        onRun={(value) => {
          setStatus('running');
          setSteps(
            value.map((step, index) => ({ ...step, status: index === 0 ? 'active' : 'pending' })),
          );
          setMessage(`Run requested: ${value.map((step) => step.id).join(', ')}`);
        }}
        onCancel={() => {
          setStatus('draft');
          setSteps((items) => items.map((step) => ({ ...step, status: 'pending' })));
          setMessage('Run cancelled');
        }}
        onRetry={(id) => {
          setSteps((items) =>
            items.map((step) =>
              step.id === id ? { ...step, status: 'active', error: undefined } : step,
            ),
          );
          setMessage(`Retry requested: ${id}`);
        }}
      />
      <p role="status">{message}</p>
    </div>
  );
}
