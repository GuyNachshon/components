# SegmentedControl

A control for choosing one of two to six options with a sliding indicator, in button, tray or underline styles, with arrow key selection.

- Group: Inputs
- Import: `import { SegmentedControl } from "@guynachshon/components/SegmentedControl";`
- Copy the source: `npx github:GuyNachshon/components add SegmentedControl`
- Source: `src/SegmentedControl.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| options * | `SegmentOption<T>[]` |  |  |
| value | `T` |  | Controlled value |
| defaultValue | `T` |  | Starting value when uncontrolled – defaults to the first enabled option |
| onChange | `(value: T) => void` |  |  |
| size | `"sm" \| "md" \| "lg"` | `"md"` |  |
| variant | `"buttons" \| "tray" \| "underline"` | `"buttons"` | "buttons" = separate chips, the active one filled; "tray" = light track with a raised pill; "underline" = text tabs with a sliding line |
| fullWidth | `boolean` | `false` | Fill the container with equal segments |
| kind | `"radio" \| "tabs"` | `"radio"` | "radio" (a radiogroup, the default) or "tabs" (a tablist that switches panels) |
| disabled | `boolean` | `false` |  |
| aria-label | `string` |  |  |
| aria-labelledby | `string` |  |  |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { SegmentedControl } from '@guynachshon/components/SegmentedControl';

export default function Example() {
  return (
    <SegmentedControl
      aria-label="View"
      options={[
        { value: 'list', label: 'List' },
        { value: 'board', label: 'Board' },
      ]}
    />
  );
}
```
