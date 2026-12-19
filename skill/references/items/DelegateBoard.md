# DelegateBoard

A board where tasks are dragged or keyboard-assigned to agents, showing agent queues, estimated wait and cost, and a manual or auto mode.

- Group: Agents
- Import: `import { DelegateBoard } from "@guynachshon/components/DelegateBoard";`
- Copy the source: `npx github:GuyNachshon/components add DelegateBoard`
- Source: `src/DelegateBoard.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| agents * | `DelegateBoardAgent[]` |  |  |
| tasks * | `DelegateBoardTask[]` |  |  |
| onAssign * | `(taskId:string,agentId:string\|null)=>void` |  |  |
| now * | `number` |  |  |
| mode | `'manual'\|'auto'` |  |  |
| defaultMode | `'manual'\|'auto'` |  |  |
| onModeChange | `(mode:'manual'\|'auto')=>void` |  |  |
| suggestion | `{taskId:string;agentId:string}` |  |  |
| formatCost | `(cost:number)=>string` |  |  |
| title | `string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { DelegateBoard, type DelegateBoardTask } from '@guynachshon/components/DelegateBoard';
export default function Example() {
  const [tasks, setTasks] = useState<DelegateBoardTask[]>([
    { id: 'research', title: 'Research sources', estimate: 8 },
    { id: 'draft', title: 'Draft release notes', estimate: 12 },
    { id: 'review', title: 'Review the brief', estimate: 4, agentId: 'reviewer' },
  ]);
  const [last, setLast] = useState('');
  return (
    <div style={{ width: '100%' }}>
      <DelegateBoard
        agents={[
          { id: 'writer', name: 'Writer', model: 'Writing assistant', rate: 0.03 },
          { id: 'reviewer', name: 'Reviewer', model: 'Review assistant', rate: 0.02, current: 3 },
        ]}
        tasks={tasks}
        now={Date.UTC(2026, 11, 19, 9)}
        onAssign={(taskId, agentId) => {
          setTasks(tasks.map((task) => (task.id === taskId ? { ...task, agentId } : task)));
          setLast(JSON.stringify({ taskId, agentId }));
        }}
      />
      <output aria-label="Board assignment">{last}</output>
    </div>
  );
}
```
