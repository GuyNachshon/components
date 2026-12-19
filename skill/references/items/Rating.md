# Rating

A star rating from 1 to 5, or thumbs up and down, with hover preview, click to set or clear, and read-only half stars.

- Group: Inputs
- Import: `import { Rating } from "@guynachshon/components/Rating";`
- Copy the source: `npx github:GuyNachshon/components add Rating`
- Source: `src/Rating.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| readOnly | `boolean` |  | Only shows the value – no buttons, read out as one picture ("4.5 out of 5"); stars show halves |
| disabled | `boolean` |  |  |
| size | `"sm" \| "md" \| "lg"` |  | Stars 14 · 18 · 24 px, thumbs 24 · 28 · 32 px buttons |
| allowClear | `boolean` |  | Pressing the chosen one again (or Delete) clears it |
| name | `string` |  | Sends the value with a form ("" when nothing is chosen) |
| variant | `"stars"` |  |  |
| value | `number \| null` |  | 1 to max, or null for none. Read-only it may be a fraction – shown to the nearest half |
| defaultValue | `number \| null` |  |  |
| onValueChange | `(value: number \| null) => void` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { Rating } from '@guynachshon/components/Rating';

export default function Example() {
  return (<Rating defaultValue={3} aria-label="Rate this experience" />);
}
```
