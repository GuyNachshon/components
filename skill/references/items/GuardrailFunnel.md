# GuardrailFunnel

A funnel of guardrail check stages showing how many requests pass or are blocked, with time range tabs, examples per stage, and action buttons.

- Group: Oversight
- Import: `import { GuardrailFunnel } from "@guynachshon/components/GuardrailFunnel";`
- Copy the source: `npx github:GuyNachshon/components add GuardrailFunnel`
- Source: `src/GuardrailFunnel.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| stages * | `GuardrailFunnelStage[]` |  |  |
| title | `string` |  |  |
| agent | `string` |  |  |
| ranges | `string[]` |  |  |
| range | `string` |  |  |
| onRangeChange | `(range:string)=>void` |  |  |
| live | `boolean` |  |  |
| stage | `string` |  |  |
| defaultStage | `string` |  |  |
| onStageChange | `(stageId:string)=>void` |  |  |
| onAction | `(stageId:string,exampleId:string)=>void` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import {
  GuardrailFunnel,
  type GuardrailFunnelStage,
} from '@guynachshon/components/GuardrailFunnel';
export default function Example() {
  const [range, setRange] = useState('24h'),
    [stage, setStage] = useState('privacy'),
    [resolved, setResolved] = useState(false);
  const stages: GuardrailFunnelStage[] = [
    { id: 'input', label: 'Requests', passed: 100 },
    {
      id: 'privacy',
      label: 'Privacy check',
      passed: 96,
      blocked: 4,
      changed: 6,
      examples: [
        {
          id: 'contact',
          text: 'Contact customer@example.com',
          match: 'customer@example.com',
          replace: '[email]',
          rule: 'Email redaction',
          action: 'Review',
          resolved: resolved ? 'Reviewed' : undefined,
        },
      ],
    },
    {
      id: 'output',
      label: 'Delivered',
      passed: 96,
      parts: [
        { id: 'support', label: 'Support', value: 72 },
        { id: 'other', label: 'Other', value: 24 },
      ],
    },
  ];
  return (
    <div style={{ width: '100%' }}>
      <GuardrailFunnel
        stages={stages}
        agent="Support assistant"
        ranges={['24h', '7d']}
        range={range}
        onRangeChange={setRange}
        stage={stage}
        onStageChange={setStage}
        onAction={() => setResolved(true)}
      />
      <output aria-label="Funnel state">
        {range} · {stage}
      </output>
    </div>
  );
}
```
