# ToolCallsNetwork

A network style waterfall of an agent run's model and tool calls with timing, status, retries and tokens, expandable to request and response details.

- Group: AI & models
- Import: `import { ToolCallsNetwork } from "@guynachshon/components/ToolCallsNetwork";`
- Copy the source: `npx github:GuyNachshon/components add ToolCallsNetwork`
- Source: `src/ToolCallsNetwork.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| calls * | `NetworkCall[]` |  |  |
| agents | `NetworkAgent[]` |  |  |
| now | `number` |  |  |
| startedAt | `number` |  |  |
| live | `boolean` |  |  |
| openId | `string\|null` |  |  |
| defaultOpenId | `string\|null` |  |  |
| onOpenChange | `(id:string\|null,call?:NetworkCall)=>void` |  |  |
| rows | `number` |  |  |
| title | `string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties&{[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { ToolCallsNetwork, type NetworkCall } from '@guynachshon/components/ToolCallsNetwork';
const calls: NetworkCall[] = [
  {
    id: 'lookup',
    agent: 'research',
    name: 'Find documentation',
    kind: 'tool',
    status: 'done',
    start: 0,
    end: 900,
    bytes: 840,
    request: { query: 'Component API' },
    response: { documents: 3 },
  },
  {
    id: 'draft',
    agent: 'writer',
    name: 'Draft response',
    kind: 'llm',
    status: 'done',
    start: 950,
    end: 2200,
    tokensIn: 480,
    tokensOut: 96,
    request: { instruction: 'Summarize the supplied documentation' },
    response: 'Three API entries found.',
  },
];
export default function Example() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <ToolCallsNetwork
        calls={calls}
        agents={[
          { id: 'research', name: 'Researcher' },
          { id: 'writer', name: 'Writer' },
        ]}
        now={2200}
        live={false}
        openId={open}
        onOpenChange={setOpen}
      />
      <output>{open ? `Inspecting ${open}` : 'No call selected'}</output>
    </div>
  );
}
```
