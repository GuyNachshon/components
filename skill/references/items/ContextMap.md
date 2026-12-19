# ContextMap

A block map of an agent's context window by kind and token count, with agents, block details, and a before and after compaction view.

- Group: AI & models
- Import: `import { ContextMap } from "@guynachshon/components/ContextMap";`
- Copy the source: `npx github:GuyNachshon/components add ContextMap`
- Source: `src/ContextMap.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| blocks * | `ContextBlock[]` |  |  |
| limit | `number` |  |  |
| model | `string` |  |  |
| modelIcon | `ReactNode` |  |  |
| agents | `ContextMapAgent[]` |  |  |
| agent | `string` |  |  |
| onAgentChange | `(id:string)=>void` |  |  |
| compaction | `ContextMapCompaction\|null` |  |  |
| view | `'before'\|'after'` |  |  |
| onViewChange | `(view:'before'\|'after')=>void` |  |  |
| status | `string` |  |  |
| onSelect | `(block:ContextBlock\|null)=>void` |  |  |
| title | `string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { ContextMap, type ContextBlock } from '@guynachshon/components/ContextMap';
const before: ContextBlock[] = [
  { id: 'system', kind: 'system', label: 'Instructions', tokens: 1200 },
  {
    id: 'notes',
    kind: 'chat',
    label: 'Discussion',
    tokens: 4200,
    detail: 'Messages from the review session',
  },
  { id: 'results', kind: 'result', label: 'Tool outputs', tokens: 2600 },
];
const after: ContextBlock[] = [
  before[0],
  {
    id: 'summary',
    kind: 'summary',
    label: 'Session summary',
    tokens: 900,
    detail: 'Key decisions and unresolved questions',
  },
];
const compaction = { before, summarized: ['notes', 'results'], summary: 'summary' };
export default function Example() {
  const [agent, setAgent] = useState('research');
  const [view, setView] = useState<'before' | 'after'>('after');
  const [event, setEvent] = useState('Select a block to inspect it.');
  return (
    <div style={{ width: '100%', maxWidth: 800 }}>
      <ContextMap
        blocks={after}
        compaction={compaction}
        agents={[
          { id: 'research', name: 'Researcher', limit: 10000 },
          { id: 'writer', name: 'Writer', limit: 16000 },
        ]}
        agent={agent}
        onAgentChange={setAgent}
        view={view}
        onViewChange={setView}
        onSelect={(block) => setEvent(block ? `Selected ${block.label}` : 'Selected free space')}
      />
      <p role="status" style={{ fontSize: 12, color: '#737373', marginTop: 16 }}>
        {event}
      </p>
    </div>
  );
}
```
