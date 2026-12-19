# AgentSteering

A run view with steps in progress and a guidance box, where you queue notes for later, steer immediately, or pause the agent.

- Group: Agents
- Import: `import { AgentSteering } from "@guynachshon/components/AgentSteering";`
- Copy the source: `npx github:GuyNachshon/components add AgentSteering`
- Source: `src/AgentSteering.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title * | `string` |  |  |
| agent | `string` |  |  |
| steps * | `AgentSteeringStep[]` |  |  |
| queue * | `AgentSteeringNote[]` |  |  |
| status | `'running'\|'paused'\|'done'` |  |  |
| startedAt | `number\|Date` |  |  |
| duration | `number` |  |  |
| onQueue | `(text:string)=>void` |  |  |
| onInterrupt | `(text:string,queuedId?:string)=>void` |  |  |
| onRemove | `(id:string)=>void` |  |  |
| draft | `string` |  |  |
| onDraftChange | `(draft:string)=>void` |  |  |
| onPause | `()=>void` |  |  |
| onResume | `()=>void` |  |  |
| placeholder | `string` |  |  |
| highlight | `string[]` |  |  |
| compose | `boolean` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useRef, useState } from 'react';
import {
  AgentSteering,
  type AgentSteeringNote,
  type AgentSteeringStep,
} from '@guynachshon/components/AgentSteering';
export default function Example() {
  const [status, setStatus] = useState<'running' | 'paused' | 'done'>('running'),
    [draft, setDraft] = useState(''),
    [message, setMessage] = useState('No action yet'),
    next = useRef(0);
  const [queue, setQueue] = useState<AgentSteeringNote[]>([
    { id: 'tone', text: 'Keep the tone concise' },
  ]);
  const [steps, setSteps] = useState<AgentSteeringStep[]>([
    { id: 'read', title: 'Read the project brief', status: 'done', duration: 4200 },
    { id: 'draft', title: 'Draft the launch message', status: 'active' },
    { id: 'review', title: 'Review the final copy', status: 'pending' },
  ]);
  return (
    <>
      <AgentSteering
        title="Prepare a launch message"
        agent="Writing assistant"
        steps={steps}
        queue={queue}
        status={status}
        draft={draft}
        onDraftChange={setDraft}
        onPause={() => {
          setStatus('paused');
          setMessage('Paused');
        }}
        onResume={() => {
          setStatus('running');
          setMessage('Resumed');
        }}
        onQueue={(text) => {
          setQueue((items) => [...items, { id: `note-${++next.current}`, text }]);
          setMessage(`Queued: ${text}`);
        }}
        onRemove={(id) => {
          setQueue((items) => items.filter((item) => item.id !== id));
          setMessage(`Removed: ${id}`);
        }}
        onInterrupt={(text, id) => {
          setQueue((items) => items.filter((item) => item.id !== id));
          setSteps((items) =>
            items.map((item) =>
              item.id === 'draft'
                ? {
                    ...item,
                    notes: [
                      ...(item.notes ?? []),
                      { id: id ?? `note-${++next.current}`, text, picked: 'now' },
                    ],
                  }
                : item,
            ),
          );
          setMessage(`Interrupted: ${text}${id ? ` (${id})` : ''}`);
        }}
      />
      <p role="status">{message}</p>
    </>
  );
}
```
