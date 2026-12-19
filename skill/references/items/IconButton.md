# IconButton

A square icon-only button in ghost, secondary, or primary styles, with optional pressed toggle state and a label used as tooltip.

- Group: Inputs
- Import: `import { IconButton } from "@guynachshon/components/IconButton";`
- Copy the source: `npx github:GuyNachshon/components add IconButton`
- Source: `src/IconButton.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| icon * | `ReactNode \| HugeIcon` |  | The glyph: any element (an inline SVG) or a Hugeicons icon object |
| label * | `string` |  | What the button does – read out by screen readers and shown as the tooltip |
| variant | `"ghost" \| "secondary" \| "primary"` | `"ghost"` | ghost: just the icon, a soft wash on hover · secondary: white with a hairline shadow · primary: a dark chip |
| size | `"sm" \| "md"` | `"md"` | sm: 24 × 24 · md: 28 × 28 – the hit area grows on touch screens |
| pressed | `boolean` |  | Makes it a toggle: true or false sets aria-pressed and keeps it looking pressed while true |

`*` required. Also takes every native `<button>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { useState } from 'react';
import { IconButton } from '@guynachshon/components/IconButton';

export default function Example() {
  const [count, setCount] = useState(0);
  return (
    <>
      <IconButton
        label="Add item"
        onClick={() => setCount(count + 1)}
        icon={<span aria-hidden="true">+</span>}
      />
      <output>{count} items added</output>
    </>
  );
}
```
