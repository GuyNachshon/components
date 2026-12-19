import { useState } from 'react';
import {
  AgentLoop,
  type LoopStep,
  type LoopConnection,
  type LoopArtifact,
  type LoopSelection,
} from '@guynachshon/components/AgentLoop';
const initialSteps: LoopStep[] = [
  {
    id: 'plan',
    label: 'Plan',
    status: 'done',
    summary: 'Defined the release checklist',
    time: 12000,
    tokens: 1200,
    model: 'Planner',
    tools: [{ name: 'Notes' }],
  },
  {
    id: 'build',
    label: 'Build',
    status: 'running',
    summary: 'Applying review feedback',
    time: 38000,
    tokens: 3400,
    progress: 0.65,
    model: 'Builder',
    tools: [{ name: 'Editor' }, { name: 'Terminal' }],
  },
  {
    id: 'test',
    label: 'Test',
    status: 'failed',
    summary: 'One layout check needs a fix',
    time: 16000,
    tokens: 800,
    model: 'Reviewer',
    tools: [{ name: 'Browser' }],
  },
  {
    id: 'ship',
    label: 'Ship',
    status: 'queued',
    summary: 'Waiting for the checks',
    model: 'Release',
  },
];
const initialLoops: LoopConnection[] = [
  {
    from: 'test',
    to: 'build',
    count: 1,
    label: 'Fix layout',
    reasons: ['The narrow layout clipped the navigation.'],
  },
];
const initialArtifacts: LoopArtifact[] = [
  {
    id: 'tests',
    title: 'Layout checks',
    step: 'test',
    kind: 'log',
    status: 'fail',
    lines: [
      'PASS desktop layout',
      'FAIL narrow navigation',
      'Expected all controls to remain visible.',
    ],
  },
  {
    id: 'notes',
    title: 'Release notes',
    step: 'plan',
    kind: 'log',
    status: 'pass',
    lines: [
      'Prepared release checklist',
      'Reviewed configuration changes',
      'Ready for implementation',
    ],
  },
];
export default function Example() {
  const [steps, setSteps] = useState(initialSteps);
  const [artifacts, setArtifacts] = useState(initialArtifacts);
  const [selection, setSelection] = useState('Select a step, loop or artifact.');
  const describe = (value: LoopSelection) =>
    setSelection(
      !value
        ? 'Selection cleared'
        : 'step' in value
          ? `Step: ${value.step.label}`
          : 'loop' in value
            ? `Loop: ${value.loop.label}`
            : `Artifact: ${value.artifact.title}`,
    );
  return (
    <div style={{ width: '100%', maxWidth: 1080, display: 'grid', gap: 16 }}>
      <AgentLoop
        title="Release loop"
        subtitle="Preview app"
        steps={steps}
        loops={initialLoops}
        artifacts={artifacts}
        onSelect={describe}
      />
      <div style={{ display: 'flex', gap: 12 }}>
        <button
          type="button"
          onClick={() => {
            setSteps((current) =>
              current.map((step) => ({ ...step, status: 'done', progress: 1 })),
            );
            setArtifacts((current) => current.map((artifact) => ({ ...artifact, status: 'pass' })));
          }}
        >
          Mark checks complete
        </button>
        <button
          type="button"
          onClick={() => {
            setSteps(initialSteps);
            setArtifacts(initialArtifacts);
            setSelection('Select a step, loop or artifact.');
          }}
        >
          Reset loop
        </button>
      </div>
      <output aria-live="polite">{selection}</output>
    </div>
  );
}
