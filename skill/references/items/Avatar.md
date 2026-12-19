# Avatar

A round picture of a person that falls back to initials on a soft color, with workspace squares, sizes and an online status dot.

- Group: Layout
- Import: `import { Avatar } from "@guynachshon/components/Avatar";`
- Copy the source: `npx github:GuyNachshon/components add Avatar`
- Source: `src/Avatar.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| color | `string` |  | agent: the mark's color – blue when left out |
| name | `string` |  | Who it is – the initials, the accessible name and the color come from it |
| src | `string` |  | The picture; while it loads, and when it fails, the initials show instead |
| size | `AvatarSize` | `32` | 20, 24, 32 or 40 pixels |
| shape | `"circle" \| "square"` |  | circle: people · square: a rounded square for workspaces, teams and agents |
| status | `"online" \| "away" \| "busy"` |  | A dot on the corner: online green, away amber, busy red – also read out after the name |
| kind | `"person" \| "agent"` | `"person"` | person: picture or initials · agent: the agent's pixel mark, never initials |
| seed | `string` |  | What the color and an agent's pattern are made from, e.g. a user or agent id – the name when left out |
| working | `boolean` |  | agent: the mark twinkles in a wave while the agent works |

`*` required. Also takes every native `<span>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { Avatar } from '@guynachshon/components/Avatar';

export default function Example() {
  return (<Avatar name="Alex Morgan" size={40} status="online" />);
}
```
