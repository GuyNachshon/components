# FallbackChain

A chain of request attempts across providers or models showing each failure or success with timing, ending at a response, with a retry action.

- Group: AI & models
- Import: `import { FallbackChain } from "@guynachshon/components/FallbackChain";`
- Copy the source: `npx github:GuyNachshon/components add FallbackChain`
- Source: `src/FallbackChain.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| attempts * | `FallbackAttempt[]` |  |  |
| title | `string` |  |  |
| route | `string` |  |  |
| request | `FallbackEndpoint` |  |  |
| response | `FallbackEndpoint` |  |  |
| now | `number` |  |  |
| onRetry | `()=>void` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties&{[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { FallbackChain, type FallbackAttempt } from '@guynachshon/components/FallbackChain';
export default function Example() {
  const [attempts, setAttempts] = useState<FallbackAttempt[]>([
    { model: 'Primary model', status: 'failed', duration: 1200, reason: 'Request timed out' },
    { model: 'Backup model', status: 'failed', duration: 800, reason: 'Unavailable' },
  ]);
  return (
    <div style={{ width: '100%', maxWidth: 900 }}>
      <FallbackChain
        attempts={attempts}
        route="Draft summary"
        onRetry={() =>
          setAttempts([
            {
              model: 'Primary model',
              status: 'failed',
              duration: 1200,
              reason: 'Request timed out',
            },
            { model: 'Backup model', status: 'trying', startedAt: 0 },
          ])
        }
        now={2000}
      />
      <button
        onClick={() =>
          setAttempts((a) =>
            a.map((x, i) =>
              i === 1 ? { ...x, status: 'answered', duration: 900, cost: 0.02 } : x,
            ),
          )
        }
      >
        Receive answer
      </button>
    </div>
  );
}
```
