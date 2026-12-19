# PlanVsActual

A step-by-step plan compared with actual progress over time, showing dependencies, elapsed time, cost, and forecast finish for remaining steps.

- Group: Agents
- Import: `import { PlanVsActual } from "@guynachshon/components/PlanVsActual";`
- Copy the source: `npx github:GuyNachshon/components add PlanVsActual`
- Source: `src/PlanVsActual.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| steps * | `PlannedStep[]` |  |  |
| now * | `number` |  |  |
| task | `string` |  |  |
| title | `string` |  |  |
| formatTime | `(milliseconds:number)=>string` |  |  |
| formatCost | `(cost:number)=>string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties&{[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { PlanVsActual, type PlannedStep } from '@guynachshon/components/PlanVsActual';
const initial: PlannedStep[] = [
  {
    id: 'research',
    title: 'Research',
    plan: 30000,
    start: 0,
    end: 35000,
    cost: 0.08,
    planCost: 0.06,
  },
  {
    id: 'draft',
    title: 'Draft',
    plan: 45000,
    start: 35000,
    deps: ['research'],
    cost: 0.04,
    planCost: 0.08,
  },
  { id: 'review', title: 'Review', plan: 20000, deps: ['draft'], planCost: 0.03 },
];
export default function Example() {
  const [done, setDone] = useState(false);
  const steps = done
    ? initial.map((step) =>
        step.id === 'draft'
          ? { ...step, end: 90000 }
          : step.id === 'review'
            ? { ...step, start: 90000, end: 110000, cost: 0.03 }
            : step,
      )
    : initial;
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <PlanVsActual steps={steps} now={done ? 110000 : 65000} task="Prepare a research brief" />
      <button style={{ marginTop: 16 }} onClick={() => setDone((v) => !v)}>
        {done ? 'Reset run' : 'Receive completed run'}
      </button>
    </div>
  );
}
```
