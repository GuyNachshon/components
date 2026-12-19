# EmptyState

A placeholder for an empty list, table, or panel, with an icon tile, title, description, and a button for the first step.

- Group: Layout
- Import: `import { EmptyState } from "@guynachshon/components/EmptyState";`
- Copy the source: `npx github:GuyNachshon/components add EmptyState`
- Source: `src/EmptyState.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title * | `ReactNode` |  | What's empty, e.g. "No schedules yet" |
| text | `ReactNode` |  | One line on what will show up here, or how to get there |
| action | `ReactNode` |  | The first step – usually a small secondary Button; several buttons sit in a row |
| icon | `ReactNode \| HugeIcon` | `FILE` | The glyph on the tile: an inline SVG or a Hugeicons icon object. Defaults to a file; null shows no tile |
| bare | `boolean` |  | Without the frame – for a panel or page where it is the only content |
| tall | `boolean` |  | Fills its parent's height and centres itself in it – for a list or table area that keeps its size |

`*` required. Also takes every native `<div>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
"use client";
import { EmptyState } from '@guynachshon/components/EmptyState';

export default function Example() {
  return (<EmptyState title="No projects yet" text="Your next idea starts here." />);
}
```
