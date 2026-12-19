# Button

A clickable button in dark, white, ghost and red variants, with hairline shadows and the usual disabled and focus states.

- Group: Inputs
- Import: `import { Button } from "@guynachshon/components/Button";`
- Copy the source: `npx github:GuyNachshon/components add Button`
- Source: `src/Button.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| variant | `"primary" \| "secondary" \| "ghost" \| "destructive"` | `"primary"` | primary: a dark chip · secondary: white with a hairline shadow · ghost: text only · destructive: a light red fill, for deleting |
| size | `"sm" \| "md" \| "lg"` | `"md"` |  |
| loading | `boolean` | `false` | Shows a shimmer over the label and blocks clicks |
| icon | `ReactNode` |  | Icon before the label, e.g. an inline SVG |
| iconRight | `ReactNode` |  | Icon after the label |

`*` required. Also takes every native `<button>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { useState } from 'react';
import { Button } from '@guynachshon/components/Button';

export default function Example() {
  const [count, setCount] = useState(0);
  return (<Button onClick={() => setCount(count + 1)}>Clicked {count} times</Button>);
}
```
