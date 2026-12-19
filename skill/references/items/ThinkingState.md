# ThinkingState

A collapsible list of an agent's activity steps, such as searches with source chips, showing the active step and elapsed time when done.

- Group: AI & models
- Import: `import { ThinkingState } from "@guynachshon/components/ThinkingState";`
- Copy the source: `npx github:GuyNachshon/components add ThinkingState`
- Source: `src/ThinkingState.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| steps * | `ThinkingStep[]` |  |  |
| done | `boolean` |  |  |
| doneLabel | `string` |  |  |
| elapsed | `number` |  |  |
| activeIndex | `number` |  |  |
| visibleCount | `number` |  |  |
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
import { ThinkingState } from '@guynachshon/components/ThinkingState';
export default function Example() {
  const [done, setDone] = useState(false);
  return (
    <>
      <ThinkingState
        done={done}
        elapsed={12}
        steps={[
          {
            kind: 'search',
            label: 'Checked documentation',
            activeLabel: 'Checking documentation',
            sources: [{ label: 'React', href: 'https://react.dev' }],
            moreSources: [{ label: 'TypeScript', href: 'https://www.typescriptlang.org' }],
          },
          { label: 'Prepared the project update' },
        ]}
      />
      <button onClick={() => setDone(true)}>Complete recorded work</button>
    </>
  );
}
```
