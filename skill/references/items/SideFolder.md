# SideFolder

A decorative illustration of a frosted folder on its side; on hover the pocket swings open and three documents slide out.

- Group: Layout
- Import: `import { SideFolder } from "@guynachshon/components/SideFolder";`
- Copy the source: `npx github:GuyNachshon/components add SideFolder`
- Source: `src/SideFolder.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |
| label | `string` | `"Blue folder on its side, with three documents peeking out behind a frosted front pocket"` | Accessible description of the scene |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { SideFolder } from '@guynachshon/components/SideFolder';

export default function Example() {
  return (<SideFolder />);
}
```
