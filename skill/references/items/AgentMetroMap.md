# AgentMetroMap

A transit-style map of a workflow where stations are steps and colored lines are agents, showing each agent's position and status, with inspectable stations.

- Group: Agents
- Import: `import { AgentMetroMap } from "@guynachshon/components/AgentMetroMap";`
- Copy the source: `npx github:GuyNachshon/components add AgentMetroMap`
- Source: `src/AgentMetroMap.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| lines * | `MetroLine[]` |  |  |
| stations * | `MetroStation[]` |  |  |
| title | `string` |  |  |
| onApprove | `(station: MetroStation)=>void` |  |  |
| onReject | `(station: MetroStation)=>void` |  |  |
| onSelect | `(selection: MetroSelection)=>void` |  |  |
| empty | `ReactNode` | `'No stations'` |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable: `--${string}`]: string \| number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import {
  AgentMetroMap,
  type MetroStation,
  type MetroLine,
} from '@guynachshon/components/AgentMetroMap';
const initial: MetroStation[] = [
  { id: 'brief', label: 'Brief', col: 0, row: 1 },
  { id: 'sources', label: 'Sources', col: 1, row: 0 },
  { id: 'draft', label: 'Draft', col: 2, row: 1 },
  {
    id: 'review',
    label: 'Review',
    col: 3,
    row: 1,
    status: 'waiting',
    detail: 'Approve the reviewed launch outline.',
  },
  { id: 'publish', label: 'Publish', col: 4, row: 1 },
  { id: 'checks', label: 'Checks', col: 2, row: 2 },
];
const lines: MetroLine[] = [
  {
    id: 'writer',
    name: 'Writer',
    color: '#4195f5',
    stations: ['brief', 'draft', 'review', 'publish'],
    at: 'review',
    status: 'waiting',
  },
  {
    id: 'researcher',
    name: 'Researcher',
    color: '#a385df',
    stations: ['brief', 'sources', 'draft'],
    at: 'draft',
    status: 'done',
  },
  {
    id: 'reviewer',
    name: 'Reviewer',
    color: '#ed9a49',
    stations: ['checks', 'review', 'publish'],
    at: 'review',
    status: 'running',
  },
];
export default function Example() {
  const [stations, setStations] = useState(initial),
    [message, setMessage] = useState('Select a station or line');
  return (
    <div style={{ maxWidth: 1000, width: '100%', display: 'grid', gap: 16 }}>
      <AgentMetroMap
        title="Launch route"
        lines={lines}
        stations={stations}
        onSelect={(s) =>
          setMessage(
            s
              ? 'line' in s
                ? `Line: ${s.line.name}`
                : `Station: ${s.station.label}`
              : 'Selection cleared',
          )
        }
        onApprove={(station) => {
          setStations((items) =>
            items.map((s) => (s.id === station.id ? { ...s, status: 'done' } : s)),
          );
          setMessage(`Approved: ${station.label}`);
        }}
        onReject={(station) => {
          setStations((items) =>
            items.map((s) => (s.id === station.id ? { ...s, status: 'failed' } : s)),
          );
          setMessage(`Rejected: ${station.label}`);
        }}
      />
      <output aria-live="polite">{message}</output>
      <button onClick={() => setStations(initial)}>Reset map</button>
    </div>
  );
}
```
