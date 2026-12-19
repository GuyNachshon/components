# AgentActivityLog

A grouped timeline of agent actions such as reads, edits and tool calls, with file chips, diffs, and approve or deny on questions.

- Group: Agents
- Import: `import { AgentActivityLog } from "@guynachshon/components/AgentActivityLog";`
- Copy the source: `npx github:GuyNachshon/components add AgentActivityLog`
- Source: `src/AgentActivityLog.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| entries * | `AgentActivityEntry[]` |  |  |
| agents | `ActivityLogAgent[]` |  |  |
| onAnswer | `(entry: AgentActivityEntry, answer: 'approved' \| 'denied') => void` |  |  |
| title | `string` |  |  |
| task | `string` |  |  |
| formatTime | `(date: Date) => string` |  |  |
| empty | `ReactNode` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & { [variable: `--${string}`]: string \| number }` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { AgentActivityLog, type AgentActivityEntry } from '@guynachshon/components';

export default function Example() {
  const [entries, setEntries] = useState<AgentActivityEntry[]>([
    {
      id: 'brief',
      group: 'Plan',
      kind: 'read',
      agent: 'builder',
      action: 'read the brief in',
      chip: { label: '#pricing-launch' },
      at: '2026-01-01T09:12:00Z',
    },
    {
      id: 'delegate',
      group: 'Plan',
      kind: 'tool',
      agent: 'builder',
      action: 'handed checkout and copy to two sub-agents',
      at: '2026-01-01T09:14:00Z',
    },
    {
      id: 'checkout',
      group: 'Build',
      thread: 'checkout',
      kind: 'edit',
      agent: 'checkout',
      action: 'added checkout to',
      chip: { label: 'checkout.ts' },
      after: '+62 −8',
      at: '2026-01-01T09:15:00Z',
    },
    {
      id: 'copy',
      group: 'Build',
      thread: 'copy',
      kind: 'edit',
      agent: 'copy',
      action: 'drafted the plan copy in',
      chip: { label: 'Pricing copy' },
      at: '2026-01-01T09:15:00Z',
    },
    {
      id: 'note',
      group: 'Build',
      thread: 'copy',
      kind: 'message',
      agent: 'copy',
      action: 'left a note',
      quote: 'Kept the annual toggle — @maya asked for it — and put the savings right next to it.',
      at: '2026-01-01T09:16:00Z',
    },
    {
      id: 'merge',
      group: 'Build',
      kind: 'tool',
      agent: 'builder',
      action: 'merged both into',
      merges: ['checkout', 'copy'],
      chip: { label: 'PR #482' },
      at: '2026-01-01T09:18:00Z',
    },
    {
      id: 'test',
      group: 'Test',
      kind: 'test',
      agent: 'builder',
      action: 'ran the tests',
      badge: '12 of 12 passed',
      at: '2026-01-01T09:19:00Z',
    },
    {
      id: 'deploy',
      group: 'Ship',
      kind: 'ask',
      agent: 'builder',
      action: 'wants to deploy',
      chip: { label: 'pricing-v2' },
      quote: 'All tests pass. Deploy to production now?',
      at: '2026-01-01T09:20:00Z',
    },
  ]);
  return (
    <AgentActivityLog
      entries={entries}
      task="Pricing page"
      agents={[
        { id: 'builder', name: 'Builder' },
        { id: 'checkout', name: 'Checkout agent', color: '#8b5cf6' },
        { id: 'copy', name: 'Copy agent', color: '#e5488e' },
      ]}
      formatTime={(date) =>
        date.toLocaleTimeString('en-US', { timeZone: 'UTC', hour: 'numeric', minute: '2-digit' })
      }
      onAnswer={(entry, answer) =>
        setEntries((current) =>
          current.map((item) => (item.id === entry.id ? { ...item, answer } : item)),
        )
      }
    />
  );
}
```
