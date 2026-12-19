# ThreatModel

A data flow diagram of people, agents, stores and services with trust boundaries, flows labeled by data sensitivity, and resolvable risks with suggested fixes.

- Group: Oversight
- Import: `import { ThreatModel } from "@guynachshon/components/ThreatModel";`
- Copy the source: `npx github:GuyNachshon/components add ThreatModel`
- Source: `src/ThreatModel.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| name * | `string` |  |  |
| nodes * | `ThreatModelNode[]` |  |  |
| flows * | `ThreatModelFlow[]` |  |  |
| boundaries | `ThreatModelBoundary[]` |  |  |
| activeFlow | `string` |  |  |
| resolved | `string[]` |  |  |
| onResolve | `(flowId:string)=>void` |  |  |
| pace | `number` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { ThreatModel } from '@guynachshon/components/ThreatModel';
export default function Example() {
  const [resolved, setResolved] = useState<string[]>([]);
  return (
    <>
      <ThreatModel
        name="Project assistant"
        nodes={[
          { id: 'agent', name: 'Assistant', kind: 'agent', col: 0, row: 0 },
          { id: 'docs', name: 'Documents', kind: 'store', col: 1, row: 0 },
        ]}
        boundaries={[{ id: 'workspace', label: 'Workspace', nodes: ['agent', 'docs'] }]}
        flows={[
          {
            id: 'read',
            from: 'agent',
            to: 'docs',
            label: 'Read documents',
            data: 'internal',
            encrypted: true,
            risk: {
              level: 'medium',
              title: 'Review document access scope',
              fix: 'Limit access to the selected project folder.',
            },
          },
        ]}
        resolved={resolved}
        onResolve={(id) => setResolved((ids) => [...ids, id])}
      />
      <output aria-label="Resolved flow IDs">{resolved.join(',')}</output>
    </>
  );
}
```
