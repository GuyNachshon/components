# AgentTrail

A branching step trail of an agent run with expandable substeps and durations, and an inline gate to approve or deny.

- Group: Agents
- Import: `import { AgentTrail } from "@guynachshon/components/AgentTrail";`
- Copy the source: `npx github:GuyNachshon/components add AgentTrail`
- Source: `src/AgentTrail.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| steps * | `AgentTrailStep[]` |  |  |
| title | `string` |  |  |
| agent | `{name:string;logo?:ReactNode}` |  |  |
| expanded | `string[]` |  |  |
| onExpandedChange | `(ids:string[])=>void` |  |  |
| onApprove | `(step:AgentTrailStep)=>void` |  |  |
| onDecline | `(step:AgentTrailStep)=>void` |  |  |
| labels | `AgentTrailLabels` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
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
```
