# SelfReviewLoop

A diagram of a writer and critic agent iterating drafts across rounds, showing each critique and score against a pass threshold.

- Group: Oversight
- Import: `import { SelfReviewLoop } from "@guynachshon/components/SelfReviewLoop";`
- Copy the source: `npx github:GuyNachshon/components add SelfReviewLoop`
- Source: `src/SelfReviewLoop.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| rounds * | `SelfReviewRound[]` |  |  |
| writer | `{id:string;name:string;color?:string}` |  |  |
| critic | `{id:string;name:string;color?:string}` |  |  |
| threshold | `number` |  |  |
| maxRounds | `number` |  |  |
| title | `string` |  |  |
| task | `string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { SelfReviewLoop, type SelfReviewRound } from '@guynachshon/components/SelfReviewLoop';
export default function Example() {
  const [rounds, setRounds] = useState<SelfReviewRound[]>([
    {
      id: 'first',
      phase: 'done',
      score: 64,
      draft: 'First project update',
      critique: 'Clarify the launch date.',
    },
    { id: 'second', phase: 'reviewing', draft: 'Updated project brief' },
  ]);
  return (
    <>
      <SelfReviewLoop rounds={rounds} threshold={85} maxRounds={4} task="Project brief" />
      <button
        onClick={() =>
          setRounds((r) =>
            r.map((x) =>
              x.id === 'second'
                ? { ...x, phase: 'done', score: 92, critique: 'All requested details included.' }
                : x,
            ),
          )
        }
      >
        Record review result
      </button>
    </>
  );
}
```
