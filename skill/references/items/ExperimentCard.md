# ExperimentCard

An A/B experiment card comparing variants across selectable metrics, marking a winner, with a status badge, a note, and a variant action.

- Group: Oversight
- Import: `import { ExperimentCard } from "@guynachshon/components/ExperimentCard";`
- Copy the source: `npx github:GuyNachshon/components add ExperimentCard`
- Source: `src/ExperimentCard.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title * | `string` |  |  |
| variants * | `ExperimentVariant[]` |  |  |
| metrics * | `ExperimentMetric[]` |  |  |
| metric | `string` |  |  |
| defaultMetric | `string` |  |  |
| onMetricChange | `(metric:string)=>void` |  |  |
| winner | `string\|null` |  |  |
| defaultWinner | `string\|null` |  |  |
| onWinnerChange | `(winner:string\|null)=>void` |  |  |
| status | `{label:string;tone?:'gray'\|'green'\|'red'\|'amber'\|'blue'\|'violet'}` |  |  |
| note | `string` |  |  |
| hint | `ReactNode` |  |  |
| action | `{label:string\|((variant:ExperimentVariant)=>string);onClick:(variant:ExperimentVariant)=>void}` |  |  |
| trigger | `'hover'\|'click'` |  |  |
| open | `boolean` |  |  |
| defaultOpen | `boolean` |  |  |
| onOpenChange | `(open:boolean)=>void` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { ExperimentCard } from '@guynachshon/components/ExperimentCard';
export default function Example() {
  const [winner, setWinner] = useState<string | null>(null);
  const [action, setAction] = useState('');
  return (
    <>
      <ExperimentCard
        title="Signup button copy"
        defaultOpen
        trigger="click"
        status={{ label: 'Running', tone: 'green' }}
        metrics={[
          { id: 'conversion', label: 'Conversion', format: (value) => `${value.toFixed(1)}%` },
          { id: 'bounce', label: 'Bounce', lowerIsBetter: true },
        ]}
        variants={[
          {
            id: 'a',
            key: 'A',
            name: 'Start free trial',
            control: true,
            values: { conversion: 4.2, bounce: 41.3 },
          },
          { id: 'b', key: 'B', name: 'Try it free', values: { conversion: 4.7, bounce: 38.2 } },
        ]}
        winner={winner}
        onWinnerChange={setWinner}
        action={{
          label: (variant) => `Choose ${variant.key}`,
          onClick: (variant) => setAction(variant.id),
        }}
      />
      <output aria-label="Experiment action">{action}</output>
    </>
  );
}
```
