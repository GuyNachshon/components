# Tooltip

A small dark label that appears on hover or keyboard focus of a control, with an optional shortcut hint, flipping to stay on screen.

- Group: Overlays
- Import: `import { Tooltip } from "@guynachshon/components/Tooltip";`
- Copy the source: `npx github:GuyNachshon/components add Tooltip`
- Source: `src/Tooltip.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| content * | `ReactNode` |  | The label – a few words; it wraps at about 240px. Empty or null: only the child is rendered |
| shortcut | `string` |  | A keyboard shortcut shown after the label, e.g. "⌘K" |
| children * | `ReactElement` |  | Exactly one element that takes a ref and focus – a button, a link, an Icon Button |
| side | `"top" \| "bottom" \| "left" \| "right"` | `"top"` | Where it shows; it flips to the other side when there is no room |
| align | `"start" \| "center" \| "end"` | `"center"` | Which edges line up: start · center · end (start is the left, or the right in RTL) |
| offset | `number` | `6` | Gap to the trigger in px |
| delay | `number` | `500` | How long the pointer rests on the trigger before it shows, in ms – keyboard focus shows it at once |
| disabled | `boolean` |  | Never shows it, e.g. when a label is not cut off |
| open | `boolean` |  | Controls it from outside (with onOpenChange); leave it out and it opens on its own |
| onOpenChange | `(open: boolean) => void` |  |  |
| className | `string` |  | A class for the label |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { Button } from '@guynachshon/components/Button';
import { Tooltip } from '@guynachshon/components/Tooltip';

export default function Example() {
  return (
    <Tooltip content="Create a new project" shortcut="N">
      <Button variant="secondary">Focus or hover here</Button>
    </Tooltip>
  );
}
```
