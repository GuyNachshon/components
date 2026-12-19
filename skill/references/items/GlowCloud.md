# GlowCloud

A decorative bright colored cloud with a white edge glow and eyes that float, blink, follow the pointer, and bounce when clicked.

- Group: Effects
- Import: `import { GlowCloud } from "@guynachshon/components/GlowCloud";`
- Copy the source: `npx github:GuyNachshon/components add GlowCloud`
- Source: `src/GlowCloud.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| background | `boolean` | `true` | Fill the whole illustration with the sky gradient; false leaves the cloud on a transparent background |
| color | `"blue" \| "orange"` | `"orange"` | "blue": a blue-to-cyan sky · "orange": a red-to-orange sky |
| followPointer | `boolean` | `true` | The eyes follow the pointer while it's over the illustration |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |
| label | `string` | `"A glowing cloud with eyes that floats, looks around and blinks"` | Accessible description of the illustration |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { GlowCloud } from '@guynachshon/components/GlowCloud';

export default function Example() {
  return (<GlowCloud />);
}
```
