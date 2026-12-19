# ToggleGroup

A row of toggle buttons where several or at most one can be on, shown as chips or a tray, with arrow key navigation.

- Group: Inputs
- Import: `import { ToggleGroup } from "@guynachshon/components/ToggleGroup";`
- Copy the source: `npx github:GuyNachshon/components add ToggleGroup`
- Source: `src/ToggleGroup.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items * | `ToggleGroupItem<T>[]` |  |  |
| size | `"sm" \| "md" \| "lg"` |  | sm 24 · md 28 · lg 32 high – bigger on touch screens |
| variant | `"buttons" \| "tray"` |  | "buttons" = separate chips with a hairline that wrap · "tray" = a compact light-gray track, pressed items raised |
| disabled | `boolean` |  | Disables every item |
| aria-label | `string` |  |  |
| aria-labelledby | `string` |  |  |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |
| type | `"multiple"` |  | Any number of items can be on At most one item is on; pressing it again turns it off (null) |
| value | `T[]` |  |  |
| defaultValue | `T[]` |  |  |
| onChange | `(value: T[]) => void` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { ToggleGroup } from '@guynachshon/components/ToggleGroup';

export default function Example() {
  return (
    <ToggleGroup
      aria-label="Text style"
      items={[
        { value: 'bold', label: 'Bold' },
        { value: 'italic', label: 'Italic' },
      ]}
    />
  );
}
```
