# AgentInbox

A task inbox for agent work, switchable between board and list, showing status, elapsed time and steps, with actions on waiting or failed tasks.

- Group: Agents
- Import: `import { AgentInbox } from "@guynachshon/components/AgentInbox";`
- Copy the source: `npx github:GuyNachshon/components add AgentInbox`
- Source: `src/AgentInbox.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| tasks * | `AgentInboxTask[]` |  |  |
| onApprove | `(task:AgentInboxTask)=>void` |  |  |
| onReject | `(task:AgentInboxTask)=>void` |  |  |
| onRetry | `(task:AgentInboxTask)=>void` |  |  |
| onOpen | `(task:AgentInboxTask)=>void` |  |  |
| title | `string` |  |  |
| view | `'board'\|'list'` |  |  |
| defaultView | `'board'\|'list'` |  |  |
| onViewChange | `(view:'board'\|'list')=>void` |  |  |
| lanes | `('needs'\|'running'\|'done')[]` |  |  |
| highlight | `string` |  |  |
| empty | `ReactNode` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { AgentInbox } from '@guynachshon/components/AgentInbox';
import type { AgentInboxTask } from '@guynachshon/components/AgentInbox';
const initial: AgentInboxTask[] = [
  {
    id: 'outline',
    title: 'Approve the outline',
    description: 'Review the proposed launch story before drafting.',
    agent: 'Writer',
    status: 'waiting',
    elapsed: 45000,
    sources: 12,
    tools: 3,
    steps: [
      { label: 'Read the brief', time: '09:10' },
      { label: 'Prepared the outline', time: '09:12' },
    ],
  },
  {
    id: 'fetch',
    title: 'Source request failed',
    description: 'The source service did not respond.',
    agent: 'Researcher',
    status: 'failed',
    tools: 2,
    steps: [{ label: 'Request timed out', time: '09:11' }],
  },
  {
    id: 'check',
    title: 'Verify references',
    agent: 'Reviewer',
    status: 'running',
    elapsed: 26000,
    sources: 8,
    tools: 4,
  },
  {
    id: 'brief',
    title: 'Read the brief',
    agent: 'Coordinator',
    status: 'done',
    elapsed: 18000,
    sources: 2,
    tools: 1,
  },
];
export default function AgentInboxExample() {
  const [tasks, setTasks] = useState(initial),
    [view, setView] = useState<'board' | 'list'>('board'),
    [message, setMessage] = useState('Select a task to inspect its steps.');
  function update(task: AgentInboxTask, status: AgentInboxTask['status'], action: string) {
    setTasks((items) => items.map((item) => (item.id === task.id ? { ...item, status } : item)));
    setMessage(`${action}: ${task.title}`);
  }
  return (
    <div style={{ width: '100%' }}>
      <AgentInbox
        tasks={tasks}
        view={view}
        onViewChange={(value) => {
          setView(value);
          setMessage(`Layout: ${value}`);
        }}
        onApprove={(task) => update(task, 'running', 'Approved')}
        onReject={(task) => update(task, 'failed', 'Rejected')}
        onRetry={(task) => update(task, 'running', 'Retrying')}
        onOpen={(task) => setMessage(`Opened: ${task.title}`)}
      />
      <p role="status">{message}</p>
    </div>
  );
}
```
