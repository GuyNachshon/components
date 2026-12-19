# Skeleton

A clean-style gray placeholder shape for text, an avatar or a button while data loads, with a sheen that sweeps every skeleton in step.

- Group: Layout
- Import: `import { Skeleton } from "@guynachshon/components/SkeletonClean";`
- Copy the source: `npx github:GuyNachshon/components add SkeletonClean`
- Source: `src/SkeletonClean.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| width | `Length` | `"100%"` | px or any CSS length |
| height | `Length` | `12` | The shape's own height – px or any CSS length |
| radius | `Length` |  | Corner radius – px, "50%" for a circle |
| line | `boolean \| Length` |  | Sits the shape in a box as tall as the text line it replaces (true = 1lh, or a length), centered in it – a 10px bar in a 20px line, so the row is exactly as tall as it will be with text |

`*` required. Also takes every native `<span>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { Skeleton } from '@guynachshon/components/SkeletonClean';

export default function Example() {
  return (<Skeleton height={12} width="80%" />);
}
```
