# TokenBudget

A bar chart of token use per run against a budget limit, colored by model, with a legend and a keyboard inspector.

- Group: AI & models
- Import: `import { TokenBudget } from "@guynachshon/components/TokenBudget";`
- Copy the source: `npx github:GuyNachshon/components add TokenBudget`
- Source: `src/TokenBudget.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| runs * | `readonly TokenBudgetRun[]` |  |  |
| limit | `number` |  |  |
| models | `readonly TokenBudgetModel[]` |  |  |
| title | `string` |  |  |
| icon | `ReactNode` |  |  |
| actionLabel | `string` |  |  |
| onAction | `()=>void` |  |  |
| formatTokens | `(tokens:number)=>string` |  |  |
| motion | `boolean` |  |  |
| className | `string` |  |  |
| style | `CSSProperties & Record<`--${string}`,string\|number>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { TokenBudget } from '@guynachshon/components/TokenBudget';
const models = [
  { id: 'fast', name: 'Fast model' },
  { id: 'deep', name: 'Deep model' },
];
const runs = Array.from({ length: 36 }, (_, i) => ({
  id: `run-${i}`,
  label: `Review ${i + 1}`,
  tokens: 1200 + ((i * 937) % 8000),
  model: i % 3 ? 'fast' : 'deep',
}));
export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <TokenBudget runs={runs} models={models} limit={6000} onAction={() => setOpen(true)} />
      <output aria-live="polite">{open ? 'Usage details opened' : ''}</output>
    </div>
  );
}
```
