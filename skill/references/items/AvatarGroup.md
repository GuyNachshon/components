# AvatarGroup

Avatars that overlap, each cut out of the one before by a ring in the background color, ending in +N

- Group: Layout
- Import: `import { AvatarGroup } from "@guynachshon/components/Avatar";`
- Copy the source: `npx github:GuyNachshon/components add Avatar`
- Source: `src/Avatar.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| max | `number` | `4` | How many avatars show before the rest becomes +N |
| size | `AvatarSize` | `32` | The size of every avatar in the group and of the +N |
| total | `number` |  | How many there are in all, when you pass only the first few – +N counts from it |

`*` required. Also takes every native `<div>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { Avatar } from '@guynachshon/components/Avatar';

export default function Example() {
  return (<Avatar name="Alex Morgan" size={40} status="online" />);
}
```
