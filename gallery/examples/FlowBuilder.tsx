import { useState } from 'react';
import { FlowBuilder, type FlowBuilderStep } from '@guynachshon/components/FlowBuilder';
export default function Example() {
  const [steps, setSteps] = useState<FlowBuilderStep[]>([
    {
      id: 'request',
      kind: 'trigger',
      icon: 'webhook',
      title: 'Request received',
      detail: 'Project intake',
    },
    { id: 'draft', kind: 'agent', title: 'Draft response', detail: 'Writing assistant' },
  ]);
  const [request, setRequest] = useState('');
  return (
    <div style={{ width: '100%' }}>
      <FlowBuilder
        name="Response workflow"
        steps={steps}
        onStepsChange={setSteps}
        templates={[
          { kind: 'action', icon: 'mail', title: 'Send reply', detail: 'Mail service' },
          { kind: 'branch', title: 'Needs review?', paths: ['Yes', 'No'] },
        ]}
        triggers={[{ kind: 'trigger', title: 'Request received', icon: 'webhook' }]}
        onRun={() => setRequest('Run requested')}
      />
      <output aria-label="Flow state">
        {steps.length} steps · {request}
      </output>
    </div>
  );
}
