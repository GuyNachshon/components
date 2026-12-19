# ModelCascade

A diagram routing items through tiers of models or people, showing which tier handled each item with latency and estimated cost per tier.

- Group: AI & models
- Import: `import { ModelCascade } from "@guynachshon/components/ModelCascade";`
- Copy the source: `npx github:GuyNachshon/components add ModelCascade`
- Source: `src/ModelCascade.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items * | `CascadeItem[]` |  |  |
| tiers * | `CascadeTier[]` |  |  |
| baseline | `string` |  |  |
| window | `number` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties&{[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { ModelCascade } from '@guynachshon/components/ModelCascade';
export default function Example() {
  const [motion, setMotion] = useState(true);
  const [items, setItems] = useState([
    {
      id: 'one',
      tier: 'fast',
      title: 'Classify incoming request',
      text: 'Where is my receipt?',
      source: { name: 'Support' },
      output: { name: 'Category', value: 'Billing' },
    },
    {
      id: 'two',
      tier: 'deep',
      title: 'Review account access',
      text: 'Restore a restricted account',
      source: { name: 'Support' },
      output: { name: 'Decision', value: 'Needs review' },
    },
  ]);
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <ModelCascade
        motion={motion}
        tiers={[
          { id: 'fast', name: 'Fast', latencyMs: 180, costPer1k: 0.8 },
          { id: 'deep', name: 'Deep', latencyMs: 800, costPer1k: 4 },
          { id: 'human', name: 'Review', kind: 'person', latencyMs: 3000 },
        ]}
        items={items}
        baseline="deep"
      />
      <button
        onClick={() =>
          setItems((i) => [
            ...i,
            {
              id: `request-${i.length}`,
              tier: 'human',
              title: 'Approve account restoration',
              text: 'Review the supplied account evidence',
              source: { name: 'Support' },
              output: { name: 'Decision', value: 'Approved by reviewer' },
            },
          ])
        }
      >
        Add reviewed request
      </button>
      <button onClick={() => setMotion((m) => !m)}>
        {motion ? 'Disable motion' : 'Enable motion'}
      </button>
    </div>
  );
}
```
