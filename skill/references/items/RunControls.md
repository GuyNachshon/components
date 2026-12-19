# RunControls

A control panel for an agent run with a prompt box, chat or act mode, permission level, steer or queue messages, and stop controls.

- Group: Agents
- Import: `import { RunControls } from "@guynachshon/components/RunControls";`
- Copy the source: `npx github:GuyNachshon/components add RunControls`
- Source: `src/RunControls.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| agent | `{id:string;name:string}` |  |  |
| prompt | `string` |  |  |
| answer | `string` |  |  |
| status | `RunControlStatus` |  |  |
| steers | `readonly RunSteer[]` |  |  |
| queue | `readonly RunQueueItem[]` |  |  |
| mode | `RunControlMode` |  |  |
| onModeChange | `(mode:RunControlMode)=>void` |  |  |
| permission | `RunControlPermission` |  |  |
| onPermissionChange | `(permission:RunControlPermission)=>void` |  |  |
| context | `number` |  |  |
| took | `number` |  |  |
| onSend | `(text:string)=>void` |  |  |
| onSteer | `(text:string)=>void` |  |  |
| onQueue | `(text:string)=>void` |  |  |
| onUnqueue | `(id:string)=>void` |  |  |
| onStop | `()=>void` |  |  |
| onResume | `()=>void` |  |  |
| onRetry | `()=>void` |  |  |
| onDismiss | `()=>void` |  |  |
| placeholder | `string` |  |  |
| className | `string` |  |  |
| motion | `boolean` |  |  |
| style | `CSSProperties & Record<`--${string}`,string\|number>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import {
  RunControls,
  type RunControlStatus,
  type RunControlMode,
  type RunControlPermission,
  type RunQueueItem,
  type RunSteer,
} from '@guynachshon/components/RunControls';
export default function Example() {
  const [status, setStatus] = useState<RunControlStatus>('running');
  const [mode, setMode] = useState<RunControlMode>('act');
  const [permission, setPermission] = useState<RunControlPermission>('ask');
  const [prompt, setPrompt] = useState('Prepare the project update');
  const [queue, setQueue] = useState<RunQueueItem[]>([]);
  const [steers, setSteers] = useState<RunSteer[]>([]);
  const answer = 'The project update includes completed milestones and the next review date.';
  return (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <RunControls
        agent={{ id: 'editor', name: 'Editor' }}
        prompt={prompt}
        answer={answer}
        status={status}
        mode={mode}
        onModeChange={setMode}
        permission={permission}
        onPermissionChange={setPermission}
        queue={queue}
        steers={steers}
        context={0.34}
        onSend={(text) => {
          setPrompt(text);
          setStatus('running');
          setSteers([]);
        }}
        onSteer={(text) => setSteers((items) => [...items, { at: answer.length, text }])}
        onQueue={(text) => setQueue((items) => [...items, { id: crypto.randomUUID(), text }])}
        onUnqueue={(id) => setQueue((items) => items.filter((item) => item.id !== id))}
        onStop={() => setStatus('stopped')}
        onResume={() => setStatus('running')}
        onRetry={() => {
          setSteers([]);
          setStatus('running');
        }}
        onDismiss={() => {
          setStatus('idle');
          setPrompt('');
        }}
      />
    </div>
  );
}
```
