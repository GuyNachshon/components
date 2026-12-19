# AgentLanes

A swimlane timeline with one lane per agent, with tasks as time bars, handoff arrows, and an ask prompt on tasks awaiting an answer.

- Group: Agents
- Import: `import { AgentLanes } from "@guynachshon/components/AgentLanes";`
- Copy the source: `npx github:GuyNachshon/components add AgentLanes`
- Source: `src/AgentLanes.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| agents * | `LaneAgent[]` |  |  |
| tasks * | `LaneTask[]` |  |  |
| span | `number` | `1_800_000` | Positive visible time window in milliseconds. Defaults to thirty minutes. |
| now | `number` |  | Epoch milliseconds; omit for a live clock. |
| onApprove | `(task: LaneTask) => void` |  |  |
| onReject | `(task: LaneTask) => void` |  |  |
| onOpen | `(task: LaneTask) => void` |  |  |
| title | `string` |  |  |
| highlight | `string` |  |  |
| motion | `boolean` | `true` |  |
| empty | `ReactNode` | `'No agents'` |  |
| className | `string` |  |  |
| style | `CSSProperties & { [variable: `--${string}`]: string \| number }` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { AgentLanes, type LaneTask } from '@guynachshon/components/AgentLanes';
const now = 1_800_000;
const agents = [
  { id: 'research', name: 'Researcher', model: 'Research model' },
  { id: 'writer', name: 'Writer', model: 'Writing model' },
  { id: 'review', name: 'Reviewer', model: 'Review model' },
];
const initial: LaneTask[] = [
  {
    id: 'sources"quoted',
    agentId: 'research',
    title: 'Find sources',
    status: 'done',
    start: 120000,
    end: 600000,
    handoffTo: 'draft',
    summary: ['12 sources collected', 'Brief prepared'],
  },
  {
    id: 'draft',
    agentId: 'writer',
    title: 'Draft release notes',
    status: 'done',
    start: 660000,
    end: 1200000,
    handoffTo: 'check',
    summary: ['Draft ready for review'],
  },
  {
    id: 'check',
    agentId: 'review',
    title: 'Publish release notes',
    status: 'waiting',
    start: 1260000,
    ask: 'Publish the reviewed draft?',
  },
  {
    id: 'followup',
    agentId: 'research',
    title: 'Check references',
    status: 'running',
    start: 1320000,
  },
];
export default function Example() {
  const [tasks, setTasks] = useState(initial),
    [message, setMessage] = useState('Select a task');
  function decide(task: LaneTask, approved: boolean) {
    setTasks((items) =>
      items.map((item) =>
        item.id === task.id
          ? { ...item, status: approved ? 'running' : 'failed', end: approved ? undefined : now }
          : item,
      ),
    );
    setMessage(`${approved ? 'Approved' : 'Rejected'}: ${task.title}`);
  }
  return (
    <div style={{ display: 'grid', gap: 16, maxWidth: 760, width: '100%' }}>
      <AgentLanes
        title="Release workflow"
        agents={agents}
        tasks={tasks}
        now={now}
        onApprove={(task) => decide(task, true)}
        onReject={(task) => decide(task, false)}
        onOpen={(task) => setMessage(`Opened: ${task.title}`)}
      />
      <output aria-live="polite">{message}</output>
      <button
        onClick={() => {
          setTasks(initial);
          setMessage('Select a task');
        }}
      >
        Reset lanes
      </button>
    </div>
  );
}
```
