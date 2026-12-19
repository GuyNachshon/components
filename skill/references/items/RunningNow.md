# RunningNow

A compact menu listing running tasks with step progress, a badge for those needing attention, and pause, resume and open actions.

- Group: Agents
- Import: `import { RunningNow } from "@guynachshon/components/RunningNow";`
- Copy the source: `npx github:GuyNachshon/components add RunningNow`
- Source: `src/RunningNow.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| tasks * | `RunningNowTask[]` |  |  |
| onPause | `(id:string)=>void` |  |  |
| onResume | `(id:string)=>void` |  |  |
| onOpen | `(id:string)=>void` |  |  |
| onOpenAll | `()=>void` |  |  |
| open | `boolean` |  |  |
| defaultOpen | `boolean` |  |  |
| onOpenChange | `(open:boolean)=>void` |  |  |
| align | `'start'\|'end'` |  |  |
| labels | `RunningNowLabels` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { RunningNow, type RunningNowTask } from '@guynachshon/components/RunningNow';
export default function Example() {
  const [tasks, setTasks] = useState<RunningNowTask[]>([
    {
      id: 'research',
      title: 'Research project',
      state: 'running',
      done: 2,
      total: 4,
      step: 'Reviewing sources',
    },
    {
      id: 'draft',
      title: 'Project draft',
      state: 'needs-you',
      done: 3,
      total: 4,
      step: 'Review the draft',
    },
  ]);
  const [opened, setOpened] = useState('');
  const state = (id: string, state: RunningNowTask['state']) =>
    setTasks((t) => t.map((x) => (x.id === id ? { ...x, state } : x)));
  return (
    <div style={{ minHeight: 350, display: 'grid', justifyItems: 'center', alignContent: 'start' }}>
      <RunningNow
        tasks={tasks}
        defaultOpen
        align="start"
        onPause={(id) => state(id, 'paused')}
        onResume={(id) => state(id, 'running')}
        onOpen={setOpened}
        onOpenAll={() => setOpened('all')}
      />
      <output aria-label="Opened task" style={{ marginTop: 280 }}>
        {opened}
      </output>
    </div>
  );
}
```
