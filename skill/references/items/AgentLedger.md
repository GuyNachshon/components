# AgentLedger

An audit ledger of agent actions across systems with before and after values and dependencies, where you undo a reversible action and its dependents.

- Group: Agents
- Import: `import { AgentLedger } from "@guynachshon/components/AgentLedger";`
- Copy the source: `npx github:GuyNachshon/components add AgentLedger`
- Source: `src/AgentLedger.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| entries * | `LedgerEntry[]` |  |  |
| agent | `string` |  |  |
| now | `number` |  |  |
| undone | `string[]` |  |  |
| defaultUndone | `string[]` |  |  |
| onUndo | `(ids: string[]) => void` |  | Receives the selected ID and all reversible dependents. Consumer performs the actual undo. |
| onRedo | `(ids: string[]) => void` |  | Receives the selected ID and its currently undone dependents. |
| pointAt | `string \| null` |  | Preview which changes would be affected by undoing this entry. |
| title | `string` |  |  |
| empty | `ReactNode` |  |  |
| formatTime | `(at: number, now: number) => string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & { [variable: `--${string}`]: string \| number }` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { AgentLedger, type LedgerEntry } from '@guynachshon/components/AgentLedger';
const now = Date.UTC(2026, 11, 19, 9);
const initialEntries: LedgerEntry[] = [
  {
    id: 'merge',
    at: now - 180000,
    action: 'Merged change',
    target: 'Release notes',
    system: 'Repository',
    change: ['release-notes', 'main'],
  },
  {
    id: 'deploy',
    at: now - 150000,
    action: 'Deployed',
    target: 'Preview app',
    system: 'Hosting',
    change: ['Build 41', 'Build 42'],
    dependsOn: ['merge'],
  },
  {
    id: 'price',
    at: now - 120000,
    action: 'Changed price',
    target: 'Team plan',
    system: 'Billing',
    change: ['$24 / month', '$28 / month'],
  },
  {
    id: 'deals',
    at: now - 90000,
    action: 'Updated deals',
    target: 'Renewals',
    system: 'CRM',
    change: ['$24 per seat', '$28 per seat'],
    dependsOn: ['price'],
  },
  {
    id: 'email',
    at: now - 60000,
    action: 'Sent announcement',
    target: 'Subscribers',
    system: 'Mail',
    detail: 'A sent message cannot be recalled.',
    dependsOn: ['price'],
    reversible: false,
  },
];
export default function Example() {
  const [entries, setEntries] = useState(initialEntries);
  const [undone, setUndone] = useState<string[]>([]);
  const [result, setResult] = useState('Hover or focus Undo to preview dependent changes.');
  return (
    <div style={{ width: '100%', maxWidth: 640, display: 'grid', gap: 16 }}>
      <AgentLedger
        entries={entries}
        agent="Release agent"
        now={now}
        undone={undone}
        onUndo={(ids) => {
          setUndone((current) => [...new Set([...current, ...ids])]);
          setResult(`Undone: ${ids.join(', ')}`);
        }}
        onRedo={(ids) => {
          setUndone((current) => current.filter((id) => !ids.includes(id)));
          setResult(`Restored: ${ids.join(', ')}`);
        }}
      />
      <div style={{ display: 'flex', gap: 12 }}>
        <button
          type="button"
          disabled={entries.length > initialEntries.length}
          onClick={() =>
            setEntries((current) => [
              ...current,
              {
                id: 'guide',
                at: now,
                action: 'Updated guide',
                target: 'Getting started',
                system: 'Docs',
                detail: 'Added the new configuration options.',
              },
            ])
          }
        >
          Add recorded change
        </button>
        <button
          type="button"
          onClick={() => {
            setEntries(initialEntries);
            setUndone([]);
            setResult('Hover or focus Undo to preview dependent changes.');
          }}
        >
          Reset ledger
        </button>
      </div>
      <output aria-live="polite">{result}</output>
    </div>
  );
}
```
