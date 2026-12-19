# ShimmerText

A text label with a highlight band running through its letters, for an AI "Thinking…" state.

- Group: Layout
- Import: `import { ShimmerText } from "@guynachshon/components/Skeleton";`
- Copy the source: `npx github:GuyNachshon/components add Skeleton`
- Source: `src/Skeleton.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children * | `ReactNode` |  |  |
| duration | `number` | `2` | Seconds for one pass of the highlight |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { Skeleton } from '@guynachshon/components/Skeleton';

export default function Example() {
  return (<Skeleton height={24} width="80%" />);
}
```
