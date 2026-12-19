# InferenceTrace

A timeline of a model request showing steps like load, tokenize, prefill, and decode, with first-token time, token count, and tokens per second.

- Group: Oversight
- Import: `import { InferenceTrace } from "@guynachshon/components/InferenceTrace";`
- Copy the source: `npx github:GuyNachshon/components add InferenceTrace`
- Source: `src/InferenceTrace.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| model * | `{name:string;detail?:string;icon?:ReactNode}` |  |  |
| steps * | `InferenceTraceStep[]` |  |  |
| now * | `number` |  |  |
| span | `number` |  |  |
| firstToken | `number` |  |  |
| tokens | `number` |  |  |
| speed | `number` |  |  |
| title | `string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { InferenceTrace } from '@guynachshon/components/InferenceTrace';
export default function Example() {
  const [done, setDone] = useState(false);
  return (
    <>
      <InferenceTrace
        model={{ name: 'Local model', detail: 'Recorded inference' }}
        now={1500}
        span={2000}
        firstToken={350}
        tokens={120}
        speed={80}
        steps={[
          { id: 'load', label: 'Load', kind: 'load', start: 0, end: 150 },
          { id: 'prefill', label: 'Prefill', kind: 'prefill', start: 150, end: 350 },
          {
            id: 'decode',
            label: 'Decode',
            kind: 'decode',
            start: 350,
            ...(done ? { end: 1500 } : {}),
          },
        ]}
      />
      <button onClick={() => setDone(true)}>Record completion</button>
    </>
  );
}
```
