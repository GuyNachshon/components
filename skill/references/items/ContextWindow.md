# ContextWindow

A cell grid showing context window usage by part against a limit, with a warning level, removable items, locked parts, and a compact action.

- Group: AI & models
- Import: `import { ContextWindow } from "@guynachshon/components/ContextWindow";`
- Copy the source: `npx github:GuyNachshon/components add ContextWindow`
- Source: `src/ContextWindow.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| parts * | `ContextWindowPart[]` |  |  |
| limit * | `number` |  |  |
| title | `string` |  |  |
| model | `string` |  |  |
| modelIcon | `ReactNode` |  |  |
| onRemoveItem | `(partId:string,itemId:string)=>void` |  |  |
| onCompact | `(partId:string)=>void\|Promise<void>` |  |  |
| action | `{label:string;onClick:()=>void}` |  |  |
| warnAt | `number` |  |  |
| cells | `number` | `216` |  |
| columns | `number` | `36` |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties&{[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { ContextWindow, type ContextWindowPart } from '@guynachshon/components/ContextWindow';
export default function Example() {
  const [parts, setParts] = useState<ContextWindowPart[]>([
    { id: 'system', label: 'Instructions', tokens: 1000, locked: true },
    { id: 'history', label: 'Conversation', tokens: 6000, compact: true },
    { id: 'files', label: 'Files', items: [{ id: 'guide', label: 'guide.md', tokens: 2500 }] },
  ]);
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <ContextWindow
        parts={parts}
        limit={16000}
        model="Workspace assistant"
        onCompact={(id) =>
          setParts((p) => p.map((x) => (x.id === id ? { ...x, tokens: 1800 } : x)))
        }
        onRemoveItem={(id, itemId) =>
          setParts((p) =>
            p.map((x) =>
              x.id === id ? { ...x, items: x.items?.filter((i) => i.id !== itemId) } : x,
            ),
          )
        }
      />
    </div>
  );
}
```
