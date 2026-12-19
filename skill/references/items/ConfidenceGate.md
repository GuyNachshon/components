# ConfidenceGate

A chart of decisions plotted by confidence score against an adjustable threshold, routing high scores to auto-handling and low scores to human review.

- Group: Oversight
- Import: `import { ConfidenceGate } from "@guynachshon/components/ConfidenceGate";`
- Copy the source: `npx github:GuyNachshon/components add ConfidenceGate`
- Source: `src/ConfidenceGate.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| decisions * | `ConfidenceGateDecision[]` |  |  |
| model | `{id?:string;name:string;subtitle?:string}` |  |  |
| auto * | `ConfidenceGateTarget` |  |  |
| review * | `ConfidenceGateTarget` |  |  |
| threshold | `number` |  |  |
| defaultThreshold | `number` |  |  |
| onThresholdChange | `(threshold:number)=>void` |  |  |
| min | `number` |  |  |
| window | `number` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import {
  ConfidenceGate,
  type ConfidenceGateDecision,
} from '@guynachshon/components/ConfidenceGate';
const decisions: ConfidenceGateDecision[] = [
  { id: 'a', score: 0.92, correct: true },
  { id: 'b', score: 0.64, correct: false },
  { id: 'c', score: 0.78, correct: true },
  {
    id: 'd',
    score: 0.88,
    correct: true,
    title: 'Categorize the project request',
    text: 'The request asks for an update to an existing project.',
    source: { name: 'Project inbox' },
    output: { name: 'category', value: 'project-update' },
  },
];
export default function Example() {
  const [threshold, setThreshold] = useState(0.85);
  return (
    <>
      <ConfidenceGate
        decisions={decisions}
        model={{ id: 'router', name: 'Request router' }}
        auto={{ label: 'Route automatically', via: 'Project workflow' }}
        review={{ label: 'Review queue', via: 'Project lead' }}
        threshold={threshold}
        onThresholdChange={setThreshold}
      />
      <p role="status">Threshold: {threshold.toFixed(2)}</p>
    </>
  );
}
```
