# TaintFlow

A diagram of messages between agents, people and tools that marks untrusted sources, shows tainted data propagating, and highlights messages blocked by a guard.

- Group: Oversight
- Import: `import { TaintFlow } from "@guynachshon/components/TaintFlow";`
- Copy the source: `npx github:GuyNachshon/components add TaintFlow`
- Source: `src/TaintFlow.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| participants * | `TaintParticipant[]` |  |  |
| messages * | `TaintMessage[]` |  |  |
| title | `string` |  |  |
| guard | `string` |  |  |
| running | `boolean` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties&{[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { TaintFlow } from '@guynachshon/components/TaintFlow';
export default function Example() {
  const [blocked, setBlocked] = useState(true);
  return (
    <div style={{ width: '100%', maxWidth: 900 }}>
      <TaintFlow
        title="Document provenance"
        participants={[
          { id: 'file', name: 'External document', kind: 'tool', untrusted: true },
          { id: 'reader', name: 'Reader' },
          { id: 'report', name: 'Report agent' },
        ]}
        messages={[
          {
            id: 'read',
            from: 'file',
            to: 'reader',
            label: 'Document received',
            detail: 'Externally supplied text',
            tainted: true,
          },
          {
            id: 'summary',
            from: 'reader',
            to: 'report',
            label: 'Summary handoff',
            blocked: blocked ? 'Requires source validation' : undefined,
          },
        ]}
        running={false}
      />
      <button onClick={() => setBlocked((b) => !b)}>
        {blocked ? 'Show recorded allowed handoff' : 'Show recorded block'}
      </button>
    </div>
  );
}
```
