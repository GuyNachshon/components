# Checkbox

A checkbox with a label, optional hint, an indeterminate state, an error message, and a card variant where the whole row toggles.

- Group: Inputs
- Import: `import { Checkbox } from "@guynachshon/components/Checkbox";`
- Copy the source: `npx github:GuyNachshon/components add Checkbox`
- Source: `src/Checkbox.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| label | `ReactNode` |  | Shown next to the box; clicking it toggles |
| description | `ReactNode` |  | A quiet second line under the label |
| indeterminate | `boolean` | `false` | "Some of them" – a dash instead of the check, e.g. for Select all |
| error | `ReactNode` |  | Marks it invalid and shows this under it |
| variant | `"plain" \| "card"` | `"plain"` | plain: the box and its text · card: a bordered row that is clickable as a whole and lights up when checked |

`*` required. Also takes every native `<input>` attribute (`onClick`, `aria-*`, `ref`, …), passed to the root.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { Checkbox } from '@guynachshon/components/Checkbox';

export default function Example() {
  return (
    <Checkbox label="Send weekly updates" description="A summary every Monday." defaultChecked />
  );
}
```
