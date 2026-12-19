# TabOverload

A decorative illustration of three overlapping browser windows where the front one is highlighted and hovering a back window moves the highlight.

- Group: Layout
- Import: `import { TabOverload } from "@guynachshon/components/TabOverload";`
- Copy the source: `npx github:GuyNachshon/components add TabOverload`
- Source: `src/TabOverload.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |
| label | `string` | `"Three overlapping browser windows full of placeholder content"` | Accessible description of the scene |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { TabOverload } from '@guynachshon/components/TabOverload';

export default function Example() {
  return (<TabOverload />);
}
```
