import { useState } from 'react';
import { CostWaterfall, type CostStep } from '@guynachshon/components/CostWaterfall';
const steps: CostStep[] = [
  {
    id: 'research',
    name: 'Researcher',
    kind: 'agent',
    status: 'done',
    duration: 4200,
    input: 'Gather relevant sources',
    output: 'Sources collected',
    children: [
      {
        id: 'search',
        name: 'Search sources',
        kind: 'tool',
        status: 'done',
        cost: 0.02,
        duration: 1100,
        input: 'Component accessibility',
        output: '6 relevant pages',
      },
      {
        id: 'summarize',
        name: 'Summarize sources',
        kind: 'llm',
        status: 'done',
        cost: 0.14,
        tokensIn: 18000,
        tokensOut: 1200,
        duration: 3100,
        input: 'Summarize the source excerpts',
        output: 'Evidence summary complete',
      },
    ],
  },
  {
    id: 'draft',
    name: 'Write draft',
    kind: 'llm',
    status: 'done',
    cost: 0.28,
    tokensIn: 12000,
    tokensOut: 3200,
    duration: 3600,
    input: 'Write from the research summary',
    output: 'Draft ready for review',
  },
];
export default function Example() {
  const [event, setEvent] = useState('Select a step to inspect it.');
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <CostWaterfall
        steps={steps}
        task="Research and draft"
        onOpenChange={(_, step) => setEvent(step ? `Inspecting ${step.name}` : 'Details closed')}
      />
      <p role="status" style={{ fontSize: 12, color: '#737373', marginTop: 16 }}>
        {event}
      </p>
    </div>
  );
}
