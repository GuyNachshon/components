# FrostCloud

A decorative frosted cloud with eyes that floats, blinks, follows the pointer, and bounces and winks when clicked, on a colored sky.

- Group: Effects
- Import: `import { FrostCloud } from "@guynachshon/components/FrostCloud";`
- Copy the source: `npx github:GuyNachshon/components add FrostCloud`
- Source: `src/FrostCloud.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| background | `boolean` | `true` | Fill the whole illustration with the sky gradient; false leaves the cloud on a transparent background |
| color | `"blue" \| "orange"` | `"blue"` | "blue": a blue-to-cyan sky · "orange": a red-to-orange sky |
| followPointer | `boolean` | `true` | The eyes follow the pointer while it's over the illustration |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |
| label | `string` | `"A frosted white cloud with eyes that floats, looks around and blinks"` | Accessible description of the illustration |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { FrostCloud } from '@guynachshon/components/FrostCloud';

export default function Example() {
  return (<FrostCloud />);
}
```
