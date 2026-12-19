# ContextCompaction

A token bar of context entries by kind against a limit, with a compact button that animates old entries collapsing into a summary.

- Group: AI & models
- Import: `import { ContextCompaction } from "@guynachshon/components/ContextCompaction";`
- Copy the source: `npx github:GuyNachshon/components add ContextCompaction`
- Source: `src/ContextCompaction.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| entries * | `CompactionEntry[]` |  |  |
| limit * | `number` |  |  |
| threshold | `number` |  |  |
| compacting | `string[]` |  |  |
| title | `string` |  |  |
| model | `string` |  |  |
| onCompact | `()=>void` |  |  |
| rows | `number` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { ContextCompaction, type CompactionEntry } from '@guynachshon/components/ContextCompaction';
const initial: CompactionEntry[] = [
  { id: 'system', kind: 'system', tokens: 1200, label: 'Project instructions' },
  {
    id: 'tools',
    kind: 'tools',
    tokens: 900,
    label: 'Connected tools',
    apps: [{ name: 'Files' }, { name: 'Search' }],
  },
  { id: 'request', kind: 'user', tokens: 400, label: 'Review the component APIs' },
  { id: 'notes', kind: 'assistant', tokens: 3200, label: 'Review notes' },
  { id: 'results', kind: 'tool', tokens: 2600, label: 'Type check results' },
];
export default function Example() {
  const [entries, setEntries] = useState(initial);
  const [busy, setBusy] = useState<string[]>([]);
  const [event, setEvent] = useState('Inspect entries or request compaction.');
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <ContextCompaction
        entries={entries}
        limit={10000}
        model="Project assistant"
        compacting={busy}
        onCompact={() => {
          setBusy(['notes', 'results']);
          setEvent('Compaction requested');
        }}
      />
      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <button
          disabled={!busy.length}
          onClick={() => {
            setEntries((entries) =>
              entries
                .filter((e) => !busy.includes(e.id))
                .concat({
                  id: 'summary',
                  kind: 'summary',
                  label: 'Review summary',
                  tokens: 800,
                  replaces: busy,
                }),
            );
            setBusy([]);
            setEvent('Summary received');
          }}
        >
          Receive summary
        </button>
        <button
          onClick={() => {
            setEntries(initial);
            setBusy([]);
            setEvent('Context reset');
          }}
        >
          Reset context
        </button>
      </div>
      <p role="status" style={{ fontSize: 12, color: '#737373' }}>
        {event}
      </p>
    </div>
  );
}
```
