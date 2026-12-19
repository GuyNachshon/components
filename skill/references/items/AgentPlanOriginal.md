# AgentPlanOriginal

An editable plan card where you reorder, edit, add and remove an agent's steps and tools, see a time estimate, then run the plan.

- Group: Agents
- Import: `import { AgentPlanOriginal } from "@guynachshon/components/AgentPlanOriginal";`
- Copy the source: `npx github:GuyNachshon/components add AgentPlanOriginal`
- Source: `src/AgentPlanOriginal.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| steps | `AgentPlanOriginalStep[]` |  |  |
| defaultSteps | `AgentPlanOriginalStep[]` |  |  |
| status | `'draft'\|'running'\|'done'` |  |  |
| onChange | `(steps:AgentPlanOriginalStep[])=>void` |  |  |
| onRun | `(steps:AgentPlanOriginalStep[])=>void` |  |  |
| onCancel | `()=>void` |  |  |
| onRetry | `(stepId:string)=>void` |  |  |
| title | `string` |  |  |
| estimate | `string` |  |  |
| startedAt | `number` |  |  |
| duration | `number` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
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
```
