# LogoMarquee

A continuously scrolling strip of logos with soft edge fades; hover slows it, dragging scrubs it, and the logo under the pointer shows color.

- Group: Effects
- Import: `import { LogoMarquee } from "@guynachshon/components/LogoMarquee";`
- Copy the source: `npx github:GuyNachshon/components add LogoMarquee`
- Source: `src/LogoMarquee.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| logos * | `MarqueeLogo[]` |  |  |
| speed | `number` | `40` | Pixels per second, independent of the strip's width |
| direction | `"left" \| "right"` | `"left"` | Which way the first row runs; a second row runs the other way |
| rows | `1 \| 2` | `1` | 1, or 2 for a second row in the opposite direction (the logos are split between the rows) |
| gap | `number` | `56` | Space between logos in px (smaller on narrow containers) |
| pauseOnHover | `boolean` | `true` | Ease to a stop while the pointer is over the strip or it has keyboard focus |
| grayscale | `boolean` | `true` | Muted, colourless logos that lift to full colour on hover |
| labels | `"none" \| "below" \| "beside"` | `"none"` | Show the brand name under each mark or beside it, like a wordmark |
| label | `string` | `"Logos of companies using the product"` | Accessible name of the strip |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { LogoMarquee } from '@guynachshon/components/LogoMarquee';

export default function Example() {
  return (
    <LogoMarquee
      logos={['Atlas', 'Fieldnote', 'Outline', 'Studio'].map((name) => ({
        name,
        svg: <span style={{ fontSize: 20, fontWeight: 600 }}>{name}</span>,
      }))}
    />
  );
}
```
