# Popover

A small floating card anchored to a trigger that opens on a chosen side, flips when space is short, and closes on outside press.

- Group: Overlays
- Import: `import { Popover } from "@guynachshon/components/Popover";`
- Copy the source: `npx github:GuyNachshon/components add Popover`
- Source: `src/Popover.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| open * | `boolean` |  |  |
| onClose * | `() => void` |  | Called on a press outside, Escape, or when the focus leaves – set open to false here |
| children | `ReactNode` |  |  |
| side | `"bottom" \| "top" \| "right" \| "left"` | `"bottom"` | Where it opens; it flips to the other side when there is no room |
| align | `"start" \| "center" \| "end"` | `"start"` | Which edges line up: start (left, or top beside it) · center · end |
| offset | `number` | `6` | Gap to the trigger in px |
| anchor | `RefObject<HTMLElement \| null>` |  | The element it is attached to – by default its parent element (wrap trigger and Popover in one element) |
| title | `ReactNode` |  | A heading at the top – it also names the popover |
| description | `ReactNode` |  | A quiet line under the title – read out with it |
| width | `number \| string` |  | The card's width – by default it fits its content |
| focusOnOpen | `boolean` | `true` | Moves the focus to the first control inside when it opens (or onto the card when there is none) |
| unstyled | `boolean` |  | Only the placing and the open/close: no card, padding or type of its own – your className draws it |
| ref | `Ref<HTMLDivElement>` |  |  |

`*` required. Also takes every native `<div>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { Button } from '@guynachshon/components/Button';
import { useState, useRef } from 'react';
import { Popover } from '@guynachshon/components/Popover';

export default function Example() {
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLButtonElement>(null);
  return (
    <div>
      <Button variant="secondary" ref={anchor} onClick={() => setOpen(!open)}>
        Open popover
      </Button>
      <Popover anchor={anchor} open={open} onClose={() => setOpen(false)} title="Quick note">
        Changes are saved automatically.
      </Popover>
    </div>
  );
}
```
