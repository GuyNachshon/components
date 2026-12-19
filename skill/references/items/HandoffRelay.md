# HandoffRelay

A visualization of work passing between agents over time, showing each handoff, cost, and a replay of supplied events at adjustable speed.

- Group: Agents
- Import: `import { HandoffRelay } from "@guynachshon/components/HandoffRelay";`
- Copy the source: `npx github:GuyNachshon/components add HandoffRelay`
- Source: `src/HandoffRelay.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| agents * | `RelayAgent[]` |  |  |
| events * | `RelayEvent[]` |  |  |
| task | `string` |  |  |
| title | `string` |  |  |
| time | `number` |  |  |
| replay | `boolean` | `false` |  |
| speed | `number` |  |  |
| onHandoff | `(from:RelayAgent,to:RelayAgent)=>void` |  |  |
| onFinish | `()=>void` |  |  |
| formatCost | `(cost:number)=>string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties&{[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { HandoffRelay } from '@guynachshon/components/HandoffRelay';
export default function Example() {
  const [time, setTime] = useState(1000),
    [message, setMessage] = useState('Researching');
  return (
    <div style={{ width: '100%', maxWidth: 900 }}>
      <HandoffRelay
        agents={[
          { id: 'research', name: 'Researcher', role: 'Find sources' },
          { id: 'write', name: 'Writer', role: 'Prepare draft' },
        ]}
        task="Release summary"
        events={[
          { at: 0, agent: 'research', detail: 'Read sources' },
          { at: 2000, agent: 'research', to: 'write', detail: 'Share source notes' },
          { at: 5000, end: 'done' },
        ]}
        time={time}
        onHandoff={() => setMessage('Handed to writer')}
        onFinish={() => setMessage('Finished')}
      />
      <button onClick={() => setTime((t) => (t === 1000 ? 2500 : 5000))}>
        Advance caller event
      </button>
      <output>{message}</output>
    </div>
  );
}
```
