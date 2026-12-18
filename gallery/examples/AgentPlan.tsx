import { usePreviewAppearance } from '../appearance';
import { useState } from 'react';
import { AgentPlan, type AgentPlanStep } from '@guynachshon/components';
export default function Example() {
  const appearance = usePreviewAppearance();
  const [status, setStatus] = useState<'draft' | 'running'>('draft');
  const [steps, setSteps] = useState<AgentPlanStep[]>([
    { id: 'read', title: 'Review the selected documents', status: 'planned', detail: 'Read only the three documents selected for this task.' },
    { id: 'compare', title: 'Compare the findings', status: 'planned', detail: 'Separate supported claims from conflicting evidence.' },
    { id: 'export', title: 'Prepare a summary', status: 'planned', optional: true, included: true },
  ]);
  return <AgentPlan {...appearance} planId="research-v1" title="Research the selected documents" summary="Review the approach before starting. Optional work stays in your control." status={status} steps={steps} onStepToggle={(id, included) => setSteps(current => current.map(step => step.id === id ? { ...step, included } : step))} onStart={() => { setStatus('running'); setSteps(current => current.map((step, index) => index === 0 ? { ...step, status: 'running' } : step)); }} />;
}
