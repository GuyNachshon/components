# EmptyCalendar

A small illustration of stacked empty calendar cards with an Empty badge and a disabled join button that lift on hover.

- Group: Layout
- Import: `import { EmptyCalendar } from "@guynachshon/components/EmptyCalendar";`
- Copy the source: `npx github:GuyNachshon/components add EmptyCalendar`
- Source: `src/EmptyCalendar.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | `string` | `"Calendar"` |  |
| emptyLabel | `string` | `"EMPTY"` |  |
| actionLabel | `string` | `"Join meeting"` |  |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |
| label | `string` | `"Stacked calendar cards marked empty, with a disabled join meeting button"` | Accessible description of the scene |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { EmptyCalendar } from '@guynachshon/components/EmptyCalendar';

export default function Example() {
  return (<EmptyCalendar />);
}
```
