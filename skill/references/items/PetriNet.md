# PetriNet

A Petri net diagram of places holding tokens and transitions with agent or person owners, where enabled transitions can be fired to move tokens.

- Group: Agents
- Import: `import { PetriNet } from "@guynachshon/components/PetriNet";`
- Copy the source: `npx github:GuyNachshon/components add PetriNet`
- Source: `src/PetriNet.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| name * | `string` |  |  |
| places * | `PetriPlace[]` |  |  |
| transitions * | `PetriTransition[]` |  |  |
| onFire | `(id:string)=>void` |  |  |
| pace | `number` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties&{[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { PetriNet } from '@guynachshon/components/PetriNet';
export default function Example() {
  const [done, setDone] = useState(false);
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <PetriNet
        name="Document review"
        places={[
          { id: 'draft', label: 'Draft available', col: 0, row: 0, tokens: done ? 0 : 1 },
          { id: 'approved', label: 'Approved', col: 2, row: 0, tokens: done ? 1 : 0, kind: 'end' },
        ]}
        transitions={[
          {
            id: 'review',
            label: 'Review document',
            col: 1,
            row: 0,
            inputs: ['draft'],
            outputs: ['approved'],
            person: { name: 'Editor' },
            fired: done ? 1 : 0,
          },
        ]}
        onFire={() => setDone(true)}
      />
      <output>{done ? 'Review completed by caller' : 'Awaiting review'}</output>
      <button onClick={() => setDone(false)}>Reset example</button>
    </div>
  );
}
```
