# HoverCard

A preview card that opens when the pointer rests on or keyboard focuses a trigger, staying open while hovered, with facts and a link.

- Group: Overlays
- Import: `import { HoverCard } from "@guynachshon/components/HoverCard";`
- Copy the source: `npx github:GuyNachshon/components add HoverCard`
- Source: `src/HoverCard.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| content * | `ReactNode` |  | What the card shows – a name, a line, a few facts, a link to the full page |
| children * | `ReactElement` |  | Exactly one element that takes a ref and focus – usually a link or a button with a name |
| side | `"bottom" \| "top" \| "right" \| "left"` | `"bottom"` | Where it opens; it flips to the other side when there is no room |
| align | `"start" \| "center" \| "end"` | `"start"` | Which edges line up: start (left, or top beside it) · center · end – start and end follow the reading direction |
| offset | `number` | `8` | Gap to the trigger in px |
| openDelay | `number` | `600` | How long the pointer rests (or the keyboard focus stays) before it opens, in ms |
| closeDelay | `number` | `300` | How long it stays after the pointer leaves trigger and card, in ms |
| width | `number \| string` |  | The card's width – by default it fits its content, up to 320px |
| disabled | `boolean` |  | Never opens |
| open | `boolean` |  | Controls it from outside (with onOpenChange); leave it out and it opens on its own |
| onOpenChange | `(open: boolean) => void` |  |  |
| className | `string` |  | A class for the card |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { Button } from '@guynachshon/components/Button';
import { HoverCard } from '@guynachshon/components/HoverCard';

export default function Example() {
  return (
    <HoverCard content={<p>Alex Morgan · Product designer</p>}>
      <Button variant="secondary">Hover or focus for profile</Button>
    </HoverCard>
  );
}
```
