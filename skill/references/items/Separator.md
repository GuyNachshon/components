# Separator

A thin hairline divider, horizontal or vertical, that can carry a short centered label such as "or" and can be exposed to screen readers.

- Group: Layout
- Import: `import { Separator } from "@guynachshon/components/Separator";`
- Copy the source: `npx github:GuyNachshon/components add Separator`
- Source: `src/Separator.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| orientation | `"horizontal" \| "vertical"` | `"horizontal"` | horizontal: a line across, as wide as its container · vertical: an upright line, 16px high in a row |
| decorative | `boolean` | `true` | true (the default): only a visual line, hidden from screen readers · false: a real separator (role="separator") that splits content into sections screen readers announce |
| label | `ReactNode` |  | A short word in the middle of a horizontal line – "or", "Earlier", "Today" |

`*` required. Also takes every native `<div>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { Separator } from '@guynachshon/components/Separator';

export default function Example() {
  return (<Separator label="or continue with" />);
}
```
