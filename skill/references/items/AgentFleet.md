# AgentFleet

A collapsible tree of agents with status, cost, elapsed time and step history, where waiting agents can be answered and failed ones retried.

- Group: Agents
- Import: `import { AgentFleet } from "@guynachshon/components/AgentFleet";`
- Copy the source: `npx github:GuyNachshon/components add AgentFleet`
- Source: `src/AgentFleet.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| agents * | `FleetAgent[]` |  |  |
| open | `string \| null` |  | Controlled expanded top-level agent; null collapses every branch. |
| defaultOpen | `string \| null` |  |  |
| onOpenChange | `(id: string \| null) => void` |  |  |
| onSelect | `(agent: FleetAgent) => void` |  |  |
| onResolve | `(agent: FleetAgent, action: FleetResolution) => void` |  | Available on waiting/failed sub-agents. The parent updates state after resolution. |
| now | `number` |  | Epoch milliseconds; omit to update elapsed time against the live clock. |
| formatCost | `(cost: number) => ReactNode` |  |  |
| title | `string` |  |  |
| highlight | `string` |  | Reveals the containing branch and dims nodes outside the path to this agent. |
| empty | `ReactNode` |  |  |
| emptyChildren | `ReactNode` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & { [variable: `--${string}`]: string \| number }` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { AgentFleet, type FleetAgent } from '@guynachshon/components/AgentFleet';
const now = Date.UTC(2026, 11, 19, 9);
const initialAgents: FleetAgent[] = [
  {
    id: 'release',
    name: 'Release manager',
    model: 'Planning model',
    task: 'Prepare the release',
    status: 'running',
    cost: 0.24,
    started: now - 240000,
    children: [
      {
        id: 'copy',
        name: 'Writer',
        task: 'Review the release notes',
        status: 'waiting',
        cost: 0.08,
        ask: 'Publish the reviewed release notes?',
        started: now - 120000,
        steps: [
          { title: 'Draft notes', took: 45000 },
          { title: 'Request review', status: 'waiting' },
        ],
      },
      {
        id: 'build',
        name: 'Builder',
        task: 'Generate the preview build',
        status: 'failed',
        cost: 0.13,
        error: 'The preview service was unavailable. Retry when it is back online.',
        started: now - 180000,
        ended: now - 30000,
        steps: [
          { title: 'Compile app', took: 45000 },
          { title: 'Upload preview', status: 'failed' },
        ],
      },
      {
        id: 'design',
        name: 'Designer',
        task: 'Check the release artwork',
        status: 'done',
        cost: 0.09,
        started: now - 90000,
        ended: now - 20000,
        steps: [{ title: 'Review artwork', took: 70000 }],
      },
    ],
  },
  {
    id: 'report',
    name: 'Research lead',
    task: 'Prepare the weekly summary',
    status: 'done',
    cost: 0.17,
    started: now - 400000,
    ended: now - 50000,
    children: [
      {
        id: 'analyst',
        name: 'Analyst',
        task: 'Summarize customer feedback',
        status: 'done',
        cost: 0.12,
        steps: [{ title: 'Group feedback themes', took: 50000 }],
      },
    ],
  },
];
export default function Example() {
  const [agents, setAgents] = useState(initialAgents);
  const [open, setOpen] = useState<string | null>('release');
  const [selection, setSelection] = useState('Select an agent to inspect its tasks.');
  return (
    <div style={{ width: '100%', maxWidth: 680, display: 'grid', gap: 16 }}>
      <AgentFleet
        title="Release fleet"
        agents={agents}
        open={open}
        onOpenChange={setOpen}
        now={now}
        onSelect={(agent) => setSelection(`Selected ${agent.name}`)}
        onResolve={(agent, action) => {
          const update = (item: FleetAgent): FleetAgent =>
            item.id === agent.id
              ? {
                  ...item,
                  status: action === 'approve' || action === 'retry' ? 'running' : 'stopped',
                  ended: undefined,
                  steps: item.steps?.map((step) =>
                    step.status === 'waiting' || step.status === 'failed'
                      ? {
                          ...step,
                          status:
                            action === 'approve' || action === 'retry' ? 'running' : 'stopped',
                        }
                      : step,
                  ),
                }
              : { ...item, children: item.children?.map(update) };
          setAgents((items) => items.map(update));
          setSelection(`${agent.name}: ${action}`);
        }}
      />
      <div style={{ display: 'flex', gap: 12 }}>
        <button
          type="button"
          onClick={() => {
            setAgents(initialAgents);
            setOpen('release');
            setSelection('Select an agent to inspect its tasks.');
          }}
        >
          Reset fleet
        </button>
        <output aria-live="polite">{selection}</output>
      </div>
    </div>
  );
}
```
