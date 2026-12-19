# Card

A white content card with a hairline border and soft shadow, built from a header with title and description plus content and footer areas.

- Group: Layout
- Import: `import { Card } from "@guynachshon/components/Card";`
- Copy the source: `npx github:GuyNachshon/components add Card`
- Source: `src/Card.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| as | `CardElement` | `"div"` | The element it renders as – section or article for a landmark-like card, li inside a list of cards |
| interactive | `boolean` |  | The whole card is a click target: it lifts on hover, and a link or button in its title (CardHeader's title) covers the card – other buttons inside stay clickable on their own |
| selected | `boolean` |  | Shown as picked: a gray fill and a firmer edge. Put aria-pressed or aria-current on the title's button or link |

`*` required. Also takes every native `<div>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { Card, CardHeader, CardContent } from '@guynachshon/components/Card';

export default function Example() {
  return (
    <Card>
      <CardHeader title="Weekly report" description="Everything your team shipped." />
      <CardContent>12 updates are ready to review.</CardContent>
    </Card>
  );
}
```
