# Loading

Wraps the skeletons that stand in for one area: role="status" with aria-busy, and a fade-in after 150ms.
Give it the real layout's class, so the grid or list is the same one the data fills.

- Group: Layout
- Import: `import { Loading } from "@guynachshon/components/SkeletonClean";`
- Copy the source: `npx github:GuyNachshon/components add SkeletonClean`
- Source: `src/SkeletonClean.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| label | `string` | `"Loading"` | What loads, for screen readers – "Loading runs" |

`*` required. Also takes every native `<div>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { Skeleton } from '@guynachshon/components/SkeletonClean';

export default function Example() {
  return (<Skeleton height={12} width="80%" />);
}
```
