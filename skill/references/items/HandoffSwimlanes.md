# HandoffSwimlanes

Swimlanes of tasks assigned to agents or people over time, showing handoffs between lanes, with task selection and approve or reject actions.

- Group: Agents
- Import: `import { HandoffSwimlanes } from "@guynachshon/components/HandoffSwimlanes";`
- Copy the source: `npx github:GuyNachshon/components add HandoffSwimlanes`
- Source: `src/HandoffSwimlanes.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| lanes * | `HandoffSwimlane[]` |  |  |
| tasks * | `HandoffSwimlaneTask[]` |  |  |
| title | `string` |  |  |
| onSelect | `(task:HandoffSwimlaneTask\|null)=>void` |  |  |
| onApprove | `(task:HandoffSwimlaneTask)=>void` |  |  |
| onReject | `(task:HandoffSwimlaneTask)=>void` |  |  |
| laneHeight | `number` |  |  |
| fitHeight | `number` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import {
  HandoffSwimlanes,
  type HandoffSwimlaneTask,
} from '@guynachshon/components/HandoffSwimlanes';
export default function Example() {
  const [tasks, setTasks] = useState<HandoffSwimlaneTask[]>([
    { id: 'start', lane: 'writer', title: 'Request', kind: 'start', status: 'done' },
    { id: 'draft', lane: 'writer', title: 'Draft response', status: 'done', duration: '12s' },
    {
      id: 'review',
      lane: 'human',
      title: 'Review draft',
      kind: 'gate',
      status: 'waiting',
      detail: 'Check the draft before publishing.',
    },
    { id: 'publish', lane: 'writer', title: 'Publish', status: 'queued' },
  ]);
  const [action, setAction] = useState('');
  return (
    <div style={{ width: '100%' }}>
      <HandoffSwimlanes
        lanes={[
          { id: 'writer', name: 'Writer', role: 'Drafting agent' },
          { id: 'human', name: 'Reviewer', kind: 'person', role: 'Project lead' },
        ]}
        tasks={tasks}
        onApprove={(task) => {
          setTasks(tasks.map((t) => (t.id === task.id ? { ...t, status: 'done' } : t)));
          setAction(`Approved ${task.id}`);
        }}
        onReject={(task) => {
          setTasks(tasks.map((t) => (t.id === task.id ? { ...t, status: 'failed' } : t)));
          setAction(`Rejected ${task.id}`);
        }}
      />
      <output aria-label="Swimlane action">{action}</output>
    </div>
  );
}
```
