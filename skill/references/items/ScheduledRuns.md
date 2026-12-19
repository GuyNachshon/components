# ScheduledRuns

A weekly capacity planner grid where tasks are split across day and session slots by usage, placed automatically or dragged into place manually.

- Group: Agents
- Import: `import { ScheduledRuns } from "@guynachshon/components/ScheduledRuns";`
- Copy the source: `npx github:GuyNachshon/components add ScheduledRuns`
- Source: `src/ScheduledRuns.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| tasks * | `ScheduledTask[]` |  |  |
| days * | `(string\|{name:string;date?:string\|number})[]` |  |  |
| sessions * | `string[]` |  |  |
| now * | `{day:number;session:number}` |  |  |
| limit | `number` |  |  |
| minPiece | `number` |  |  |
| agents | `{name:string;logo?:ReactNode}[]` |  |  |
| defaultMode | `'auto'\|'manual'` |  |  |
| title | `string` |  |  |
| note | `ReactNode` |  |  |
| onScheduled | `(placements:ScheduledPlacement[])=>void` |  |  |
| onPlace | `(task:ScheduledTask,placements:ScheduledPlacement[])=>void` |  |  |
| onMove | `(placement:ScheduledPlacement,target:{day:number;session:number})=>void` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties&{[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { ScheduledRuns } from '@guynachshon/components/ScheduledRuns';
const tasks = [
  { id: 'review', title: 'Review documentation', usage: 45, agent: 'Editor' },
  { id: 'checks', title: 'Run compatibility checks', usage: 70, agent: 'Tester' },
];
export default function Example() {
  const [result, setResult] = useState('No placement requested');
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <ScheduledRuns
        title="Upcoming capacity"
        tasks={tasks}
        days={['Monday', 'Tuesday']}
        sessions={['09:00', '14:00']}
        now={{ day: 0, session: 0 }}
        defaultMode="manual"
        onPlace={(task, parts) => setResult(`${task.title}: ${parts.length} placement`)}
        onMove={(p) => setResult(`Moved ${p.task.title}`)}
        onScheduled={(p) => setResult(`Planned ${p.length} placements`)}
      />
      <output>{result}</output>
    </div>
  );
}
```
