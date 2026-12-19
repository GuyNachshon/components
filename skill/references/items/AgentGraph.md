# AgentGraph

A graph of agents, tools and the user showing status, current work and cost, with animated pulses along edges as calls are appended.

- Group: Agents
- Import: `import { AgentGraph } from "@guynachshon/components/AgentGraph";`
- Copy the source: `npx github:GuyNachshon/components add AgentGraph`
- Source: `src/AgentGraph.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| nodes * | `AgentGraphNode[]` |  |  |
| calls | `AgentGraphCall[]` |  |  |
| edges | `[string,string][]` |  |  |
| now | `number` |  | Controlled clock in milliseconds. Omitting this uses the real clock. |
| heatWindow | `number` |  |  |
| onSelect | `(node:AgentGraphNode\|null)=>void` |  |  |
| height | `number` |  |  |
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
import { AgentGraph } from '@guynachshon/components/AgentGraph';
import type { AgentGraphNode, AgentGraphCall } from '@guynachshon/components/AgentGraph';
const nodes: AgentGraphNode[] = [
  {
    id: 'lead',
    name: 'Coordinator',
    short: 'Lead',
    kind: 'agent',
    lead: true,
    status: 'working',
    detail: 'Planning the report',
    cost: 0.24,
  },
  {
    id: 'research',
    name: 'Researcher',
    short: 'Scout',
    kind: 'agent',
    status: 'working',
    doing: 'Verifying source material',
    cost: 0.13,
  },
  {
    id: 'writer',
    name: 'Writer',
    kind: 'agent',
    status: 'waiting',
    doing: 'Approve the proposed outline',
    cost: 0.09,
  },
  { id: 'search', name: 'Search', kind: 'tool', detail: 'Find relevant sources' },
  { id: 'files', name: 'Files', kind: 'tool', detail: 'Read the project documents' },
  { id: 'user', name: 'You', kind: 'user' },
];
const edges: [string, string][] = [
  ['lead', 'research'],
  ['lead', 'writer'],
  ['research', 'search'],
  ['research', 'files'],
  ['writer', 'files'],
  ['writer', 'user'],
];
export default function AgentGraphExample() {
  const [now, setNow] = useState(100000),
    [calls, setCalls] = useState<AgentGraphCall[]>([
      {
        id: 'first',
        from: 'research',
        to: 'search',
        at: 98000,
        status: 'ok',
        label: 'Find sources',
        ms: 240,
      },
    ]),
    [selected, setSelected] = useState('None'),
    [motion, setMotion] = useState(true);
  return (
    <div style={{ width: '100%' }}>
      <AgentGraph
        nodes={nodes}
        calls={calls}
        edges={edges}
        now={now}
        motion={motion}
        title="Launch crew"
        onSelect={(node) => setSelected(node?.name ?? 'None')}
      />
      <p role="status">Selected: {selected}</p>
      <button
        onClick={() => {
          const next = now + 1000;
          setNow(next);
          setCalls((items) => [
            ...items,
            {
              id: `call-${items.length}`,
              from: 'writer',
              to: 'user',
              at: next,
              status: 'pending',
              label: 'Review the outline',
            },
          ]);
        }}
      >
        Request outline review
      </button>
      <label>
        <input
          type="checkbox"
          checked={motion}
          onChange={(event) => setMotion(event.target.checked)}
        />
        Motion
      </label>
    </div>
  );
}
```
