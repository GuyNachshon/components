# Skeleton

Placeholder blocks with a shared light sweep for loading states, plus a shimmering text label for an AI thinking indicator.

- Group: Layout
- Import: `import { Skeleton } from "@guynachshon/components/Skeleton";`
- Copy the source: `npx github:GuyNachshon/components add Skeleton`
- Source: `src/Skeleton.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| width | `number \| string` |  | Width – a number is px, a string any CSS length; defaults to 100% |
| height | `number \| string` |  | Height – a number is px, a string any CSS length; defaults to 12px |
| radius | `number \| string` |  | Corner radius; defaults to 6px |
| circle | `boolean` |  | Round shape, e.g. for avatars – uses width for both sides |
| className | `string` |  |  |
| style | `CSSProperties` |  |  |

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
