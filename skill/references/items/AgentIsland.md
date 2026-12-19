# AgentIsland

A compact floating pill for a running agent that expands to show the current step, elapsed time and progress, with pause and stop controls.

- Group: Agents
- Import: `import { AgentIsland } from "@guynachshon/components/AgentIsland";`
- Copy the source: `npx github:GuyNachshon/components add AgentIsland`
- Source: `src/AgentIsland.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| steps * | `AgentIslandStep[]` |  |  |
| agent | `{id:string;name:string;color?:string}` |  |  |
| status | `'working'\|'paused'\|'done'\|'idle'` |  |  |
| progress | `number` |  |  |
| elapsed | `number` |  | Caller-supplied elapsed seconds; no simulated clock. |
| summary | `string` |  |  |
| open | `boolean` |  |  |
| defaultOpen | `boolean` |  |  |
| onOpenChange | `(open:boolean)=>void` |  |  |
| onPauseChange | `(paused:boolean)=>void` |  |  |
| onStop | `()=>void` |  |  |
| label | `string` |  |  |
| emptyLabel | `string` |  |  |
| maxVisibleSteps | `number` | `3` |  |
| panelWidth | `number` | `340` |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { AgentIsland } from '@guynachshon/components/AgentIsland';
import type { AgentIslandStep, AgentIslandProps } from '@guynachshon/components/AgentIsland';
const steps: AgentIslandStep[] = [
  { id: 'search', kind: 'search', label: 'Searching the source library', detail: '7 sources' },
  { id: 'read', kind: 'read', label: 'Reading the project brief', detail: '12 pages' },
  { id: 'write', kind: 'write', label: 'Drafting the launch outline' },
];
export default function AgentIslandExample() {
  const [open, setOpen] = useState(false),
    [status, setStatus] = useState<AgentIslandProps['status']>('working'),
    [message, setMessage] = useState('Open the island for controls.');
  return (
    <div style={{ width: '100%' }}>
      <div style={{ minHeight: 220, paddingTop: 20 }}>
        <AgentIsland
          agent={{ id: 'researcher', name: 'Researcher' }}
          steps={status === 'idle' ? [] : steps}
          status={status}
          elapsed={42}
          progress={0.65}
          open={open}
          onOpenChange={(value) => {
            setOpen(value);
            setMessage(value ? 'Details opened' : 'Details closed');
          }}
          onPauseChange={(paused) => {
            setStatus(paused ? 'paused' : 'working');
            setMessage(paused ? 'Agent paused' : 'Agent resumed');
          }}
          onStop={() => {
            setStatus('idle');
            setMessage('Agent stopped');
          }}
        />
      </div>
      <p role="status">{message}</p>
    </div>
  );
}
```
