# DecisionPipeline

A step-by-step pipeline showing an input moving through processing steps to a final action, with a run selector and playback controls.

- Group: Oversight
- Import: `import { DecisionPipeline } from "@guynachshon/components/DecisionPipeline";`
- Copy the source: `npx github:GuyNachshon/components add DecisionPipeline`
- Source: `src/DecisionPipeline.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| steps * | `DecisionPipelineStep[]` |  |  |
| runs * | `DecisionPipelineRun[]` |  |  |
| currentIndex | `number` |  |  |
| defaultCurrentIndex | `number` |  |  |
| onCurrentChange | `(index:number,run:DecisionPipelineRun)=>void` |  |  |
| progress | `{stage:number;state:'working'\|'transferring'}` |  |  |
| playing | `boolean` |  |  |
| onPlayingChange | `(playing:boolean)=>void` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import {
  DecisionPipeline,
  type DecisionPipelineRun,
} from '@guynachshon/components/DecisionPipeline';
const runs: DecisionPipelineRun[] = [
  {
    id: 'refund',
    title: 'Duplicate payment',
    text: 'Please refund the duplicate charge.',
    source: { name: 'Inbox' },
    results: {
      extract: { value: '$24', wire: 'amount: 24', ms: 120, cost: 0.001 },
      check: { value: 'Duplicate', score: 0.94, ms: 80, cost: 0.002 },
      route: { value: 'Refund', score: 0.92, ms: 90, cost: 0.001 },
    },
    action: { label: 'Refund', via: 'Billing', status: 'Refunded' },
  },
  {
    id: 'review',
    title: 'Plan change request',
    text: 'I would like to switch plans.',
    source: { name: 'Support' },
    results: {
      extract: { value: 'Annual plan', ms: 90, cost: 0.001 },
      check: { value: 'Needs review', score: 0.62, ms: 120, cost: 0.002 },
      route: { value: 'Review', score: 0.68, ms: 80, cost: 0.001 },
    },
    action: { label: 'Human review', person: true, status: 'Waiting for a person' },
  },
];
export default function Example() {
  const [index, setIndex] = useState(0);
  return (
    <div style={{ width: '100%' }}>
      <DecisionPipeline
        steps={[
          { id: 'extract', label: 'Extract', kind: 'extract', ask: 'Requested change?' },
          { id: 'check', label: 'Check', kind: 'check', ask: 'Eligible?' },
          { id: 'route', label: 'Route', kind: 'route', ask: 'Where next?' },
        ]}
        runs={runs}
        currentIndex={index}
        onCurrentChange={setIndex}
      />
      <output aria-label="Pipeline selected run">{index}</output>
    </div>
  );
}
```
