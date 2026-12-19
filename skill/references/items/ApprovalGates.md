# ApprovalGates

A list of open approval gates held by agents, each showing the action, reason, diff and blocked work, with approve or deny.

- Group: Oversight
- Import: `import { ApprovalGates } from "@guynachshon/components/ApprovalGates";`
- Copy the source: `npx github:GuyNachshon/components add ApprovalGates`
- Source: `src/ApprovalGates.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| gates * | `ApprovalGate[]` |  | Decisions are controlled: update gate status only after your app accepts the requested decision. |
| task | `string` |  |  |
| live | `boolean` |  |  |
| onDecide | `(id:string,decision:GateDecision,editedInput?:string)=>void` |  |  |
| title | `string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { ApprovalGates, type ApprovalGate } from '@guynachshon/components/ApprovalGates';
const initial: ApprovalGate[] = [
  {
    id: 'publish',
    agent: 'Writer',
    kind: 'message',
    action: 'Publish the release summary',
    reason: 'Review the wording before sharing.',
    status: 'open',
    at: 'Now',
    input: 'The updated guide is ready for review.',
    context: ['Prepared the first draft', 'Checked source references'],
    holds: ['Publish summary'],
  },
  {
    id: 'docs',
    agent: 'Editor',
    kind: 'file',
    action: 'Update the guide title',
    reason: 'Confirm the revised heading.',
    status: 'open',
    diff: [
      {
        file: 'guide.md',
        lines: [
          { type: 'del', text: '# Getting started' },
          { type: 'add', text: '# Start your first project' },
        ],
      },
    ],
    files: ['guide.md'],
    holds: ['Build documentation'],
  },
  {
    id: 'search',
    agent: 'Researcher',
    kind: 'tool',
    action: 'Search reference pages',
    status: 'approved',
    at: 'Earlier',
    input: '{"query":"release notes"}',
  },
];
export default function Example() {
  const [gates, setGates] = useState(initial);
  const [event, setEvent] = useState('Review each proposed action.');
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <ApprovalGates
        gates={gates}
        task="Prepare the release guide"
        onDecide={(id, status, input) => {
          setGates((all) =>
            all.map((g) => (g.id === id ? { ...g, status, note: input, at: 'Now' } : g)),
          );
          setEvent(`${id}: ${status}`);
        }}
      />
      <button style={{ marginTop: 24 }} onClick={() => setGates(initial)}>
        Reset
      </button>
      <p role="status">{event}</p>
    </div>
  );
}
```
