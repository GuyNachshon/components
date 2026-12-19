# Badge

A small status label with a soft tint, matching text and an optional leading dot or icon, with tones such as success.

- Group: Layout
- Import: `import { Badge } from "@guynachshon/components/Badge";`
- Copy the source: `npx github:GuyNachshon/components add Badge`
- Source: `src/Badge.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| tone | `BadgeTone` | `"neutral"` | neutral: gray, the default · info: blue, running · success: green, done · warning: orange, needs you · danger: red, failed · purple: a kind, like Beta |
| size | `"sm" \| "md"` | `"sm"` | sm: 18px high, 11px text · md: 20px high, 12px text |
| dot | `boolean` |  | A small dot in the tone's color before the text |
| live | `boolean` |  | The dot pulses softly – for running, live and recording states |
| icon | `ReactNode \| HugeIcon` |  | An icon before the text: any element (an inline SVG) or a Hugeicons icon object |
| count | `number` |  | Makes it a round count: the number in place of the text, "99+" above max |
| max | `number` | `99` | The highest count shown in full – above it the badge reads max+ |

`*` required. Also takes every native `<span>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { Badge } from '@guynachshon/components/Badge';

export default function Example() {
  return (
    <Badge tone="success" dot>
      Published
    </Badge>
  );
}
```
